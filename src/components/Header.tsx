import {
  Bell,
  Grid3x3,
  Home,
  Menu,
  MessageSquare,
  Search,
  ShoppingBag,
  Users,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border px-4 h-14 flex items-center justify-between gap-4">
      {/* Left Section */}
      <div className="flex items-center gap-2">
        <div className=" flex items-center justify-center">
          <span className="text-white font-bold text-xl">
            <img
              src="/fb-logo.webp"
              alt="logo"
              className="w-10 h-10 inline-block"
            />
          </span>
        </div>
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search Facebook"
            className="pl-10 bg-secondary border-0 rounded-full w-60 focus-visible:ring-1 focus-visible:ring-fb-blue"
          />
        </div>
      </div>

      {/* Center Navigation */}
      <nav className="hidden lg:flex items-center gap-2 flex-1 justify-center max-w-xl">
        <Button
          variant="ghost"
          size="icon"
          className="h-12 w-20 rounded-lg hover:bg-fb-hover data-[active=true]:border-b-2 data-[active=true]:border-fb-blue"
          data-active="true"
        >
          <Home className="h-6 w-6" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-12 w-20 rounded-lg hover:bg-fb-hover"
        >
          <Users className="h-6 w-6" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-12 w-20 rounded-lg hover:bg-fb-hover"
        >
          <ShoppingBag className="h-6 w-6" />
        </Button>
      </nav>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full bg-secondary hover:bg-fb-hover lg:hidden"
        >
          <Search className="h-5 w-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full bg-secondary hover:bg-fb-hover"
        >
          <Grid3x3 className="h-5 w-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full bg-secondary hover:bg-fb-hover"
        >
          <MessageSquare className="h-5 w-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full bg-secondary hover:bg-fb-hover"
        >
          <Bell className="h-5 w-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full bg-secondary hover:bg-fb-hover lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>
        <div className="w-10 h-10 rounded-full bg-muted hidden sm:block" />
      </div>
    </header>
  );
};
