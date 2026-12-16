import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Blog posts: src/content/blog/<slug>.md → /blog/<slug>/ */
const blog = defineCollection({
    loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        tags: z.array(z.string()).default([]),
        /** Drafts render in `npm run dev` but are excluded from production builds. */
        draft: z.boolean().default(false),
    }),
});

/** Projects: src/content/projects/<slug>.md → /projects/<slug>/ */
const projects = defineCollection({
    loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
    schema: z.object({
        title: z.string(),
        /** One- or two-sentence summary shown on cards. */
        description: z.string(),
        tech: z.array(z.string()).default([]),
        kind: z.enum(['personal', 'class', 'hackathon', 'research', 'work']).optional(),
        date: z.coerce.date().optional(),
        repo: z.url().optional(),
        demo: z.url().optional(),
        /** Featured projects appear on the home page. */
        featured: z.boolean().default(false),
        /** Lower numbers sort first; ties fall back to newest date. */
        order: z.number().int().default(100),
        draft: z.boolean().default(false),
    }),
});

/** Machines on the /setup/ page: src/content/setup/<slug>.md */
const setup = defineCollection({
    loader: glob({ base: './src/content/setup', pattern: '**/*.{md,mdx}' }),
    schema: ({ image }) =>
        z.object({
            name: z.string(),
            kind: z.enum(['laptop', 'desktop', 'other']),
            image: image().optional(),
            imageAlt: z.string().optional(),
            /** Rendered as a neofetch-style list of `label: value` rows. */
            specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
            order: z.number().int().default(100),
        }),
});

export const collections = { blog, projects, setup };
