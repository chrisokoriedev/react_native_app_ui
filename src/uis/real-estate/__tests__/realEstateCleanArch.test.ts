import { describe, expect, it } from 'vitest';
import { validateBookingRequest } from '../domain/entities/BookingRequest';
import { validateLoginInput, validateSignUpInput } from '../domain/entities/UserSession';
import { formatNaira, formatNairaSpaced } from '../domain/value-objects/PropertyCategory';
import { AuthUseCase } from '../application/use-cases/AuthUseCase';
import { FilterPropertiesUseCase } from '../application/use-cases/FilterPropertiesUseCase';
import { GetNeighborhoodGuidesUseCase } from '../application/use-cases/GetNeighborhoodGuidesUseCase';
import { GetPropertiesUseCase } from '../application/use-cases/GetPropertiesUseCase';
import { SendMessageUseCase } from '../application/use-cases/SendMessageUseCase';
import { SubmitBookingUseCase } from '../application/use-cases/SubmitBookingUseCase';
import { ToggleFavoriteUseCase } from '../application/use-cases/ToggleFavoriteUseCase';
import { InMemoryPropertyRepository } from '../infrastructure/repositories/InMemoryPropertyRepository';

describe('HavenNG Real Estate Clean Architecture', () => {
  it('formats Nigerian Naira currency properly', () => {
    expect(formatNaira(450000, 'Month')).toBe('₦450,000/Mo');
    expect(formatNaira(48500000, 'Total')).toBe('₦48,500,000');
    expect(formatNairaSpaced(580000, 'Month')).toBe('₦ 580,000/ Month');
  });

  it('filters properties by category, city, query, and rent budget', async () => {
    const repo = new InMemoryPropertyRepository();
    const getAll = new GetPropertiesUseCase(repo);
    const filter = new FilterPropertiesUseCase();

    const all = await getAll.execute();
    const abuja = filter.execute(all, { category: 'All', city: 'Abuja' });
    expect(abuja.every((p) => p.cityKey === 'Abuja')).toBe(true);
    expect(abuja.length).toBeGreaterThanOrEqual(2);

    const searchResult = filter.execute(all, { category: 'All', query: 'Parkview' });
    expect(searchResult.map((p) => p.id)).toEqual(['parkview-terraces']);

    const budgetFiltered = filter.execute(all, {
      category: 'Apartment',
      city: 'Lagos',
      maxMonthlyRent: 350000,
    });
    expect(budgetFiltered.map((p) => p.id)).toEqual(['victoria-loft']);
  });

  it('toggles favorites via repository port', async () => {
    const repo = new InMemoryPropertyRepository();
    const toggle = new ToggleFavoriteUseCase(repo);

    const updated = await toggle.execute('parkview-terraces');
    expect(updated.find((p) => p.id === 'parkview-terraces')?.isFavorite).toBe(true);

    const reverted = await toggle.execute('parkview-terraces');
    expect(reverted.find((p) => p.id === 'parkview-terraces')?.isFavorite).toBe(false);
  });

  it('validates and submits inspection bookings', async () => {
    expect(
      validateBookingRequest({
        propertyId: 'parkview-terraces',
        fullName: '',
        phoneOrEmail: 'chidi@example.ng',
        moveInDate: '2026-12-20',
        tourType: 'In-Person Inspection',
        timeSlot: '10:00 AM',
      }).valid,
    ).toBe(false);

    const repo = new InMemoryPropertyRepository();
    const submitBooking = new SubmitBookingUseCase(repo);

    const confirmation = await submitBooking.execute({
      propertyId: 'parkview-terraces',
      fullName: 'Chidi Okonkwo',
      phoneOrEmail: '+234 803 119 4420',
      moveInDate: '2026-12-20',
      tourType: 'Live Video Tour',
      timeSlot: '1:30 PM',
    });

    expect(confirmation.propertyId).toBe('parkview-terraces');
    expect(confirmation.propertyTitle).toBe('Parkview Terraces');
    expect(confirmation.tourType).toBe('Live Video Tour');
    expect(confirmation.confirmationId).toMatch(/^NG-/);
  });

  it('handles authentication, neighborhood guides, and multi-thread agent chat', async () => {
    expect(validateLoginInput({ emailOrPhone: '', password: '12' }).valid).toBe(false);
    expect(
      validateSignUpInput({
        fullName: 'Chidi',
        emailOrPhone: 'chidi@havenng.com',
        password: 'password123',
        preferredCity: 'Lagos',
      }).valid,
    ).toBe(true);

    const repo = new InMemoryPropertyRepository();
    const auth = new AuthUseCase(repo);
    const guides = await new GetNeighborhoodGuidesUseCase(repo).execute();
    expect(guides.length).toBeGreaterThanOrEqual(4);

    const user = await auth.login({
      emailOrPhone: 'chidi@havenng.com',
      password: 'password123',
    });
    expect(user.isGuest).toBe(false);

    const send = new SendMessageUseCase(repo);
    const updatedConvs = await send.execute('conv-chinedu', 'Is solar power 24/7?');
    const thread = updatedConvs.find((c) => c.id === 'conv-chinedu');
    expect(thread?.messages[thread.messages.length - 1]?.text).toBe('Is solar power 24/7?');
  });
});
