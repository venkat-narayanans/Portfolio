export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  handle: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/venkat-narayanan',
    icon: 'Github',
    handle: '@venkat-narayanan',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/venkat-narayanan',
    icon: 'Linkedin',
    handle: 'Venkat Narayanan',
  },
  {
    name: 'Email',
    url: 'mailto:venkat.narayanan.dev@gmail.com',
    icon: 'Mail',
    handle: 'venkat.narayanan.dev@gmail.com',
  },
  {
    name: 'Twitter / X',
    url: 'https://twitter.com/venkat_ai',
    icon: 'Twitter',
    handle: '@venkat_ai',
  },
];
