import { useCallback, useEffect, useMemo, useState } from 'react';
import type { BookingConfirmation, BookingRequest } from '../../domain/entities/BookingRequest';
import type { AgentConversation } from '../../domain/entities/Message';
import type { NeighborhoodGuide } from '../../domain/entities/NeighborhoodGuide';
import type { Property } from '../../domain/entities/Property';
import type { EmailAuthInput, UserProfile } from '../../domain/entities/UserSession';
import type {
  ListingConcept,
  NigerianCity,
  PropertyCategory,
} from '../../domain/value-objects/PropertyCategory';
import { InMemoryPropertyRepository } from '../../infrastructure/repositories/InMemoryPropertyRepository';
import { AuthUseCase } from '../use-cases/AuthUseCase';
import {
  FilterPropertiesUseCase,
  type PropertyFilterCriteria,
} from '../use-cases/FilterPropertiesUseCase';
import { GetNeighborhoodGuidesUseCase } from '../use-cases/GetNeighborhoodGuidesUseCase';
import { GetPropertiesUseCase } from '../use-cases/GetPropertiesUseCase';
import { SendMessageUseCase } from '../use-cases/SendMessageUseCase';
import { SubmitBookingUseCase } from '../use-cases/SubmitBookingUseCase';
import { ToggleFavoriteUseCase } from '../use-cases/ToggleFavoriteUseCase';

export type NavTab = 'home' | 'explore' | 'favorite' | 'messages';
export type AppStage = 'intro' | 'auth' | 'main';

export function useRealEstateApp() {
  const services = useMemo(() => {
    const repository = new InMemoryPropertyRepository();
    return {
      repository,
      getProperties: new GetPropertiesUseCase(repository),
      filterProperties: new FilterPropertiesUseCase(),
      toggleFavorite: new ToggleFavoriteUseCase(repository),
      submitBooking: new SubmitBookingUseCase(repository),
      sendMessage: new SendMessageUseCase(repository),
      getNeighborhoodGuides: new GetNeighborhoodGuidesUseCase(repository),
      auth: new AuthUseCase(repository),
    };
  }, []);

  const [appStage, setAppStage] = useState<AppStage>('intro');
  const [userSession, setUserSession] = useState<UserProfile | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [neighborhoodGuides, setNeighborhoodGuides] = useState<NeighborhoodGuide[]>([]);
  const [conversations, setConversations] = useState<AgentConversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [bookings, setBookings] = useState<BookingConfirmation[]>([]);

  const [selectedCategory, setSelectedCategory] = useState<PropertyCategory | 'All'>('House');
  const [selectedListingType, setSelectedListingType] = useState<ListingConcept>('All');
  const [selectedCity, setSelectedCity] = useState<NigerianCity>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxMonthlyRent, setMaxMonthlyRent] = useState<number | null>(null);
  const [minBedrooms, setMinBedrooms] = useState<number | null>(null);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('parkview-terraces');
  const [detailOpen, setDetailOpen] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([
      services.getProperties.execute(),
      services.getNeighborhoodGuides.execute(),
      services.repository.getConversations(),
      services.repository.getBookings(),
      services.auth.getSession(),
    ]).then(([items, guides, convs, savedBookings, session]) => {
      if (!active) return;
      setProperties(items);
      setNeighborhoodGuides(guides);
      setConversations(convs);
      setBookings(savedBookings);
      if (session) {
        setUserSession(session);
        setAppStage('main');
      }
    });
    return () => {
      active = false;
    };
  }, [services]);

  const filterCriteria: PropertyFilterCriteria = useMemo(
    () => ({
      category: selectedCategory,
      listingType: selectedListingType,
      city: selectedCity,
      query: searchQuery,
      maxMonthlyRent,
      minBedrooms,
      verifiedOnly,
    }),
    [selectedCategory, selectedListingType, selectedCity, searchQuery, maxMonthlyRent, minBedrooms, verifiedOnly],
  );

  const filteredProperties = useMemo(
    () => services.filterProperties.execute(properties, filterCriteria),
    [services, properties, filterCriteria],
  );

  const featuredProperties = useMemo(() => {
    const featured = filteredProperties.filter((p) => p.isFeatured);
    return featured.length > 0 ? featured : filteredProperties;
  }, [filteredProperties]);

  const nearbyProperties = useMemo(() => {
    const nearby = properties.filter(
      (p) => p.isNearby && (selectedCity === 'All' || p.cityKey === selectedCity),
    );
    if (!searchQuery.trim()) return nearby.length > 0 ? nearby : properties.filter((p) => p.isNearby);
    const q = searchQuery.trim().toLowerCase();
    return nearby.filter((p) =>
      `${p.title} ${p.neighborhood} ${p.cityState}`.toLowerCase().includes(q),
    );
  }, [properties, selectedCity, searchQuery]);

  const favoriteProperties = useMemo(
    () => properties.filter((p) => p.isFavorite),
    [properties],
  );

  const selectedProperty = useMemo(
    () =>
      properties.find((p) => p.id === selectedPropertyId) ??
      properties[0] ??
      null,
    [properties, selectedPropertyId],
  );

  const totalUnreadMessages = useMemo(
    () => conversations.reduce((sum, conv) => sum + conv.unreadCount, 0),
    [conversations],
  );

  const activeConversation = useMemo(
    () => conversations.find((c) => c.id === activeConversationId) ?? null,
    [conversations, activeConversationId],
  );

  const toggleFavorite = useCallback(
    async (propertyId: string) => {
      const updated = await services.toggleFavorite.execute(propertyId);
      setProperties(updated);
    },
    [services],
  );

  const openPropertyDetail = useCallback((propertyId: string) => {
    setSelectedPropertyId(propertyId);
    setDetailOpen(true);
  }, []);

  const closePropertyDetail = useCallback(() => {
    setDetailOpen(false);
  }, []);

  const submitBooking = useCallback(
    async (request: BookingRequest): Promise<BookingConfirmation> => {
      const confirmation = await services.submitBooking.execute(request);
      const allBookings = await services.repository.getBookings();
      setBookings(allBookings);
      return confirmation;
    },
    [services],
  );

  const openConversation = useCallback(
    async (conversationId: string) => {
      setActiveConversationId(conversationId);
      const updated = await services.repository.markConversationRead(conversationId);
      setConversations(updated);
    },
    [services],
  );

  const openConversationForAgent = useCallback(
    async (agentId: string) => {
      const match = conversations.find((c) => c.agentId === agentId) ?? conversations[0];
      if (match) {
        await openConversation(match.id);
      }
      setDetailOpen(false);
      setActiveTab('messages');
    },
    [conversations, openConversation],
  );

  const sendMessage = useCallback(
    async (conversationId: string, text: string) => {
      const updated = await services.sendMessage.execute(conversationId, text);
      setConversations(updated);
    },
    [services],
  );

  const requestEmailCode = useCallback(
    (email: string) => services.auth.requestEmailCode(email),
    [services],
  );

  const signInWithEmail = useCallback(
    async (input: EmailAuthInput) => {
      const session = await services.auth.signInWithEmail(input);
      setUserSession(session);
      setAppStage('main');
      return session;
    },
    [services],
  );

  const signInWithGoogle = useCallback(
    async (email: string, fullName: string) => {
      const session = await services.auth.signInWithGoogle(email, fullName);
      setUserSession(session);
      setAppStage('main');
      return session;
    },
    [services],
  );

  const continueAsGuest = useCallback(async () => {
    const session = await services.auth.continueAsGuest();
    setUserSession(session);
    setAppStage('main');
    return session;
  }, [services]);

  const logout = useCallback(async () => {
    await services.auth.logout();
    setUserSession(null);
    setDetailOpen(false);
    setAppStage('auth');
  }, [services]);

  const clearAdvancedFilters = useCallback(() => {
    setMaxMonthlyRent(null);
    setMinBedrooms(null);
    setVerifiedOnly(false);
    setSelectedCategory('All');
    setSelectedListingType('All');
    setSelectedCity('All');
    setSearchQuery('');
  }, []);

  const hasActiveAdvancedFilters =
    maxMonthlyRent !== null ||
    minBedrooms !== null ||
    verifiedOnly ||
    selectedListingType !== 'All';

  return {
    appStage,
    setAppStage,
    userSession,
    requestEmailCode,
    signInWithEmail,
    signInWithGoogle,
    continueAsGuest,
    logout,
    properties,
    filteredProperties,
    featuredProperties,
    nearbyProperties,
    favoriteProperties,
    neighborhoodGuides,
    bookings,
    selectedProperty,
    selectedCategory,
    setSelectedCategory,
    selectedListingType,
    setSelectedListingType,
    selectedCity,
    setSelectedCity,
    searchQuery,
    setSearchQuery,
    maxMonthlyRent,
    setMaxMonthlyRent,
    minBedrooms,
    setMinBedrooms,
    verifiedOnly,
    setVerifiedOnly,
    hasActiveAdvancedFilters,
    clearAdvancedFilters,
    activeTab,
    setActiveTab,
    detailOpen,
    openPropertyDetail,
    closePropertyDetail,
    toggleFavorite,
    submitBooking,
    conversations,
    activeConversation,
    activeConversationId,
    setActiveConversationId,
    openConversation,
    openConversationForAgent,
    sendMessage,
    totalUnreadMessages,
  };
}
