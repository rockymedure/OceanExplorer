import { OCEANS, OCEAN_FACTS, type Ocean, type OceanFact } from './oceanData';
import { calculateOceanDistance, type Coordinates } from './geolocation';

export interface OceanProximityResult {
  closestOcean: Ocean;
  distance: number;
  allDistances: Array<{
    ocean: Ocean;
    distance: number;
  }>;
}

export interface OceanExplorationResult {
  ocean: Ocean;
  distance: number;
  facts: OceanFact[];
  userLocation: Coordinates;
}

/**
 * Find the ocean closest to a given location
 * @param userLocation User's coordinates
 * @returns Ocean proximity information
 */
export function findClosestOcean(userLocation: Coordinates): OceanProximityResult {
  const distances = OCEANS.map(ocean => ({
    ocean,
    distance: calculateOceanDistance(userLocation, ocean.centerPoints)
  }));

  // Sort by distance (closest first)
  distances.sort((a, b) => a.distance - b.distance);

  return {
    closestOcean: distances[0].ocean,
    distance: distances[0].distance,
    allDistances: distances
  };
}

/**
 * Get random facts for a specific ocean
 * @param oceanId Ocean identifier
 * @param count Number of facts to return
 * @returns Array of random facts
 */
export function getRandomFacts(oceanId: string, count: number = 3): OceanFact[] {
  const oceanFacts = OCEAN_FACTS.filter(fact => fact.oceanId === oceanId);
  
  // Shuffle facts and return the requested count
  const shuffled = [...oceanFacts].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

/**
 * Get facts by category for a specific ocean
 * @param oceanId Ocean identifier
 * @param category Fact category to filter by
 * @returns Array of facts in the specified category
 */
export function getFactsByCategory(
  oceanId: string, 
  category: OceanFact['category']
): OceanFact[] {
  return OCEAN_FACTS.filter(
    fact => fact.oceanId === oceanId && fact.category === category
  );
}

/**
 * Get facts by fun level for a specific ocean
 * @param oceanId Ocean identifier
 * @param minFunLevel Minimum fun level (1-5)
 * @returns Array of facts above the fun level threshold
 */
export function getFactsByFunLevel(
  oceanId: string, 
  minFunLevel: number = 4
): OceanFact[] {
  return OCEAN_FACTS.filter(
    fact => fact.oceanId === oceanId && fact.funLevel >= minFunLevel
  );
}

/**
 * Get a complete ocean exploration result for a user location
 * @param userLocation User's coordinates
 * @param factCount Number of facts to include
 * @returns Complete ocean exploration data
 */
export function exploreOcean(
  userLocation: Coordinates, 
  factCount: number = 3
): OceanExplorationResult {
  const proximityResult = findClosestOcean(userLocation);
  const facts = getRandomFacts(proximityResult.closestOcean.id, factCount);

  return {
    ocean: proximityResult.closestOcean,
    distance: proximityResult.distance,
    facts,
    userLocation
  };
}

/**
 * Get all available fact categories for a specific ocean
 * @param oceanId Ocean identifier
 * @returns Array of available categories
 */
export function getAvailableCategories(oceanId: string): OceanFact['category'][] {
  const categories = new Set(
    OCEAN_FACTS
      .filter(fact => fact.oceanId === oceanId)
      .map(fact => fact.category)
  );
  
  return Array.from(categories);
}

/**
 * Search facts by keyword across all oceans
 * @param searchTerm Search keyword
 * @returns Array of matching facts
 */
export function searchFacts(searchTerm: string): OceanFact[] {
  const term = searchTerm.toLowerCase();
  
  return OCEAN_FACTS.filter(fact =>
    fact.title.toLowerCase().includes(term) ||
    fact.fact.toLowerCase().includes(term)
  );
}

/**
 * Get statistics about all oceans
 * @returns Ocean statistics
 */
export function getOceanStatistics() {
  return {
    totalOceans: OCEANS.length,
    totalFacts: OCEAN_FACTS.length,
    factsPerOcean: OCEANS.reduce((acc, ocean) => {
      acc[ocean.id] = OCEAN_FACTS.filter(fact => fact.oceanId === ocean.id).length;
      return acc;
    }, {} as Record<string, number>),
    categoryCounts: OCEAN_FACTS.reduce((acc, fact) => {
      acc[fact.category] = (acc[fact.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
    averageFunLevel: OCEAN_FACTS.reduce((sum, fact) => sum + fact.funLevel, 0) / OCEAN_FACTS.length
  };
}
