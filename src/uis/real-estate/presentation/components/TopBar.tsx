import { useState } from 'react';
import { Bell, Menu } from 'lucide-react-native';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

interface TopBarProps {
  onMenuClick?: () => void;
}

export function TopBar({ onMenuClick }: TopBarProps) {
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <View style={styles.container}>
      <Pressable
        onPress={onMenuClick}
        accessibilityLabel="Open menu"
        style={styles.iconBtn}
      >
        <Menu size={20} color="#111827" strokeWidth={1.8} />
      </Pressable>

      <Pressable
        onPress={() => setNotifOpen((prev) => !prev)}
        accessibilityLabel="Notifications"
        style={styles.iconBtn}
      >
        <Bell size={20} color="#111827" strokeWidth={1.8} />
        <View style={styles.dot} />
      </Pressable>

      <Modal
        visible={notifOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setNotifOpen(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setNotifOpen(false)}>
          <View style={styles.popover}>
            <View style={styles.popoverHeader}>
              <Text style={styles.popoverTitle}>Latest Update</Text>
              <Text style={styles.popoverTime}>2m ago</Text>
            </View>
            <Text style={styles.popoverBody}>
              Parkview Villa in Ikoyi is open for viewing this week at ₦450,000/Mo.
            </Text>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 6,
  },
  iconBtn: {
    padding: 6,
    position: 'relative',
  },
  dot: {
    position: 'absolute',
    top: 7,
    right: 7,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#EF4444',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.12)',
    alignItems: 'flex-end',
    paddingTop: 58,
    paddingRight: 20,
  },
  popover: {
    width: 248,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.14,
    shadowRadius: 24,
    elevation: 10,
  },
  popoverHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  popoverTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#111827',
  },
  popoverTime: {
    fontSize: 10,
    fontWeight: '600',
    color: '#0D4A3E',
  },
  popoverBody: {
    fontSize: 11.5,
    lineHeight: 17,
    color: '#6B7280',
  },
});
