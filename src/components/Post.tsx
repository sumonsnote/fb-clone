import { ThumbsUp, MessageSquare, Share2, MoreHorizontal, X } from "lucide-react";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { ReactionPicker } from "./ReactionPicker";
import { useState } from "react";

interface PostProps {
  author: string;
  authorImage: string;
  timeAgo: string;
  content: string;
  postImage?: string;
  reactions: number;
  comments: number;
  sponsored?: boolean;
}

const reactionEmojis: { [key: string]: string } = {
  Like: "👍",
  Love: "❤️",
  Haha: "😆",
  Wow: "😮",
  Sad: "😢",
  Angry: "😠",
};

export const Post = ({ 
  author, 
  authorImage,
  timeAgo, 
  content, 
  postImage,
  reactions, 
  comments, 
  sponsored 
}: PostProps) => {
  const [showReactions, setShowReactions] = useState(false);
  const [selectedReaction, setSelectedReaction] = useState<string | null>(null);
  const [reactionCount, setReactionCount] = useState(reactions);

  const handleReactionSelect = (reaction: string) => {
    if (selectedReaction === reaction) {
      setSelectedReaction(null);
      setReactionCount(reactionCount - 1);
    } else {
      if (!selectedReaction) {
        setReactionCount(reactionCount + 1);
      }
      setSelectedReaction(reaction);
    }
    setShowReactions(false);
  };

  return (
    <div className="bg-card rounded-lg shadow-sm animate-slide-up hover:shadow-md transition-shadow">
      {/* Post Header */}
      <div className="p-4 flex items-start justify-between">
        <div className="flex items-center gap-3 flex-1">
          <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
            <img src={authorImage} alt={author} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm hover:underline cursor-pointer">{author}</p>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              {timeAgo} · {sponsored && <span>Sponsored · </span>}
              <span>🌐</span>
            </p>
          </div>
        </div>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-fb-hover">
            <MoreHorizontal className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-fb-hover">
            <X className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Post Content */}
      <div className="px-4 pb-3">
        <p className="text-sm whitespace-pre-line">{content}</p>
      </div>

      {/* Post Image */}
      {postImage && (
        <div className="cursor-pointer">
          <img src={postImage} alt="Post content" className="w-full object-cover max-h-[500px]" />
        </div>
      )}

      {/* Reactions Summary */}
      <div className="px-4 py-2.5 flex items-center justify-between text-muted-foreground text-sm">
        <div className="flex items-center gap-1">
          {reactionCount > 0 && (
            <>
              <div className="flex -space-x-1">
                <div className="w-[18px] h-[18px] rounded-full bg-fb-blue flex items-center justify-center text-[10px]">
                  👍
                </div>
                <div className="w-[18px] h-[18px] rounded-full bg-red-500 flex items-center justify-center text-[10px]">
                  ❤️
                </div>
                <div className="w-[18px] h-[18px] rounded-full bg-yellow-500 flex items-center justify-center text-[10px]">
                  😆
                </div>
              </div>
              <span className="hover:underline cursor-pointer ml-1">{reactionCount}</span>
            </>
          )}
        </div>
        <div className="flex gap-2">
          <button className="hover:underline">{comments} comments</button>
          <button className="hover:underline">2 shares</button>
        </div>
      </div>

      <Separator />

      {/* Action Buttons */}
      <div className="p-1 flex items-center">
        <div className="flex-1 relative">
          <Button
            variant="ghost"
            className={`w-full gap-2 hover:bg-fb-hover rounded-lg ${
              selectedReaction 
                ? "text-fb-blue hover:text-fb-blue font-semibold" 
                : "text-muted-foreground hover:text-foreground font-semibold"
            }`}
            onMouseEnter={() => setShowReactions(true)}
            onMouseLeave={() => setTimeout(() => setShowReactions(false), 300)}
            onClick={() => handleReactionSelect(selectedReaction || "Like")}
          >
            {selectedReaction ? (
              <>
                <span className="text-xl">{reactionEmojis[selectedReaction]}</span>
                <span>{selectedReaction}</span>
              </>
            ) : (
              <>
                <ThumbsUp className="h-5 w-5" />
                <span>Like</span>
              </>
            )}
          </Button>
          {showReactions && (
            <div
              onMouseEnter={() => setShowReactions(true)}
              onMouseLeave={() => setShowReactions(false)}
            >
              <ReactionPicker
                onReactionSelect={handleReactionSelect}
                selectedReaction={selectedReaction || undefined}
              />
            </div>
          )}
        </div>
        <Button
          variant="ghost"
          className="flex-1 gap-2 hover:bg-fb-hover text-muted-foreground hover:text-foreground rounded-lg font-semibold"
        >
          <MessageSquare className="h-5 w-5" />
          <span>Comment</span>
        </Button>
        <Button
          variant="ghost"
          className="flex-1 gap-2 hover:bg-fb-hover text-muted-foreground hover:text-foreground rounded-lg font-semibold"
        >
          <Share2 className="h-5 w-5" />
          <span>Share</span>
        </Button>
      </div>
    </div>
  );
};
