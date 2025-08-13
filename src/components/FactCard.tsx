"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { type OceanFact } from "@/lib/oceanData";
import { Waves, Star } from "lucide-react";

interface FactCardProps {
  fact: OceanFact;
  className?: string;
}

const categoryColors = {
  wildlife: "bg-green-100 text-green-800 border-green-200",
  geology: "bg-orange-100 text-orange-800 border-orange-200", 
  history: "bg-purple-100 text-purple-800 border-purple-200",
  climate: "bg-blue-100 text-blue-800 border-blue-200",
  exploration: "bg-indigo-100 text-indigo-800 border-indigo-200",
  conservation: "bg-red-100 text-red-800 border-red-200"
};

const categoryIcons = {
  wildlife: "🐋",
  geology: "🌋",
  history: "⚓",
  climate: "🌊",
  exploration: "🔍",
  conservation: "🌱"
};

export function FactCard({ fact, className }: FactCardProps) {
  const categoryColor = categoryColors[fact.category];
  const categoryIcon = categoryIcons[fact.category];

  return (
    <Card className={`group hover:shadow-lg transition-all duration-300 border-l-4 border-l-blue-500 ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
            {categoryIcon} {fact.title}
          </CardTitle>
          <div className="flex items-center space-x-2 ml-2">
            <Badge variant="secondary" className={categoryColor}>
              {fact.category}
            </Badge>
            <div className="flex items-center space-x-1">
              {Array.from({ length: fact.funLevel }).map((_, i) => (
                <Star 
                  key={i} 
                  className="w-3 h-3 fill-yellow-400 text-yellow-400" 
                />
              ))}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-gray-700 leading-relaxed">{fact.fact}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center space-x-1 text-blue-600">
            <Waves className="w-4 h-4" />
            <span className="text-sm font-medium">Fun Level: {fact.funLevel}/5</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
