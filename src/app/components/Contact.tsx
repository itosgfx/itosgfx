import { Mail, MessageCircle, Twitter, Instagram, Youtube, Send, MapPin, Clock } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert("Thank you for your message! I'll get back to you soon.");
    setFormData({ name: "", email: "", service: "", message: "" });
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "skrrtyt23@gmail.com",
      description: "Send me an email anytime",
      link: "mailto:contact@gamedesigns.com",
    },
    {
      icon: MessageCircle,
      title: "Discord",
      value: "GameDesigns#1234",
      description: "Add me on Discord",
      link: "#",
    },
    {
      icon: Twitter,
      title: "Twitter",
      value: "@gamedesigns",
      description: "Follow for updates",
      link: "#",
    },
  ];

  const socialPlatforms = [
    { icon: Twitter, name: "Twitter", handle: "@gamedesigns", link: "#" },
    { icon: Instagram, name: "Instagram", handle: "@gamedesigns", link: "#" },
    { icon: Youtube, name: "YouTube", handle: "GameDesigns", link: "#" },
    { icon: MessageCircle, name: "Discord", handle: "Join Server", link: "#" },
  ];

  const services = [
    "UI/UX Design",
    "Texture Pack",
    "Branding Package",
    "Asset Pack",
    "Custom Request",
  ];

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl md:text-6xl font-bold text-white">
          Get In Touch
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Ready to start your project? Let's discuss how I can help bring your gaming vision to life.
        </p>
      </div>

      {/* Contact Methods */}
      <div className="grid md:grid-cols-3 gap-6">
        {contactMethods.map((method, index) => (
          <a
            key={index}
            href={method.link}
            className="p-6 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 hover:border-purple-500/50 transition-all hover:scale-105 space-y-3"
          >
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
              <method.icon className="w-6 h-6 text-white" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-white">{method.title}</h3>
              <p className="text-purple-300 font-medium">{method.value}</p>
              <p className="text-sm text-gray-400">{method.description}</p>
            </div>
          </a>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Contact Form */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-white">Send a Message</h2>
            <p className="text-gray-400">Fill out the form below and I'll respond within 24 hours</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-gray-300">
                Your Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-white/10 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none transition-colors"
                placeholder="John Doe"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-gray-300">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-white/10 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none transition-colors"
                placeholder="john@example.com"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="service" className="text-sm font-medium text-gray-300">
                Service Interested In
              </label>
              <select
                id="service"
                required
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-white/10 text-white focus:border-purple-500 focus:outline-none transition-colors"
              >
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-gray-300">
                Project Details
              </label>
              <textarea
                id="message"
                required
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-white/10 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Send Message
            </button>
          </form>
        </div>

        {/* Additional Info */}
        <div className="space-y-6">
          {/* Availability */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-purple-900/30 to-blue-900/30 border border-white/10 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-white">Availability</h3>
                <p className="text-sm text-gray-400">Currently accepting new projects</p>
              </div>
            </div>
            <div className="space-y-2 text-sm text-gray-300">
              <p>• Response time: Within 24 hours</p>
              <p>• Average project delivery: 5-10 days</p>
              <p>• Rush delivery available</p>
            </div>
          </div>

          {/* Location */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-white">Based In</h3>
                <p className="text-sm text-gray-400">Remote - Working Worldwide</p>
              </div>
            </div>
            <div className="space-y-2 text-sm text-gray-300">
              <p>Working with clients globally across all time zones. Remote collaboration via Discord, Zoom, or your preferred platform.</p>
            </div>
          </div>

          {/* Social Media */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 space-y-4">
            <h3 className="font-bold text-white">Connect on Social Media</h3>
            <div className="grid grid-cols-2 gap-3">
              {socialPlatforms.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.link}
                  className="p-4 rounded-lg bg-black/30 hover:bg-purple-600/20 border border-white/10 hover:border-purple-500/50 transition-all space-y-2"
                >
                  <platform.icon className="w-6 h-6 text-purple-400" />
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-white">{platform.name}</p>
                    <p className="text-xs text-gray-400">{platform.handle}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-purple-900/30 to-blue-900/30 border border-white/10 space-y-4">
            <h3 className="font-bold text-white">Quick FAQ</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-medium text-purple-300">Do you offer refunds?</p>
                <p className="text-gray-400">Yes, satisfaction guaranteed or your money back.</p>
              </div>
              <div>
                <p className="font-medium text-purple-300">What file formats do you provide?</p>
                <p className="text-gray-400">PSD, AI, PNG, SVG, and more based on your needs.</p>
              </div>
              <div>
                <p className="font-medium text-purple-300">Can I request revisions?</p>
                <p className="text-gray-400">Yes, all packages include 2-3 free revisions.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
