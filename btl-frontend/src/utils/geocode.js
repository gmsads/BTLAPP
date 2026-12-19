// src/utils/geocode.js
import axios from './api';

// Fallback direct browser reverse geocode (CORS-enabled, no API key required)
const fetchFallbackAddress = async (lat, lng) => {
  try {
    const res = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`
    );
    if (!res.ok) return null;
    const data = await res.json();
    const parts = [
      data.locality,
      data.city,
      data.principalSubdivision,
      data.postcode,
      data.countryName
    ]
      .filter(Boolean)
      .filter((v, idx, arr) => arr.indexOf(v) === idx);
    return parts.length > 0 ? parts.join(', ') : null;
  } catch {
    return null;
  }
};

// Get address from GPS coordinates
export const getAddressFromCoordinates = async (lat, lng) => {
  try {
    if (!lat || !lng) return 'Location Captured';
    
    const response = await axios.get('/geocode/reverse', {
      params: { lat, lng }
    });
    
    if (response.data.success && response.data.data) {
      const data = response.data.data;
      if (data.address) {
        const city = data.address.city || data.address.town || data.address.state || '';
        const area = data.address.suburb || data.address.neighbourhood || '';
        return [area || city, data.address.state].filter(Boolean).join(', ') || data.display_name || 'Location Captured';
      }
      if (data.display_name) {
        return data.display_name;
      }
    }
    const fallback = await fetchFallbackAddress(lat, lng);
    return fallback || 'Location Captured';
  } catch (error) {
    console.error('Error getting address:', error);
    const fallback = await fetchFallbackAddress(lat, lng);
    return fallback || 'Location Captured';
  }
};

// Get full address for watermarking and photo capture
export const getExactAddressFromCoordinates = async (lat, lng) => {
  try {
    if (!lat || !lng) return 'Coordinates unavailable';
    
    const response = await axios.get('/geocode/reverse', {
      params: { lat, lng }
    });
    
    if (response.data.success && response.data.data) {
      const data = response.data.data;
      if (data.display_name) {
        return data.display_name;
      }
      if (data.address) {
        const addr = data.address;
        const street = addr.road || addr.street || addr.pedestrian || '';
        const area = addr.suburb || addr.neighbourhood || addr.city_district || '';
        const city = addr.city || addr.town || addr.village || '';
        const state = addr.state || '';
        const postcode = addr.postcode || '';
        const parts = [street, area, city, state, postcode].filter(Boolean);
        if (parts.length > 0) return parts.join(', ');
      }
    }
    const fallback = await fetchFallbackAddress(lat, lng);
    if (fallback) return fallback;
    return `Lat: ${Number(lat).toFixed(6)}, Lng: ${Number(lng).toFixed(6)}`;
  } catch (error) {
    console.error('Error getting exact address:', error);
    const fallback = await fetchFallbackAddress(lat, lng);
    if (fallback) return fallback;
    return `Lat: ${Number(lat).toFixed(6)}, Lng: ${Number(lng).toFixed(6)}`;
  }
};