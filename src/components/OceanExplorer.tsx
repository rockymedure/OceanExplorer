"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { LoadingScreen } from "@/components/ui/loading-spinner";
import { OceanHeader } from "@/components/OceanHeader";
import { FactCard } from "@/components/FactCard";
import { getCurrentLocation, type Coordinates } from "@/lib/geolocation";
import { exploreOcean, getRandomFacts, type OceanExplorationResult } from "@/lib/oceanService";
import { RefreshCw, Navigation, AlertCircle } from "lucide-react";

export function OceanExplorer() {
  const [explorationData, setExplorationData] = useState<OceanExplorationResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  /**
   * Load ocean exploration data for the user's location
   */
  const loadOceanData = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const locationResult = await getCurrentLocation();
      
      if (locationResult.error) {
        setError(locationResult.error);
      }

      const oceanData = exploreOcean(locationResult.coordinates, 4);
      setExplorationData(oceanData);
    } catch (err) {
      setError('Failed to load ocean data. Please try again.');
      console.error('Ocean exploration error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Refresh facts for the current ocean
   */
  const refreshFacts = async () => {
    if (!explorationData) return;

    try {
      setIsRefreshing(true);
      
      // Get new random facts for the current ocean
      const newFacts = getRandomFacts(explorationData.ocean.id, 4);
      
      setExplorationData({
        ...explorationData,
        facts: newFacts
      });
    } catch (err) {
      console.error('Failed to refresh facts:', err);
    } finally {
      setIsRefreshing(false);
    }
  };

  /**
   * Request location again
   */
  const requestLocation = async () => {
    await loadOceanData();
  };

  // Load data on component mount
  useEffect(() => {
    loadOceanData();
  }, []);

  if (isLoading) {
    return <LoadingScreen message="Discovering your ocean..." />;
  }

  if (error && !explorationData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center max-w-md mx-auto">
        <AlertCircle className="w-16 h-16 text-red-500" />
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-gray-900">Unable to Find Your Ocean</h2>
          <p className="text-gray-600">{error}</p>
          <p className="text-sm text-gray-500">
            We'll show you facts about the Atlantic Ocean as a default.
          </p>
        </div>
        <Button onClick={requestLocation} className="flex items-center space-x-2">
          <Navigation className="w-4 h-4" />
          <span>Try Again</span>
        </Button>
      </div>
    );
  }

  if (!explorationData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <AlertCircle className="w-16 h-16 text-gray-400" />
        <p className="text-gray-600">No ocean data available</p>
        <Button onClick={loadOceanData}>Retry</Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Ocean Header */}
      <OceanHeader 
        ocean={explorationData.ocean}
        distance={explorationData.distance}
        userLocation={explorationData.userLocation}
      />

      {/* Error message if location failed but we have fallback data */}
      {error && (
        <div className="flex items-center space-x-3 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <AlertCircle className="w-5 h-5 text-yellow-600" />
          <div className="flex-1">
            <p className="text-yellow-800 text-sm">{error}</p>
            <p className="text-yellow-600 text-xs mt-1">Showing default location (New York City)</p>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={requestLocation}
            className="text-yellow-700 border-yellow-300 hover:bg-yellow-100"
          >
            <Navigation className="w-3 h-3 mr-1" />
            Retry
          </Button>
        </div>
      )}

      {/* Facts Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Ocean Facts</h2>
            <p className="text-gray-600 mt-1">
              Discover fascinating facts about the {explorationData.ocean.name}
            </p>
          </div>
          <Button
            variant="outline"
            onClick={refreshFacts}
            disabled={isRefreshing}
            className="flex items-center space-x-2"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>New Facts</span>
          </Button>
        </div>

        {/* Facts Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {explorationData.facts.map((fact, index) => (
            <FactCard 
              key={`${fact.id}-${index}`}
              fact={fact}
              className="animate-fade-in"
              style={{
                animationDelay: `${index * 150}ms`
              } as React.CSSProperties}
            />
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center py-8">
          <Button 
            onClick={refreshFacts}
            disabled={isRefreshing}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
          >
            <RefreshCw className={`w-5 h-5 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Discover More Facts
          </Button>
        </div>
      </div>
    </div>
  );
}
