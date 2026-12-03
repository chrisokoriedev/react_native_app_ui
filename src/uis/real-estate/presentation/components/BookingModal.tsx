import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, User } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BottomSheet, Button, Input } from '@core/presentation/ui-kit';
import type {
  BookingConfirmation,
  BookingRequest,
} from '../../domain/entities/BookingRequest';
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

  const handleSubmit = async () => {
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
      {property ? (
        confirmation ? (
          <View style={styles.confirmBox}>
            <View style={styles.confirmIcon}>
              <CheckCircle2 size={28} color="#0D4A3E" />
            </View>
            <Text style={styles.confirmTitle}>
              {confirmation.tourType} with {property.agent.name}
            </Text>
            <Text style={styles.confirmMeta}>
              {confirmation.moveInDate} at {confirmation.timeSlot} · Ref:{' '}
              <Text style={styles.confirmRef}>{confirmation.confirmationId}</Text>
            </Text>
            <Button fullWidth size="md" onPress={handleClose} style={{ marginTop: 18 }}>
              Done
            </Button>
          </View>
        ) : (
          <View style={styles.form}>
            <View style={styles.tourRow}>
              {(['In-Person Inspection', 'Live Video Tour'] as const).map((mode) => {
                const active = tourType === mode;
                return (
                  <Pressable
                    key={mode}
                    onPress={() => setTourType(mode)}
                    style={[styles.tourBtn, active && styles.tourBtnActive]}
                  >
                    <Text
                      style={[styles.tourText, active && styles.tourTextActive]}
                    >
                      {mode}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Input
              label="Full Name"
              leftIcon={<User size={15} color="#9CA3AF" />}
              value={fullName}
              onChangeText={setFullName}
              placeholder="Chidi Okonkwo"
            />

            <Input
              label="Phone or Email"
              value={phoneOrEmail}
              onChangeText={setPhoneOrEmail}
              placeholder="chidi@gmail.com or +234..."
            />

            <Input
              label="Preferred Date (YYYY-MM-DD)"
              leftIcon={<Calendar size={15} color="#9CA3AF" />}
              value={moveInDate}
              onChangeText={setMoveInDate}
              placeholder="2026-12-15"
            />

            <View style={styles.slotsRow}>
              {TIME_SLOTS.map((slot) => {
                const active = timeSlot === slot;
                return (
                  <Pressable
                    key={slot}
                    onPress={() => setTimeSlot(slot)}
                    style={[styles.slotBtn, active && styles.slotBtnActive]}
                  >
                    <Text style={[styles.slotText, active && styles.slotTextActive]}>
                      {slot}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <Button fullWidth disabled={submitting} onPress={handleSubmit}>
              {submitting ? 'Confirming...' : 'Confirm Booking'}
            </Button>
          </View>
        )
      ) : null}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  confirmBox: {
    alignItems: 'center',
    paddingVertical: 14,
  },
  confirmIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#EFF5F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  confirmTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
  },
  confirmMeta: {
    fontSize: 11.5,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },
  confirmRef: {
    fontWeight: '700',
    color: '#0D4A3E',
  },
  form: {
    gap: 12,
  },
  tourRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tourBtn: {
    flex: 1,
    height: 36,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8E5',
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tourBtnActive: {
    backgroundColor: '#0D4A3E',
    borderColor: '#0D4A3E',
  },
  tourText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#374151',
  },
  tourTextActive: {
    color: '#FFFFFF',
  },
  slotsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  slotBtn: {
    flex: 1,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#F4F6F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotBtnActive: {
    backgroundColor: '#EFF5F3',
    borderWidth: 1,
    borderColor: '#0D4A3E',
  },
  slotText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6B7280',
  },
  slotTextActive: {
    color: '#0D4A3E',
  },
  errorText: {
    fontSize: 11.5,
    fontWeight: '500',
    color: '#DC2626',
  },
});
