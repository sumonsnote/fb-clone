import { CreatePost } from "@/components/CreatePost";
import { Header } from "@/components/Header";
import { Post } from "@/components/Post";
import { RightSidebar } from "@/components/RightSidebar";
import { Sidebar } from "@/components/Sidebar";
import { StoriesCarousel } from "@/components/StoriesCarousel";

const Index = () => {
  const currentUser = {
    name: "Md Sumon Hossain",
    image:
      "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
  };

  const posts = [
    {
      id: 1,
      author: "Tech Innovators Community",
      authorImage:
        "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
      timeAgo: "2h",
      content:
        "🚀 Exciting update! We just launched our new React course with advanced patterns and real-world projects.\n\nWhat you'll learn:\n✅ Advanced React Hooks\n✅ State Management with Redux\n✅ Performance Optimization\n✅ Testing Best Practices\n\nEarly bird discount available for the next 24 hours! 🎉",
      postImage:
        "https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=800",
      reactions: 234,
      comments: 56,
    },
    {
      id: 2,
      author: "Dev Jobs Bangladesh",
      authorImage:
        "https://images.pexels.com/photos/267569/pexels-photo-267569.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
      timeAgo: "4h",
      content:
        "🔥 Hiring Frontend Developer (Next.js)\n\nWe're looking for an experienced Frontend Developer to join our team!\n\nRequirements:\n• 2+ years experience with React/Next.js\n• Strong TypeScript skills\n• Experience with Tailwind CSS\n• Good understanding of REST APIs\n\nLocation: Remote\nSalary: Competitive\n\nInterested? Drop your portfolio in the comments! 👇",
      postImage:
        "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
      reactions: 89,
      comments: 23,
    },
    {
      id: 3,
      author: "Sarah Johnson",
      authorImage:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
      timeAgo: "6h",
      content:
        "Just finished an amazing hike at the mountains today! 🏔️ The view was absolutely breathtaking. Nature has a way of reminding us what's truly important in life.\n\n#NatureLover #HikingAdventures #MountainViews",
      postImage:
        "https://images.pexels.com/photos/1266810/pexels-photo-1266810.jpeg?auto=compress&cs=tinysrgb&w=800",
      reactions: 456,
      comments: 78,
    },
    {
      id: 4,
      author: "Digital Marketing Hub",
      authorImage:
        "https://images.pexels.com/photos/265667/pexels-photo-265667.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
      timeAgo: "8h",
      content:
        "📊 2024 Social Media Statistics You Need to Know:\n\n• 4.9 billion active social media users worldwide\n• Average person spends 2.5 hours per day on social platforms\n• Video content gets 1200% more shares than text and images combined\n• 73% of marketers believe social media marketing has been effective for their business\n\nAre you leveraging these insights in your strategy? 💡",
      postImage:
        "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
      reactions: 312,
      comments: 45,
    },
    {
      id: 5,
      author: "BestWebHostBD",
      authorImage:
        "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
      timeAgo: "10h",
      content:
        "🎉 Special Offer Alert!\n\n.COM Domain Registration - Only 1199 TK!\n\nFREE .Com Domain + Premium Hosting Package\n✓ 10 GB NVMe SSD Storage\n✓ Free SSL Certificate\n✓ 99.9% Uptime Guarantee\n✓ 24/7 Customer Support\n\nLimited time offer - Grab yours now! 🚀",
      postImage:
        "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800",
      reactions: 167,
      comments: 34,
      sponsored: true,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="flex">
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 max-w-2xl mx-auto px-4 py-4 space-y-4">
          <StoriesCarousel />
          <CreatePost
            userImage={currentUser.image}
            userName={currentUser.name}
          />

          <div className="space-y-4">
            {posts.map((post, index) => (
              <div key={post.id} style={{ animationDelay: `${index * 0.1}s` }}>
                <Post {...post} />
              </div>
            ))}
          </div>
        </main>

        <RightSidebar />
      </div>
    </div>
  );
};

export default Index;
