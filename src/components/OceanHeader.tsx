"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { type Ocean } from "@/lib/oceanData";
import { formatDistance, getLocationName, type Coordinates } from "@/lib/geolocation";
import { MapPin, Waves, Gauge, Ruler } from "lucide-react";

interface OceanHeaderProps {
  ocean: Ocean;
  distance: number;
  userLocation: Coordinates;
  className?: string;
}

export function OceanHeader({ ocean, distance, userLocation, className }: OceanHeaderProps) {
  const locationName = getLocationName(userLocation);

  return (
    <Card className={`${ocean.color} text-white overflow-hidden relative ${className}`}>
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent" />
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 translate-x-16" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12" />
      </div>
      
      <CardHeader className="relative pb-4">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              {ocean.name}
            </h1>
            <p className="text-white/90 text-lg font-medium">
              Your Closest Ocean
            </p>
            <p className="text-white/80 text-base max-w-md leading-relaxed">
              {ocean.description}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Waves className="w-8 h-8 text-white/80" />
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative space-y-4">
        {/* Location and Distance Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3 bg-white/10 rounded-lg p-3 backdrop-blur-sm">
            <MapPin className="w-5 h-5 text-white/80" />
            <div>
              <p className="text-white/80 text-sm">Your Location</p>
              <p className="text-white font-medium">{locationName}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 bg-white/10 rounded-lg p-3 backdrop-blur-sm">
            <Ruler className="w-5 h-5 text-white/80" />
            <div>
              <p className="text-white/80 text-sm">Distance to Ocean</p>
              <p className="text-white font-medium">{formatDistance(distance)}</p>
            </div>
          </div>
        </div>

        {/* Ocean Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3 bg-white/10 rounded-lg p-3 backdrop-blur-sm">
            <Gauge className="w-5 h-5 text-white/80" />
            <div>
              <p className="text-white/80 text-sm">Surface Area</p>
              <p className="text-white font-medium">{ocean.area}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 bg-white/10 rounded-lg p-3 backdrop-blur-sm">
            <Waves className="w-5 h-5 text-white/80" />
            <div>
              <p className="text-white/80 text-sm">Average Depth</p>
              <p className="text-white font-medium">{ocean.averageDepth}</p>
            </div>
          </div>
        </div>

        {/* Coordinate Display */}
        <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
          <p className="text-white/80 text-sm mb-1">Coordinates</p>
          <p className="text-white font-mono text-sm">
            {userLocation.lat.toFixed(4)}°, {userLocation.lng.toFixed(4)}°
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
