import { Gift, Search, MoreHorizontal } from "lucide-react";
import { Button } from "./ui/button";

const contacts = [
  { 
    name: "Meta AI", 
    image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    online: true,
    verified: true
  },
  { 
    name: "Tasin Muhaiminul", 
    image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    online: true 
  },
  { 
    name: "Samsul Arefin", 
    image: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    online: true 
  },
  { 
    name: "Tawhidul Noman", 
    image: "https://images.pexels.com/photos/1559486/pexels-photo-1559486.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    online: false 
  },
  { 
    name: "Programmer Alamin", 
    image: "https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    online: true 
  },
  { 
    name: "Sagor Biswas", 
    image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    online: false 
  },
  { 
    name: "Soab Mahmud", 
    image: "https://images.pexels.com/photos/1415829/pexels-photo-1415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    online: true 
  },
  { 
    name: "Masud Rana", 
    image: "https://images.pexels.com/photos/1310522/pexels-photo-1310522.jpeg?auto=compress&cs=tinysrgb&w=100&h=100",
    online: true 
  },
];

export const RightSidebar = () => {
  return (
    <aside className="hidden xl:block w-80 h-[calc(100vh-3.5rem)] overflow-y-auto sticky top-14 p-4">
      {/* Birthdays */}
      <div className="mb-6">
        <h3 className="text-muted-foreground font-semibold mb-3">Birthdays</h3>
        <div className="flex items-center gap-3 p-2 hover:bg-fb-hover rounded-lg cursor-pointer transition-colors">
          <Gift className="h-8 w-8 text-fb-blue" />
          <p className="text-sm">
            <span className="font-semibold">Montashir Rohoman Jim Khan's</span> birthday is today.
          </p>
        </div>
      </div>

      {/* Contacts */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-muted-foreground font-semibold">Contacts</h3>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-fb-hover">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-fb-hover">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="space-y-1">
          {contacts.map((contact) => (
            <div
              key={contact.name}
              className="flex items-center gap-3 p-2 hover:bg-fb-hover rounded-lg cursor-pointer transition-colors group"
            >
              <div className="relative">
                <div className="w-9 h-9 rounded-full overflow-hidden">
                  <img 
                    src={contact.image} 
                    alt={contact.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                {contact.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-online-green rounded-full border-2 border-card" />
                )}
              </div>
              <span className="text-sm">{contact.name}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};
