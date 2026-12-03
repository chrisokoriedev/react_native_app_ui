import { describe, expect, it } from 'vitest';
import { validateBookingRequest } from '../domain/entities/BookingRequest';
import { validateEmail, validateOtpCode } from '../domain/entities/UserSession';
import { formatNaira, formatNairaSpaced } from '../domain/value-objects/PropertyCategory';
import { AuthUseCase } from '../application/use-cases/AuthUseCase';
import { FilterPropertiesUseCase } from '../application/use-cases/FilterPropertiesUseCase';
import { GetNeighborhoodGuidesUseCase } from '../application/use-cases/GetNeighborhoodGuidesUseCase';
import { GetPropertiesUseCase } from '../application/use-cases/GetPropertiesUseCase';
import { SendMessageUseCase } from '../application/use-cases/SendMessageUseCase';
import { SubmitBookingUseCase } from '../application/use-cases/SubmitBookingUseCase';
import { ToggleFavoriteUseCase } from '../application/use-cases/ToggleFavoriteUseCase';
import { InMemoryPropertyRepository } from '../infrastructure/repositories/InMemoryPropertyRepository';

import {
  INITIAL_WALLET_STATE,
  executeWalletTransfer,
  topUpSavingsPot,
} from '../../fintech-wallet/infrastructure/walletService';

describe('HavenNG Real Estate Clean Architecture', () => {
  it('formats Nigerian Naira currency properly', () => {
    expect(formatNaira(450000, 'Month')).toBe('₦450,000/Mo');
    expect(formatNaira(145000, 'Night')).toBe('₦145,000/Nt');
    expect(formatNaira(48500000, 'Total')).toBe('₦48,500,000');
    expect(formatNairaSpaced(580000, 'Month')).toBe('₦ 580,000/ Month');
  });

  it('filters properties by category, listing type, city, query, and rent budget', async () => {
    const repo = new InMemoryPropertyRepository();
    const getAll = new GetPropertiesUseCase(repo);
    const filter = new FilterPropertiesUseCase();

    const all = await getAll.execute();
    expect(all.length).toBeGreaterThanOrEqual(12);

    const shortlets = filter.execute(all, { listingType: 'Shortlet' });
    expect(shortlets.length).toBeGreaterThanOrEqual(2);
    expect(shortlets.every((p) => p.listingType === 'Shortlet')).toBe(true);

    const ph = filter.execute(all, { city: 'Port Harcourt' });
    expect(ph.map((p) => p.id)).toEqual(['old-gra-courtyard']);

    const abuja = filter.execute(all, { category: 'All', city: 'Abuja' });
    expect(abuja.every((p) => p.cityKey === 'Abuja')).toBe(true);
    expect(abuja.length).toBeGreaterThanOrEqual(3);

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
    expect(confirmation.propertyTitle).toBe('Parkview Villa');
    expect(confirmation.tourType).toBe('Live Video Tour');
    expect(confirmation.confirmationId).toMatch(/^NG-/);
  });

  it('supports Google sign-in, Continue with Email OTP, neighborhood guides, and agent chat', async () => {
    expect(validateEmail('bad-email').valid).toBe(false);
    expect(validateEmail('chidi@gmail.com').valid).toBe(true);
    expect(validateOtpCode('12').valid).toBe(false);
    expect(validateOtpCode('4820').valid).toBe(true);

    const repo = new InMemoryPropertyRepository();
    const auth = new AuthUseCase(repo);
    const guides = await new GetNeighborhoodGuidesUseCase(repo).execute();
    expect(guides.length).toBeGreaterThanOrEqual(4);

    const googleUser = await auth.signInWithGoogle('chidi.okonkwo@gmail.com', 'Chidi Okonkwo');
    expect(googleUser.authProvider).toBe('google');
    expect(googleUser.isGuest).toBe(false);

    const emailUser = await auth.signInWithEmail({
      email: 'amara.eze@gmail.com',
      code: '4820',
    });
    expect(emailUser.authProvider).toBe('email');
    expect(emailUser.fullName).toBe('Amara Eze');

    const send = new SendMessageUseCase(repo);
    const updatedConvs = await send.execute('conv-chinedu', 'Is solar power 24/7?');
    const thread = updatedConvs.find((c) => c.id === 'conv-chinedu');
    expect(thread?.messages[thread.messages.length - 1]?.text).toBe('Is solar power 24/7?');
  });
});

describe('KoloPay Naira Wallet Service', () => {
  it('executes NIP transfers and savings pot top-ups while updating balance', () => {
    const afterTransfer = executeWalletTransfer(INITIAL_WALLET_STATE, {
      recipientName: 'Amina Bello',
      bankName: 'GTBank',
      accountNumber: '0149283710',
      amount: 45000,
      note: 'Inspection fee',
    });

    expect(afterTransfer.balance).toBe(INITIAL_WALLET_STATE.balance - 45000);
    expect(afterTransfer.transactions[0]?.title).toBe('Inspection fee');

    const afterPot = topUpSavingsPot(afterTransfer, 'pot-rent', 50000);
    expect(afterPot.balance).toBe(afterTransfer.balance - 50000);
    expect(afterPot.pots.find((p) => p.id === 'pot-rent')?.savedAmount).toBe(3700000);
  });
});
