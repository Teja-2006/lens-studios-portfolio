import { motion } from "framer-motion";

const services = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: "Commercial Videos",
    description:
      "Professional brand videos, product showcases, and advertising content that elevates your business presence and drives engagement.",
    features: ["Brand Films", "Product Videos", "Social Media Ads", "Corporate Videos"],
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    title: "Wedding Films",
    description:
      "Cinematic wedding videos that capture the emotions, details, and magic of your special day with timeless elegance.",
    features: ["Ceremony Coverage", "Reception Films", "Highlight Reels", "Drone Aerials"],
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
        <circle cx="12" cy="13" r="3" />
      </svg>
    ),
    title: "Event Coverage",
    description:
      "Multi-camera event documentation for conferences, concerts, sports, and live performances with professional editing.",
    features: ["Live Events", "Conferences", "Concerts", "Sports Coverage"],
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    title: "Documentary",
    description:
      "Compelling documentary storytelling that brings important narratives to life through authentic and impactful visuals.",
    features: ["Short Films", "Feature Length", "Interview Series", "Travel Docs"],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding relative">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 80% 20%, rgba(245, 158, 11, 0.04) 0%, transparent 50%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-amber-500 text-sm tracking-[0.3em] uppercase mb-3">
            Services
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            What I <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-neutral-400 max-w-lg mx-auto">
            Comprehensive videography services tailored to bring your vision to
            life with professional quality and creative flair.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card rounded-xl p-8 group hover:border-amber-500/30 transition-all duration-300"
            >
              <div className="text-amber-500 mb-4">{service.icon}</div>
              <h3 className="font-display text-xl font-semibold mb-3 text-white group-hover:text-amber-500 transition-colors">
                {service.title}
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed mb-5">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-3 py-1 bg-neutral-800/50 text-neutral-500 text-xs rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass-card rounded-xl p-8 md:p-12 text-center"
        >
          <h3 className="font-display text-2xl md:text-3xl font-bold mb-4 text-white">
            Custom packages available for every budget
          </h3>
          <p className="text-neutral-400 mb-6 max-w-lg mx-auto">
            Every project is unique. Let's discuss your vision and create a
            tailored package that fits your needs perfectly.
          </p>
          <button
            onClick={() => {
              const el = document.querySelector("#contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-amber-500/20"
          >
            Request a Quote
          </button>
        </motion.div>
      </div>
    </section>
  );
}
