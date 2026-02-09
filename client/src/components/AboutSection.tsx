import { motion } from "framer-motion";

const stats = [
  { value: "150+", label: "Projects Completed" },
  { value: "8+", label: "Years Experience" },
  { value: "50+", label: "Happy Clients" },
  { value: "12", label: "Awards Won" },
];

const equipment = [
  "Sony FX6 Cinema Camera",
  "Canon R5 Mirrorless",
  "DJI Ronin RS4 Pro",
  "DJI Mavic 3 Cine Drone",
  "Aputure 600d Pro Lighting",
  "Sennheiser MKH416 Audio",
];

export default function AboutSection() {
  return (
    <section id="about" className="section-padding relative">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(245, 158, 11, 0.04) 0%, transparent 50%)",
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
            About Me
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            The <span className="gradient-text">Story</span> Behind the Lens
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div
              className="aspect-[4/5] rounded-2xl relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, #1a1a1a, #2a2a2a, #1a1a1a)",
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full border-2 border-amber-500/30 flex items-center justify-center">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="1.5"
                    >
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                      <circle cx="12" cy="13" r="4" />
                    </svg>
                  </div>
                  <p className="text-neutral-600 text-sm">Photographer Portrait</p>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-2xl font-semibold mb-4 text-white">
              Hi, I'm Alex Rivera
            </h3>
            <p className="text-neutral-400 leading-relaxed mb-4">
              With over 8 years of experience behind the camera, I've developed
              a distinctive visual style that blends cinematic techniques with
              authentic storytelling. My journey began with a simple handheld
              camera, and has evolved into a full-service production capability.
            </p>
            <p className="text-neutral-400 leading-relaxed mb-6">
              I believe every project has a unique story waiting to be told.
              Whether it's a brand campaign, a wedding, or a documentary, I
              approach each with the same dedication to craft and attention to
              detail that has earned the trust of clients worldwide.
            </p>

            <h4 className="text-amber-500 text-sm tracking-wider uppercase mb-3">
              Equipment I Use
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {equipment.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-neutral-500 text-sm"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card rounded-xl p-6 text-center"
            >
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-neutral-500 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
