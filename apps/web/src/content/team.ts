/**
 * team.ts — FALLBACK roster for the Meet the Team page.
 *
 * The live roster is synced from the team-profile Google Form into
 * data/team.json by scripts/sync-team.mjs. src/lib/team.ts merges that file
 * with this list at build time, preferring synced records. This file keeps the
 * page from ever rendering empty and feeds Person JSON-LD.
 *
 * Rules (per client instruction):
 * - Only members who have submitted the profile form appear here.
 * - Profile answers are the members' own words — use them exactly as written.
 * - No phone numbers or emails for individuals.
 */

export interface TeamMemberProfile {
  help: string;
  favouritePart: string;
  foods: string;
  laugh: string;
  spareTime: string;
}

export interface TeamMember {
  name: string;
  /** Omit when no role is confirmed — the card shows no role line. */
  role?: string;
  initials: string;
  profile?: TeamMemberProfile;
  /** Absolute or site-relative photo URL. Null/absent = initials avatar. */
  photoUrl?: string | null;
}

export const PROFILE_SECTIONS: { key: keyof TeamMemberProfile; label: string }[] = [
  { key: 'help', label: 'How I help our clients' },
  { key: 'favouritePart', label: 'My favourite part of working here' },
  { key: 'foods', label: 'Favourite foods' },
  { key: 'laugh', label: 'Guaranteed to make me laugh' },
  { key: 'spareTime', label: 'In my spare time' },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Paulina Avellaneda',
    role: 'Senior Property Coordinator',
    initials: 'PA',
    profile: {
      help: "I help make a stressful situation a little easier by finding comfortable temporary housing that fits our clients' needs, budget, and timeline. I'm here to coordinate the details, communicate with everyone involved, and make sure our clients feel supported throughout the process.",
      favouritePart:
        'The people I get to work with and knowing that what I do actually helps families during a difficult time. I also enjoy the challenge of finding the right solution, especially when a claim seems impossible at first!',
      foods:
        "Seafood, pasta, and tacos. I'm always happy to try a new restaurant, especially if there's dessert involved.",
      laugh:
        'A good sarcastic comment, funny conversations with friends, and those random moments that happen when you least expect them.',
      spareTime:
        'Spending time with family and friends, discovering new places to eat, going to the beach, and traveling whenever I get the chance. I also enjoy those weekends where the only plan is good food and relaxing.',
    },
  },
  {
    name: 'Alishia Isaac',
    role: 'Senior National Account Manager',
    initials: 'AI',
    profile: {
      help: "I am the dedicated partner to our Housing Specialists, managing the relocation journey from the initial client inquiry through to the policyholder's move-in day. I serve as a seamless extension of the team, handling the heavy lifting to ensure our clients are genuinely supported. I take pride in making the relocation process clear, effortless, and stress-free for both our insurance partners and the families we serve.",
      favouritePart:
        "Hands down, it's our shared mission and collaborative spirit. We have an incredible team where everyone brings their own unique expertise to keep things moving forward. But the best feeling of all is bringing a sense of relief and normalcy back to families during a vulnerable time.",
      foods:
        'Beef short ribs paired with creamy mashed potatoes and mac & cheese, or asada street tacos when I want something quick. As for dessert, any cupcake flavour topped with buttercream frosting is my absolute weakness.',
      laugh: 'Witty memes on social media. They honestly get me every time.',
      spareTime:
        "I love exploring low-key lounges with live music and checking out new restaurants around town. I'm also big on trying new hobbies — I love picking up new skills, I just haven't found my all-time favourite yet.",
    },
  },
  {
    name: 'Sydney Maraletos',
    role: 'Leasing & Move-In Coordination',
    initials: 'SM',
    profile: {
      help: "I assist in coordinating the leasing and move-in process, keeping details organized and communication clear to help make each family's transition into temporary housing as smooth and stress-free as possible.",
      favouritePart:
        "Helping families through some of life's most difficult moments alongside an incredible team that genuinely cares about the people we serve and the work we do.",
      foods: 'Butter chicken (or really any Indian food), pizza with ranch, and boxed white cheddar mac and cheese.',
      laugh: 'Pretty much anything my puppy, Finn, does. He gets himself in the most ridiculous situations every day.',
      spareTime:
        'Anything outdoors. My husband and I love to go paddle boarding, hiking, swimming, fishing — you name it. I also like to paint, crochet, bake, and try different arts and crafts on the days we spend at home.',
    },
  },
  {
    name: 'Chané Burger',
    role: 'Client Coordination',
    initials: 'CB',
    profile: {
      help: 'I support Nova Havens clients by coordinating smooth move-ins and move-outs for temporary housing. I help families settle into safe, welcoming accommodation, guide them through the process, answer their questions, and ensure they have the information they need during their stay. I also work to make transitions as stress-free as possible, treating every client with compassion, respect, and professionalism.',
      favouritePart:
        "Being able to help families in need during an important time in their lives. I also love the camaraderie within the team — everyone is supportive, works together, and is always willing to help one another. It's rewarding to be part of a team that shares the same commitment to making a positive difference.",
      foods: 'Soup and sushi.',
      laugh: 'A good dry joke.',
      spareTime:
        "In my spare time, you'll usually find me reading a good book or camping. I love being outdoors and enjoying nature whenever I get the chance.",
    },
  },
  {
    name: 'Brenda Mlunjwa',
    role: 'Client Support',
    initials: 'BM',
    profile: {
      help: 'I support clients by managing move-in communication, coordinating maintenance requests, and assisting with the move-out process to ensure a smooth experience.',
      favouritePart:
        'Building relationships with clients and creating a positive experience through clear communication and reliable support.',
      foods: "Shepherd's pie.",
      laugh: 'Funny husky videos, and any movie with Kevin Hart.',
      spareTime: 'Exploring — I recently started traveling.',
    },
  },
  {
    name: 'Fazal Abed',
    role: 'AI Engineer',
    initials: 'FA',
    profile: {
      help: 'I engineer the systems that help the team move faster. I place the latest technologies in the hands of our team so that they can serve our clients in the best way possible.',
      favouritePart: 'The density of talent and character.',
      foods: 'Sushi and lasagna. Not at the same time, though.',
      laugh: 'Anything Theo Von says.',
      spareTime: 'Reading, racing my Mini Cooper JCW, and writing code.',
    },
  },
  {
    name: 'William Dotson',
    role: 'President & Founder',
    initials: 'WD',
    profile: {
      help: 'I make sure every client has peace of mind, with one point of contact and always the right person on the job.',
      favouritePart:
        'Working with a team that gives a damn about people, about the process, and about our bigger goal of healing humanity.',
      foods: 'Sushi and filet mignon.',
      laugh: 'Practically anything my 5-year-old daughter does, plus sarcastic videos and corny dad jokes.',
      spareTime: 'Biohacking, learning AI, and optimizing my schedule so every day ends the way I planned it.',
    },
  },
  {
    name: 'Sam Sawi',
    role: 'Operations Support Specialist',
    initials: 'SS',
  },
  {
    name: 'Alex Licea',
    role: 'Senior National Account Manager',
    initials: 'AL',
  },
  {
    name: 'Gabriela Sidoli',
    role: 'Operations Manager',
    initials: 'GS',
    profile: {
      help: 'I make sure our team has the right systems and support to work efficiently and quickly, so our clients get the help they need without delays.',
      favouritePart:
        "The team. They're incredible, and they help people who have lost their homes, which is never an easy moment to be in.",
      foods: 'Sushi 🍣',
      laugh: 'Puppies getting into mischief 🐶',
      spareTime: 'With my animals 🐾',
    },
  },
  {
    name: 'Alejandra Valdivia',
    role: 'Property Coordinator',
    initials: 'AV',
  },
  {
    name: 'Marie Evans',
    role: 'Senior National Account Manager',
    initials: 'ME',
  },
  {
    name: 'Maria Maiguashca',
    role: 'Property Coordinator',
    initials: 'MM',
  },
  {
    name: 'Keti Barkalaia',
    role: 'Account Manager',
    initials: 'KB',
  },
  {
    name: 'Dian Kühn',
    role: 'Jr National Account Manager',
    initials: 'DK',
  },
  {
    name: 'Mel Smith',
    role: 'Senior National Account Manager',
    initials: 'MS',
    profile: {
      help: "When a family has to leave home unexpectedly, finding the right place quickly—and without added stress—makes all the difference. I help relocation specialists and displaced policyholders move smoothly from search to settle-in by sourcing vetted, move-in-ready options fast, working through tight budgets, pet needs, and shifting timelines, and keeping communication clear every step of the way. Whether it's a tricky timeline or a tough market, I focus on practical solutions that get families settled so specialists can keep claims moving forward.",
      favouritePart:
        'Helping turn a stressful, sudden transition into a smooth landing for someone who just needs a comfortable place to call home for a while. I love the fast pace, the creative problem-solving behind every request, and working with a team that genuinely cares about getting every detail right—from the first option sent to the day a family walks through the door.',
      foods: 'Too many to list LOL',
      laugh:
        'Quick-witted sarcasm, a well-timed punchline, and everyday moments where the timing is just too absurd not to laugh at.',
      spareTime:
        'Catching live music, trying out new recipes in the kitchen, getting a solid workout in, and unwinding with a good show & my loved ones.',
    },
  },
  {
    name: 'Dani Burdick',
    role: 'Director of Housing Operations',
    initials: 'DB',
  },
  {
    name: 'Naya Concepcion',
    role: 'Property Coordinator',
    initials: 'NC',
  },
];
