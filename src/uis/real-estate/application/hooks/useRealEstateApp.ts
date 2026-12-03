import { useCallback, useEffect, useMemo, useState } from 'react';
import type { BookingConfirmation, BookingRequest } from '../../domain/entities/BookingRequest';
import type { AgentConversation } from '../../domain/entities/Message';
import type { Property } from '../../domain/entities/Property';
import type { PropertyCategory } from '../../domain/value-objects/PropertyCategory';
import { InMemoryPropertyRepository } from '../../infrastructure/repositories/InMemoryPropertyRepository';
import {
  FilterPropertiesUseCase,
  type PropertyFilterCriteria,
} from '../use-cases/FilterPropertiesUseCase';
import { GetPropertiesUseCase } from '../use-cases/GetPropertiesUseCase';
import { SendMessageUseCase } from '../use-cases/SendMessageUseCase';
import { SubmitBookingUseCase } from '../use-cases/SubmitBookingUseCase';
import { ToggleFavoriteUseCase } from '../use-cases/ToggleFavoriteUseCase';

export type NavTab = 'home' | 'explore' | 'favorite' | 'messages';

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
    };
  }, []);

  const [properties, setProperties] = useState<Property[]>([]);
  const [conversation, setConversation] = useState<AgentConversation | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<PropertyCategory | 'All'>('House');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxMonthlyRent, setMaxMonthlyRent] = useState<number | null>(null);
  const [minBedrooms, setMinBedrooms] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('classical-house');
  const [detailOpen, setDetailOpen] = useState(false);

  useEffect(() => {
    let active = true;
    services.getProperties.execute().then((items) => {
      if (active) setProperties(items);
    });
    services.repository.getConversation().then((conv) => {
      if (active) setConversation(conv);
    });
    return () => {
      active = false;
    };
  }, [services]);

  const filterCriteria: PropertyFilterCriteria = useMemo(
    () => ({
      category: selectedCategory,
      query: searchQuery,
      maxMonthlyRent,
      minBedrooms,
    }),
    [selectedCategory, searchQuery, maxMonthlyRent, minBedrooms],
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
    const nearby = properties.filter((p) => p.isNearby);
    if (!searchQuery.trim()) return nearby;
    const q = searchQuery.trim().toLowerCase();
    return nearby.filter((p) =>
      `${p.title} ${p.neighborhood} ${p.cityState}`.toLowerCase().includes(q),
    );
  }, [properties, searchQuery]);

  const favoriteProperties = useMemo(
    () => properties.filter((p) => p.isFavorite),
    [properties],
  );

  const selectedProperty = useMemo(
    () =>
      properties.find((p) => p.id === selectedPropertyId) ??
      properties.find((p) => p.id === 'classical-house') ??
      properties[0] ??
      null,
    [properties, selectedPropertyId],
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
      return services.submitBooking.execute(request);
    },
    [services],
  );

  const sendMessage = useCallback(
    async (text: string) => {
      const updated = await services.sendMessage.execute(text);
      setConversation((prev) => (prev ? { ...prev, messages: updated } : prev));
    },
    [services],
  );

  const clearAdvancedFilters = useCallback(() => {
    setMaxMonthlyRent(null);
    setMinBedrooms(null);
    setSelectedCategory('House');
    setSearchQuery('');
  }, []);

  const hasActiveAdvancedFilters = maxMonthlyRent !== null || minBedrooms !== null;

  return {
    properties,
    filteredProperties,
    featuredProperties,
    nearbyProperties,
    favoriteProperties,
    selectedProperty,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    maxMonthlyRent,
    setMaxMonthlyRent,
    minBedrooms,
    setMinBedrooms,
    hasActiveAdvancedFilters,
    clearAdvancedFilters,
    activeTab,
    setActiveTab,
    detailOpen,
    openPropertyDetail,
    closePropertyDetail,
    toggleFavorite,
    submitBooking,
    conversation,
    sendMessage,
  };
}
