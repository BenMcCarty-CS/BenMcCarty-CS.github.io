/**
 * Site-wide settings and visible text live here so you can edit them in one place.
 * Every value marked TODO is a placeholder — run `npm run todo` to list what's left.
 */

export const SITE = {
    url: 'https://benmccarty.tech',
    title: 'Ben McCarty',
    author: 'Ben McCarty',
    /** Used for <meta name="description"> and link previews (LinkedIn, Slack, etc.). */
    description: 'TODO: one-sentence site description for search engines and link previews',
    /** Shown under your name on the home page. */
    tagline: 'TODO: short tagline shown under your name',
    locale: 'en-US',
} as const;

export interface NavItem {
    href: string;
    label: string;
}

/** Top navigation tabs, in display order. */
export const NAV: NavItem[] = [
    { href: '/blog/', label: 'blog' },
    { href: '/projects/', label: 'projects' },
    { href: '/setup/', label: 'setup' },
    { href: '/about/', label: 'about' },
];

export interface SocialLink {
    label: string;
    href: string;
}

/** Links shown in the footer and on the home page. Entries with an empty href are hidden. */
export const SOCIALS: SocialLink[] = [
    { label: 'GitHub', href: 'https://github.com/BenMcCarty-CS' },
    { label: 'LinkedIn', href: '' }, // TODO: add your LinkedIn profile URL
    { label: 'Email', href: '' }, // TODO: e.g. 'mailto:you@example.com' (it will be public)
];

/**
 * Résumé download. Drop the PDF at public/resume.pdf, then set enabled to true.
 * Consider removing your phone number from the public copy.
 */
export const RESUME = {
    enabled: false,
    href: '/resume.pdf',
    label: 'resume.pdf',
} as const;

/** Per-page intro text shown under each page heading, plus the page's meta description. */
export const PAGES = {
    home: {
        description: SITE.description,
    },
    blog: {
        intro: 'TODO: one-line intro for the blog page',
        empty: 'TODO: message shown when there are no posts yet',
    },
    projects: {
        intro: 'TODO: one-line intro for the projects page',
        empty: 'TODO: message shown when there are no projects yet',
    },
    setup: {
        intro: 'TODO: one-line intro for the setup page',
    },
    about: {
        intro: 'TODO: one-line intro for the about page',
    },
    notFound: {
        message: 'TODO: message for the 404 page',
    },
} as const;

/** How many items the home page previews. */
export const HOME = {
    featuredProjects: 3,
    recentPosts: 3,
} as const;
