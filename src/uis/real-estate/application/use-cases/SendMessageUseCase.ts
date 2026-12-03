import type { ChatMessage } from '../../domain/entities/Message';
import type { PropertyRepository } from '../../domain/repositories/PropertyRepository';

export class SendMessageUseCase {
  constructor(private readonly repository: PropertyRepository) {}

  async execute(text: string): Promise<ChatMessage[]> {
    const trimmed = text.trim();
    if (!trimmed) {
      throw new Error('Message cannot be empty');
    }
    return this.repository.sendMessage(trimmed);
  }
}
