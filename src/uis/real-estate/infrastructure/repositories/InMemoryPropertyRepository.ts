import { safeStorage } from '@core/infrastructure/safeStorage';
import type { BookingConfirmation, BookingRequest } from '../../domain/entities/BookingRequest';
import type { AgentConversation, ChatMessage } from '../../domain/entities/Message';
import type { NeighborhoodGuide } from '../../domain/entities/NeighborhoodGuide';
import type { Property } from '../../domain/entities/Property';
import type { EmailAuthInput, UserProfile } from '../../domain/entities/UserSession';
import type { PropertyRepository } from '../../domain/repositories/PropertyRepository';
import {
  INITIAL_CONVERSATIONS,
  INITIAL_PROPERTIES,
  NEIGHBORHOOD_GUIDES,
} from '../data/mockRealEstateData';

const FAVORITES_STORAGE_KEY = 'naira_real_estate_favorites_v2';
const BOOKINGS_STORAGE_KEY = 'naira_real_estate_bookings_v2';
const SESSION_STORAGE_KEY = 'naira_real_estate_session_v3';

export class InMemoryPropertyRepository implements PropertyRepository {
  private properties: Property[];
  private bookings: BookingConfirmation[];
  private conversations: AgentConversation[];
  private userSession: UserProfile | null;

  constructor(seed: readonly Property[] = INITIAL_PROPERTIES) {
    const savedFavoriteIds = this.loadFavoriteIds();
    this.properties = seed.map((item) => ({
      ...item,
      isFavorite: savedFavoriteIds.has(item.id) ? true : item.isFavorite,
    }));
    this.bookings = this.loadBookings();
    this.conversations = [...INITIAL_CONVERSATIONS];
    this.userSession = this.loadSession();
  }

  private loadFavoriteIds(): Set<string> {
    try {
      const raw = safeStorage.getItem(FAVORITES_STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? new Set(parsed.filter((v): v is string => typeof v === 'string'))
        : new Set();
    } catch {
      return new Set();
    }
  }

  private persistFavoriteIds(): void {
    const ids = this.properties.filter((p) => p.isFavorite).map((p) => p.id);
    safeStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
  }

  private loadBookings(): BookingConfirmation[] {
    try {
      const raw = safeStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private persistBookings(): void {
    safeStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(this.bookings));
  }

  private loadSession(): UserProfile | null {
    try {
      const raw = safeStorage.getItem(SESSION_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as UserProfile;
    } catch {
      return null;
    }
  }

  private persistSession(session: UserProfile | null): void {
    if (session) {
      safeStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    } else {
      safeStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }

  async getAll(): Promise<Property[]> {
    return [...this.properties];
  }

  async getById(id: string): Promise<Property | null> {
    return this.properties.find((item) => item.id === id) ?? null;
  }

  async toggleFavorite(id: string): Promise<Property[]> {
    this.properties = this.properties.map((item) =>
      item.id === id ? { ...item, isFavorite: !item.isFavorite } : item,
    );
    this.persistFavoriteIds();
    return [...this.properties];
  }

  async getBookings(): Promise<BookingConfirmation[]> {
    return [...this.bookings];
  }

  async submitBooking(request: BookingRequest): Promise<BookingConfirmation> {
    const property = this.properties.find((item) => item.id === request.propertyId);
    const confirmation: BookingConfirmation = {
      confirmationId: `NG-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      propertyId: request.propertyId,
      propertyTitle: property?.title ?? 'Selected Property',
      moveInDate: request.moveInDate,
      tourType: request.tourType,
      timeSlot: request.timeSlot,
      createdAt: new Date().toISOString(),
    };
    this.bookings = [confirmation, ...this.bookings];
    this.persistBookings();
    return confirmation;
  }

  async getNeighborhoodGuides(): Promise<NeighborhoodGuide[]> {
    return [...NEIGHBORHOOD_GUIDES];
  }

  async getConversations(): Promise<AgentConversation[]> {
    return [...this.conversations];
  }

  async markConversationRead(conversationId: string): Promise<AgentConversation[]> {
    this.conversations = this.conversations.map((conv) =>
      conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv,
    );
    return [...this.conversations];
  }

  async sendMessage(conversationId: string, text: string): Promise<AgentConversation[]> {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: now,
    };

    this.conversations = this.conversations.map((conv) =>
      conv.id === conversationId
        ? { ...conv, unreadCount: 0, messages: [...conv.messages, newMsg] }
        : conv,
    );
    return [...this.conversations];
  }

  async getUserSession(): Promise<UserProfile | null> {
    return this.userSession;
  }

  async signInWithGoogle(email: string, fullName: string): Promise<UserProfile> {
    const profile: UserProfile = {
      id: 'user-google-1',
      fullName,
      email,
      avatarUrl: '/images/avatar-user.jpg',
      authProvider: 'google',
      isGuest: false,
    };
    this.userSession = profile;
    this.persistSession(profile);
    return profile;
  }

  async signInWithEmail(input: EmailAuthInput): Promise<UserProfile> {
    const email = input.email.trim();
    const derivedName =
      input.fullName?.trim() ||
      email
        .split('@')[0]
        .replace(/[._-]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());

    const profile: UserProfile = {
      id: `user-email-${Date.now()}`,
      fullName: derivedName,
      email,
      avatarUrl: '/images/avatar-user.jpg',
      authProvider: 'email',
      isGuest: false,
    };
    this.userSession = profile;
    this.persistSession(profile);
    return profile;
  }

  async continueAsGuest(): Promise<UserProfile> {
    const profile: UserProfile = {
      id: 'guest',
      fullName: 'Guest',
      email: 'guest@haven.ng',
      avatarUrl: '/images/avatar-user.jpg',
      authProvider: 'guest',
      isGuest: true,
    };
    this.userSession = profile;
    this.persistSession(profile);
    return profile;
  }

  async logout(): Promise<void> {
    this.userSession = null;
    this.persistSession(null);
  }
}
