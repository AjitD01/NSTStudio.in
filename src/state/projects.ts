export interface ProjectItem {
  image: string;
  kind: string;
  title: string;
}

export interface ProjectCategory {
  /** used in the address: /projects#packaging */
  id: string;
  tab: string;
  tone: 'white' | 'charcoal' | 'graphite' | 'slate' | 'red';
  image: string;
  caption: string;
  items: ProjectItem[];
  /** full-width picture under the cards */
  wide: { image: string; alt: string };
}

/**
 * The home page folders and the /projects page both read this list.
 * For now every picture is NST's own brand work; add client projects to `items` as they come.
 */
export const PROJECTS: ProjectCategory[] = [
  {
    id: 'branding',
    tab: 'Branding',
    tone: 'white',
    image: '/brand/p57_0.jpg',
    caption: 'Giving brands an identity worth remembering.',
    items: [
      { image: '/brand/p57_0.jpg', kind: 'Stationery', title: 'NST Studio business cards' },
      { image: '/brand/p59_0.jpg', kind: 'Stationery', title: 'NST Studio letterhead' },
      { image: '/brand/p45_2.jpg', kind: 'Brand world', title: 'A story that opens like a book' },
    ],
    wide: { image: '/brand/p59_0.jpg', alt: 'NST Studio letterhead with a red pen on a dark desk' },
  },
  {
    id: 'packaging',
    tab: 'Packaging',
    tone: 'charcoal',
    image: '/brand/p59_0.jpg',
    caption: 'Making first impressions unforgettable.',
    items: [
      { image: '/brand/p61_0.jpg', kind: 'Envelope', title: 'NST Studio envelope' },
      { image: '/brand/p59_0.jpg', kind: 'Letterhead', title: 'What the envelope carries' },
      { image: '/brand/p57_0.jpg', kind: 'Cards', title: 'The card that comes with it' },
    ],
    wide: { image: '/brand/p61_0.jpg', alt: 'White NST Studio envelope with a red flap on a dark desk' },
  },
  {
    id: 'campaigns',
    tab: 'Campaigns',
    tone: 'graphite',
    image: '/proto/project-campaign.jpg',
    caption: 'Big ideas. Bold stories. Meaningful impact.',
    items: [
      { image: '/brand/p45_0.jpg', kind: 'Outdoor', title: 'Ideas that move' },
      { image: '/brand/p45_1.jpg', kind: 'Social post', title: 'A small figure, a long shadow' },
      { image: '/brand/p45_2.jpg', kind: 'Social post', title: 'The open book' },
    ],
    wide: { image: '/brand/p40_0.jpg', alt: 'The NST character standing still in a moving crowd' },
  },
  {
    id: 'advertising',
    tab: 'Advertising',
    tone: 'slate',
    image: '/brand/p51_0.jpg',
    caption: 'Making every brand message impossible to miss.',
    items: [
      { image: '/brand/p47_0.jpg', kind: 'Static creative', title: 'The one in red' },
      { image: '/brand/p40_1.jpg', kind: 'Static creative', title: 'Stand out from the crowd' },
      { image: '/brand/p45_0.jpg', kind: 'Outdoor', title: 'Ideas that move' },
    ],
    wide: { image: '/brand/p51_0.jpg', alt: 'A woman in a red suit walking through a grey crowd' },
  },
  {
    id: 'website',
    tab: 'Website',
    tone: 'red',
    image: '/brand/p32_0.jpg',
    caption: 'Turning brand experiences into digital destinations.',
    items: [
      { image: '/projects/nst-home.jpg', kind: 'nststudio.in', title: 'Home page' },
      { image: '/projects/nst-services.jpg', kind: 'nststudio.in', title: 'What we offer' },
      { image: '/projects/nst-about.jpg', kind: 'nststudio.in', title: 'About NST' },
    ],
    wide: { image: '/brand/p26_1.jpg', alt: 'A designer working on a laptop at a studio desk' },
  },
];
