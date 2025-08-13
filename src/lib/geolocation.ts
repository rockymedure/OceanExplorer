export interface Coordinates {
  lat: number;
  lng: number;
}

export interface LocationResult {
  coordinates: Coordinates;
  error?: string;
}

/**
 * Calculate the great-circle distance between two points on Earth using the Haversine formula
 * @param coord1 First coordinate point
 * @param coord2 Second coordinate point
 * @returns Distance in kilometers
 */
export function calculateDistance(coord1: Coordinates, coord2: Coordinates): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRadians(coord2.lat - coord1.lat);
  const dLng = toRadians(coord2.lng - coord1.lng);
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(coord1.lat)) * Math.cos(toRadians(coord2.lat)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Convert degrees to radians
 */
function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Calculate weighted distance to an ocean based on multiple representative points
 * @param userLocation User's coordinates
 * @param oceanPoints Array of ocean center points with weights
 * @returns Weighted average distance to the ocean
 */
export function calculateOceanDistance(
  userLocation: Coordinates, 
  oceanPoints: Array<{ lat: number; lng: number; weight: number }>
): number {
  let totalWeightedDistance = 0;
  let totalWeight = 0;

  for (const point of oceanPoints) {
    const distance = calculateDistance(userLocation, { lat: point.lat, lng: point.lng });
    totalWeightedDistance += distance * point.weight;
    totalWeight += point.weight;
  }

  return totalWeightedDistance / totalWeight;
}

/**
 * Get user's current location using the Geolocation API
 * @returns Promise with location result
 */
export async function getCurrentLocation(): Promise<LocationResult> {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve({
        coordinates: { lat: 40.7128, lng: -74.0060 }, // Default to NYC
        error: 'Geolocation is not supported by this browser'
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          coordinates: {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          }
        });
      },
      (error) => {
        let errorMessage = 'Unable to retrieve your location';
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied by user';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information is unavailable';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out';
            break;
        }

        // Fallback to a default location (New York City)
        resolve({
          coordinates: { lat: 40.7128, lng: -74.0060 },
          error: errorMessage
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    );
  });
}

/**
 * Reverse geocode coordinates to get a readable location name
 * This is a simplified version - in production, you'd use a proper geocoding service
 * @param coordinates Location coordinates
 * @returns Estimated location name
 */
export function getLocationName(coordinates: Coordinates): string {
  const { lat, lng } = coordinates;
  
  // Simple continent/region detection based on coordinates
  if (lat > 60) return 'Northern Region';
  if (lat < -60) return 'Antarctic Region';
  
  if (lng > -30 && lng < 70 && lat > 30 && lat < 70) return 'Europe/Asia';
  if (lng > 70 && lng < 180 && lat > -10 && lat < 60) return 'Asia/Pacific';
  if (lng > -180 && lng < -30 && lat > 30) return 'North America';
  if (lng > -180 && lng < -30 && lat < 30 && lat > -60) return 'South America';
  if (lng > -30 && lng < 70 && lat < 30 && lat > -40) return 'Africa';
  if (lng > 70 && lng < 180 && lat < -10) return 'Australia/Oceania';
  
  return 'Unknown Location';
}

/**
 * Format distance for display
 * @param distanceKm Distance in kilometers
 * @returns Formatted distance string
 */
export function formatDistance(distanceKm: number): string {
  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)} meters`;
  } else if (distanceKm < 1000) {
    return `${Math.round(distanceKm)} km`;
  } else {
    return `${Math.round(distanceKm / 100) / 10} thousand km`;
  }
}
