import { Card, CardContent } from '@/components/ui/card';

interface TeamMember {
  name: string;
  title: string;
  imageSrc?: string;
  bio?: string;
}

interface TeamGridProps {
  title: string;
  subtitle?: string;
  members?: TeamMember[];
}

const defaultMembers: TeamMember[] = [
  {
    name: 'Marcus Hale',
    title: 'Master Technician',
    imageSrc: '/images/team/marcus-hale.jpg',
    bio: 'ASE Master-certified with 18 years in European performance tuning.',
  },
  {
    name: 'Elena Cruz',
    title: 'Diagnostics Lead',
    imageSrc: '/images/team/elena-cruz.jpg',
    bio: 'Specializes in advanced ECU diagnostics and electrical systems.',
  },
  {
    name: 'Derrick Lang',
    title: 'Performance Advisor',
    imageSrc: '/images/team/derrick-lang.jpg',
    bio: 'Track-day setup expert focused on suspension and brake optimization.',
  },
  {
    name: 'Nia Brooks',
    title: 'Service Concierge',
    imageSrc: '/images/team/nia-brooks.jpg',
    bio: 'Ensures every visit is seamless with clear communication and updates.',
  },
];

export default function TeamGrid({ title, subtitle, members = defaultMembers }: TeamGridProps) {
  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{title}</h2>
          {subtitle && <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {members.map(function (member, i) {
            return (
              <Card
                key={i}
                className="overflow-hidden rounded-2xl bg-gradient-to-br from-card/80 to-card border border-border/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 text-center"
              >
                {member.imageSrc && (
                  <div className="aspect-square overflow-hidden">
                    <img src={member.imageSrc} alt={member.name} className="h-full w-full object-cover" />
                  </div>
                )}
                <CardContent className="p-5">
                  <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                  <p className="text-sm text-primary">{member.title}</p>
                  {member.bio && <p className="mt-2 text-sm text-muted-foreground">{member.bio}</p>}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
