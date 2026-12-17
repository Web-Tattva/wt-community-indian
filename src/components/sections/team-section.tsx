import { Grid, Section, SectionHeading } from "@/components/primitives";
import { Badge } from "@/components/ui/badge";
import type { TeamMember } from "@/lib/schema";

import type { SectionWithCopyProps } from "./types";

type TeamSectionProps = SectionWithCopyProps & {
  team: TeamMember[];
  sampleLabel: string;
};

export function TeamSection({ id, tone, copy, team, sampleLabel }: TeamSectionProps) {
  if (team.length === 0) return null;

  return (
    <Section id={id} tone={tone}>
      <SectionHeading
        id={`${id}-heading`}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
      />

      <Grid cols={3} className="mt-10">
        {team.map((member) => (
          <div key={member.name} className="rounded-2xl border bg-card p-6 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-heading text-lg font-semibold text-card-foreground">{member.name}</h3>
                <p className="text-sm font-medium text-primary">{member.role}</p>
              </div>
              {member.sample ? <Badge variant="outline">{sampleLabel}</Badge> : null}
            </div>
            {member.bio ? <p className="mt-3 text-sm text-muted-foreground">{member.bio}</p> : null}
          </div>
        ))}
      </Grid>
    </Section>
  );
}
