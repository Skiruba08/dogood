import { useState } from "react";
import { Heart, MessageCircle, Share, Plus, Search } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { CreatePostModal } from "./CreatePostModal";
import { PostCard } from "./PostCard";
import { OpportunityCard } from "./OpportunityCard";

const mockPosts = [
  {
    id: 1,
    type: "user" as const,
    userName: "Sarah Johnson",
    userAvatar: "https://i.pravatar.cc/150?img=1",
    time: "2 hours ago",
    content: "Had an amazing time at the food bank today! We sorted over 500 pounds of food for local families. Every small action counts! 💜",
    image: "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwYmFuayUyMHZvbHVudGVlcnN8ZW58MXx8fHwxNzY2MzU2NjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: 124,
    comments: 18,
    privacy: "public"
  },
  {
    id: 2,
    type: "opportunity" as const,
    orgName: "Charlotte Animal Shelter",
    orgAvatar: "https://i.pravatar.cc/150?img=20",
    title: "Weekend Dog Walkers Needed",
    description: "Help our furry friends get their exercise! We need volunteers every Saturday and Sunday morning.",
    location: "Charlotte, NC",
    date: "This Weekend",
    volunteers: 5,
    volunteersNeeded: 10,
    category: "Animals"
  },
  {
    id: 3,
    type: "user" as const,
    userName: "Michael Chen",
    userAvatar: "https://i.pravatar.cc/150?img=3",
    time: "5 hours ago",
    content: "Beach cleanup was incredible! 🌊 Removed 50+ bags of trash with this amazing team. Let's keep our oceans clean!",
    image: "https://images.unsplash.com/photo-1582108909833-7b908eb5fb29?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMGNsZWFudXAlMjBlbnZpcm9ubWVudHxlbnwxfHx8fDE3NjY0MjUzMjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: 203,
    comments: 31,
    privacy: "public"
  },
  {
    id: 4,
    type: "opportunity" as const,
    orgName: "Community Gardens of Charlotte",
    orgAvatar: "https://i.pravatar.cc/150?img=21",
    title: "Spring Planting Event",
    description: "Join us for a day of planting vegetables and herbs that will feed local families this summer!",
    location: "Charlotte, NC",
    date: "March 15, 2025",
    volunteers: 12,
    volunteersNeeded: 20,
    category: "Environment"
  },
];

export function FeedPage() {
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [feedFilter, setFeedFilter] = useState<"all" | "users" | "organizations">("all");

  const filteredPosts = mockPosts.filter((post) => {
    if (feedFilter === "users") return post.type === "user";
    if (feedFilter === "organizations") return post.type === "opportunity";
    return true; // "all"
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-pink-50">
      {/* Header */}
      <div className="sticky top-0 bg-white/90 backdrop-blur-sm shadow-sm z-10 p-4 lg:px-8">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-2xl lg:text-3xl bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            Do Good
          </h1>
          <Button
            onClick={() => setIsCreatePostOpen(true)}
            className="rounded-full bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white shadow-lg"
            size="sm"
          >
            <Plus className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search opportunities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 rounded-full border-2 border-purple-200 focus:border-purple-400"
          />
        </div>

        {/* Filter Tabs */}
        <Tabs value={feedFilter} onValueChange={(value) => setFeedFilter(value as typeof feedFilter)} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-white rounded-full p-1 shadow-sm">
            <TabsTrigger
              value="all"
              className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-500 data-[state=active]:text-white"
            >
              All
            </TabsTrigger>
            <TabsTrigger
              value="users"
              className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-500 data-[state=active]:text-white"
            >
              Public
            </TabsTrigger>
            <TabsTrigger
              value="organizations"
              className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-500 data-[state=active]:text-white"
            >
              Organizations
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Feed - Grid layout on larger screens */}
      <div className="p-4 lg:px-8 lg:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          {filteredPosts.map((post) =>
            post.type === "user" ? (
              <PostCard key={post.id} post={post} />
            ) : (
              <OpportunityCard key={post.id} opportunity={post} />
            )
          )}
        </div>
      </div>

      <CreatePostModal
        isOpen={isCreatePostOpen}
        onClose={() => setIsCreatePostOpen(false)}
      />
    </div>
  );
}