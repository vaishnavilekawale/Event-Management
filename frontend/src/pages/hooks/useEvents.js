import { useState, useEffect } from 'react';
import { 
  getEvents, 
  createEvent, 
  registerForEvent, 
  cancelRegistration,
  getMyRegistrations
} from '../api/events';

export const useEvents = () => {
  const [events, setEvents] = useState([]);
  const [myEvents, setMyEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchEvents = async (filters = {}) => {
    setLoading(true);
    try {
      const data = await getEvents(filters);
      setEvents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchMyRegistrations = async () => {
    setLoading(true);
    try {
      const data = await getMyRegistrations();
      setMyEvents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addEvent = async (eventData) => {
    setLoading(true);
    try {
      const newEvent = await createEvent(eventData);
      setEvents(prev => [...prev, newEvent]);
      return newEvent;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const registerEvent = async (eventId) => {
    try {
      await registerForEvent(eventId);
      await fetchEvents();
      await fetchMyRegistrations();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const cancelEventRegistration = async (eventId) => {
    try {
      await cancelRegistration(eventId);
      await fetchMyRegistrations();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return {
    events,
    myEvents,
    loading,
    error,
    fetchEvents,
    fetchMyRegistrations,
    addEvent,
    registerEvent,
    cancelEventRegistration
  };
};