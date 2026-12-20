/**
 * Site-wide settings and visible text live here so you can edit them in one place.
 * Every value marked TODO is a placeholder — run `npm run todo` to list what's left.
 */

export const SITE = {
    url: 'https://benmccarty.tech',
    title: 'Ben McCarty',
    author: 'Ben McCarty',
    /** Used for <meta name="description"> and link previews (LinkedIn, Slack, etc.). */
    description: 'Senior CS Student in Colorado',
    /** Shown under your name on the home page. */
    tagline:
        'Code is made to fix problems. I like fixing problems. I like writing code. Seems pretty straightforward',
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
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/benjamin-mccarty-cs/' },
    //{ label: 'Email', href: '' }, // TODO: e.g. 'mailto:you@example.com' (it will be public)
];

/**
 * Résumé download. Drop the PDF at public/resume.pdf, then set enabled to true.
 * Consider removing your phone number from the public copy.
 */
// TODO: Add resume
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
        intro: 'I have thoughts about things and write them down',
        empty: "I either don't know how to write or something went wrong",
    },
    projects: {
        intro: 'I made and did some things',
        empty: "Something went wrong, I've definitely made things",
    },
    setup: {
        intro: 'What am I using?',
    },
    about: {
        intro: "Hello! If you want to learn more about me you're in the right spot",
    },
    notFound: {
        message: 'I messed up bad somewhere',
    },
} as const;

/** How many items the home page previews. */
export const HOME = {
    featuredProjects: 3,
    recentPosts: 3,
} as const;
