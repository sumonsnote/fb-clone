import {
  Bookmark,
  Calendar,
  ChevronDown,
  Clock,
  Flag,
  Home,
  MessageSquare,
  ShoppingBag,
  Users,
  Video,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

const menuItems = [
  {
    icon: Home,
    label: "Home",
    active: true,
    image: "/avatar.png",
  },
  { icon: Users, label: "Friends" },
  { icon: MessageSquare, label: "Messages" },
  { icon: Video, label: "Watch" },
  { icon: ShoppingBag, label: "Marketplace" },
  { icon: Clock, label: "Memories" },
  { icon: Bookmark, label: "Saved" },
  { icon: Flag, label: "Pages" },
  { icon: Calendar, label: "Events" },
];

const shortcuts = [
  {
    name: "WordPress & eCommerce",
    image:
      "https://images.pexels.com/photos/265667/pexels-photo-265667.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
  },
  {
    name: "Arif Notes",
    image:
      "https://images.pexels.com/photos/301920/pexels-photo-301920.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
  },
  {
    name: "LinkedIn Mastery",
    image:
      "https://images.pexels.com/photos/267569/pexels-photo-267569.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
  },
];

export const Sidebar = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <aside className="hidden lg:block w-72 h-[calc(100vh-3.5rem)] overflow-y-auto sticky top-14 p-2">
      <div className="space-y-1">
        {menuItems.slice(0, showMore ? menuItems.length : 6).map((item) => (
          <Button
            key={item.label}
            variant="ghost"
            className={`w-full justify-start gap-3 h-12 hover:bg-fb-hover ${
              item.active ? "bg-fb-hover" : ""
            }`}
          >
            {item.image ? (
              <div className="w-9 h-9 rounded-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.label}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <item.icon className="h-5 w-5 text-fb-blue" />
            )}
            <span className="text-foreground font-medium">{item.label}</span>
          </Button>
        ))}

        <Button
          variant="ghost"
          className="w-full justify-start gap-3 h-12 hover:bg-fb-hover"
          onClick={() => setShowMore(!showMore)}
        >
          <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center">
            <ChevronDown
              className={`h-5 w-5 transition-transform ${
                showMore ? "rotate-180" : ""
              }`}
            />
          </div>
          <span className="text-foreground font-medium">
            {showMore ? "See less" : "See more"}
          </span>
        </Button>
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <h3 className="px-2 mb-2 text-muted-foreground font-semibold text-sm">
          Your shortcuts
        </h3>
        <div className="space-y-1">
          {shortcuts.map((shortcut) => (
            <Button
              key={shortcut.name}
              variant="ghost"
              className="w-full justify-start gap-3 h-12 hover:bg-fb-hover"
            >
              <div className="w-9 h-9 rounded overflow-hidden">
                <img
                  src={shortcut.image}
                  alt={shortcut.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-foreground font-medium">
                {shortcut.name}
              </span>
            </Button>
          ))}
        </div>
      </div>
    </aside>
  );
};
