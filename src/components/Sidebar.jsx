import { useState } from "react";
import { Home, User, Settings, Menu, X } from "lucide-react";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const menuItems = [
    { name: "Home", icon: <Home size={20} />, link: "#" },
    { name: "Profile", icon: <User size={20} />, link: "#" },
    { name: "Settings", icon: <Settings size={20} />, link: "#" },
  ];

  return (
    <div className="flex">
      {/* Sidebar */}
      <div
        className={`h-screen bg-gray-900 text-white p-4 flex flex-col justify-between transition-all duration-300 shadow-xl
          ${isOpen ? "w-64" : "w-20"}`}
      >
        {/* Top Section */}
        <div>
          {/* Logo & Toggle */}
          <div className="flex items-center justify-between mb-8">
            <h1 className={`text-xl font-bold transition-opacity ${isOpen ? "opacity-100" : "opacity-0 w-0"}`}>
              MyApp
            </h1>
            <button
              onClick={toggleSidebar}
              className="text-white hover:text-gray-400"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Menu Items */}
          <nav className="space-y-4">
            {menuItems.map((item, idx) => (
              <a
                key={idx}
                href={item.link}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-700 transition-colors"
              >
                {item.icon}
                <span className={`${isOpen ? "block" : "hidden"} transition-all`}>
                  {item.name}
                </span>
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="text-center text-gray-400 text-sm">
          {isOpen ? "© 2025 MyApp" : "©"}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <h2 className="text-2xl font-semibold">Main Content</h2>
        <p className="mt-4 text-gray-600">
          This is where your main content will go. Click the menu icon to toggle
          the sidebar!
        </p>
      </div>
    </div>
  );
}
