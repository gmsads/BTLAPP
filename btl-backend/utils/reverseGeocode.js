// utils/reverseGeocode.js
// Reliable reverse geocoding with multi-provider fallback (Nominatim -> Photon -> BigDataCloud)

const geocodeCache = new Map();
const GEOCODE_CACHE_TTL = 10 * 60 * 1000; // 10 minutes

const fetchJsonWithTimeout = async (url, headers = {}, timeoutMs = 4000) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { headers, signal: controller.signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } finally {
    clearTimeout(timeoutId);
  }
};

const isCoordinateString = (str) => {
  if (!str || typeof str !== 'string') return true;
  const trimmed = str.trim();
  if (!trimmed) return true;
  return (
    trimmed === 'Location Captured' ||
    trimmed === 'Live GPS Location Enabled' ||
    trimmed === 'Location Recorded' ||
    trimmed === 'Coordinates unavailable' ||
    /^Lat:\s*-?\d/i.test(trimmed) ||
    /^GPS:\s*-?\d/i.test(trimmed)
  );
};

const reverseGeocode = async (lat, lng) => {
  const numLat = Number(lat);
  const numLng = Number(lng);
  if (!Number.isFinite(numLat) || !Number.isFinite(numLng)) {
    return null;
  }

  const cacheKey = `${numLat.toFixed(4)},${numLng.toFixed(4)}`;
  const cached = geocodeCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < GEOCODE_CACHE_TTL) {
    return cached.data;
  }

  const saveAndReturn = (data) => {
    if (geocodeCache.size > 1000) geocodeCache.clear();
    geocodeCache.set(cacheKey, { data, ts: Date.now() });
    return data;
  };

  // 1. Try OpenStreetMap Nominatim
  try {
    const data = await fetchJsonWithTimeout(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${numLat}&lon=${numLng}&zoom=18&addressdetails=1`,
      {
        'User-Agent': 'BTLManagerApp/1.0 (https://btlmanager.app)',
        'Accept-Language': 'en'
      },
      3500
    );
    if (data && (data.display_name || data.address)) {
      return saveAndReturn(data);
    }
  } catch (err) {
    // Fall through to next provider
  }

  // 2. Fallback: Photon (Komoot / OpenStreetMap)
  try {
    const photon = await fetchJsonWithTimeout(
      `https://photon.komoot.io/reverse?lat=${numLat}&lon=${numLng}&lang=en`,
      { 'User-Agent': 'BTLManagerApp/1.0' },
      3500
    );
    const props = photon?.features?.[0]?.properties;
    if (props) {
      const street = [props.housenumber, props.street].filter(Boolean).join(' ') || props.name || '';
      const area = props.district || props.locality || props.county || '';
      const city = props.city || props.town || props.village || '';
      const state = props.state || '';
      const postcode = props.postcode || '';
      const country = props.country || '';
      const parts = [street, area, city, state, postcode, country]
        .filter(Boolean)
        .filter((v, idx, arr) => arr.indexOf(v) === idx);

      if (parts.length > 0) {
        return saveAndReturn({
          display_name: parts.join(', '),
          address: {
            road: street,
            suburb: area,
            city,
            state,
            postcode,
            country
          }
        });
      }
    }
  } catch (err) {
    // Fall through to next provider
  }

  // 3. Fallback: BigDataCloud (free, fast, no API key required)
  try {
    const bdc = await fetchJsonWithTimeout(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${numLat}&longitude=${numLng}&localityLanguage=en`,
      {},
      3500
    );
    if (bdc) {
      const parts = [
        bdc.locality,
        bdc.city,
        bdc.principalSubdivision,
        bdc.postcode,
        bdc.countryName
      ]
        .filter(Boolean)
        .filter((v, idx, arr) => arr.indexOf(v) === idx);

      if (parts.length > 0) {
        return saveAndReturn({
          display_name: parts.join(', '),
          address: {
            suburb: bdc.locality || '',
            city: bdc.city || bdc.locality || '',
            state: bdc.principalSubdivision || '',
            postcode: bdc.postcode || '',
            country: bdc.countryName || ''
          }
        });
      }
    }
  } catch (err) {
    // All providers failed
  }

  return null;
};

module.exports = { reverseGeocode, isCoordinateString };
