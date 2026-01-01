import { Heart, Map, MessageCircle, User } from "lucide-react";

type Page = "feed" | "map" | "profile" | "chat";

interface NavigationProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const navItems = [
    { id: "feed" as Page, icon: Heart, label: "Feed" },
    { id: "map" as Page, icon: Map, label: "Map" },
    { id: "chat" as Page, icon: MessageCircle, label: "Chat" },
    { id: "profile" as Page, icon: User, label: "Profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-purple-100 shadow-2xl z-50">
      <div className="max-w-md lg:max-w-3xl xl:max-w-5xl mx-auto px-4 py-2">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center space-y-1 p-2 rounded-xl transition-all ${
                  isActive
                    ? "text-purple-600"
                    : "text-gray-400 hover:text-purple-400"
                }`}
              >
                <div
                  className={`p-2 rounded-full transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-pink-400 to-purple-500 shadow-lg"
                      : ""
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 ${
                      isActive ? "text-white" : ""
                    }`}
                  />
                </div>
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}