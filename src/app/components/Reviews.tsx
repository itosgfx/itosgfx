import { Star, Quote } from "lucide-react";

export function Reviews() {
  const reviews = [
    {
      id: 1,
      name: "Alex Johnson",
      role: "Roblox Developer",
      avatar: "AJ",
      rating: 5,
      date: "June 2026",
      review: "Absolutely amazing work! The UI designs were exactly what I needed for my Roblox game. Very professional and delivered ahead of schedule. Highly recommend!",
      project: "Neon City UI Pack",
    },
    {
      id: 2,
      name: "Sarah Martinez",
      role: "Minecraft Server Owner",
      avatar: "SM",
      rating: 5,
      date: "May 2026",
      review: "The texture pack completely transformed our server's aesthetic. Players love it and we've seen increased engagement. Worth every penny!",
      project: "Medieval Texture Pack",
    },
    {
      id: 3,
      name: "Mike Chen",
      role: "Game Developer",
      avatar: "MC",
      rating: 5,
      date: "May 2026",
      review: "Outstanding quality and attention to detail. The branding package helped establish our game's identity. Communication was excellent throughout the process.",
      project: "Complete Branding Package",
    },
    {
      id: 4,
      name: "Emma Wilson",
      role: "Content Creator",
      avatar: "EW",
      rating: 5,
      date: "April 2026",
      review: "Perfect for my YouTube channel! The thumbnails and overlays are eye-catching and professional. My views have increased significantly.",
      project: "YouTube Graphics Pack",
    },
    {
      id: 5,
      name: "David Brown",
      role: "Discord Server Admin",
      avatar: "DB",
      rating: 4,
      date: "April 2026",
      review: "Great work on the Discord server graphics! The emotes and banners really brought our community together. Minor revision needed but overall excellent.",
      project: "Discord Server Setup",
    },
    {
      id: 6,
      name: "Lisa Anderson",
      role: "Roblox Developer",
      avatar: "LA",
      rating: 5,
      date: "March 2026",
      review: "The custom GUI elements are fantastic! They fit perfectly with my game's theme and the code was clean and well-documented. Will definitely work together again.",
      project: "Custom Game HUD",
    },
    {
      id: 7,
      name: "James Taylor",
      role: "Minecraft Builder",
      avatar: "JT",
      rating: 5,
      date: "March 2026",
      review: "Incredible resource pack! The attention to detail in every texture is impressive. My builds have never looked better.",
      project: "Fantasy Resource Pack",
    },
    {
      id: 8,
      name: "Nina Patel",
      role: "Esports Team Manager",
      avatar: "NP",
      rating: 5,
      date: "February 2026",
      review: "The team branding looks professional and cohesive across all platforms. Sponsors have complimented our new look. Couldn't be happier!",
      project: "Esports Team Branding",
    },
  ];

  const stats = [
    { value: "4.9", label: "Average Rating" },
    { value: "80+", label: "Happy Clients" },
    { value: "150+", label: "Projects Completed" },
    { value: "100%", label: "Satisfaction Rate" },
  ];

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl md:text-6xl font-bold text-white">
          Client Reviews
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          See what my clients have to say about working with me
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

      {/* Reviews Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="p-6 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 hover:border-purple-500/50 transition-all space-y-4"
          >
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                  <span className="text-white font-bold">{review.avatar}</span>
                </div>
                <div>
                  <h3 className="font-bold text-white">{review.name}</h3>
                  <p className="text-sm text-gray-400">{review.role}</p>
                </div>
              </div>
              <Quote className="w-8 h-8 text-purple-500/30" />
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < review.rating
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-600"
                  }`}
                />
              ))}
              <span className="text-sm text-gray-400 ml-2">{review.date}</span>
            </div>

            {/* Review Text */}
            <p className="text-gray-300 leading-relaxed">{review.review}</p>

            {/* Project Tag */}
            <div className="pt-2 border-t border-white/10">
              <span className="text-sm text-purple-400">Project: {review.project}</span>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="p-8 rounded-2xl bg-gradient-to-br from-purple-900/50 to-blue-900/50 border border-purple-500/50 text-center space-y-4">
        <h2 className="text-3xl font-bold text-white">Ready to Start Your Project?</h2>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Join 80+ satisfied clients and bring your gaming vision to life with professional graphic design services.
        </p>
        <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all">
          Get Started Today
        </button>
      </div>
    </div>
  );
}
