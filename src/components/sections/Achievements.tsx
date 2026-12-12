
import {
  Trophy,
  Users,
  Monitor,
  ChartNoAxesColumn,
  Target,
  ArrowUpRight,
  CalendarDays,
  Check,
} from "lucide-react";

import {
  achievements,
  type Achievement,
} from "@/data/achievements";

import { profile } from "@/data/profile";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/effects/ScrollReveal";
import ProjectHoverCard from "@/components/effects/ProjectHoverCard";
import ProjectCarousel from "@/components/projects/ProjectCarousel";

const achievementIcons = {
  trophy: Trophy,
  users: Users,
  monitor: Monitor,
  analytics: ChartNoAxesColumn,
  target: Target,
};

function AchievementCard({
  achievement,
  index,
}: {
  achievement: Achievement;
  index: number;
}) {
  const Icon =
    achievementIcons[
      achievement.icon as keyof typeof achievementIcons
    ] ?? Trophy;

  return (
    <ProjectHoverCard
      color={achievement.color}
      className="h-full"
    >

      <article className="achievement-card-content flex h-full flex-col">

        {/* Visual header */}

        <div
          className="achievement-visual"
          style={{
            background: `
              radial-gradient(
                ellipse at center,
                ${achievement.color}20,
                transparent 75%
              ),
              #0b0b10
            `,
            borderColor:
              `${achievement.color}20`,
          }}
        >

          <div className="achievement-visual-grid" />

          <span
            className="absolute left-4 top-4 font-mono text-[9px] tracking-widest"
            style={{
              color: achievement.color,
            }}
          >
            MILESTONE /
            {" "}
            {String(index + 1).padStart(2, "0")}
          </span>

          <div
            className="achievement-icon-ring"
            style={{
              borderColor:
                `${achievement.color}30`,
            }}
          >

            <div
              className="achievement-icon-box"
              style={{
                color: achievement.color,
                background:
                  `${achievement.color}0d`,
                borderColor:
                  `${achievement.color}35`,
                boxShadow:
                  `0 0 40px ${achievement.color}15`,
              }}
            >

              <Icon
                size={45}
                strokeWidth={1.35}
              />

            </div>

          </div>

          <div
            className="absolute bottom-4 right-4 h-1.5 w-1.5 rounded-full"
            style={{
              background: achievement.color,
              boxShadow:
                `0 0 12px ${achievement.color}`,
            }}
          />

        </div>

        {/* Achievement information */}

        <div className="achievement-info flex flex-1 flex-col">

          <div className="flex items-center justify-between gap-2">

            <span
              className="font-mono text-[9px] uppercase tracking-[0.15em]"
              style={{
                color: achievement.color,
              }}
            >
              {achievement.category}
            </span>

            <span className="flex shrink-0 items-center gap-1.5 font-mono text-[9px] text-zinc-500">

              <CalendarDays size={11} />

              {achievement.date}

            </span>

          </div>

          <h3 className="achievement-title">

            {achievement.title}

            <span
              style={{
                color: achievement.color,
              }}
            >
              .
            </span>

          </h3>

          <p
            className="mt-2 text-xs font-medium"
            style={{
              color: achievement.color,
            }}
          >
            {achievement.subtitle}
          </p>

          <p className="achievement-description">
            {achievement.description}
          </p>

          <div className="mt-auto pt-5">

            <div className="space-y-3 border-t border-white/[0.07] pt-5">

              {achievement.highlights.map((highlight) => (

                <div
                  key={highlight}
                  className="flex items-start gap-2.5"
                >

                  <Check
                    size={14}
                    strokeWidth={1.7}
                    className="mt-0.5 shrink-0"
                    style={{
                      color: achievement.color,
                    }}
                  />

                  <span className="text-[12px] leading-5 text-zinc-400">
                    {highlight}
                  </span>

                </div>

              ))}

              {achievement.id ===
                "competitive-programming" && (

                <div
                  className="display-font pt-2 text-3xl"
                  style={{
                    color: achievement.color,
                  }}
                >
                  {profile.stats.problems}
                </div>

              )}

            </div>

            {achievement.certificate && (

              <a
                href={achievement.certificate}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3 text-xs transition-all hover:border-white/30 hover:bg-white/[0.05]"
                style={{
                  color: achievement.color,
                }}
              >

                View Certificate

                <ArrowUpRight size={15} />

              </a>

            )}

          </div>

        </div>

      </article>

    </ProjectHoverCard>
  );
}

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative"
    >

      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[700px] bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.045),transparent_75%)]" />

      <div className="container-custom section-padding">

        <SectionHeading
          number="05"
          label="Achievements & Milestones"
          title="Beyond the"
          accent="Classroom."
          description="Experiences in technical leadership, hackathons, development and continuous learning."
        />

        <ScrollReveal>

          <ProjectCarousel
            gallery="achievements"
            titles={achievements.map(
              (achievement) => achievement.title
            )}
          >

            {achievements.map((achievement, index) => (

              <AchievementCard
                key={achievement.id}
                achievement={achievement}
                index={index}
              />

            ))}

          </ProjectCarousel>

        </ScrollReveal>

      </div>

    </section>
  );
}
