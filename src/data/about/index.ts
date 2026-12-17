/**
 * Structured About-page content. Each list renders as its own section;
 * an empty array hides that section.
 */

export interface TimelineEntry {
    title: string;
    org: string;
    location?: string;
    /** Free-form, e.g. 'Aug 2023 – May 2027'. */
    period: string;
    points?: string[];
}

export interface SkillGroup {
    label: string;
    items: string[];
}

export const education: TimelineEntry[] = [
    {
        title: 'Computer Science B.S.',
        org: 'Colorado State University',
        period: 'Aug 2023 - May 2027',
        points: [
            'Concentration: Software Engineering',
            'Current Classes: Big Data, Empirical Software Engineering, Systems Security, Machine Learning',
        ],
    },
];

export const experience: TimelineEntry[] = [
    {
        title: 'Undergraduate Research Assistant',
        org: 'Pattern Analysis Laboratory',
        period: 'Nov 2026 - Present',
        points: ['Develop an agentic pipeline to support multiomics data for use in PostgreSQL'],
    },
    // TODO: Add UTA Job
];

// TODO: Add skills
export const skills: SkillGroup[] = [{ label: 'TODO: group', items: ['TODO', 'TODO'] }];
