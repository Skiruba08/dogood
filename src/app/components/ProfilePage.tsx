import { Heart, MapPin, Clock, Settings, LogOut, Share, User } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";

interface ProfilePageProps {
  onLogout: () => void;
}

const savedOpportunities = [
  {
    id: 1,
    name: "Charlotte Food Bank",
    category: "Food",
    location: "Charlotte, NC",
    date: "Dec 28, 2024",
  },
  {
    id: 2,
    name: "Beach Cleanup Event",
    category: "Environment",
    location: "Charlotte, NC",
    date: "Jan 5, 2025",
  },
  {
    id: 3,
    name: "Animal Shelter Help",
    category: "Animals",
    location: "Charlotte, NC",
    date: "Jan 12, 2025",
  },
];

const completedVolunteer = [
  {
    id: 1,
    name: "Community Garden",
    category: "Environment",
    hours: 4,
    date: "Dec 15, 2024",
  },
  {
    id: 2,
    name: "Senior Center Visit",
    category: "Community",
    hours: 3,
    date: "Dec 10, 2024",
  },
  {
    id: 3,
    name: "Food Bank Sorting",
    category: "Food",
    hours: 5,
    date: "Dec 5, 2024",
  },
  {
    id: 4,
    name: "Animal Rescue Event",
    category: "Animals",
    hours: 6,
    date: "Nov 28, 2024",
  },
];

export function ProfilePage({ onLogout }: ProfilePageProps) {
  const totalHours = completedVolunteer.reduce((sum, v) => sum + v.hours, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-400 to-purple-500 p-6 lg:p-8 rounded-b-3xl">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-2xl lg:text-3xl text-white">Profile</h1>
          <div className="flex space-x-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20 rounded-full"
            >
              <Settings className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20 rounded-full"
              onClick={onLogout}
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Profile Info - Responsive layout */}
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
          <Avatar className="w-24 h-24 lg:w-32 lg:h-32 border-4 border-white shadow-lg">
            <AvatarImage src="https://i.pravatar.cc/150?img=5" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl lg:text-3xl text-white mb-1">Jane Doe</h2>
            <p className="text-white/90 mb-3 lg:mb-4">Making a difference ✨</p>
            <div className="flex space-x-6 lg:space-x-8 justify-center md:justify-start">
              <div className="text-white">
                <span className="block text-xl lg:text-2xl">145</span>
                <span className="text-sm text-white/80">Friends</span>
              </div>
              <div className="text-white">
                <span className="block text-xl lg:text-2xl">{totalHours}</span>
                <span className="text-sm text-white/80">Hours</span>
              </div>
              <div className="text-white">
                <span className="block text-xl lg:text-2xl">12</span>
                <span className="text-sm text-white/80">Posts</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Connected Social Media */}
      <div className="p-4 lg:px-8 lg:py-6">
        <div className="bg-white rounded-2xl p-4 lg:p-6 shadow-sm mb-4">
          <h3 className="text-sm text-gray-500 mb-3">Connected Accounts</h3>
          <div className="flex flex-wrap gap-2">
            <Badge className="rounded-full bg-pink-100 text-pink-600">
              Instagram
            </Badge>
            <Badge className="rounded-full bg-blue-100 text-blue-600">
              Facebook
            </Badge>
            <Badge className="rounded-full bg-purple-100 text-purple-600">
              LinkedIn
            </Badge>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="saved" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-white rounded-full p-1 shadow-sm">
            <TabsTrigger
              value="saved"
              className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-500 data-[state=active]:text-white"
            >
              Saved
            </TabsTrigger>
            <TabsTrigger
              value="completed"
              className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-500 data-[state=active]:text-white"
            >
              Completed
            </TabsTrigger>
          </TabsList>

          <TabsContent value="saved" className="mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4">
              {savedOpportunities.map((opp) => (
                <div
                  key={opp.id}
                  className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-gray-800">{opp.name}</h3>
                    <Badge className="rounded-full bg-gradient-to-r from-pink-400 to-purple-500 text-white">
                      {opp.category}
                    </Badge>
                  </div>
                  <div className="flex items-center text-sm text-gray-600 space-x-4">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1 text-purple-500" />
                      {opp.location}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1 text-purple-500" />
                      {opp.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4">
              {completedVolunteer.map((vol) => (
                <div
                  key={vol.id}
                  className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-medium text-gray-800">{vol.name}</h3>
                      <p className="text-sm text-gray-500">{vol.date}</p>
                    </div>
                    <Badge className="rounded-full bg-gradient-to-r from-pink-400 to-purple-500 text-white">
                      {vol.category}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-purple-600">
                      <Clock className="w-4 h-4 mr-1" />
                      <span className="text-sm">{vol.hours} hours</span>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-purple-500 hover:text-purple-600 hover:bg-purple-50 rounded-full"
                    >
                      <Share className="w-4 h-4 mr-1" />
                      Share
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}