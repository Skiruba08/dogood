import { Heart, MessageCircle, Share } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";

interface Post {
  id: number;
  userName: string;
  userAvatar: string;
  time: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  privacy: string;
}

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Avatar className="w-12 h-12 border-2 border-purple-200">
            <AvatarImage src={post.userAvatar} />
            <AvatarFallback>{post.userName[0]}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium text-gray-800">{post.userName}</p>
            <p className="text-sm text-gray-500">{post.time}</p>
          </div>
        </div>
        <Badge variant="secondary" className="rounded-full bg-purple-100 text-purple-600">
          {post.privacy}
        </Badge>
      </div>

      {/* Content */}
      <div className="px-4 pb-3">
        <p className="text-gray-700">{post.content}</p>
      </div>

      {/* Image */}
      {post.image && (
        <div className="px-4 pb-3">
          <img
            src={post.image}
            alt="Post"
            className="w-full rounded-2xl object-cover max-h-96"
          />
        </div>
      )}

      {/* Actions */}
      <div className="px-4 pb-4 flex items-center space-x-6">
        <Button
          variant="ghost"
          size="sm"
          className="text-pink-500 hover:text-pink-600 hover:bg-pink-50 rounded-full"
        >
          <Heart className="w-5 h-5 mr-1" />
          {post.likes}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="text-purple-500 hover:text-purple-600 hover:bg-purple-50 rounded-full"
        >
          <MessageCircle className="w-5 h-5 mr-1" />
          {post.comments}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="text-blue-500 hover:text-blue-600 hover:bg-blue-50 rounded-full ml-auto"
        >
          <Share className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
