import { useState } from "react";
import { LoginPage } from "./components/LoginPage";
import { FeedPage } from "./components/FeedPage";
import { MapPage } from "./components/MapPage";
import { ProfilePage } from "./components/ProfilePage";
import { ChatPage } from "./components/ChatPage";
import { Navigation } from "./components/Navigation";

type Page = "login" | "feed" | "map" | "profile" | "chat";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage("feed");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage("login");
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Responsive container: mobile-first, wider on tablets/desktops */}
      <div className="max-w-md lg:max-w-3xl xl:max-w-5xl mx-auto bg-white min-h-screen shadow-2xl relative pb-20">
        {currentPage === "feed" && <FeedPage />}
        {currentPage === "map" && <MapPage />}
        {currentPage === "profile" && <ProfilePage onLogout={handleLogout} />}
        {currentPage === "chat" && <ChatPage />}
        
        <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      </div>
    </div>
  );
}