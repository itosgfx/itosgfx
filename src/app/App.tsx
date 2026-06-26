import { useState, useEffect, useRef } from "react";
import {
  Twitter, Instagram, Youtube, Mail, MessageCircle,
  Gamepad2, Star, Palette, Package, Sparkles, Layers,
  Check, User, Award, Target, Zap, Download, Eye, Filter,
  Quote, Send, MapPin, Clock,
} from "lucide-react";

const sections = [
  { id: "showcase", label: "Showcase" },
  { id: "information", label: "Information" },
  { id: "services", label: "Services" },
  { id: "assets", label: "Assets" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

const socials = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: MessageCircle, href: "#", label: "Discord" },
  { icon: Mail, href: "#", label: "Email" },
];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

// ─── Showcase ────────────────────────────────────────────────────────────────
const showcaseItems = [
  { id: 1, title: "Roblox UI Pack - Neon Theme", game: "Roblox", image: "https://images.unsplash.com/photo-1654398957927-16cb1ee524fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", category: "UI Design", featured: true },
  { id: 2, title: "Minecraft Resource Pack", game: "Minecraft", image: "https://images.unsplash.com/photo-1720574989335-21b71de20ac2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", category: "Textures", featured: true },
  { id: 3, title: "Gaming HUD Interface", game: "Universal", image: "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", category: "HUD Design", featured: false },
  { id: 4, title: "Character Avatar Pack", game: "Roblox", image: "https://images.unsplash.com/photo-1548686304-5c3be888a00b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", category: "Character Design", featured: false },
  { id: 5, title: "Fantasy World Textures", game: "Minecraft", image: "https://images.unsplash.com/photo-1638561186238-3227892dbc18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", category: "Textures", featured: false },
  { id: 6, title: "Game Menu Interface", game: "Universal", image: "https://images.unsplash.com/photo-1744974086616-8cd4368609ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", category: "UI Design", featured: false },
];

function ShowcaseSection() {
  return (
    <section id="showcase" className="space-y-14">
      <div className="text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-900/40 border border-red-700/40">
          <Gamepad2 className="w-4 h-4 text-red-400" />
          <span className="text-red-300 text-sm font-medium tracking-wide">Premium Gaming Graphics</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
          Design{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-300">
            Portfolio
          </span>
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Professional graphic designs for Roblox, Minecraft, and more. Elevate your game with custom UI, textures, and branding.
        </p>
      </div>

      <div className="space-y-5">
        <h2 className="text-3xl font-bold text-white flex items-center gap-2">
          <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" /> Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {showcaseItems.filter((i) => i.featured).map((item) => (
            <div key={item.id} className="group relative overflow-hidden rounded-2xl bg-red-950/40 border border-red-900/30 hover:border-red-500/50 transition-all duration-300 hover:scale-[1.02]">
              <div className="aspect-video overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-red-700 text-white text-xs font-medium">{item.game}</span>
                  <span className="px-3 py-1 rounded-full bg-rose-800 text-white text-xs font-medium">{item.category}</span>
                </div>
                <h3 className="text-2xl font-bold text-white">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        <h2 className="text-3xl font-bold text-white">All Projects</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {showcaseItems.map((item) => (
            <div key={item.id} className="group relative overflow-hidden rounded-xl bg-red-950/30 border border-red-900/20 hover:border-red-500/50 transition-all duration-300 hover:scale-[1.04]">
              <div className="aspect-video overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 rounded bg-red-800/40 text-red-300 text-xs">{item.game}</span>
                  <span className="px-2 py-1 rounded bg-rose-800/40 text-rose-300 text-xs">{item.category}</span>
                </div>
                <h3 className="font-bold text-white">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Information ─────────────────────────────────────────────────────────────
const stats = [
  { label: "Projects Completed", value: "150+" },
  { label: "Happy Clients", value: "80+" },
  { label: "Years Experience", value: "5+" },
  { label: "Games Supported", value: "10+" },
];

const skills = [
  { icon: Target, title: "UI/UX Design", description: "Creating intuitive and visually stunning user interfaces for gaming platforms" },
  { icon: Zap, title: "Texture Creation", description: "High-quality texture packs and resource packs for Minecraft and more" },
  { icon: Award, title: "Brand Identity", description: "Complete branding solutions including logos, banners, and promotional materials" },
  { icon: User, title: "Character Design", description: "Custom character designs, avatars, and in-game asset creation" },
];

function InformationSection() {
  return (
    <section id="information" className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-5xl md:text-6xl font-black text-white">
          About <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-300">Me</span>
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Professional graphic designer specializing in gaming graphics with a passion for creating immersive visual experiences
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {stats.map((stat, i) => (
          <div key={i} className="p-6 rounded-xl bg-red-950/40 border border-red-900/30 text-center space-y-2">
            <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-300">{stat.value}</div>
            <div className="text-gray-300 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-3xl font-bold text-white">My Journey</h3>
            <p className="text-gray-300 leading-relaxed">
              I started my journey in gaming graphic design 5 years ago, driven by a passion for both gaming and digital art. What began as a hobby creating custom textures for Minecraft quickly evolved into a professional career.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Today I specialize in premium graphics for Roblox, Minecraft, and beyond — delivering UI designs, texture packs, character designs, and complete branding solutions.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">Platforms I Work With</h3>
            <div className="flex flex-wrap gap-3">
              {["Roblox", "Minecraft", "Discord", "Twitch", "YouTube", "Steam"].map((p) => (
                <span key={p} className="px-4 py-2 rounded-lg bg-red-900/30 border border-red-700/40 text-red-300 font-medium">{p}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-3xl font-bold text-white">What I Do</h3>
          <div className="space-y-4">
            {skills.map((skill, i) => (
              <div key={i} className="p-4 rounded-xl bg-red-950/30 border border-red-900/20 hover:border-red-500/40 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-700 to-rose-800 flex items-center justify-center flex-shrink-0">
                    <skill.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{skill.title}</h4>
                    <p className="text-gray-400 text-sm">{skill.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-8 rounded-2xl bg-red-950/40 border border-red-900/30">
        <h3 className="text-3xl font-bold text-white mb-6">Tools & Software</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Photoshop", "Illustrator", "Figma", "Blender", "After Effects", "Cinema 4D", "Aseprite", "Substance Painter"].map((tool) => (
            <div key={tool} className="p-4 rounded-lg bg-black/30 text-center text-white font-medium">{tool}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Services ─────────────────────────────────────────────────────────────────
const services = [
  { icon: Palette, title: "Custom UI Design", price: "Starting at $150", description: "Professional UI/UX design for your game with modern, clean interfaces", features: ["Custom HUD design", "Menu interfaces", "Button & icon sets", "Responsive layouts", "Source files included"], popular: false },
  { icon: Package, title: "Texture Packs", price: "Starting at $100", description: "High-quality texture packs for Minecraft and other games", features: ["HD textures (16x to 512x)", "Consistent art style", "PBR support", "Regular updates", "Commercial license"], popular: true },
  { icon: Sparkles, title: "Branding Package", price: "Starting at $200", description: "Complete branding solution for your gaming project or server", features: ["Logo design", "Banner & thumbnails", "Social media kit", "Discord server setup", "Brand guidelines"], popular: false },
  { icon: Layers, title: "Asset Packs", price: "Starting at $80", description: "Ready-to-use asset collections for quick implementation", features: ["Icons & badges", "Particle effects", "Loading screens", "Achievement designs", "Instant download"], popular: false },
];

function ServicesSection() {
  return (
    <section id="services" className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-5xl md:text-6xl font-black text-white">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-300">Services</span>
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Professional graphic design services tailored for gaming platforms. Choose the package that fits your needs.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {services.map((service, i) => (
          <div key={i} className={`relative p-8 rounded-2xl border transition-all hover:scale-[1.02] ${service.popular ? "bg-gradient-to-br from-red-950/70 to-rose-950/50 border-red-600/50 shadow-lg shadow-red-900/30" : "bg-red-950/30 border-red-900/20"}`}>
            {service.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-red-700 to-rose-700 text-white text-sm font-medium">
                Most Popular
              </div>
            )}
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-700 to-rose-800 flex items-center justify-center flex-shrink-0">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                  <p className="text-red-300 font-medium">{service.price}</p>
                </div>
              </div>
              <p className="text-gray-300">{service.description}</p>
              <div className="space-y-3">
                {service.features.map((f, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-green-400" />
                    </div>
                    <span className="text-gray-300 text-sm">{f}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => scrollToSection("contact")}
                className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-red-700 to-rose-700 text-white font-medium hover:shadow-lg hover:shadow-red-900/50 transition-all"
              >
                Get Started
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="p-8 rounded-2xl bg-red-950/40 border border-red-900/30">
        <h3 className="text-3xl font-bold text-white mb-6">Available Add-ons</h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {["Rush delivery (+50%)", "Unlimited revisions (+$50)", "Source files (+$30)", "Commercial license (+$100)", "Exclusive rights (+$200)"].map((addon, i) => (
            <div key={i} className="p-4 rounded-lg bg-black/30 border border-red-900/20 text-gray-300 flex items-center gap-2">
              <Check className="w-5 h-5 text-red-400 flex-shrink-0" />
              <span>{addon}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-3xl font-bold text-white text-center">How It Works</h3>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { step: "01", title: "Contact", desc: "Reach out with your project details" },
            { step: "02", title: "Discuss", desc: "We'll discuss your vision and requirements" },
            { step: "03", title: "Create", desc: "I'll design and share previews for feedback" },
            { step: "04", title: "Deliver", desc: "Receive final files and full support" },
          ].map((item, i) => (
            <div key={i} className="text-center space-y-3">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-red-700 to-rose-800 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">{item.step}</span>
              </div>
              <h4 className="text-xl font-bold text-white">{item.title}</h4>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Assets ───────────────────────────────────────────────────────────────────
const assetCategories = ["All", "Roblox", "Minecraft", "UI Kits", "Icons", "Textures"];

const assets = [
  { id: 1, title: "Neon Button Pack", category: "UI Kits", game: "Roblox", downloads: "1.2k", rating: 4.9, price: "Free" },
  { id: 2, title: "Medieval Texture Set", category: "Textures", game: "Minecraft", downloads: "2.5k", rating: 4.8, price: "$15" },
  { id: 3, title: "Gaming Icons Bundle", category: "Icons", game: "Universal", downloads: "980", rating: 5.0, price: "Free" },
  { id: 4, title: "Sci-Fi UI Pack", category: "UI Kits", game: "Roblox", downloads: "1.8k", rating: 4.7, price: "$25" },
  { id: 5, title: "Nature Block Textures", category: "Textures", game: "Minecraft", downloads: "3.2k", rating: 4.9, price: "$20" },
  { id: 6, title: "Achievement Badges", category: "Icons", game: "Universal", downloads: "1.5k", rating: 4.8, price: "Free" },
  { id: 7, title: "Cyberpunk HUD", category: "UI Kits", game: "Roblox", downloads: "890", rating: 5.0, price: "$30" },
  { id: 8, title: "Fantasy Weapon Icons", category: "Icons", game: "Roblox", downloads: "2.1k", rating: 4.9, price: "$10" },
];

function AssetsSection() {
  const [selected, setSelected] = useState("All");
  const filtered = selected === "All" ? assets : assets.filter((a) =>
    selected === "Roblox" || selected === "Minecraft" ? a.game === selected : a.category === selected
  );

  return (
    <section id="assets" className="space-y-10">
      <div className="text-center space-y-4">
        <h2 className="text-5xl md:text-6xl font-black text-white">
          Asset <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-300">Store</span>
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Download premium and free assets for your gaming projects. All assets come with commercial licenses.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-gray-300">
          <Filter className="w-5 h-5" />
          <span className="font-medium">Filter:</span>
        </div>
        {assetCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${selected === cat ? "bg-red-700 text-white shadow-lg shadow-red-900/50" : "bg-white/5 text-gray-300 hover:bg-white/10"}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((asset) => (
          <div key={asset.id} className="group rounded-xl bg-red-950/30 border border-red-900/20 hover:border-red-500/40 transition-all overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-red-900/30 to-rose-900/20 flex items-center justify-center">
              <p className="text-sm text-gray-400 opacity-70 p-4 text-center">{asset.title}</p>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white line-clamp-1">{asset.title}</h3>
                <span className="text-red-300 font-bold flex-shrink-0">{asset.price}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="px-2 py-1 rounded bg-red-800/40 text-red-300">{asset.game}</span>
                <span className="px-2 py-1 rounded bg-rose-800/40 text-rose-300">{asset.category}</span>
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
                <button className="flex-1 px-4 py-2 rounded-lg bg-red-700 text-white text-sm font-medium hover:bg-red-600 transition-colors flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" /> Download
                </button>
                <button className="px-4 py-2 rounded-lg bg-white/5 text-gray-300 hover:bg-white/10 transition-colors">
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-8 rounded-2xl bg-gradient-to-br from-red-950/60 to-rose-950/40 border border-red-700/40 text-center space-y-4">
        <h3 className="text-3xl font-bold text-white">Need Custom Assets?</h3>
        <p className="text-gray-300 max-w-2xl mx-auto">
          {"Can't find what you're looking for? I can create custom assets tailored to your specific needs."}
        </p>
        <button
          onClick={() => scrollToSection("contact")}
          className="px-8 py-3 rounded-lg bg-gradient-to-r from-red-700 to-rose-700 text-white font-medium hover:shadow-lg hover:shadow-red-900/50 transition-all"
        >
          Request Custom Assets
        </button>
      </div>
    </section>
  );
}

// ─── Reviews ─────────────────────────────────────────────────────────────────
const reviews = [
  { id: 1, name: "Alex Johnson", role: "Roblox Developer", avatar: "AJ", rating: 5, date: "June 2026", review: "Absolutely amazing work! The UI designs were exactly what I needed for my Roblox game. Very professional and delivered ahead of schedule.", project: "Neon City UI Pack" },
  { id: 2, name: "Sarah Martinez", role: "Minecraft Server Owner", avatar: "SM", rating: 5, date: "May 2026", review: "The texture pack completely transformed our server's aesthetic. Players love it and we've seen increased engagement. Worth every penny!", project: "Medieval Texture Pack" },
  { id: 3, name: "Mike Chen", role: "Game Developer", avatar: "MC", rating: 5, date: "May 2026", review: "Outstanding quality and attention to detail. The branding package helped establish our game's identity. Communication was excellent throughout.", project: "Complete Branding Package" },
  { id: 4, name: "Emma Wilson", role: "Content Creator", avatar: "EW", rating: 5, date: "April 2026", review: "Perfect for my YouTube channel! The thumbnails and overlays are eye-catching and professional. My views have increased significantly.", project: "YouTube Graphics Pack" },
  { id: 5, name: "David Brown", role: "Discord Server Admin", avatar: "DB", rating: 4, date: "April 2026", review: "Great work on the Discord server graphics! The emotes and banners really brought our community together. Minor revision needed but overall excellent.", project: "Discord Server Setup" },
  { id: 6, name: "Lisa Anderson", role: "Roblox Developer", avatar: "LA", rating: 5, date: "March 2026", review: "The custom GUI elements are fantastic! They fit perfectly with my game's theme and the code was clean and well-documented. Will definitely work together again.", project: "Custom Game HUD" },
];

const reviewStats = [
  { value: "4.9", label: "Average Rating" },
  { value: "80+", label: "Happy Clients" },
  { value: "150+", label: "Projects Completed" },
  { value: "100%", label: "Satisfaction Rate" },
];

function ReviewsSection() {
  return (
    <section id="reviews" className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-5xl md:text-6xl font-black text-white">
          Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-300">Reviews</span>
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">See what my clients have to say about working with me</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {reviewStats.map((s, i) => (
          <div key={i} className="p-6 rounded-xl bg-red-950/40 border border-red-900/30 text-center space-y-2">
            <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-300">{s.value}</div>
            <div className="text-gray-300 text-sm">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {reviews.map((r) => (
          <div key={r.id} className="p-6 rounded-xl bg-red-950/30 border border-red-900/20 hover:border-red-500/40 transition-all space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-700 to-rose-800 flex items-center justify-center">
                  <span className="text-white font-bold">{r.avatar}</span>
                </div>
                <div>
                  <h4 className="font-bold text-white">{r.name}</h4>
                  <p className="text-sm text-gray-400">{r.role}</p>
                </div>
              </div>
              <Quote className="w-8 h-8 text-red-700/40" />
            </div>
            <div className="flex items-center gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < r.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-600"}`} />
              ))}
              <span className="text-sm text-gray-400 ml-2">{r.date}</span>
            </div>
            <p className="text-gray-300 leading-relaxed">{r.review}</p>
            <div className="pt-2 border-t border-red-900/30">
              <span className="text-sm text-red-400">Project: {r.project}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="p-8 rounded-2xl bg-gradient-to-br from-red-950/60 to-rose-950/40 border border-red-700/40 text-center space-y-4">
        <h3 className="text-3xl font-bold text-white">Ready to Start Your Project?</h3>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Join 80+ satisfied clients and bring your gaming vision to life with professional graphic design services.
        </p>
        <button
          onClick={() => scrollToSection("contact")}
          className="px-8 py-3 rounded-lg bg-gradient-to-r from-red-700 to-rose-700 text-white font-medium hover:shadow-lg hover:shadow-red-900/50 transition-all"
        >
          Get Started Today
        </button>
      </div>
    </section>
  );
}

// ─── Contact ─────────────────────────────────────────────────────────────────
function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", service: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! I'll get back to you soon.");
    setFormData({ name: "", email: "", service: "", message: "" });
  };

  const contactMethods = [
    { icon: Mail, title: "Email", value: "contact@gamedesigns.com", description: "Send me an email anytime", link: "mailto:contact@gamedesigns.com" },
    { icon: MessageCircle, title: "Discord", value: "GameDesigns#1234", description: "Add me on Discord", link: "#" },
    { icon: Twitter, title: "Twitter", value: "@gamedesigns", description: "Follow for updates", link: "#" },
  ];

  const socialLinks = [
    { icon: Twitter, name: "Twitter", handle: "@gamedesigns", color: "from-sky-700 to-sky-800", link: "#" },
    { icon: Instagram, name: "Instagram", handle: "@gamedesigns", color: "from-pink-700 to-rose-800", link: "#" },
    { icon: Youtube, name: "YouTube", handle: "GameDesigns", color: "from-red-700 to-red-900", link: "#" },
    { icon: MessageCircle, name: "Discord", handle: "Join Server", color: "from-indigo-700 to-indigo-900", link: "#" },
    { icon: Mail, name: "Email", handle: "contact@gamedesigns.com", color: "from-red-800 to-rose-900", link: "mailto:contact@gamedesigns.com" },
  ];

  const serviceOptions = ["UI/UX Design", "Texture Pack", "Branding Package", "Asset Pack", "Custom Request"];

  return (
    <section id="contact" className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-5xl md:text-6xl font-black text-white">
          Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-300">Touch</span>
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          {"Ready to start your project? Let's discuss how I can help bring your gaming vision to life."}
        </p>
      </div>

      {/* Social Media Buttons */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white text-center">Find Me On</h3>
        <div className="flex flex-wrap justify-center gap-3">
          {socialLinks.map((s) => (
            <a
              key={s.name}
              href={s.link}
              className={`flex items-center gap-3 px-5 py-3 rounded-xl bg-gradient-to-r ${s.color} text-white font-medium hover:scale-105 hover:shadow-lg transition-all`}
            >
              <s.icon className="w-5 h-5" />
              <span>{s.name}</span>
              <span className="text-white/60 text-sm font-normal">{s.handle}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {contactMethods.map((m, i) => (
          <a key={i} href={m.link} className="p-6 rounded-xl bg-red-950/30 border border-red-900/20 hover:border-red-500/40 transition-all hover:scale-105 space-y-3 block">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-700 to-rose-800 flex items-center justify-center">
              <m.icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-white">{m.title}</h4>
              <p className="text-red-300 font-medium">{m.value}</p>
              <p className="text-sm text-gray-400">{m.description}</p>
            </div>
          </a>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <h3 className="text-3xl font-bold text-white">Send a Message</h3>
            <p className="text-gray-400 mt-1">{"Fill out the form below and I'll respond within 24 hours"}</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Your Name</label>
              <input
                type="text" required value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-red-950/40 border border-red-900/30 text-white placeholder-gray-500 focus:border-red-500 focus:outline-none transition-colors"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Email Address</label>
              <input
                type="email" required value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-red-950/40 border border-red-900/30 text-white placeholder-gray-500 focus:border-red-500 focus:outline-none transition-colors"
                placeholder="john@example.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Service Interested In</label>
              <select
                required value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-red-950/40 border border-red-900/30 text-white focus:border-red-500 focus:outline-none transition-colors"
              >
                <option value="">Select a service</option>
                {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Project Details</label>
              <textarea
                required rows={6} value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-red-950/40 border border-red-900/30 text-white placeholder-gray-500 focus:border-red-500 focus:outline-none transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <button type="submit" className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-red-700 to-rose-700 text-white font-medium hover:shadow-lg hover:shadow-red-900/50 transition-all flex items-center justify-center gap-2">
              <Send className="w-5 h-5" /> Send Message
            </button>
          </form>
        </div>

        <div className="space-y-5">
          <div className="p-6 rounded-xl bg-red-950/40 border border-red-900/30 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-700 to-rose-800 flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-white">Availability</h4>
                <p className="text-sm text-gray-400">Currently accepting new projects</p>
              </div>
            </div>
            <div className="space-y-2 text-sm text-gray-300">
              <p>• Response time: Within 24 hours</p>
              <p>• Average project delivery: 5–10 days</p>
              <p>• Rush delivery available</p>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-red-950/30 border border-red-900/20 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-700 to-rose-800 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-white">Based In</h4>
                <p className="text-sm text-gray-400">Remote — Working Worldwide</p>
              </div>
            </div>
            <p className="text-sm text-gray-300">Working with clients globally across all time zones via Discord, Zoom, or your preferred platform.</p>
          </div>

          <div className="p-6 rounded-xl bg-red-950/30 border border-red-900/20 space-y-4">
            <h4 className="font-bold text-white">Quick FAQ</h4>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-medium text-red-300">Do you offer refunds?</p>
                <p className="text-gray-400">Yes, satisfaction guaranteed or your money back.</p>
              </div>
              <div>
                <p className="font-medium text-red-300">What file formats do you provide?</p>
                <p className="text-gray-400">PSD, AI, PNG, SVG, and more based on your needs.</p>
              </div>
              <div>
                <p className="font-medium text-red-300">Can I request revisions?</p>
                <p className="text-gray-400">Yes, all packages include 2–3 free revisions.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [activeSection, setActiveSection] = useState("showcase");
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #0f0505 0%, #1c0808 40%, #200a0a 70%, #120404 100%)" }}>
      {/* Ambient background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-20" style={{ background: "radial-gradient(circle, #7f1d1d, transparent)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl opacity-15" style={{ background: "radial-gradient(circle, #881337, transparent)" }} />
        <div className="absolute top-1/2 left-0 w-[300px] h-[300px] rounded-full blur-3xl opacity-10" style={{ background: "radial-gradient(circle, #9f1239, transparent)" }} />
      </div>

      <div className="relative z-10">
        {/* ── Sticky Nav ── */}
        <header className="sticky top-0 z-50 border-b border-red-900/30 backdrop-blur-md" style={{ background: "rgba(15,5,5,0.85)" }}>
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              {/* Brand */}
              <button onClick={() => scrollToSection("showcase")} className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-gradient-to-br from-red-700 to-rose-800 rounded-lg flex items-center justify-center shadow-lg shadow-red-900/50">
                  <span className="text-white text-xl font-black">GD</span>
                </div>
                <div className="text-left">
                  <div className="text-white text-xl font-black tracking-tight leading-none">GameDesigns</div>
                  <div className="text-red-400 text-xs font-medium">Premium Gaming Graphics</div>
                </div>
              </button>

              {/* Desktop nav */}
              <nav className="hidden md:flex items-center gap-1">
                {sections.map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeSection === id
                        ? "bg-red-700 text-white shadow-lg shadow-red-900/50"
                        : "text-gray-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </nav>

              {/* Social icons + Order Now */}
              <div className="hidden lg:flex items-center gap-2">
                {socials.map((s) => (
                  <button
                    key={s.label}
                    onClick={() => scrollToSection("contact")}
                    aria-label={s.label}
                    title={s.label}
                    className="w-9 h-9 rounded-lg bg-white/5 border border-red-900/20 hover:bg-red-800/50 hover:border-red-600/40 flex items-center justify-center transition-all hover:scale-110"
                  >
                    <s.icon className="w-4 h-4 text-gray-300" />
                  </button>
                ))}
                <div className="w-px h-6 bg-red-900/40 mx-1" />
                <button
                  onClick={() => scrollToSection("contact")}
                  className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-red-700 to-rose-700 text-white font-bold text-sm hover:shadow-lg hover:shadow-red-900/60 hover:scale-105 transition-all"
                >
                  Order Now!
                </button>
              </div>
            </div>

            {/* Mobile nav */}
            <nav className="md:hidden flex gap-2 mt-4 overflow-x-auto pb-1 scrollbar-none">
              {sections.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all flex-shrink-0 ${
                    activeSection === id ? "bg-red-700 text-white" : "text-gray-300 bg-white/5"
                  }`}
                >
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </header>

        {/* ── Sections ── */}
        <main className="container mx-auto px-6 py-16 space-y-32">
          <ShowcaseSection />
          <div className="h-px bg-gradient-to-r from-transparent via-red-900/50 to-transparent" />
          <InformationSection />
          <div className="h-px bg-gradient-to-r from-transparent via-red-900/50 to-transparent" />
          <ServicesSection />
          <div className="h-px bg-gradient-to-r from-transparent via-red-900/50 to-transparent" />
          <AssetsSection />
          <div className="h-px bg-gradient-to-r from-transparent via-red-900/50 to-transparent" />
          <ReviewsSection />
          <div className="h-px bg-gradient-to-r from-transparent via-red-900/50 to-transparent" />
          <ContactSection />
        </main>

        {/* ── Footer ── */}
        <footer className="border-t border-red-900/30 mt-20" style={{ background: "rgba(15,5,5,0.6)" }}>
          <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">© 2026 GameDesigns. All rights reserved.</p>
            <button onClick={() => scrollToSection("contact")} className="text-red-400/60 hover:text-red-300 text-sm transition-colors">
              Contact & Socials ↑
            </button>
            <div className="flex items-center gap-2 hidden">
              {socials.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-red-700 flex items-center justify-center transition-all"
                >
                  <s.icon className="w-4 h-4 text-gray-400" />
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
