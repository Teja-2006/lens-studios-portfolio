import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

const categories = ["All", "Commercial", "Wedding", "Documentary", "Events"];

const projects = [
  {
    id: 1,
    title: "Luxury Brand Campaign",
    category: "Commercial",
    description: "High-end fashion brand commercial shot in 4K with cinematic color grading",
    thumbnail: "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)",
    year: "2025",
  },
  {
    id: 2,
    title: "Sarah & James Wedding",
    category: "Wedding",
    description: "A beautiful destination wedding captured across three days in Tuscany",
    thumbnail: "linear-gradient(135deg, #2d1b69, #6b21a8, #a855f7)",
    year: "2025",
  },
  {
    id: 3,
    title: "Ocean Conservation",
    category: "Documentary",
    description: "Feature-length documentary on marine life preservation efforts",
    thumbnail: "linear-gradient(135deg, #0c4a6e, #0369a1, #0ea5e9)",
    year: "2024",
  },
  {
    id: 4,
    title: "Tech Summit 2025",
    category: "Events",
    description: "Multi-camera event coverage for a 3-day technology conference",
    thumbnail: "linear-gradient(135deg, #1e1e1e, #333, #555)",
    year: "2025",
  },
  {
    id: 5,
    title: "Artisan Coffee Co.",
    category: "Commercial",
    description: "Product showcase video highlighting craft coffee brewing processes",
    thumbnail: "linear-gradient(135deg, #4a2c2a, #6b3a2e, #8b4513)",
    year: "2024",
  },
  {
    id: 6,
    title: "Street Stories",
    category: "Documentary",
    description: "Urban life documentary series exploring hidden neighborhoods",
    thumbnail: "linear-gradient(135deg, #374151, #4b5563, #6b7280)",
    year: "2024",
  },
];

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute("data-idx"));
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set(prev).add(idx));
          }
        });
      },
      { threshold: 0.2 }
    );

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [filteredProjects]);

  return (
    <section id="portfolio" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-amber-500 text-sm tracking-[0.3em] uppercase mb-3">
            Portfolio
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Work</span>
          </h2>
          <p className="text-neutral-400 max-w-lg mx-auto">
            A curated selection of projects that showcase my passion for visual
            storytelling and cinematic excellence.
          </p>
        </motion.div>

        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm tracking-wider transition-all ${
                activeCategory === cat
                  ? "bg-amber-500 text-black font-semibold"
                  : "bg-neutral-800/50 text-neutral-400 hover:text-white hover:bg-neutral-700/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              data-idx={idx}
              className={`group glass-card rounded-xl overflow-hidden transition-all duration-700 hover:-translate-y-2 ${
                visibleItems.has(idx)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div
                className="h-56 relative overflow-hidden"
                style={{ background: project.thumbnail }}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 rounded-full bg-amber-500/90 flex items-center justify-center">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path d="M8 5V19L19 12L8 5Z" fill="black" />
                    </svg>
                  </div>
                </div>
                <div className="absolute top-4 right-4 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs text-white">
                  {project.year}
                </div>
              </div>

              <div className="p-6">
                <span className="text-amber-500 text-xs tracking-wider uppercase">
                  {project.category}
                </span>
                <h3 className="text-xl font-semibold mt-2 mb-2 text-white group-hover:text-amber-500 transition-colors">
                  {project.title}
                </h3>
                <p className="text-neutral-500 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
