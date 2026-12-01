
import { motion } from "framer-motion";
import {
  CalendarDays,
  MapPin,
  Trophy,
  Music2,
  Sparkles,
  Star,
  ArrowDown,
  Mic2,
  Heart,
  Zap,
} from "lucide-react";

import { EventPageShell } from "@/components/events/EventPageShell";
import { Reveal } from "@/components/events/Reveal";
import { Gallery } from "@/components/events/Gallery";

import cover from "@/assets/events/social-loop-cover.jpeg";

// Automatically detects photographs added to this folder:
// src/assets/events/social-loop/
const galleryFiles = import.meta.glob(
  "../../assets/events/social-loop/*.{jpg,jpeg,png,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const galleryImages = Object.entries(galleryFiles)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src], index) => ({
    src,
    alt: `Social Loop memory ${index + 1}`,
    span: index === 0 ? "wide" : index === 2 ? "tall" : "std",
  }));

const winners = [
  {
    place: "01",
    title: "1ST PLACE",
    name: "Vaibhavi Aarya",
    performance: "Soulful Musical Mashup",
    detail:
      "A soulful mashup of four songs with karaoke, bringing melody and emotion to the stage.",
    symbol: "🥇",
    color: "#FFC857",
  },
  {
    place: "02",
    title: "2ND PLACE",
    name: "Vihaan & Team",
    performance: "Band Performance",
    detail:
      "A powerful band performance that set the stage on fire with music and energy.",
    symbol: "🥈",
    color: "#C5C9D0",
  },
  {
    place: "03",
    title: "3RD PLACE",
    name: "Lasya Duo",
    performance: "Dance Performance",
    detail:
      "A performance packed with rhythm, expression and unstoppable energy.",
    symbol: "🥉",
    color: "#D99A63",
  },
];

const highlights = [
  {
    number: "01",
    icon: Mic2,
    title: "Find Your Voice",
    text: "A stage where freshers could step forward and let their talent speak.",
  },
  {
    number: "02",
    icon: Zap,
    title: "Feel The Energy",
    text: "Music, dance and performances that kept the spirit of the event alive.",
  },
  {
    number: "03",
    icon: Heart,
    title: "Make It Memorable",
    text: "A shared experience that brought people together through creativity.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 55 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function SocialLoop() {
  return (
    <EventPageShell
      eyebrow="EVENT ARCHIVE · FRESHERS' TALENT SHOW"
      title="SOCIAL LOOP"
      date="13 SEP 2026"
      tag="THE STAGE WAS OURS"
      cover={cover}
      coverAlt="Social Loop — BashCraft Club Freshers' Talent Show"
      readingMinutes={4}
    >
      {/* CINEMATIC INTRO */}
      <section className="relative mb-28 overflow-hidden py-8 sm:py-14">

        {/* Animated background lights */}
        <motion.div
          animate={{
            x: [0, 40, -25, 0],
            opacity: [0.18, 0.35, 0.2, 0.18],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -left-28 top-0 h-72 w-72 rounded-full bg-flame/20 blur-[100px]"
        />

        <motion.div
          animate={{
            x: [0, -35, 30, 0],
            opacity: [0.12, 0.28, 0.15, 0.12],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -right-28 bottom-0 h-72 w-72 rounded-full bg-vibrant-scarlet/20 blur-[100px]"
        />

        <Reveal>
          <div className="mono-label mb-7 flex items-center gap-3 text-flame">
            <span className="h-2 w-2 animate-pulse rounded-full bg-flame" />
            THE STORY BEHIND THE SPOTLIGHT
          </div>

          <h2 className="font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">
            Not just a stage.
            <br />
            <motion.span
              initial={{ backgroundPosition: "100% 50%" }}
              whileInView={{ backgroundPosition: "0% 50%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
              className="bg-gradient-to-r from-flame via-[#FFB347] to-vibrant-scarlet bg-[length:200%_auto] bg-clip-text text-transparent"
            >
              A moment to shine.
            </motion.span>
          </h2>

          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-stark-white/70 sm:text-xl">
            Some events entertain. Others leave a mark.
            Social Loop was one of those experiences — one of
            BashCraft Club's most successful and memorable
            celebrations of talent at VIT Bhopal.
          </p>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-stark-white/55 sm:text-lg">
            A Freshers' Talent Show that brought together
            extraordinary creativity, confidence and passion.
            The stage became a place where newcomers could
            express themselves, discover their strengths and
            share their talents with an audience.
          </p>
        </Reveal>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          className="mt-12 flex items-center gap-3 text-flame"
        >
          <ArrowDown className="h-5 w-5" />
          <span className="mono-label">REVISIT THE MOMENT</span>
        </motion.div>
      </section>

      {/* MOVING MARQUEE */}
      <div className="relative mb-24 -mx-6 overflow-hidden border-y border-stark-white/10 bg-stark-white/[0.025] py-5 sm:-mx-10">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex w-max items-center whitespace-nowrap"
        >
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex items-center gap-8 px-4"
            >
              {[
                "MUSIC",
                "DANCE",
                "CREATIVITY",
                "CONFIDENCE",
                "TALENT",
                "MEMORIES",
              ].map((word) => (
                <span
                  key={`${item}-${word}`}
                  className="font-display text-2xl font-black tracking-widest text-stark-white/70 sm:text-4xl"
                >
                  {word}
                  <span className="ml-8 text-flame">✳</span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* EVENT DETAILS */}
      <Reveal className="mb-28">
        <div className="mono-label mb-7 text-flame">
          // THE EVENT
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <DetailCard
            icon={CalendarDays}
            label="DATE"
            value="13 September 2026"
            number="01"
          />

          <DetailCard
            icon={MapPin}
            label="VENUE"
            value="AB-1 AUDI-1, VIT Bhopal"
            number="02"
          />
        </div>
      </Reveal>

      {/* HIGHLIGHTS */}
      <section className="mb-28">
        <Reveal>
          <div className="mono-label mb-6 flex items-center gap-2 text-flame">
            <Sparkles className="h-4 w-4" />
            // THE EXPERIENCE
          </div>

          <h2 className="font-display text-4xl font-black leading-tight sm:text-6xl">
            Three things.
            <br />
            <span className="text-stark-white/35">
              One unforgettable event.
            </span>
          </h2>
        </Reveal>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid gap-4 sm:grid-cols-3"
        >
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                variants={fadeUp}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                  transition: { duration: 0.25 },
                }}
                className="group relative overflow-hidden rounded-2xl border border-stark-white/10 bg-stark-white/[0.035] p-6 transition-colors duration-500 hover:border-flame/60 hover:bg-flame/[0.06] sm:p-7"
              >
                <span className="absolute right-5 top-4 font-display text-6xl font-black text-stark-white/[0.045]">
                  {item.number}
                </span>

                <div className="mb-12 flex h-12 w-12 items-center justify-center rounded-xl border border-flame/30 bg-flame/10 text-flame transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="font-display text-xl font-bold text-stark-white sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-stark-white/55 sm:text-base">
                  {item.text}
                </p>

                <div className="mt-7 h-1 w-10 rounded-full bg-flame transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* WINNERS */}
      <section className="mb-28">
        <Reveal>
          <div className="mono-label mb-6 flex items-center gap-2 text-flame">
            <Trophy className="h-4 w-4" />
            // THE WINNERS
          </div>

          <h2 className="font-display text-4xl font-black leading-tight sm:text-6xl">
            The stars of
            <br />
            <span className="bg-gradient-to-r from-[#FFC857] via-[#FF8A3D] to-vibrant-scarlet bg-clip-text text-transparent">
              Social Loop.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-stark-white/55 sm:text-lg">
            The stage was filled with incredible talent and
            unforgettable performances. These were the performers
            who truly stood out.
          </p>
        </Reveal>

        <div className="mt-12 space-y-5">
          {winners.map((winner, index) => (
            <motion.div
              key={winner.place}
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -65 : 65,
                scale: 0.96,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                scale: 1,
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.85,
                delay: index * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ scale: 1.015 }}
              className="group relative overflow-hidden rounded-2xl border border-stark-white/10 bg-[#151515] p-6 sm:p-9"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.12 }}
                style={{
                  backgroundColor: winner.color,
                  transformOrigin: "left",
                }}
                className="absolute left-0 top-0 h-1 w-full"
              />

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-stark-white/10 bg-stark-white/[0.04] text-4xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  {winner.symbol}
                </div>

                <div className="min-w-0 flex-1">
                  <div
                    className="mono-label mb-3"
                    style={{ color: winner.color }}
                  >
                    {winner.title} · POSITION {winner.place}
                  </div>

                  <h3 className="font-display text-2xl font-black text-stark-white transition-colors duration-300 group-hover:text-flame sm:text-3xl">
                    {winner.name}
                  </h3>

                  <p className="mt-2 font-semibold text-stark-white/80">
                    {winner.performance}
                  </p>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stark-white/50 sm:text-base">
                    {winner.detail}
                  </p>
                </div>

                <div className="hidden text-5xl font-black text-stark-white/[0.06] sm:block">
                  {winner.place}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PHOTO GALLERY — HIDDEN UNTIL PHOTOS ARE ADDED */}
      {galleryImages.length > 0 && (
        <section className="mb-28">
          <Reveal>
            <div className="mono-label mb-6 flex items-center gap-2 text-flame">
              <Sparkles className="h-4 w-4" />
              // THE PHOTO ARCHIVE
            </div>

            <h2 className="font-display text-4xl font-black leading-tight sm:text-6xl">
              Moments worth
              <br />
              <span className="text-stark-white/35">keeping.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-stark-white/55">
              The performances, the people and the memories that
              made this event special.
            </p>
          </Reveal>

          <div className="mt-10">
            <Gallery images={galleryImages} />
          </div>
        </section>
      )}

      {/* FINAL SECTION */}
      <section className="relative mb-8 overflow-hidden rounded-3xl border border-flame/20 bg-[#151515] px-7 py-12 sm:px-12 sm:py-16">

        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "linear",
          }}
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[35px] border-flame/[0.06]"
        />

        <motion.div
          animate={{ opacity: [0.15, 0.4, 0.15] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-vibrant-scarlet/20 blur-[90px]"
        />

        <Reveal>
          <div className="mono-label mb-7 flex items-center gap-2 text-flame">
            <Trophy className="h-4 w-4" />
            // THE FINAL WORD
          </div>

          <h2 className="relative font-display text-4xl font-black leading-[1.05] sm:text-6xl">
            The stage may be empty.
            <br />
            <span className="text-flame">
              The memories aren't.
            </span>
          </h2>

          <p className="relative mt-8 max-w-2xl text-base leading-relaxed text-stark-white/60 sm:text-lg">
            Congratulations to Vaibhavi Aarya, Vihaan & Team
            and Lasya Duo. And to every participant who stepped
            onto the stage — you made Social Loop what it was.
          </p>

          <motion.div
            animate={{
              y: [0, -7, 0],
              rotate: [0, 4, -4, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mt-10 inline-flex items-center gap-3 rounded-full border border-flame/30 bg-flame/10 px-5 py-3 text-flame"
          >
            <Sparkles className="h-5 w-5" />
            <span className="font-display text-lg font-bold">
              SOCIAL LOOP · FOREVER A MEMORY
            </span>
          </motion.div>
        </Reveal>
      </section>
    </EventPageShell>
  );
}

function DetailCard({ icon: Icon, label, value, number }) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        borderColor: "rgba(255,106,0,0.55)",
      }}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden rounded-2xl border border-stark-white/10 bg-stark-white/[0.035] p-7"
    >
      <span className="absolute right-5 top-4 font-display text-5xl font-black text-stark-white/[0.04]">
        {number}
      </span>

      <Icon className="h-6 w-6 text-flame transition-transform duration-500 group-hover:scale-125" />

      <div className="mono-label mt-7 text-stark-white/40">
        {label}
      </div>

      <div className="mt-2 font-display text-xl font-bold text-stark-white">
        {value}
      </div>
    </motion.div>
  );
}
