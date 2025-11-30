import { Image, Video, Smile } from "lucide-react";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

interface CreatePostProps {
  userImage: string;
  userName: string;
}

export const CreatePost = ({ userImage, userName }: CreatePostProps) => {
  return (
    <div className="bg-card rounded-lg p-4 shadow-sm animate-slide-up">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
          <img src={userImage} alt={userName} className="w-full h-full object-cover" />
        </div>
        <input
          type="text"
          placeholder={`What's on your mind, ${userName.split(' ')[0]}?`}
          className="flex-1 bg-fb-hover hover:bg-fb-active rounded-full px-4 py-2.5 text-sm outline-none transition-colors cursor-pointer"
          readOnly
        />
      </div>
      
      <Separator className="mb-2" />
      
      <div className="flex items-center justify-around">
        <Button
          variant="ghost"
          className="flex-1 gap-2 hover:bg-fb-hover text-foreground"
        >
          <Video className="h-5 w-5 text-red-500" />
          <span className="hidden sm:inline">Live video</span>
          <span className="sm:hidden">Live</span>
        </Button>
        <Button
          variant="ghost"
          className="flex-1 gap-2 hover:bg-fb-hover text-foreground"
        >
          <Image className="h-5 w-5 text-green-500" />
          <span className="hidden sm:inline">Photo/video</span>
          <span className="sm:hidden">Photo</span>
        </Button>
        <Button
          variant="ghost"
          className="flex-1 gap-2 hover:bg-fb-hover text-foreground"
        >
          <Smile className="h-5 w-5 text-yellow-500" />
          <span className="hidden sm:inline">Feeling/activity</span>
          <span className="sm:hidden">Feeling</span>
        </Button>
      </div>
    </div>
  );
};
