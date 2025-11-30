import { Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { Button } from "./ui/button";

const stories = [
  { 
    id: 1, 
    name: "Create story", 
    image: null,
    isCreate: true 
  },
  { 
    id: 2, 
    name: "Sarah Johnson", 
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200&h=200",
    hasStory: true 
  },
  { 
    id: 3, 
    name: "Michael Chen", 
    image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200",
    hasStory: true 
  },
  { 
    id: 4, 
    name: "Emily Davis", 
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200",
    hasStory: true 
  },
  { 
    id: 5, 
    name: "James Wilson", 
    image: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=200&h=200",
    hasStory: true 
  },
  { 
    id: 6, 
    name: "Lisa Anderson", 
    image: "https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&w=200&h=200",
    hasStory: true 
  },
  { 
    id: 7, 
    name: "David Brown", 
    image: "https://images.pexels.com/photos/1559486/pexels-photo-1559486.jpeg?auto=compress&cs=tinysrgb&w=200&h=200",
    hasStory: true 
  },
];

export const StoriesCarousel = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollability = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScrollability();
    window.addEventListener("resize", checkScrollability);
    return () => window.removeEventListener("resize", checkScrollability);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -280 : 280;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      setTimeout(checkScrollability, 300);
    }
  };

  return (
    <div className="relative group">
      {canScrollLeft && (
        <Button
          variant="ghost"
          size="icon"
          onClick={() => scroll("left")}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 h-12 w-12 rounded-full bg-card border border-border shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-fb-hover"
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>
      )}

      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 scroll-smooth"
        onScroll={checkScrollability}
      >
        {stories.map((story, index) => (
          <div
            key={story.id}
            className="flex-shrink-0 w-28 sm:w-32 h-48 rounded-xl overflow-hidden relative cursor-pointer group/story animate-fade-in"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            {story.isCreate ? (
              <div className="h-full bg-card border border-border flex flex-col hover:scale-105 transition-transform duration-200">
                <div className="flex-1 bg-gradient-to-br from-muted to-secondary flex items-center justify-center overflow-hidden">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-600 to-gray-700" />
                </div>
                <div className="p-3 flex flex-col items-center gap-2 bg-card">
                  <div className="w-10 h-10 -mt-8 rounded-full bg-fb-blue flex items-center justify-center shadow-lg">
                    <Plus className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-xs font-semibold">Create story</span>
                </div>
              </div>
            ) : (
              <div className="relative h-full group-hover/story:scale-105 transition-transform duration-200">
                <img
                  src={story.image || ""}
                  alt={story.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70" />
                <div className="absolute top-3 left-3 w-10 h-10 rounded-full border-4 border-fb-blue overflow-hidden">
                  <img
                    src={story.image || ""}
                    alt={story.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-semibold text-white line-clamp-2 drop-shadow-lg">
                    {story.name}
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {canScrollRight && (
        <Button
          variant="ghost"
          size="icon"
          onClick={() => scroll("right")}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 h-12 w-12 rounded-full bg-card border border-border shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-fb-hover"
        >
          <ChevronRight className="h-6 w-6" />
        </Button>
      )}
    </div>
  );
};
