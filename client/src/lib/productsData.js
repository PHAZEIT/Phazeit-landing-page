import nexoraformsLogo from '../assets/projects/nexoraforms.png';
import elanlyLogo from '../assets/projects/elanly.png';

/**
 * Phazeit's flagship products rendered visibly by `src/components/OurProducts.jsx`
 * and mirrored inside the structured data (`ItemList` / `OfferCatalog`) in `index.html`.
 */
export const PHAZEIT_PRODUCTS = [
  {
    id: 'nexoraforms',
    index: '01',
    name: 'Nexoraforms',
    tagline: 'The next generation of forms for every idea',
    description:
      'Build responsive, dynamic forms visually. Embed them inside your application using our isolated npm package with absolute style isolation. No setup overhead, completely secure.',
    url: 'https://forms.phazeit.com/',
    displayUrl: 'forms.phazeit.com',
    category: 'Developer Tool · Form Builder',
    image: nexoraformsLogo,
    imageAlt: 'Nexoraforms logo — visual dynamic form builder by Phazeit',
    imageClass: 'w-full max-w-[270px] h-auto max-h-28',
    ctaLabel: 'Visit Nexoraforms',
    highlights: ['Visual Builder', 'Isolated npm Package', 'Zero Setup Overhead'],
  },
  {
    id: 'elanly',
    index: '02',
    name: 'Elanly',
    tagline: 'Every Team Works Independently. Work Flows Automatically.',
    description:
      'Elanly is the all-in-one project management platform replacing rigid Jira and Zoho tiers. Unify multi-client workspaces, independent department boards, automated cross-team hand-offs, evidence-first return loops, real-time WebSocket chat, and bottleneck analytics.',
    url: 'https://elanly.phazeit.com/',
    displayUrl: 'elanly.phazeit.com',
    category: 'Project Management · Operations',
    image: elanlyLogo,
    imageAlt: 'Elanly logo — all-in-one project management platform by Phazeit',
    imageClass: 'w-full max-w-[205px] h-auto max-h-24',
    ctaLabel: 'Visit Elanly',
    highlights: ['Multi-Client Workspaces', 'Automated Hand-offs', 'Bottleneck Analytics'],
  },
];
