export interface ChatMessage {
  readonly id: string;
  readonly sender: 'agent' | 'user';
  readonly text: string;
  readonly timestamp: string;
}

export interface AgentConversation {
  readonly agentId: string;
  readonly agentName: string;
  readonly agentRole: string;
  readonly agentAvatar: string;
  readonly propertyTitle: string;
  readonly messages: readonly ChatMessage[];
}
