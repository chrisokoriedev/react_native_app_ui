import type { BookingConfirmation, BookingRequest } from '../entities/BookingRequest';
import type { AgentConversation } from '../entities/Message';
import type { NeighborhoodGuide } from '../entities/NeighborhoodGuide';
import type { Property } from '../entities/Property';
import type { EmailAuthInput, UserProfile } from '../entities/UserSession';

export interface PropertyRepository {
  getAll(): Promise<Property[]>;
  getById(id: string): Promise<Property | null>;
  toggleFavorite(id: string): Promise<Property[]>;
  getBookings(): Promise<BookingConfirmation[]>;
  submitBooking(request: BookingRequest): Promise<BookingConfirmation>;
  getNeighborhoodGuides(): Promise<NeighborhoodGuide[]>;
  getConversations(): Promise<AgentConversation[]>;
  markConversationRead(conversationId: string): Promise<AgentConversation[]>;
  sendMessage(conversationId: string, text: string): Promise<AgentConversation[]>;
  getUserSession(): Promise<UserProfile | null>;
  signInWithGoogle(email: string, fullName: string): Promise<UserProfile>;
  signInWithEmail(input: EmailAuthInput): Promise<UserProfile>;
  continueAsGuest(): Promise<UserProfile>;
  logout(): Promise<void>;
}
