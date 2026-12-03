import { describe, expect, it } from 'vitest';
import { validateBookingRequest } from '../domain/entities/BookingRequest';
import { formatINR, formatINRSpaced } from '../domain/value-objects/PropertyCategory';
import { FilterPropertiesUseCase } from '../application/use-cases/FilterPropertiesUseCase';
import { GetPropertiesUseCase } from '../application/use-cases/GetPropertiesUseCase';
import { SendMessageUseCase } from '../application/use-cases/SendMessageUseCase';
import { SubmitBookingUseCase } from '../application/use-cases/SubmitBookingUseCase';
import { ToggleFavoriteUseCase } from '../application/use-cases/ToggleFavoriteUseCase';
import { InMemoryPropertyRepository } from '../infrastructure/repositories/InMemoryPropertyRepository';

describe('Real Estate Clean Architecture', () => {
  it('formats INR currency properly', () => {
    expect(formatINR(12000, 'Month')).toBe('₹12,000/Month');
    expect(formatINR(120000, 'Total')).toBe('₹1,20,000');
    expect(formatINRSpaced(18000, 'Month')).toBe('₹ 18,000/ Month');
  });

  it('filters properties by category, query, max rent, and bedrooms', async () => {
    const repo = new InMemoryPropertyRepository();
    const getAll = new GetPropertiesUseCase(repo);
    const filter = new FilterPropertiesUseCase();

    const all = await getAll.execute();
    const houses = filter.execute(all, { category: 'House' });
    expect(houses.every((p) => p.category === 'House')).toBe(true);
    expect(houses.length).toBeGreaterThanOrEqual(2);

    const searchResult = filter.execute(all, { category: 'All', query: 'Park Avenue' });
    expect(searchResult.map((p) => p.id)).toEqual(['park-avenue']);

    const budgetFiltered = filter.execute(all, {
      category: 'House',
      maxMonthlyRent: 12000,
      minBedrooms: 3,
    });
    expect(budgetFiltered.map((p) => p.id)).toEqual(['max-house']);
  });

  it('toggles favorites via repository port', async () => {
    const repo = new InMemoryPropertyRepository();
    const toggle = new ToggleFavoriteUseCase(repo);

    const updated = await toggle.execute('park-avenue');
    expect(updated.find((p) => p.id === 'park-avenue')?.isFavorite).toBe(true);

    const reverted = await toggle.execute('park-avenue');
    expect(reverted.find((p) => p.id === 'park-avenue')?.isFavorite).toBe(false);
  });

  it('validates and submits booking requests', async () => {
    expect(
      validateBookingRequest({
        propertyId: 'classical-house',
        fullName: '',
        phoneOrEmail: 'test@example.com',
        moveInDate: '2026-12-20',
      }).valid,
    ).toBe(false);

    const repo = new InMemoryPropertyRepository();
    const submitBooking = new SubmitBookingUseCase(repo);

    await expect(
      submitBooking.execute({
        propertyId: 'classical-house',
        fullName: '',
        phoneOrEmail: '+91 9876543210',
        moveInDate: '2026-12-20',
      }),
    ).rejects.toThrow();

    const confirmation = await submitBooking.execute({
      propertyId: 'classical-house',
      fullName: 'Aarav Sharma',
      phoneOrEmail: '+91 9876543210',
      moveInDate: '2026-12-20',
    });

    expect(confirmation.propertyId).toBe('classical-house');
    expect(confirmation.propertyTitle).toBe('Classical House');
    expect(confirmation.confirmationId).toMatch(/^BK-/);
  });

  it('sends messages to agent conversation', async () => {
    const repo = new InMemoryPropertyRepository();
    const send = new SendMessageUseCase(repo);

    await expect(send.execute('   ')).rejects.toThrow();

    const messages = await send.execute('Can I visit tomorrow at 11 AM?');
    expect(messages[messages.length - 1]?.sender).toBe('user');
    expect(messages[messages.length - 1]?.text).toBe('Can I visit tomorrow at 11 AM?');
  });
});
