import { useEffect, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { BottomSheet, Button, Input } from '@core/presentation/ui-kit';
import type { BookingConfirmation, BookingRequest } from '../../domain/entities/BookingRequest';
import type { Property } from '../../domain/entities/Property';
import { formatNairaSpaced } from '../../domain/value-objects/PropertyCategory';

interface BookingModalProps {
  isOpen: boolean;
  property: Property | null;
  defaultName?: string;
  defaultContact?: string;
  onClose: () => void;
  onSubmit: (request: BookingRequest) => Promise<BookingConfirmation>;
}

const TIME_SLOTS = ['10:00 AM', '1:30 PM', '4:30 PM'];

export function BookingModal({
  isOpen,
  property,
  defaultName = '',
  defaultContact = '',
  onClose,
  onSubmit,
}: BookingModalProps) {
  const [fullName, setFullName] = useState(defaultName);
  const [phoneOrEmail, setPhoneOrEmail] = useState(defaultContact);
  const [moveInDate, setMoveInDate] = useState('2026-12-15');
  const [tourType, setTourType] = useState<'In-Person Inspection' | 'Live Video Tour'>(
    'In-Person Inspection',
  );
  const [timeSlot, setTimeSlot] = useState('10:00 AM');
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (defaultName && !fullName) setFullName(defaultName);
      if (defaultContact && !phoneOrEmail) setPhoneOrEmail(defaultContact);
    }
  }, [isOpen, defaultName, defaultContact, fullName, phoneOrEmail]);

  const handleClose = () => {
    setError(null);
    setConfirmation(null);
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!property) return;
    setError(null);
    setSubmitting(true);
    try {
      const result = await onSubmit({
        propertyId: property.id,
        fullName,
        phoneOrEmail,
        moveInDate,
        tourType,
        timeSlot,
      });
      setConfirmation(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit booking.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <BottomSheet
      isOpen={isOpen && Boolean(property)}
      onClose={handleClose}
      title={
        confirmation
          ? 'Viewing Scheduled'
          : property
            ? `Book ${property.title}`
            : ''
      }
      subtitle={
        property
          ? `${formatNairaSpaced(property.price, property.pricePeriod)} · ${property.cityState}`
          : undefined
      }
    >
      {property &&
        (confirmation ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-4 text-center"
          >
            <div className="w-12 h-12 rounded-full bg-[#EFF5F3] text-[#0D4A3E] flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <p className="text-[13.5px] font-bold text-[#111827]">
              {confirmation.tourType} with {property.agent.name}
            </p>
            <p className="text-[11.5px] text-[#6B7280] mt-1">
              {confirmation.moveInDate} at {confirmation.timeSlot} · Ref:{' '}
              <span className="font-bold text-[#0D4A3E]">
                {confirmation.confirmationId}
              </span>
            </p>
            <Button fullWidth size="md" onClick={handleClose} className="mt-5">
              Done
            </Button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {(['In-Person Inspection', 'Live Video Tour'] as const).map((mode) => {
                const active = tourType === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setTourType(mode)}
                    className={`h-9 rounded-xl text-[11px] font-semibold border transition-colors ${
                      active
                        ? 'bg-[#0D4A3E] text-white border-[#0D4A3E]'
                        : 'bg-[#F9FAFB] text-[#374151] border-[#E2E8E5]'
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>

            <Input
              label="Full Name"
              leftIcon={<User className="w-4 h-4" />}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Chidi Okonkwo"
            />

            <Input
              label="Phone or Email"
              value={phoneOrEmail}
              onChange={(e) => setPhoneOrEmail(e.target.value)}
              placeholder="chidi@gmail.com or +234..."
            />

            <div>
              <Input
                label="Preferred Date & Time"
                type="date"
                leftIcon={<Calendar className="w-4 h-4" />}
                value={moveInDate}
                onChange={(e) => setMoveInDate(e.target.value)}
              />
              <div className="grid grid-cols-3 gap-2 mt-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimeSlot(slot)}
                    className={`h-8 rounded-lg text-[11px] font-semibold transition-colors ${
                      timeSlot === slot
                        ? 'bg-[#EFF5F3] text-[#0D4A3E] ring-1 ring-[#0D4A3E]'
                        : 'bg-[#F4F6F5] text-[#6B7280]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {error && <p className="text-[11.5px] font-medium text-[#DC2626]">{error}</p>}

            <Button type="submit" fullWidth disabled={submitting}>
              {submitting ? 'Confirming...' : 'Confirm Booking'}
            </Button>
          </form>
        ))}
    </BottomSheet>
  );
}
