import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Gamepad2, Star } from "lucide-react";

export function Showcase() {
  const showcaseItems = [
    {
      id: 1,
      title: "Roblox UI Pack - Neon Theme",
      game: "Roblox",
      image: "https://images.unsplash.com/photo-1654398957927-16cb1ee524fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2Jsb3glMjBnYW1lJTIwc2NyZWVuc2hvdHxlbnwxfHx8fDE3ODI0NTc5ODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "UI Design",
      featured: true,
    },
    {
      id: 2,
      title: "Minecraft Resource Pack",
      game: "Minecraft",
      image: "https://images.unsplash.com/photo-1720574989335-21b71de20ac2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5lY3JhZnQlMjBidWlsZGluZyUyMGRlc2lnbnxlbnwxfHx8fDE3ODI0NTc5OTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Textures",
      featured: true,
    },
    {
      id: 3,
      title: "Gaming HUD Interface",
      game: "Universal",
      image: "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBzZXR1cCUyMG5lb24lMjBsaWdodHN8ZW58MXx8fHwxNzgyNDE2NTEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "HUD Design",
      featured: false,
    },
    {
      id: 4,
      title: "Character Avatar Pack",
      game: "Roblox",
      image: "https://images.unsplash.com/photo-1548686304-5c3be888a00b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwcGxheWVyJTIwcHJvZmlsZXxlbnwxfHx8fDE3ODI0NTc5OTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Character Design",
      featured: false,
    },
    {
      id: 5,
      title: "Fantasy World Textures",
      game: "Minecraft",
      image: "https://images.unsplash.com/photo-1638561186238-3227892dbc18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYXJ0JTIwZ2FtaW5nfGVufDF8fHx8MTc4MjQ1Nzk5MXww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Textures",
      featured: false,
    },
    {
      id: 6,
      title: "Game Menu Interface",
      game: "Universal",
      image: "https://images.unsplash.com/photo-1744974086616-8cd4368609ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1lJTIwaW50ZXJmYWNlJTIwZGVzaWdufGVufDF8fHx8MTc4MjQ1Nzk5MXww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "UI Design",
      featured: false,
    },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/30">
          <Gamepad2 className="w-4 h-4 text-purple-400" />
          <span className="text-purple-300 text-sm">Premium Gaming Graphics</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-white">
          Design Portfolio
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Professional graphic designs for Roblox, Minecraft, and more. Elevate your game with custom UI, textures, and branding.
        </p>
      </div>

      {/* Featured Section */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-white flex items-center gap-2">
          <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {showcaseItems
            .filter((item) => item.featured)
            .map((item) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/50 to-blue-900/50 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="aspect-video overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-purple-600 text-white text-xs font-medium">
                      {item.game}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-medium">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* All Projects */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-white">All Projects</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {showcaseItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-[1.05]"
            >
              <div className="aspect-video overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 rounded bg-purple-600/30 text-purple-300 text-xs">
                    {item.game}
                  </span>
                  <span className="px-2 py-1 rounded bg-blue-600/30 text-blue-300 text-xs">
                    {item.category}
                  </span>
                </div>
                <h3 className="font-bold text-white">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
