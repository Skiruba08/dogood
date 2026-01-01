import { MapPin, Users, Clock, Heart, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";

interface Opportunity {
  id: number;
  orgName: string;
  orgAvatar: string;
  title: string;
  description: string;
  location: string;
  date: string;
  volunteers: number;
  volunteersNeeded: number;
  category: string;
}

interface OpportunityCardProps {
  opportunity: Opportunity;
}

export function OpportunityCard({ opportunity }: OpportunityCardProps) {
  const progress = (opportunity.volunteers / opportunity.volunteersNeeded) * 100;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl shadow-lg overflow-hidden border-2 border-purple-200 hover:shadow-xl transition-shadow">
      {/* Header */}
      <div className="p-4 bg-white/70 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-3">
            <Avatar className="w-12 h-12 border-2 border-purple-400">
              <AvatarImage src={opportunity.orgAvatar} />
              <AvatarFallback>{opportunity.orgName[0]}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-gray-800">{opportunity.orgName}</p>
              <p className="text-sm text-gray-500">Organization</p>
            </div>
          </div>
          <Badge className="rounded-full bg-gradient-to-r from-pink-400 to-purple-500 text-white">
            {opportunity.category}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-xl mb-2 text-gray-800">{opportunity.title}</h3>
        <p className="text-gray-600 mb-4">{opportunity.description}</p>

        {/* Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-gray-600">
            <MapPin className="w-4 h-4 mr-2 text-purple-500" />
            <span className="text-sm">{opportunity.location}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Clock className="w-4 h-4 mr-2 text-purple-500" />
            <span className="text-sm">{opportunity.date}</span>
          </div>
        </div>

        {/* Volunteer Progress */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Volunteers</span>
            <span className="text-sm text-purple-600">
              {opportunity.volunteers} / {opportunity.volunteersNeeded}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Actions */}
        <div className="flex space-x-2">
          <Button className="flex-1 rounded-full bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white">
            Sign Up
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="rounded-full border-2 border-purple-300 hover:bg-purple-50"
          >
            <Heart className="w-5 h-5 text-purple-500" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="rounded-full border-2 border-purple-300 hover:bg-purple-50"
          >
            <MessageCircle className="w-5 h-5 text-purple-500" />
          </Button>
        </div>
      </div>
    </div>
  );
}
