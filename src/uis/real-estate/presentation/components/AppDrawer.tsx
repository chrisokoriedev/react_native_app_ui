import {
  Compass,
  Heart,
  Home,
  LogOut,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react-native';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Avatar } from '@core/presentation/ui-kit';
import type { NavTab } from '../../application/hooks/useRealEstateApp';
import type { BookingConfirmation } from '../../domain/entities/BookingRequest';
import type { UserProfile } from '../../domain/entities/UserSession';

interface AppDrawerProps {
  isOpen: boolean;
  userSession: UserProfile | null;
  activeTab: NavTab;
  favoritesCount: number;
  bookings: readonly BookingConfirmation[];
  onSelectTab: (tab: NavTab) => void;
  onReplayIntro: () => void;
  onLogout: () => void;
  onClose: () => void;
}

export function AppDrawer({
  isOpen,
  userSession,
  activeTab,
  favoritesCount,
  bookings,
  onSelectTab,
  onReplayIntro,
  onLogout,
  onClose,
}: AppDrawerProps) {
  const navItems: { id: NavTab; label: string; icon: typeof Home; badge?: number }[] = [
    { id: 'home', label: 'Discover Homes', icon: Home },
    { id: 'explore', label: 'Explore Nigeria', icon: Compass },
    { id: 'favorite', label: 'Saved Homes', icon: Heart, badge: favoritesCount },
    { id: 'messages', label: 'Agent Messages', icon: MessageCircle },
  ];

  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.root}>
        <Pressable style={styles.backdrop} onPress={onClose} />

        <View style={styles.drawer}>
          <View style={styles.topRow}>
            <View style={styles.brandRow}>
              <View style={styles.brandBadge}>
                <Text style={styles.brandBadgeText}>₦</Text>
              </View>
              <Text style={styles.brandTitle}>HavenNG</Text>
            </View>
            <Pressable onPress={onClose} style={styles.closeBtn}>
              <X size={16} color="#111827" />
            </Pressable>
          </View>

          <View style={styles.profileCard}>
            <Avatar
              src={userSession?.avatarUrl ?? '/images/avatar-user.jpg'}
              alt={userSession?.fullName ?? 'Guest'}
              size="md"
            />
            <View style={styles.profileText}>
              <Text style={styles.profileName} numberOfLines={1}>
                {userSession?.fullName ?? 'Guest'}
              </Text>
              <Text style={styles.profileEmail} numberOfLines={1}>
                {userSession?.isGuest ? 'Browsing as guest' : userSession?.email}
              </Text>
            </View>
          </View>

          <ScrollView style={styles.navList} showsVerticalScrollIndicator={false}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <Pressable
                  key={item.id}
                  onPress={() => {
                    onSelectTab(item.id);
                    onClose();
                  }}
                  style={[styles.navItem, active && styles.navItemActive]}
                >
                  <Icon
                    size={16}
                    color={active ? '#FFFFFF' : '#4B5563'}
                    strokeWidth={2}
                  />
                  <Text style={[styles.navLabel, active && styles.navLabelActive]}>
                    {item.label}
                  </Text>
                  {item.badge && item.badge > 0 ? (
                    <View style={[styles.badge, active && styles.badgeActive]}>
                      <Text
                        style={[styles.badgeText, active && styles.badgeTextActive]}
                      >
                        {item.badge}
                      </Text>
                    </View>
                  ) : null}
                </Pressable>
              );
            })}

            {bookings.length > 0 ? (
              <View style={styles.bookingsBox}>
                <Text style={styles.bookingsHeading}>Scheduled Viewings</Text>
                {bookings.slice(0, 2).map((b) => (
                  <View key={b.confirmationId} style={styles.bookingCard}>
                    <Text style={styles.bookingTitle} numberOfLines={1}>
                      {b.propertyTitle}
                    </Text>
                    <Text style={styles.bookingMeta}>
                      {b.moveInDate} · {b.timeSlot}
                    </Text>
                  </View>
                ))}
              </View>
            ) : null}
          </ScrollView>

          <View style={styles.footer}>
            <Pressable
              onPress={() => {
                onClose();
                onReplayIntro();
              }}
              style={styles.footerBtn}
            >
              <Sparkles size={15} color="#0D4A3E" />
              <Text style={styles.footerText}>Replay Welcome</Text>
            </Pressable>

            <Pressable
              onPress={() => {
                onClose();
                onLogout();
              }}
              style={styles.footerBtn}
            >
              <LogOut size={15} color="#DC2626" />
              <Text style={[styles.footerText, styles.logoutText]}>
                {userSession?.isGuest ? 'Sign in' : 'Sign out'}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    flexDirection: 'row',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  drawer: {
    width: '78%',
    maxWidth: 300,
    height: '100%',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingTop: 48,
    paddingBottom: 24,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 8, height: 0 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
    elevation: 16,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandBadge: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: '#0D4A3E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandBadgeText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  brandTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 16,
    backgroundColor: '#F6F9F8',
    borderWidth: 1,
    borderColor: '#E6EEEC',
    marginBottom: 16,
  },
  profileText: {
    flex: 1,
    minWidth: 0,
  },
  profileName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#111827',
  },
  profileEmail: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 1,
  },
  navList: {
    flex: 1,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderRadius: 13,
    marginBottom: 4,
  },
  navItemActive: {
    backgroundColor: '#0D4A3E',
  },
  navLabel: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  navLabelActive: {
    color: '#FFFFFF',
  },
  badge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 99,
    backgroundColor: '#EFF5F3',
  },
  badgeActive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  badgeText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#0D4A3E',
  },
  badgeTextActive: {
    color: '#FFFFFF',
  },
  bookingsBox: {
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    gap: 8,
  },
  bookingsHeading: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    color: '#6B7280',
  },
  bookingCard: {
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#EEF1F0',
  },
  bookingTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#111827',
  },
  bookingMeta: {
    fontSize: 10.5,
    color: '#6B7280',
    marginTop: 2,
  },
  footer: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    gap: 4,
  },
  footerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 12,
  },
  footerText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0D4A3E',
  },
  logoutText: {
    color: '#DC2626',
  },
});
