import type { BookingConfirmation, BookingRequest } from '../entities/BookingRequest';
import type { AgentConversation, ChatMessage } from '../entities/Message';
import type { Property } from '../entities/Property';

export interface PropertyRepository {
  getAll(): Promise<Property[]>;
  getById(id: string): Promise<Property | null>;
  toggleFavorite(id: string): Promise<Property[]>;
  submitBooking(request: BookingRequest): Promise<BookingConfirmation>;
  getConversation(): Promise<AgentConversation>;
  sendMessage(text: string): Promise<ChatMessage[]>;
}
