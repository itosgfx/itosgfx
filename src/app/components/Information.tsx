import { User, Award, Target, Zap } from "lucide-react";

export function Information() {
  const stats = [
    { label: "Projects Completed", value: "150+" },
    { label: "Happy Clients", value: "80+" },
    { label: "Years Experience", value: "5+" },
    { label: "Games Supported", value: "10+" },
  ];

  const skills = [
    {
      icon: Target,
      title: "UI/UX Design",
      description: "Creating intuitive and visually stunning user interfaces for gaming platforms",
    },
    {
      icon: Zap,
      title: "Texture Creation",
      description: "High-quality texture packs and resource packs for Minecraft and more",
    },
    {
      icon: Award,
      title: "Brand Identity",
      description: "Complete branding solutions including logos, banners, and promotional materials",
    },
    {
      icon: User,
      title: "Character Design",
      description: "Custom character designs, avatars, and in-game asset creation",
    },
  ];

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl md:text-6xl font-bold text-white">
          About Me
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Professional graphic designer specializing in gaming graphics with a passion for creating immersive visual experiences
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="p-6 rounded-xl bg-gradient-to-br from-purple-900/30 to-blue-900/30 border border-white/10 text-center space-y-2"
          >
            <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              {stat.value}
            </div>
            <div className="text-gray-300 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* About Section */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-white">My Journey</h2>
            <p className="text-gray-300 leading-relaxed">
              I started my journey in gaming graphic design 5 years ago, driven by a passion for both gaming and digital art. What began as a hobby creating custom textures for Minecraft quickly evolved into a professional career.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Today, I specialize in creating premium graphics for popular gaming platforms like Roblox and Minecraft, delivering high-quality UI designs, texture packs, character designs, and complete branding solutions for gaming projects of all sizes.
            </p>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">Platforms I Work With</h3>
            <div className="flex flex-wrap gap-3">
              {["Roblox", "Minecraft", "Discord", "Twitch", "YouTube", "Steam"].map((platform) => (
                <span
                  key={platform}
                  className="px-4 py-2 rounded-lg bg-purple-600/20 border border-purple-500/30 text-purple-300 font-medium"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-white">What I Do</h2>
          <div className="space-y-4">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 hover:border-purple-500/50 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center flex-shrink-0">
                    <skill.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-white">{skill.title}</h3>
                    <p className="text-gray-400 text-sm">{skill.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tools Section */}
      <div className="p-8 rounded-2xl bg-gradient-to-br from-purple-900/30 to-blue-900/30 border border-white/10">
        <h2 className="text-3xl font-bold text-white mb-6">Tools & Software</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Photoshop", "Illustrator", "Figma", "Blender", "After Effects", "Cinema 4D", "Aseprite", "Substance Painter"].map((tool) => (
            <div
              key={tool}
              className="p-4 rounded-lg bg-black/30 text-center text-white font-medium"
            >
              {tool}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
