import { useState } from "react";
import { Send, Search, Users, User } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";

const organizationChats = [
  {
    id: 1,
    name: "Charlotte Food Bank",
    avatar: "https://i.pravatar.cc/150?img=20",
    lastMessage: "Thank you for volunteering!",
    time: "2h ago",
    unread: 2,
    type: "organization" as const,
  },
  {
    id: 2,
    name: "Beach Cleanup Team",
    avatar: "https://i.pravatar.cc/150?img=21",
    lastMessage: "Next event is this Saturday",
    time: "5h ago",
    unread: 0,
    type: "organization" as const,
  },
];

const friendChats = [
  {
    id: 3,
    name: "Sarah Johnson",
    avatar: "https://i.pravatar.cc/150?img=1",
    lastMessage: "Want to volunteer together?",
    time: "1h ago",
    unread: 1,
    type: "friend" as const,
  },
  {
    id: 4,
    name: "Michael Chen",
    avatar: "https://i.pravatar.cc/150?img=3",
    lastMessage: "That was fun!",
    time: "3h ago",
    unread: 0,
    type: "friend" as const,
  },
  {
    id: 5,
    name: "Volunteer Squad",
    avatar: "https://i.pravatar.cc/150?img=10",
    lastMessage: "Who's joining next week?",
    time: "Yesterday",
    unread: 5,
    type: "group" as const,
    members: 8,
  },
];

const messages = [
  {
    id: 1,
    sender: "Charlotte Food Bank",
    content: "Hi! Thanks for signing up to volunteer this Saturday.",
    time: "10:30 AM",
    isMe: false,
  },
  {
    id: 2,
    sender: "Me",
    content: "Happy to help! What time should I arrive?",
    time: "10:32 AM",
    isMe: true,
  },
  {
    id: 3,
    sender: "Charlotte Food Bank",
    content: "Please arrive by 9 AM. We'll have a brief orientation at 9:15.",
    time: "10:35 AM",
    isMe: false,
  },
  {
    id: 4,
    sender: "Me",
    content: "Perfect! See you then 😊",
    time: "10:36 AM",
    isMe: true,
  },
];

export function ChatPage() {
  const [selectedChat, setSelectedChat] = useState<number | null>(1);
  const [messageInput, setMessageInput] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-pink-50">
      {selectedChat === null ? (
        /* Chat List View */
        <>
          {/* Header */}
          <div className="sticky top-0 bg-white/90 backdrop-blur-sm shadow-sm z-10 p-4 lg:px-8">
            <h1 className="text-2xl lg:text-3xl mb-3 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              Messages
            </h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search messages..."
                className="pl-10 rounded-full border-2 border-purple-200 focus:border-purple-400"
              />
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="organizations" className="p-4 lg:px-8 lg:py-6">
            <TabsList className="grid w-full grid-cols-2 bg-white rounded-full p-1 shadow-sm mb-4">
              <TabsTrigger
                value="organizations"
                className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-500 data-[state=active]:text-white"
              >
                Organizations
              </TabsTrigger>
              <TabsTrigger
                value="friends"
                className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-500 data-[state=active]:text-white"
              >
                Friends
              </TabsTrigger>
            </TabsList>

            <TabsContent value="organizations">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-3">
                {organizationChats.map((chat) => (
                  <div
                    key={chat.id}
                    onClick={() => setSelectedChat(chat.id)}
                    className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-12 h-12 border-2 border-purple-200">
                        <AvatarImage src={chat.avatar} />
                        <AvatarFallback>{chat.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium text-gray-800 truncate">
                            {chat.name}
                          </p>
                          <span className="text-xs text-gray-500">{chat.time}</span>
                        </div>
                        <p className="text-sm text-gray-600 truncate">
                          {chat.lastMessage}
                        </p>
                      </div>
                      {chat.unread > 0 && (
                        <Badge className="rounded-full bg-gradient-to-r from-pink-400 to-purple-500 text-white">
                          {chat.unread}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="friends">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-3">
                {friendChats.map((chat) => (
                  <div
                    key={chat.id}
                    onClick={() => setSelectedChat(chat.id)}
                    className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-12 h-12 border-2 border-purple-200">
                        <AvatarImage src={chat.avatar} />
                        <AvatarFallback>{chat.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center">
                            <p className="font-medium text-gray-800 truncate">
                              {chat.name}
                            </p>
                            {chat.type === "group" && (
                              <Badge
                                variant="outline"
                                className="ml-2 text-xs rounded-full"
                              >
                                <Users className="w-3 h-3 mr-1" />
                                {chat.members}
                              </Badge>
                            )}
                          </div>
                          <span className="text-xs text-gray-500">{chat.time}</span>
                        </div>
                        <p className="text-sm text-gray-600 truncate">
                          {chat.lastMessage}
                        </p>
                      </div>
                      {chat.unread > 0 && (
                        <Badge className="rounded-full bg-gradient-to-r from-pink-400 to-purple-500 text-white">
                          {chat.unread}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </>
      ) : (
        /* Chat View */
        <div className="flex flex-col h-screen">
          {/* Chat Header */}
          <div className="bg-white shadow-sm p-4 lg:px-8 flex items-center space-x-3">
            <button
              onClick={() => setSelectedChat(null)}
              className="text-purple-500 hover:text-purple-600"
            >
              ←
            </button>
            <Avatar className="w-10 h-10 border-2 border-purple-200">
              <AvatarImage src="https://i.pravatar.cc/150?img=20" />
              <AvatarFallback>CF</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="font-medium text-gray-800">Charlotte Food Bank</p>
              <p className="text-xs text-gray-500">Organization</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 lg:px-8 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.isMe ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[75%] lg:max-w-md rounded-2xl px-4 py-2 ${
                    msg.isMe
                      ? "bg-gradient-to-r from-pink-400 to-purple-500 text-white"
                      : "bg-white text-gray-800 shadow-sm"
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                  <p
                    className={`text-xs mt-1 ${
                      msg.isMe ? "text-white/80" : "text-gray-500"
                    }`}
                  >
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="bg-white border-t-2 border-purple-100 p-4 lg:px-8">
            <div className="flex items-center space-x-2 max-w-4xl mx-auto">
              <Input
                type="text"
                placeholder="Type a message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                className="flex-1 rounded-full border-2 border-purple-200 focus:border-purple-400"
              />
              <Button
                size="icon"
                className="rounded-full bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}