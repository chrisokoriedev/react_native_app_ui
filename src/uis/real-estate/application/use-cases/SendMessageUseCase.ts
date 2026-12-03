import type { AgentConversation } from '../../domain/entities/Message';
import type { PropertyRepository } from '../../domain/repositories/PropertyRepository';

export class SendMessageUseCase {
  constructor(private readonly repository: PropertyRepository) {}

  async execute(conversationId: string, text: string): Promise<AgentConversation[]> {
    const trimmed = text.trim();
    if (!trimmed) {
      throw new Error('Message cannot be empty');
    }
    return this.repository.sendMessage(conversationId, trimmed);
  }
}
