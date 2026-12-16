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
        title: 'TODO: degree',
        org: 'TODO: school',
        period: 'TODO: dates',
        points: ['TODO: detail (e.g. concentration, relevant coursework)'],
    },
];

export const experience: TimelineEntry[] = [
    {
        title: 'TODO: role',
        org: 'TODO: organization',
        period: 'TODO: dates',
        points: ['TODO: what you did'],
    },
];

export const skills: SkillGroup[] = [{ label: 'TODO: group', items: ['TODO', 'TODO'] }];
