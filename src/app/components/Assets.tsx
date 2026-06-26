import { Download, Eye, Star, Filter } from "lucide-react";
import { useState } from "react";

export function Assets() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Roblox", "Minecraft", "UI Kits", "Icons", "Textures"];

  const assets = [
    {
      id: 1,
      title: "Neon Button Pack",
      category: "UI Kits",
      game: "Roblox",
      downloads: "1.2k",
      rating: 4.9,
      price: "Free",
      image: "https://via.placeholder.com/400x300/8B5CF6/ffffff?text=Neon+Buttons",
    },
    {
      id: 2,
      title: "Medieval Texture Set",
      category: "Textures",
      game: "Minecraft",
      downloads: "2.5k",
      rating: 4.8,
      price: "$15",
      image: "https://via.placeholder.com/400x300/3B82F6/ffffff?text=Medieval+Textures",
    },
    {
      id: 3,
      title: "Gaming Icons Bundle",
      category: "Icons",
      game: "Universal",
      downloads: "980",
      rating: 5.0,
      price: "Free",
      image: "https://via.placeholder.com/400x300/10B981/ffffff?text=Icon+Bundle",
    },
    {
      id: 4,
      title: "Sci-Fi UI Pack",
      category: "UI Kits",
      game: "Roblox",
      downloads: "1.8k",
      rating: 4.7,
      price: "$25",
      image: "https://via.placeholder.com/400x300/6366F1/ffffff?text=Sci-Fi+UI",
    },
    {
      id: 5,
      title: "Nature Block Textures",
      category: "Textures",
      game: "Minecraft",
      downloads: "3.2k",
      rating: 4.9,
      price: "$20",
      image: "https://via.placeholder.com/400x300/059669/ffffff?text=Nature+Blocks",
    },
    {
      id: 6,
      title: "Achievement Badges",
      category: "Icons",
      game: "Universal",
      downloads: "1.5k",
      rating: 4.8,
      price: "Free",
      image: "https://via.placeholder.com/400x300/F59E0B/ffffff?text=Badges",
    },
    {
      id: 7,
      title: "Cyberpunk HUD",
      category: "UI Kits",
      game: "Roblox",
      downloads: "890",
      rating: 5.0,
      price: "$30",
      image: "https://via.placeholder.com/400x300/EC4899/ffffff?text=Cyberpunk+HUD",
    },
    {
      id: 8,
      title: "Fantasy Weapon Icons",
      category: "Icons",
      game: "Roblox",
      downloads: "2.1k",
      rating: 4.9,
      price: "$10",
      image: "https://via.placeholder.com/400x300/EF4444/ffffff?text=Weapon+Icons",
    },
  ];

  const filteredAssets =
    selectedCategory === "All"
      ? assets
      : assets.filter((asset) =>
          selectedCategory === "Roblox" || selectedCategory === "Minecraft"
            ? asset.game === selectedCategory
            : asset.category === selectedCategory
        );

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl md:text-6xl font-bold text-white">
          Asset Store
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Download premium and free assets for your gaming projects. All assets come with commercial licenses.
        </p>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-gray-300">
          <Filter className="w-5 h-5" />
          <span className="font-medium">Filter:</span>
        </div>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selectedCategory === category
                ? "bg-purple-600 text-white shadow-lg shadow-purple-500/50"
                : "bg-white/5 text-gray-300 hover:bg-white/10"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Assets Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredAssets.map((asset) => (
          <div
            key={asset.id}
            className="group rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 hover:border-purple-500/50 transition-all overflow-hidden"
          >
            <div className="aspect-video bg-gradient-to-br from-purple-600/20 to-blue-600/20 flex items-center justify-center text-gray-400">
              <div className="text-center p-4">
                <p className="text-sm opacity-70">{asset.title}</p>
              </div>
            </div>

            <div className="p-4 space-y-3">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white line-clamp-1">{asset.title}</h3>
                  <span className="text-purple-300 font-bold flex-shrink-0">{asset.price}</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2 py-1 rounded bg-purple-600/30 text-purple-300">
                    {asset.game}
                  </span>
                  <span className="px-2 py-1 rounded bg-blue-600/30 text-blue-300">
                    {asset.category}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-400">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span>{asset.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Download className="w-4 h-4" />
                  <span>{asset.downloads}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 px-4 py-2 rounded-lg bg-purple-600 text-white text-sm font-medium hover:bg-purple-700 transition-colors flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  Download
                </button>
                <button className="px-4 py-2 rounded-lg bg-white/5 text-gray-300 hover:bg-white/10 transition-colors">
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="p-8 rounded-2xl bg-gradient-to-br from-purple-900/50 to-blue-900/50 border border-purple-500/50 text-center space-y-4">
        <h2 className="text-3xl font-bold text-white">Need Custom Assets?</h2>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Can't find what you're looking for? I can create custom assets tailored to your specific needs.
        </p>
        <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all">
          Request Custom Assets
        </button>
      </div>
    </div>
  );
}
