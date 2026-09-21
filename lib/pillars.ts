export const PILLARS = [
    {
        title: 'Health & Wellness Tourism',
        description:
            'Medical travel facilitation, preventive health, wellness retreats, longevity, men\'s health, mental wellbeing',
        anchor: true,
    },
    {
        title: 'Education & Experiential Learning Tourism',
        description:
            'Study tours, university visits, professional/corporate learning journeys, skills immersion, educational exchanges',
        anchor: false,
    },
    {
        title: 'Property & Lifestyle Tourism',
        description:
            'Property discovery, MM2H, investment familiarisation, retirement lifestyle, relocation journeys, luxury lifestyle',
        anchor: false,
    },
    {
        title: 'Nature, Eco & Adventure Tourism',
        description:
            'National parks, marine tourism, hiking, conservation, community tourism, sustainable travel',
        anchor: false,
    },
    {
        title: 'Culture & Heritage Tourism',
        description:
            'Culinary, heritage, arts, festivals, indigenous experiences, local living, creative workshops',
        anchor: false,
    },
]

// Slug form of PILLARS' titles, for use as the DB enum in db/schema.ts and
// anywhere a stable identifier (not the display title) is needed.
export const PILLAR_SLUGS = [
    'health_wellness',
    'education_experiential_learning',
    'property_lifestyle',
    'nature_eco_adventure',
    'culture_heritage',
] as const

export type PillarSlug = (typeof PILLAR_SLUGS)[number]
