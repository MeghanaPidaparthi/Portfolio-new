/**
 * Community pages, shown inside the browser window ("my-community.com").
 * Photos go in src/assets/community/ (jpg, jpeg, png or webp). Missing files are skipped.
 * The exact Guinness record category is NOT stated anywhere on purpose: add it only
 * once it is written on your certificate.
 */
export const community = {
  domain: 'my-community.com',
  siteName: 'Meghana',
  siteTag: 'community',
  headline: 'Showing up for people',
  intro:
    'Events I helped run, rooms I helped fill and a record I got to be part of. Pick a story below, or use the links on the left.',
  footerNote: 'Not affiliated with Google or Guinness World Records.',

  stories: [
    {
      path: 'agentathon',
      nav: 'Agentathon 2025',
      tile: 'AG',
      title: 'Agentathon 2025: Biggest Agentic AI Hackathon of Hyderabad',
      org: 'Organised by GDG Hyderabad, hosted with GDGonCampus MRUH',
      dates: 'December 2025',
      blurb:
        'A 36-hour Agentic AI hackathon with over 2,000 participants. I volunteered as a steward, and the event went on to earn a Guinness World Records title.',
      intro:
        'The most useful thing I learned at this event was not about AI. It was about how many people it takes to make something this big hold together.',
      glance: [
        ['Format', '36-hour hackathon'],
        ['Participants', '2,000+'],
        ['My role', 'Steward and volunteer'],
        ['My batch', '35 participants'],
        ['Outcome', 'Guinness World Records title'],
      ],
      sections: [
        {
          heading: 'Day 1',
          items: [
            'Reported at 7 AM for instructions, jackets and a quiet briefing before the participants arrived.',
            'Handed out bands, checked people in and then stayed on the floor as the ideas turned into agents.',
            'With my co-lead Ankitha Namali, I looked after a batch of 35 participants: guiding, coordinating and staying present so nothing stood between builders and their work.',
          ],
        },
        {
          heading: 'Day 2',
          items: [
            'Excitement gave way to intensity: short naps, sunlight through the windows and teams pushing hard to deploy.',
            'The Guinness recognition was announced in a quiet moment, not a loud one. It belonged to everyone who showed up and stayed: participants, stewards, venue and on-ground teams, logistics, food, media and organisers.',
          ],
        },
        {
          heading: 'What I took from it',
          items: [
            'Things were not always smooth. There were gaps, confusion and last-minute fixes. It worked because pressure got redistributed and nobody handled things alone.',
            'When work is distributed properly, standards are clear and deadlines are aligned, things move better, not just faster. I had seen the same thing during my internship.',
            'Seeing my name on the Guinness World Records certificate made me think less about what I did and more about what it means to be included in something like this.',
          ],
        },
        {
          heading: 'Thank you',
          items: [
            'GDG Hyderabad for organising it.',
            'The GDGonCampus MRUH team, who worked tirelessly behind the scenes.',
            'Malla Reddy University Hyderabad, its leadership and faculty, and everyone who stayed to see it run end to end.',
          ],
        },
      ],
      // Add files to src/assets/community/, for example agentathon-1.jpg
      photos: [
        { file: 'agentathon-1', caption: 'At Agentathon 2025.', alt: 'Agentathon 2025 hackathon' },
        { file: 'agentathon-2', caption: 'Stewards and volunteers on the floor.', alt: 'Stewards and volunteers at Agentathon 2025' },
        { file: 'agentathon-3', caption: 'Participants building through the night.', alt: 'Participants working on laptops during the hackathon' },
        { file: 'agentathon-4', caption: 'The Guinness World Records moment.', alt: 'The Guinness World Records announcement' },
      ],
    },
    {
      path: 'mlsc',
      nav: 'MLSC club',
      tile: 'ML',
      title: 'MLSC, Malla Reddy University',
      org: 'Microsoft Learn Student Chapter',
      dates: 'April 2025 to September 2026',
      blurb:
        'The student community I helped grow, from its social media to its biggest events. The full role history lives on my Experience site.',
      intro:
        'MLSC is a student-run community. What I enjoyed most was the part nobody sees: getting speakers, volunteers and dates to line up.',
      glance: [
        ['Community', '500+ members'],
        ['Major offline events', '4'],
        ['Online events', '10+'],
        ['INFEREX 2K26', '200+ students'],
        ['Best reel', 'About 20K views'],
      ],
      sections: [
        {
          heading: 'What the club does',
          items: [
            'Technical sessions on topics like Azure, AI tools and Shadow AI.',
            'Hackathons and flagship events, run by students for students.',
            'A content calendar on personal branding, GitHub, portfolios and LinkedIn.',
          ],
        },
        {
          heading: 'INFEREX 2K26',
          items: [
            'Co-led the event, which engaged over 200 students and involved more than 10 core members and volunteers.',
            'Hosted the event and moderated a panel on personal branding and technical growth.',
          ],
          photos: [
            { file: 'mlsc-inferex-team', caption: 'The INFEREX 2K26 team with faculty.', alt: 'The INFEREX 2K26 organising team and faculty on a stage' },
            { file: 'mlsc-inferex-panel-2', caption: 'Moderating the panel on personal branding and technical growth.', alt: 'Moderator speaking between two panelists on stage' },
          ],
        },
        {
          heading: 'The team',
          items: ['Marketing Lead, then Joint Secretary and Creative Build Studio (CBS) wing lead.'],
          photos: [
            { file: 'mlsc-marketing-team', caption: 'With the MLSC team during my Marketing Lead term.', alt: 'The MLSC team in blazers in front of a projector screen' },
            { file: 'mlsc-marketing-azure-session', caption: 'Presenting at an MLSC session on Azure and AI tools.', alt: 'Speaking at a podium with an Azure slide behind' },
          ],
        },
      ],
      photos: [],
    },
  ],
}