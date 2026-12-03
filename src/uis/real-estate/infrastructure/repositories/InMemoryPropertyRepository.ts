import type { BookingConfirmation, BookingRequest } from '../../domain/entities/BookingRequest';
import type { AgentConversation, ChatMessage } from '../../domain/entities/Message';
import type { Property } from '../../domain/entities/Property';
import type { PropertyRepository } from '../../domain/repositories/PropertyRepository';
import { INITIAL_PROPERTIES } from '../data/mockRealEstateData';

const FAVORITES_STORAGE_KEY = 'real_estate_ui_favorites_v1';

export class InMemoryPropertyRepository implements PropertyRepository {
  private properties: Property[];
  private messages: ChatMessage[] = [
    {
      id: 'msg-1',
      sender: 'agent',
      text: 'Hi! Classical House in Chandigarh is available for a private viewing tomorrow at 11:00 AM.',
      timestamp: '10:24 AM',
    },
    {
      id: 'msg-2',
      sender: 'agent',
      text: 'Let me know if you want me to reserve a slot or share the floor plan.',
      timestamp: '10:25 AM',
    },
  ];

  constructor(seed: readonly Property[] = INITIAL_PROPERTIES) {
    const savedFavoriteIds = this.loadFavoriteIds();
    this.properties = seed.map((item) => ({
      ...item,
      isFavorite: savedFavoriteIds.has(item.id) ? true : item.isFavorite,
    }));
  }

  private loadFavoriteIds(): Set<string> {
    if (typeof window === 'undefined') return new Set();
    try {
      const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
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
    if (typeof window === 'undefined') return;
    try {
      const ids = this.properties.filter((p) => p.isFavorite).map((p) => p.id);
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // Ignore storage errors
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

  async submitBooking(request: BookingRequest): Promise<BookingConfirmation> {
    const property = this.properties.find((item) => item.id === request.propertyId);
    const confirmationId = `BK-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    return {
      confirmationId,
      propertyId: request.propertyId,
      propertyTitle: property?.title ?? 'Selected Property',
      createdAt: new Date().toISOString(),
    };
  }

  async getConversation(): Promise<AgentConversation> {
    return {
      agentId: 'agent-aman',
      agentName: 'Aman Dhingra',
      agentRole: 'Real Estate Agent',
      agentAvatar: '/images/avatar-agent.jpg',
      propertyTitle: 'Classical House',
      messages: [...this.messages],
    };
  }

  async sendMessage(text: string): Promise<ChatMessage[]> {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    this.messages = [
      ...this.messages,
      {
        id: `msg-${Date.now()}`,
        sender: 'user',
        text,
        timestamp: now,
      },
    ];
    return [...this.messages];
  }
}
