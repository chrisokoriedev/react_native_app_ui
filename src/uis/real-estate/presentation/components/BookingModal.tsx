import { useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, User, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { BookingConfirmation, BookingRequest } from '../../domain/entities/BookingRequest';
import type { Property } from '../../domain/entities/Property';
import { formatINRSpaced } from '../../domain/value-objects/PropertyCategory';
import { bottomSheet, sheetBackdrop } from '@core/presentation/animations/motionPresets';

interface BookingModalProps {
  isOpen: boolean;
  property: Property | null;
  onClose: () => void;
  onSubmit: (request: BookingRequest) => Promise<BookingConfirmation>;
}

export function BookingModal({
  isOpen,
  property,
  onClose,
  onSubmit,
}: BookingModalProps) {
  const [fullName, setFullName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [moveInDate, setMoveInDate] = useState('2026-12-15');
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
            className="w-full rounded-t-[28px] bg-white px-5 pt-4 pb-6 shadow-2xl"
          >
            <div className="w-10 h-1 rounded-full bg-gray-200 mx-auto mb-3" />

            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-[16px] font-bold text-[#141821]">
                  {confirmation ? 'Booking Confirmed' : `Book ${property.title}`}
                </h3>
                <p className="text-[11.5px] font-medium text-[#6B7280]">
                  {formatINRSpaced(property.price, property.pricePeriod)} · {property.cityState}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close booking sheet"
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[#141821]"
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
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <p className="text-[13.5px] font-bold text-[#141821]">
                  Tour scheduled with {property.agent.name}
                </p>
                <p className="text-[11.5px] text-[#6B7280] mt-1">
                  Reference ID: <span className="font-bold text-[#141821]">{confirmation.confirmationId}</span>
                </p>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={handleClose}
                  className="mt-5 w-full h-11 rounded-[14px] bg-[#141821] text-white text-[13px] font-semibold"
                >
                  Done
                </motion.button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#374151] mb-1">
                    Full Name
                  </label>
                  <div className="flex items-center gap-2 h-10 px-3 rounded-xl border border-gray-200 focus-within:border-[#141821]">
                    <User className="w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Aarav Sharma"
                      className="w-full text-[12.5px] text-[#141821] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#374151] mb-1">
                    Phone or Email
                  </label>
                  <input
                    type="text"
                    value={phoneOrEmail}
                    onChange={(e) => setPhoneOrEmail(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full h-10 px-3 rounded-xl border border-gray-200 text-[12.5px] text-[#141821] focus:border-[#141821] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#374151] mb-1">
                    Preferred Visit Date
                  </label>
                  <div className="flex items-center gap-2 h-10 px-3 rounded-xl border border-gray-200 focus-within:border-[#141821]">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <input
                      type="date"
                      value={moveInDate}
                      onChange={(e) => setMoveInDate(e.target.value)}
                      className="w-full text-[12.5px] text-[#141821] focus:outline-none"
                    />
                  </div>
                </div>

                {error && (
                  <p className="text-[11.5px] font-medium text-[#EF4444]">{error}</p>
                )}

                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileTap={{ scale: 0.97 }}
                  className="w-full h-12 rounded-[15px] bg-[#141821] text-white text-[13.5px] font-semibold shadow-lg disabled:opacity-60"
                >
                  {submitting ? 'Confirming...' : 'Confirm Booking'}
                </motion.button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
