import { useState } from "react";

const reactions = [
  { emoji: "👍", name: "Like", color: "text-fb-blue" },
  { emoji: "❤️", name: "Love", color: "text-red-500" },
  { emoji: "😆", name: "Haha", color: "text-yellow-500" },
  { emoji: "😮", name: "Wow", color: "text-yellow-500" },
  { emoji: "😢", name: "Sad", color: "text-yellow-500" },
  { emoji: "😠", name: "Angry", color: "text-orange-500" },
];

interface ReactionPickerProps {
  onReactionSelect: (reaction: string) => void;
  selectedReaction?: string;
}

export const ReactionPicker = ({ onReactionSelect, selectedReaction }: ReactionPickerProps) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="absolute bottom-full left-0 mb-2 bg-card rounded-full shadow-lg border border-border px-2 py-1 flex gap-1 animate-scale-in z-10">
      {reactions.map((reaction, index) => (
        <button
          key={reaction.name}
          onClick={() => onReactionSelect(reaction.name)}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
          className={`w-10 h-10 flex items-center justify-center rounded-full hover:bg-fb-hover transition-all duration-200 ${
            hoveredIndex === index ? "scale-150 -translate-y-2" : "scale-100"
          } ${selectedReaction === reaction.name ? "bg-fb-hover" : ""}`}
          title={reaction.name}
        >
          <span className="text-2xl">{reaction.emoji}</span>
        </button>
      ))}
    </div>
  );
};
