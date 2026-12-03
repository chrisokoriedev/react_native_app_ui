import { Compass, Heart, Home, MessageCircle } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { NavTab } from '../../application/hooks/useRealEstateApp';

interface BottomNavDockProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  favoritesCount?: number;
  unreadMessages?: number;
}

const ITEMS = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'explore', icon: Compass, label: 'Explore' },
  { id: 'favorite', icon: Heart, label: 'Saved' },
  { id: 'messages', icon: MessageCircle, label: 'Messages' },
] as const;

export function BottomNavDock({
  activeTab,
  onSelectTab,
  favoritesCount = 0,
  unreadMessages = 0,
}: BottomNavDockProps) {
  return (
    <View style={styles.outer}>
      <View style={styles.dock}>
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const badge =
            item.id === 'favorite'
              ? favoritesCount
              : item.id === 'messages'
                ? unreadMessages
                : 0;

          return (
            <Pressable
              key={item.id}
              onPress={() => onSelectTab(item.id)}
              accessibilityLabel={item.label}
              style={styles.tabBtn}
            >
              {isActive ? <View style={styles.activeDot} /> : null}
              <Icon
                size={20}
                color={isActive ? '#0D4A3E' : '#9CA3AF'}
                fill={item.id === 'favorite' && isActive ? '#0D4A3E' : 'transparent'}
                strokeWidth={isActive ? 2.1 : 1.7}
              />
              {badge > 0 ? (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{badge > 9 ? '9+' : badge}</Text>
                </View>
              ) : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    paddingTop: 6,
    backgroundColor: 'transparent',
  },
  dock: {
    height: 60,
    borderRadius: 99,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEF1F0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 14,
    shadowColor: '#111827',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
  },
  tabBtn: {
    width: 48,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  activeDot: {
    position: 'absolute',
    top: 3,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#0D4A3E',
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 6,
    minWidth: 15,
    height: 15,
    paddingHorizontal: 3,
    borderRadius: 8,
    backgroundColor: '#0D4A3E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
