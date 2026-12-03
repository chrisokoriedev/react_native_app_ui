import { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Avatar } from '@core/presentation/ui-kit';
import type { Agent } from '../../domain/entities/Property';

interface AgentHeaderProps {
  agent: Agent;
  onMessageAgent?: () => void;
}

export function AgentHeader({ agent, onMessageAgent }: AgentHeaderProps) {
  const [toast, setToast] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <View style={styles.agentInfo}>
          <Avatar src={agent.avatarUrl} alt={agent.name} size="md" />
          <View>
            <Text style={styles.name}>{agent.name}</Text>
            <Text style={styles.role}>{agent.role}</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable
            onPress={() => triggerToast(`Calling ${agent.name} (${agent.phone})...`)}
            accessibilityLabel={`Call ${agent.name}`}
            style={styles.iconBtn}
          >
            <Phone size={18} color="#0D4A3E" strokeWidth={1.8} />
          </Pressable>
          <Pressable
            onPress={() => {
              if (onMessageAgent) {
                onMessageAgent();
              } else {
                triggerToast(`Opening chat with ${agent.name}...`);
              }
            }}
            accessibilityLabel={`Message ${agent.name}`}
            style={styles.iconBtn}
          >
            <MessageCircle size={18} color="#0D4A3E" strokeWidth={1.8} />
          </Pressable>
        </View>
      </View>

      {toast ? (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  agentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  role: {
    fontSize: 11,
    fontWeight: '500',
    color: '#6B7280',
    marginTop: 1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EFF5F3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toast: {
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 12,
    backgroundColor: '#0D4A3E',
  },
  toastText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});
