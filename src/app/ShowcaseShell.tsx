import { useState } from 'react';
import { ChevronDown, Layers } from 'lucide-react-native';
import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { UI_REGISTRY, getUiModuleById } from '@uis/registry';

export function ShowcaseShell() {
  const [selectedUiId, setSelectedUiId] = useState<string>(UI_REGISTRY[0].id);
  const [switcherOpen, setSwitcherOpen] = useState(false);

  const { width } = useWindowDimensions();
  const isDesktopWeb = Platform.OS === 'web' && width >= 640;

  const activeUi = getUiModuleById(selectedUiId);
  const ActiveComponent = activeUi.Component;

  return (
    <View style={[styles.root, isDesktopWeb && styles.desktopBg]}>
      {isDesktopWeb ? (
        <View style={styles.desktopSwitcherWrap}>
          <Pressable
            onPress={() => setSwitcherOpen((prev) => !prev)}
            style={styles.switcherBtn}
          >
            <View style={styles.switcherBadge}>
              <Layers size={12} color="#FFFFFF" />
            </View>
            <Text style={styles.switcherTitle}>{activeUi.title}</Text>
            <View style={styles.countPill}>
              <Text style={styles.countText}>{UI_REGISTRY.length}</Text>
            </View>
            <ChevronDown size={14} color="#6B7280" />
          </Pressable>
        </View>
      ) : (
        <SafeAreaView edges={['top']} style={styles.nativeBarSafe}>
          <View style={styles.nativeBar}>
            {UI_REGISTRY.map((ui) => {
              const active = ui.id === activeUi.id;
              return (
                <Pressable
                  key={ui.id}
                  onPress={() => setSelectedUiId(ui.id)}
                  style={[styles.nativeTab, active && styles.nativeTabActive]}
                >
                  <Text
                    style={[styles.nativeTabText, active && styles.nativeTabTextActive]}
                    numberOfLines={1}
                  >
                    {ui.title.split(' ')[0]}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </SafeAreaView>
      )}

      <View style={styles.activeWrap}>
        <ActiveComponent />
      </View>

      <Modal
        visible={switcherOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setSwitcherOpen(false)}
      >
        <Pressable
          style={styles.menuBackdrop}
          onPress={() => setSwitcherOpen(false)}
        >
          <View style={styles.menuCard}>
            <Text style={styles.menuHeading}>
              REPO UIS ({UI_REGISTRY.length})
            </Text>
            {UI_REGISTRY.map((ui, index) => {
              const active = ui.id === activeUi.id;
              return (
                <Pressable
                  key={ui.id}
                  onPress={() => {
                    setSelectedUiId(ui.id);
                    setSwitcherOpen(false);
                  }}
                  style={[styles.menuItem, active && styles.menuItemActive]}
                >
                  <Text style={[styles.menuTitle, active && styles.menuTitleActive]}>
                    {String(index + 1).padStart(2, '0')} · {ui.title}
                  </Text>
                  <Text style={[styles.menuSub, active && styles.menuSubActive]}>
                    {ui.subtitle}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    width: '100%',
    backgroundColor: '#FFFFFF',
  },
  desktopBg: {
    backgroundColor: '#E6E9EE',
  },
  activeWrap: {
    flex: 1,
    width: '100%',
  },
  desktopSwitcherWrap: {
    position: 'absolute',
    top: 16,
    left: 20,
    zIndex: 30,
  },
  switcherBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.92)',
    shadowColor: '#141821',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  switcherBadge: {
    width: 22,
    height: 22,
    borderRadius: 7,
    backgroundColor: '#0D4A3E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  switcherTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#141821',
  },
  countPill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: '#EFF5F3',
  },
  countText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#0D4A3E',
  },
  nativeBarSafe: {
    backgroundColor: '#F4F6F5',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  nativeBar: {
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  nativeTab: {
    flex: 1,
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 10,
    alignItems: 'center',
  },
  nativeTabActive: {
    backgroundColor: '#0D4A3E',
  },
  nativeTabText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#4B5563',
  },
  nativeTabTextActive: {
    color: '#FFFFFF',
  },
  menuBackdrop: {
    flex: 1,
    paddingTop: 58,
    paddingLeft: 20,
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
  menuCard: {
    width: 268,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    padding: 8,
    shadowColor: '#141821',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.16,
    shadowRadius: 28,
    elevation: 12,
  },
  menuHeading: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
    color: '#6B7280',
  },
  menuItem: {
    paddingHorizontal: 10,
    paddingVertical: 9,
    borderRadius: 12,
  },
  menuItemActive: {
    backgroundColor: '#0D4A3E',
  },
  menuTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#141821',
  },
  menuTitleActive: {
    color: '#FFFFFF',
  },
  menuSub: {
    fontSize: 10.5,
    color: '#6B7280',
    marginTop: 2,
  },
  menuSubActive: {
    color: 'rgba(255,255,255,0.78)',
  },
});
