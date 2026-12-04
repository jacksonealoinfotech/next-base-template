import type { TeamMember, ValueItem } from '@/types';

export const aboutStory = {
  eyebrow: 'Our Studio',
  title: 'Built for teams who care how their product feels and performs.',
  paragraphs: [
    'Kestrel Studio started in Portland in 2021 with a straightforward premise: digital agencies had drifted too far toward bloated templates, bloated bundles, and endless account-management layers.',
    'We operate as a focused senior studio where product designers and full-stack TypeScript engineers work side by side. That tight loop eliminates handoff translation loss and turns ambitious brand ideas into fast, durable web software.',
  ],
  image: {
    src: '/images/about-studio.png',
    alt: 'Kestrel Studio interior workspace with daylight and architectural prints',
    width: 1200,
    height: 896,
  },
};

export const studioValues: ValueItem[] = [
  {
    title: 'Clarity over ornament',
    description:
      'We remove visual noise until typography, hierarchy, and real product value carry the page effortlessly.',
  },
  {
    title: 'Accessibility is quality',
    description:
      'Keyboard navigation, legible contrast, and reduced-motion support are core engineering standards, not optional polish.',
  },
  {
    title: 'Code your team wants to own',
    description:
      'We write readable, strongly typed modules with clear documentation so internal engineers never inherit a black box.',
  },
];

export const teamMembers: TeamMember[] = [
  {
    name: 'Clara Vance',
    role: 'Principal Frontend Architect',
    specialty: 'Next.js, Design Systems & Web Performance',
    bio: 'Twelve years building design systems and high-traffic web platforms for B2B software and fintech teams.',
  },
  {
    name: 'Elena Sato',
    role: 'Design Director',
    specialty: 'Editorial Typography & Product UX',
    bio: 'Focuses on Swiss-inspired visual systems, content hierarchy, and calm interaction design.',
  },
  {
    name: 'Marcus Reid',
    role: 'Staff Full-Stack Engineer',
    specialty: 'TypeScript, Technical SEO & API Architecture',
    bio: 'Specializes in search infrastructure, schema modeling, and resilient edge-ready web applications.',
  },
];
