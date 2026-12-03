import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { ChevronLeft, Send } from 'lucide-react-native';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Avatar } from '@core/presentation/ui-kit';
import type { AgentConversation } from '../../domain/entities/Message';

interface MessagesScreenProps {
  conversations: readonly AgentConversation[];
  activeConversation: AgentConversation | null;
  onOpenConversation: (conversationId: string) => void;
  onBackToInbox: () => void;
  onSendMessage: (conversationId: string, text: string) => Promise<void>;
  onSelectProperty: (propertyId: string) => void;
}

export function MessagesScreen({
  conversations,
  activeConversation,
  onOpenConversation,
  onBackToInbox,
  onSendMessage,
  onSelectProperty,
}: MessagesScreenProps) {
  const [draft, setDraft] = useState('');
  const scrollRef = useRef<ComponentRef<typeof ScrollView> | null>(null);

  useEffect(() => {
    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 60);
  }, [activeConversation?.id, activeConversation?.messages.length]);

  const handleSend = async () => {
    if (!activeConversation || !draft.trim()) return;
    const text = draft;
    setDraft('');
    await onSendMessage(activeConversation.id, text);
  };

  if (activeConversation) {
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.chatContainer}
      >
        <View style={styles.chatHeader}>
          <Pressable
            onPress={onBackToInbox}
            accessibilityLabel="Back to messages inbox"
            style={styles.backBtn}
          >
            <ChevronLeft size={16} color="#111827" />
          </Pressable>

          <Avatar
            src={activeConversation.agentAvatar}
            alt={activeConversation.agentName}
            size="sm"
            online={activeConversation.online}
          />

          <View style={styles.chatHeaderMeta}>
            <Text style={styles.agentName} numberOfLines={1}>
              {activeConversation.agentName}
            </Text>
            <Pressable onPress={() => onSelectProperty(activeConversation.propertyId)}>
              <Text style={styles.propLink} numberOfLines={1}>
                {activeConversation.propertyTitle}
              </Text>
            </Pressable>
          </View>
        </View>

        <ScrollView
          ref={scrollRef}
          style={styles.feed}
          contentContainerStyle={styles.feedContent}
          showsVerticalScrollIndicator={false}
        >
          {activeConversation.messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <View
                key={msg.id}
                style={[styles.msgCol, isUser ? styles.msgColRight : styles.msgColLeft]}
              >
                <View
                  style={[
                    styles.bubble,
                    isUser ? styles.bubbleUser : styles.bubbleAgent,
                  ]}
                >
                  <Text style={[styles.msgText, isUser && styles.msgTextUser]}>
                    {msg.text}
                  </Text>
                </View>
                <Text style={styles.msgTime}>{msg.timestamp}</Text>
              </View>
            );
          })}
        </ScrollView>

        <View style={styles.composer}>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder={`Message ${activeConversation.agentName}...`}
            placeholderTextColor="#8E9692"
            style={styles.composerInput}
            onSubmitEditing={handleSend}
            returnKeyType="send"
          />
          <Pressable
            onPress={handleSend}
            accessibilityLabel="Send message"
            style={styles.sendBtn}
          >
            <Send size={16} color="#FFFFFF" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    );
  }

  return (
    <View style={styles.inboxWrap}>
      <Text style={styles.inboxHeading}>Messages</Text>

      <View style={styles.inboxList}>
        {conversations.map((conv, idx) => {
          const lastMsg = conv.messages[conv.messages.length - 1];
          return (
            <Pressable
              key={conv.id}
              onPress={() => onOpenConversation(conv.id)}
              style={[styles.convRow, idx > 0 && styles.convBorder]}
            >
              <Avatar
                src={conv.agentAvatar}
                alt={conv.agentName}
                size="lg"
                online={conv.online}
              />

              <View style={styles.convBody}>
                <View style={styles.convTop}>
                  <Text style={styles.convAgent} numberOfLines={1}>
                    {conv.agentName}
                  </Text>
                  <Text style={styles.convTime}>{lastMsg?.timestamp}</Text>
                </View>
                <Text style={styles.convProp} numberOfLines={1}>
                  {conv.propertyTitle}
                </Text>
                <Text style={styles.convLast} numberOfLines={1}>
                  {lastMsg?.text}
                </Text>
              </View>

              {conv.unreadCount > 0 ? (
                <View style={styles.unreadBadge}>
                  <Text style={styles.unreadText}>{conv.unreadCount}</Text>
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
  chatContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F4F6F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatHeaderMeta: {
    flex: 1,
    minWidth: 0,
  },
  agentName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#111827',
  },
  propLink: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#0D4A3E',
    marginTop: 1,
  },
  feed: {
    flex: 1,
    backgroundColor: '#FAFAFB',
  },
  feedContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 10,
  },
  msgCol: {
    maxWidth: '84%',
  },
  msgColRight: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  msgColLeft: {
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
  },
  bubble: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
  },
  bubbleUser: {
    backgroundColor: '#0D4A3E',
    borderBottomRightRadius: 4,
  },
  bubbleAgent: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderBottomLeftRadius: 4,
  },
  msgText: {
    fontSize: 12.5,
    lineHeight: 18,
    color: '#111827',
  },
  msgTextUser: {
    color: '#FFFFFF',
  },
  msgTime: {
    fontSize: 9.5,
    color: '#9CA3AF',
    marginTop: 4,
    paddingHorizontal: 4,
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  composerInput: {
    flex: 1,
    height: 44,
    borderRadius: 16,
    backgroundColor: '#F3F5F4',
    paddingHorizontal: 16,
    fontSize: 12.5,
    color: '#111827',
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: '#0D4A3E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inboxWrap: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
    gap: 10,
  },
  inboxHeading: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  inboxList: {},
  convRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  convBorder: {
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  convBody: {
    flex: 1,
    minWidth: 0,
  },
  convTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  convAgent: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#111827',
  },
  convTime: {
    fontSize: 10.5,
    color: '#9CA3AF',
  },
  convProp: {
    fontSize: 11,
    fontWeight: '500',
    color: '#0D4A3E',
    marginTop: 1,
  },
  convLast: {
    fontSize: 11.5,
    color: '#6B7280',
    marginTop: 2,
  },
  unreadBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#0D4A3E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
