import { MapPin, Search, Navigation as NavigationIcon } from "lucide-react";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useState } from "react";

const opportunities = [
  {
    id: 1,
    name: "Charlotte Food Bank",
    category: "Food",
    description: "Food sorting and distribution",
    address: "3609 Latrobe Dr, Charlotte, NC",
    distance: "2.3 miles",
    color: "from-pink-400 to-rose-500",
  },
  {
    id: 2,
    name: "Animal Shelter",
    category: "Animals",
    description: "Dog walking and care",
    address: "8315 Byrum Dr, Charlotte, NC",
    distance: "3.1 miles",
    color: "from-purple-400 to-indigo-500",
  },
  {
    id: 3,
    name: "Community Garden",
    category: "Environment",
    description: "Garden maintenance",
    address: "1234 Garden St, Charlotte, NC",
    distance: "1.8 miles",
    color: "from-green-400 to-emerald-500",
  },
  {
    id: 4,
    name: "Beach Cleanup",
    category: "Environment",
    description: "Coastal conservation",
    address: "5678 Beach Rd, Charlotte, NC",
    distance: "4.5 miles",
    color: "from-blue-400 to-cyan-500",
  },
  {
    id: 5,
    name: "Senior Center",
    category: "Community",
    description: "Assist elderly residents",
    address: "9012 Elder Ave, Charlotte, NC",
    distance: "2.7 miles",
    color: "from-orange-400 to-amber-500",
  },
];

export function MapPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedOpportunity, setSelectedOpportunity] = useState<number | null>(null);

  const categories = ["All", "Food", "Animals", "Environment", "Community"];

  const filteredOpportunities = selectedCategory === "All" 
    ? opportunities 
    : opportunities.filter(opp => opp.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-pink-50">
      {/* Header */}
      <div className="sticky top-0 bg-white/90 backdrop-blur-sm shadow-sm z-10 p-4 lg:px-8">
        <h1 className="text-2xl lg:text-3xl mb-3 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
          Find Opportunities
        </h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search Charlotte..."
            className="pl-10 rounded-full border-2 border-purple-200 focus:border-purple-400"
          />
        </div>
      </div>

      {/* Map Visual - Larger on desktop */}
      <div className="relative h-64 lg:h-96 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 m-4 lg:mx-8 lg:my-6 rounded-3xl overflow-hidden shadow-lg">
        {/* Grid pattern to simulate map */}
        <div className="absolute inset-0 opacity-20">
          <div className="grid grid-cols-8 grid-rows-8 h-full">
            {Array.from({ length: 64 }).map((_, i) => (
              <div key={i} className="border border-purple-300" />
            ))}
          </div>
        </div>

        {/* Location pins */}
        <div className="absolute inset-0 p-6">
          {filteredOpportunities.map((opp, index) => (
            <button
              key={opp.id}
              onClick={() => setSelectedOpportunity(opp.id)}
              className={`absolute transform -translate-x-1/2 -translate-y-full transition-all hover:scale-110 ${
                selectedOpportunity === opp.id ? "scale-125 z-10" : ""
              }`}
              style={{
                left: `${20 + index * 15}%`,
                top: `${30 + (index % 3) * 20}%`,
              }}
            >
              <div className={`bg-gradient-to-br ${opp.color} rounded-full p-3 shadow-lg`}>
                <MapPin className="w-5 h-5 text-white" />
              </div>
              {selectedOpportunity === opp.id && (
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white rounded-xl shadow-xl p-3 w-48 text-left">
                  <p className="font-medium text-gray-800 text-sm mb-1">{opp.name}</p>
                  <p className="text-xs text-gray-600 mb-2">{opp.description}</p>
                  <Badge className={`bg-gradient-to-r ${opp.color} text-white text-xs`}>
                    {opp.category}
                  </Badge>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Current location indicator */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-75" />
            <div className="relative bg-blue-500 rounded-full p-2 shadow-lg">
              <NavigationIcon className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="px-4 lg:px-8 mb-4">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-3">
          <div className="flex items-center space-x-2 overflow-x-auto">
            {categories.map((category) => (
              <Badge
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full cursor-pointer whitespace-nowrap ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-pink-400 to-purple-500 text-white"
                    : "bg-white text-gray-600 border-2 border-purple-200 hover:border-purple-400"
                }`}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Opportunities List - Grid on larger screens */}
      <div className="px-4 lg:px-8 pb-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-4">
          {filteredOpportunities.map((opp) => (
            <div
              key={opp.id}
              onClick={() => setSelectedOpportunity(opp.id)}
              className={`bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer ${
                selectedOpportunity === opp.id ? "ring-2 ring-purple-400" : ""
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-800 mb-1">{opp.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{opp.description}</p>
                  <div className="flex items-center text-xs text-gray-500 space-x-3">
                    <div className="flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      {opp.distance}
                    </div>
                    <span className="truncate">{opp.address}</span>
                  </div>
                </div>
                <Badge className={`bg-gradient-to-r ${opp.color} text-white ml-2`}>
                  {opp.category}
                </Badge>
              </div>
              <Button
                size="sm"
                className="w-full rounded-full bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white mt-2"
              >
                Get Directions
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}