import { useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, MapPin, User, Video, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { BookingConfirmation, BookingRequest } from '../../domain/entities/BookingRequest';
import type { Property } from '../../domain/entities/Property';
import { formatNairaSpaced } from '../../domain/value-objects/PropertyCategory';
import { bottomSheet, sheetBackdrop } from '@core/presentation/animations/motionPresets';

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
    <AnimatePresence>
      {isOpen && property && (
        <motion.div
          variants={sheetBackdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="absolute inset-0 z-40 bg-black/45 backdrop-blur-[2px] flex items-end"
          onClick={handleClose}
        >
          <motion.div
            variants={bottomSheet}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="w-full rounded-t-[28px] bg-white px-5 pt-4 pb-6 shadow-2xl max-h-[88%] overflow-y-auto no-scrollbar"
          >
            <div className="w-10 h-1 rounded-full bg-gray-200 mx-auto mb-3" />

            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-[16px] font-bold text-[#0F1F1C]">
                  {confirmation ? 'Inspection Scheduled' : `Inspect ${property.title}`}
                </h3>
                <p className="text-[11.5px] font-medium text-[#5E6D68]">
                  {formatNairaSpaced(property.price, property.pricePeriod)} · {property.cityState}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close booking sheet"
                className="w-8 h-8 rounded-full bg-[#F3F6F5] flex items-center justify-center text-[#0F1F1C]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {confirmation ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-4 text-center"
              >
                <div className="w-12 h-12 rounded-full bg-[#E8F3F0] text-[#0D4A3E] flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <p className="text-[13.5px] font-bold text-[#0F1F1C]">
                  {confirmation.tourType} with {property.agent.name}
                </p>
                <p className="text-[11.5px] text-[#5E6D68] mt-1">
                  {confirmation.moveInDate} at {confirmation.timeSlot} · Ref:{' '}
                  <span className="font-bold text-[#0D4A3E]">
                    {confirmation.confirmationId}
                  </span>
                </p>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={handleClose}
                  className="mt-5 w-full h-11 rounded-[14px] bg-[#0D4A3E] text-white text-[13px] font-semibold"
                >
                  Done
                </motion.button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Tour Mode Toggle */}
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { label: 'In-Person Inspection', icon: MapPin },
                      { label: 'Live Video Tour', icon: Video },
                    ] as const
                  ).map(({ label, icon: Icon }) => {
                    const active = tourType === label;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setTourType(label)}
                        className={`flex items-center justify-center gap-1.5 h-9 rounded-xl text-[11px] font-bold border transition-colors ${
                          active
                            ? 'bg-[#0D4A3E] text-white border-[#0D4A3E]'
                            : 'bg-[#F8FAF9] text-[#2F3E3A] border-[#E2E9E6]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {label}
                      </button>
                    );
                  })}
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#2F3E3A] mb-1">
                    Full Name
                  </label>
                  <div className="flex items-center gap-2 h-10 px-3 rounded-xl border border-[#DCE5E2] focus-within:border-[#0D4A3E]">
                    <User className="w-4 h-4 text-[#7D8C87]" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Chidi Okonkwo"
                      className="w-full text-[12.5px] text-[#0F1F1C] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#2F3E3A] mb-1">
                    Phone or Email
                  </label>
                  <input
                    type="text"
                    value={phoneOrEmail}
                    onChange={(e) => setPhoneOrEmail(e.target.value)}
                    placeholder="+234 803 119 4420"
                    className="w-full h-10 px-3 rounded-xl border border-[#DCE5E2] text-[12.5px] text-[#0F1F1C] focus:border-[#0D4A3E] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#2F3E3A] mb-1">
                    Preferred Date &amp; Time
                  </label>
                  <div className="flex items-center gap-2 h-10 px-3 rounded-xl border border-[#DCE5E2] focus-within:border-[#0D4A3E] mb-2">
                    <Calendar className="w-4 h-4 text-[#7D8C87]" />
                    <input
                      type="date"
                      value={moveInDate}
                      onChange={(e) => setMoveInDate(e.target.value)}
                      className="w-full text-[12.5px] text-[#0F1F1C] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`h-8 rounded-lg text-[11px] font-bold transition-colors ${
                          timeSlot === slot
                            ? 'bg-[#E8F3F0] text-[#0D4A3E] ring-1 ring-[#0D4A3E]'
                            : 'bg-[#F3F6F5] text-[#5E6D68]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {error && (
                  <p className="text-[11.5px] font-medium text-[#DC2626]">{error}</p>
                )}

                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileTap={{ scale: 0.97 }}
                  className="w-full h-12 rounded-[15px] bg-[#0D4A3E] text-white text-[13.5px] font-semibold shadow-[0_10px_24px_rgba(13,74,62,0.24)] disabled:opacity-60"
                >
                  {submitting ? 'Confirming...' : 'Confirm Inspection'}
                </motion.button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
