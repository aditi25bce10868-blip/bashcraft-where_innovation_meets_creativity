
import { motion } from "framer-motion";
import {
  CalendarDays,
  MapPin,
  Sparkles,
  Trophy,
  Music2,
  Users,
  Star,
} from "lucide-react";

import { EventPageShell } from "@/components/events/EventPageShell";
import { Reveal } from "@/components/events/Reveal";
import { Gallery } from "@/components/events/Gallery";
import { SmoothScroll } from "@/components/events/SmoothScroll";

import cover from "@/assets/events/social-loop-cover.jpeg";

// Automatically loads all photographs placed inside:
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
    alt: `Social Loop event photograph ${index + 1}`,
  }));

const winners = [
  {
    position: "01",
    award: "1st Place",
    name: "Vaibhavi Aarya",
    performance: "Soulful four-song mashup with karaoke",
    description:
      "A beautiful musical performance that brought melody and emotion to the stage.",
    icon: Music2,
    color: "#FFB347",
  },
  {
    position: "02",
    award: "2nd Place",
    name: "Vihaan & Team",
    performance: "Live band performance",
    description:
      "A powerful musical act that brought incredible energy and set the stage on fire.",
    icon: Music2,
    color: "#C0C0C0",
  },
  {
    position: "03",
    award: "3rd Place",
    name: "Lasya Duo",
    performance: "Dance performance",
    description:
      "A performance packed with rhythm, expression and energy.",
    icon: Star,
    color: "#CD7F32",
  },
];

const highlights = [
  {
    number: "01",
    title: "Discovering Talent",
    description:
      "A platform for freshers to step forward, explore their potential and showcase their creativity.",
  },
  {
    number: "02",
    title: "Celebrating Creativity",
    description:
      "From soulful music to expressive dance, every performance brought something unique to the stage.",
  },
  {
    number: "03",
    title: "Creating Memories",
    description:
      "An evening of confidence, connection and unforgettable moments for the BashCraft community.",
  },
];

export default function SocialLoop() {
  return (
    <>
      <SmoothScroll />

      <EventPageShell
        eyebrow="EVENT RECAP · FRESHERS' TALENT SHOW"
        title="SOCIAL LOOP"
        date="13 SEP 2026"
        tag="THE STAGE WAS OURS"
        cover={cover}
        coverAlt="Social Loop — BashCraft Club Freshers' Talent Show"
        readingMinutes={4}
      >
        {/* INTRODUCTION */}
        <Reveal className="mb-20">
          <div className="mono-label mb-6 flex items-center gap-2 text-flame">
            <Sparkles className="h-4 w-4" />
            // THE STORY
          </div>

          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            Some events entertain.
            <br />
            <span className="text-flame">
              Others create memories.
            </span>
          </h2>

          <p className="mt-8 text-lg leading-relaxed text-stark-white/75 sm:text-xl">
            Social Loop was one such experience for BashCraft Club.
            Organised as a Freshers' Talent Show at VIT Bhopal, it
            brought together creativity, confidence and extraordinary
            talent on one stage.
          </p>

          <p className="mt-5 text-base leading-relaxed text-stark-white/60 sm:text-lg">
            From soulful singing and energetic dance performances to
            musical acts and captivating expressions, the event
            transformed the stage into a celebration of individuality
            and artistic spirit. It gave newcomers an opportunity to
            step beyond their comfort zones, showcase their abilities
            and connect through creativity.
          </p>

          <p className="mt-5 text-base leading-relaxed text-stark-white/60 sm:text-lg">
            More than a talent show, Social Loop became a celebration
            of emerging performers and the unforgettable memories
            created when people come together to share what they love.
          </p>
        </Reveal>

        {/* EVENT DETAILS */}
        <Reveal className="mb-20" delay={0.05}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <DetailCard
              icon={CalendarDays}
              label="EVENT DATE"
              value="13 September 2026"
            />

            <DetailCard
              icon={MapPin}
              label="VENUE"
              value="AB-1 AUDI-1, VIT Bhopal"
            />
          </div>
        </Reveal>

        {/* EVENT HIGHLIGHTS */}
        <Reveal className="mb-10">
          <div className="mono-label mb-5 flex items-center gap-2 text-flame">
            <Sparkles className="h-4 w-4" />
            // WHAT MADE IT SPECIAL
          </div>

          <h2 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            More than a
            <br />
            <span className="text-[color:var(--ink-muted)]">
              talent show.
            </span>
          </h2>
        </Reveal>

        <div className="mb-20 grid gap-4 sm:grid-cols-3">
          {highlights.map((item, index) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -7 }}
              className="glass-card rounded-2xl p-6 transition-colors duration-300 hover:border-flame/50"
            >
              <div className="mono-label mb-8 text-flame">
                {item.number}
              </div>

              <h3 className="font-display text-xl font-bold text-stark-white sm:text-2xl">
                {item.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-stark-white/55 sm:text-base">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* WINNERS */}
        <Reveal className="mb-10">
          <div className="mono-label mb-5 flex items-center gap-2 text-flame">
            <Trophy className="h-4 w-4" />
            // THE WINNERS
          </div>

          <h2 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            The spotlight.
            <br />
            <span className="text-[color:var(--ink-muted)]">
              The performers.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-stark-white/60 sm:text-lg">
            The stage was filled with incredible talent, energy and
            unforgettable performances. Here are the participants
            who truly stood out.
          </p>
        </Reveal>

        <div className="mb-20 space-y-4">
          {winners.map((winner, index) => {
            const Icon = winner.icon;

            return (
              <motion.div
                key={winner.position}
                initial={{ opacity: 0, x: -35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: index * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass-card group rounded-2xl p-6 sm:p-8"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border"
                    style={{
                      color: winner.color,
                      borderColor: `${winner.color}55`,
                      backgroundColor: `${winner.color}12`,
                    }}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <div className="flex-1">
                    <div className="mono-label mb-3 flex flex-wrap items-center gap-3">
                      <span style={{ color: winner.color }}>
                        {winner.award}
                      </span>
                      <span className="text-stark-white/30">
                        / POSITION {winner.position}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-stark-white transition-colors duration-300 group-hover:text-flame sm:text-3xl">
                      {winner.name}
                    </h3>

                    <p className="mt-2 text-sm font-semibold text-stark-white/80 sm:text-base">
                      {winner.performance}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-stark-white/50 sm:text-base">
                      {winner.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* GALLERY */}
        <Reveal className="mb-10">
          <div className="mono-label mb-5 flex items-center gap-2 text-flame">
            <Sparkles className="h-4 w-4" />
            // THROUGH THE LENS
          </div>

          <h2 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Moments that
            <br />
            <span className="text-[color:var(--ink-muted)]">
              stay with us.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-stark-white/60">
            A glimpse of the performances, people and memories that
            made Social Loop special.
          </p>
        </Reveal>

        <div className="mb-20">
          {galleryImages.length > 0 ? (
            <Gallery images={galleryImages} />
          ) : (
            <div className="glass-card rounded-2xl border border-dashed border-stark-white/20 px-6 py-12 text-center">
              <Users className="mx-auto mb-4 h-8 w-8 text-flame" />

              <p className="font-display text-xl font-semibold text-stark-white">
                The memories are coming.
              </p>

              <p className="mono-label mt-3 text-stark-white/45">
                ADD PHOTOS TO SRC/ASSETS/EVENTS/SOCIAL-LOOP/
              </p>
            </div>
          )}
        </div>

        {/* CLOSING MESSAGE */}
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-flame/20 bg-gradient-to-br from-flame/10 via-transparent to-vibrant-scarlet/10 p-7 sm:p-12">
            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-flame/10 blur-3xl" />

            <div className="mono-label mb-6 flex items-center gap-2 text-flame">
              <Trophy className="h-4 w-4" />
              // UNTIL THE NEXT SPOTLIGHT
            </div>

            <h2 className="relative font-display text-3xl font-bold leading-tight sm:text-5xl">
              Every performer made a difference.
              <span className="text-flame">
                {" "}Every moment made it memorable.
              </span>
            </h2>

            <p className="relative mt-6 text-base leading-relaxed text-stark-white/65 sm:text-lg">
              Congratulations to Vaibhavi Aarya, Vihaan & Team and
              Lasya Duo. And to every participant who stepped onto
              the stage — you made Social Loop what it was.
            </p>

            <p className="relative mt-6 font-display text-xl font-semibold text-stark-white">
              Social Loop. A stage full of talent, a memory full of
              possibilities.
            </p>
          </div>
        </Reveal>
      </EventPageShell>
    </>
  );
}

function DetailCard({ icon: Icon, label, value }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25 }}
      className="glass-card rounded-2xl p-6"
    >
      <Icon className="h-5 w-5 text-flame" />

      <div className="mono-label mt-5 text-stark-white/45">
        {label}
      </div>

      <div className="mt-2 font-display text-lg font-semibold text-stark-white sm:text-xl">
        {value}
      </div>
    </motion.div>
  );
}
