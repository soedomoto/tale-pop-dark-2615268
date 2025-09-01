import { Home, Settings, User } from "lucide-react";
import { Link, Outlet, useLocation } from "react-router-dom";

const DockNavigation = () => {
  const location = useLocation();

  const navigationItems = [
    { name: "Home", icon: Home, path: '/' },
    { name: "Account", icon: User, path: "/account" },
    { name: "Settings", icon: Settings, path: "/settings" }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Mobile - Bottom Dock */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 md:hidden">
        <div className="bg-[#1a120b]/80 backdrop-blur-md rounded-full shadow-2xl border border-yellow-200/20 px-6 py-3">
          <div className="flex items-center space-x-6">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`p-3 rounded-full transition-all duration-300 ${
                  isActive(item.path)
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-300 text-black shadow-lg scale-110'
                    : 'text-yellow-200 hover:bg-yellow-200/10 hover:scale-105'
                }`}
              >
                <item.icon className="w-6 h-6" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop - Side Dock */}
      <div className="hidden md:block fixed left-6 top-1/2 transform -translate-y-1/2 z-50">
        <div className="bg-[#1a120b]/80 backdrop-blur-md rounded-2xl shadow-2xl border border-yellow-200/20 p-4">
          <div className="flex flex-col space-y-4">
            <div className="mb-2">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/b10811e36_talepopicon.png"
                alt="Tale Pop"
                className="w-12 h-12 rounded-full"
              />
            </div>

            {navigationItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`p-3 flex justify-center rounded-xl transition-all duration-300 group relative ${
                  isActive(item.path)
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-300 text-black shadow-lg'
                    : 'text-yellow-200 hover:bg-yellow-200/10'
                }`}
              >
                <item.icon className="w-6 h-6" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default function Layout() {
  const starCount = 400;

  const generateStars = () => {
    return Array.from({ length: starCount }).map((_, i) => {
      const size = Math.random() * 2 + 0.5;
      const colors = ['#ffffff', '#facc15', '#a3d4f7'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const opacity = Math.random() * 0.9 + 0.1;
      const delay = `${Math.random() * 5}s`;
      const duration = `${2 + Math.random() * 4}s`;

      return (
        <div
          key={i}
          className="absolute rounded-full animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${size}px`,
            height: `${size}px`,
            backgroundColor: color,
            opacity,
            animationDelay: delay,
            animationDuration: duration,
            filter: 'drop-shadow(0 0 2px white)'
          }}
        />
      );
    });
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Starry Night Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-black via-[#1a120b] to-[#0d0a07]">
        {/* Dense Stars */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {generateStars()}
        </div>

        {/* Glowing Golden Moon */}
        <div className="absolute top-20 right-20 w-28 h-28 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full shadow-[0_0_60px_20px_rgba(250,204,21,0.3)] opacity-90 z-10">
          <div className="absolute inset-2 bg-gradient-to-br from-yellow-200 to-yellow-400 rounded-full" />
        </div>

        {/* Floating Gold Clouds */}
        <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-32 left-10 w-52 h-24 bg-yellow-200/5 rounded-full blur-2xl animate-pulse"></div>
          <div className="absolute top-64 right-20 w-72 h-36 bg-yellow-100/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-40 left-1/3 w-64 h-28 bg-yellow-300/5 rounded-full blur-2xl animate-pulse delay-2000"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen pb-24 md:pb-8 md:pl-24 text-white">
        <Outlet />
      </div>

      {/* Navigation Dock */}
      <DockNavigation />
    </div>
  );
}
