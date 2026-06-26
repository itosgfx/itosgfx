import { Palette, Package, Sparkles, Layers, Check } from "lucide-react";

export function Services() {
  const services = [
    {
      icon: Palette,
      title: "Custom UI Design",
      price: "Starting at $150",
      description: "Professional UI/UX design for your game with modern, clean interfaces",
      features: [
        "Custom HUD design",
        "Menu interfaces",
        "Button & icon sets",
        "Responsive layouts",
        "Source files included",
      ],
      popular: false,
    },
    {
      icon: Package,
      title: "Texture Packs",
      price: "Starting at $100",
      description: "High-quality texture packs for Minecraft and other games",
      features: [
        "HD textures (16x to 512x)",
        "Consistent art style",
        "PBR support",
        "Regular updates",
        "Commercial license",
      ],
      popular: true,
    },
    {
      icon: Sparkles,
      title: "Branding Package",
      price: "Starting at $200",
      description: "Complete branding solution for your gaming project or server",
      features: [
        "Logo design",
        "Banner & thumbnails",
        "Social media kit",
        "Discord server setup",
        "Brand guidelines",
      ],
      popular: false,
    },
    {
      icon: Layers,
      title: "Asset Packs",
      price: "Starting at $80",
      description: "Ready-to-use asset collections for quick implementation",
      features: [
        "Icons & badges",
        "Particle effects",
        "Loading screens",
        "Achievement designs",
        "Instant download",
      ],
      popular: false,
    },
  ];

  const addons = [
    "Rush delivery (+50%)",
    "Unlimited revisions (+$50)",
    "Source files (+$30)",
    "Commercial license (+$100)",
    "Exclusive rights (+$200)",
  ];

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl md:text-6xl font-bold text-white">
          Services
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Professional graphic design services tailored for gaming platforms. Choose the package that fits your needs.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className={`relative p-8 rounded-2xl border transition-all hover:scale-[1.02] ${
              service.popular
                ? "bg-gradient-to-br from-purple-900/50 to-blue-900/50 border-purple-500/50 shadow-lg shadow-purple-500/20"
                : "bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-white/10"
            }`}
          >
            {service.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-medium">
                Most Popular
              </div>
            )}
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center flex-shrink-0">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                  <p className="text-purple-300 font-medium">{service.price}</p>
                </div>
              </div>

              <p className="text-gray-300">{service.description}</p>

              <div className="space-y-3">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-green-400" />
                    </div>
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <button className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all">
                Get Started
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add-ons Section */}
      <div className="p-8 rounded-2xl bg-gradient-to-br from-purple-900/30 to-blue-900/30 border border-white/10">
        <h2 className="text-3xl font-bold text-white mb-6">Available Add-ons</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {addons.map((addon, index) => (
            <div
              key={index}
              className="p-4 rounded-lg bg-black/30 border border-white/10 text-gray-300 flex items-center gap-2"
            >
              <Check className="w-5 h-5 text-purple-400 flex-shrink-0" />
              <span>{addon}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Process Section */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-white text-center">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { step: "01", title: "Contact", desc: "Reach out with your project details" },
            { step: "02", title: "Discuss", desc: "We'll discuss your vision and requirements" },
            { step: "03", title: "Create", desc: "I'll design and share previews for feedback" },
            { step: "04", title: "Deliver", desc: "Receive final files and full support" },
          ].map((item, index) => (
            <div key={index} className="text-center space-y-3">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">{item.step}</span>
              </div>
              <h3 className="text-xl font-bold text-white">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
