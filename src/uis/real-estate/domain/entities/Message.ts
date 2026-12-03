export interface ChatMessage {
  readonly id: string;
  readonly sender: 'agent' | 'user';
  readonly text: string;
  readonly timestamp: string;
}

export interface AgentConversation {
  readonly id: string;
  readonly agentId: string;
  readonly agentName: string;
  readonly agentRole: string;
  readonly agentAvatar: string;
  readonly propertyId: string;
  readonly propertyTitle: string;
  readonly online: boolean;
  readonly unreadCount: number;
  readonly messages: readonly ChatMessage[];
}
