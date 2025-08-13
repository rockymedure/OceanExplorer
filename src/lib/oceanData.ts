export interface Ocean {
  id: string;
  name: string;
  description: string;
  area: string;
  averageDepth: string;
  color: string;
  // Representative coordinates for distance calculation
  centerPoints: Array<{ lat: number; lng: number; weight: number }>;
}

export interface OceanFact {
  id: string;
  oceanId: string;
  title: string;
  fact: string;
  category: 'wildlife' | 'geology' | 'history' | 'climate' | 'exploration' | 'conservation';
  funLevel: 1 | 2 | 3 | 4 | 5; // 1 = interesting, 5 = mind-blowing
}

export const OCEANS: Ocean[] = [
  {
    id: 'pacific',
    name: 'Pacific Ocean',
    description: 'The largest and deepest ocean on Earth',
    area: '165.2 million km²',
    averageDepth: '4,280 meters',
    color: 'bg-blue-600',
    centerPoints: [
      { lat: 0, lng: -140, weight: 1.0 }, // Central Pacific
      { lat: 20, lng: -150, weight: 0.8 }, // North Pacific
      { lat: -20, lng: -120, weight: 0.8 }, // South Pacific
      { lat: 40, lng: 140, weight: 0.6 }, // Western Pacific
    ]
  },
  {
    id: 'atlantic',
    name: 'Atlantic Ocean',
    description: 'The second-largest ocean, separating the Americas from Europe and Africa',
    area: '106.4 million km²',
    averageDepth: '3,646 meters',
    color: 'bg-teal-600',
    centerPoints: [
      { lat: 0, lng: -25, weight: 1.0 }, // Central Atlantic
      { lat: 30, lng: -40, weight: 0.8 }, // North Atlantic
      { lat: -30, lng: -10, weight: 0.8 }, // South Atlantic
      { lat: 60, lng: -30, weight: 0.4 }, // North Atlantic (higher latitude)
    ]
  },
  {
    id: 'indian',
    name: 'Indian Ocean',
    description: 'The third-largest ocean, bounded by Asia, Africa, and Australia',
    area: '70.6 million km²',
    averageDepth: '3,741 meters',
    color: 'bg-cyan-600',
    centerPoints: [
      { lat: -20, lng: 80, weight: 1.0 }, // Central Indian Ocean
      { lat: 0, lng: 70, weight: 0.8 }, // Arabian Sea area
      { lat: -40, lng: 90, weight: 0.7 }, // Southern Indian Ocean
      { lat: 10, lng: 90, weight: 0.6 }, // Bay of Bengal area
    ]
  },
  {
    id: 'arctic',
    name: 'Arctic Ocean',
    description: 'The smallest and shallowest ocean, located around the North Pole',
    area: '14.1 million km²',
    averageDepth: '1,038 meters',
    color: 'bg-slate-500',
    centerPoints: [
      { lat: 85, lng: 0, weight: 1.0 }, // North Pole area
      { lat: 80, lng: -100, weight: 0.7 }, // Beaufort Sea
      { lat: 80, lng: 40, weight: 0.7 }, // Barents Sea area
      { lat: 75, lng: 180, weight: 0.6 }, // Chukchi Sea
    ]
  },
  {
    id: 'antarctic',
    name: 'Antarctic Ocean',
    description: 'The newest named ocean, surrounding Antarctica',
    area: '20.3 million km²',
    averageDepth: '3,270 meters',
    color: 'bg-blue-800',
    centerPoints: [
      { lat: -65, lng: 0, weight: 1.0 }, // Around Antarctica
      { lat: -70, lng: 90, weight: 0.8 }, // Towards Australia
      { lat: -70, lng: -90, weight: 0.8 }, // Towards South America
      { lat: -70, lng: 180, weight: 0.8 }, // Pacific side
    ]
  }
];

export const OCEAN_FACTS: OceanFact[] = [
  // Pacific Ocean Facts
  {
    id: 'pac_1',
    oceanId: 'pacific',
    title: 'Ring of Fire Volcanoes',
    fact: 'The Pacific Ocean is home to the "Ring of Fire" - a horseshoe-shaped belt of volcanoes and earthquake zones that contains 75% of the world\'s active volcanoes!',
    category: 'geology',
    funLevel: 4
  },
  {
    id: 'pac_2',
    oceanId: 'pacific',
    title: 'Mariana Trench Depth',
    fact: 'The deepest point on Earth is in the Pacific\'s Mariana Trench - Challenger Deep is 36,200 feet down. If Mount Everest were placed there, its peak would still be over a mile underwater!',
    category: 'geology',
    funLevel: 5
  },
  {
    id: 'pac_3',
    oceanId: 'pacific',
    title: 'Great Pacific Garbage Patch',
    fact: 'The Great Pacific Garbage Patch is twice the size of Texas and contains at least 80,000 tons of plastic debris, much of which is microplastics invisible to the naked eye.',
    category: 'conservation',
    funLevel: 3
  },
  {
    id: 'pac_4',
    oceanId: 'pacific',
    title: 'Blue Whale Migration',
    fact: 'Blue whales in the Pacific Ocean travel up to 12,000 miles annually - one of the longest migrations of any animal. Their hearts alone can weigh as much as a car!',
    category: 'wildlife',
    funLevel: 4
  },

  // Atlantic Ocean Facts
  {
    id: 'atl_1',
    oceanId: 'atlantic',
    title: 'Mid-Atlantic Ridge',
    fact: 'The Atlantic Ocean is growing wider by about 2 inches per year due to the Mid-Atlantic Ridge - a massive underwater mountain range that\'s actively spreading!',
    category: 'geology',
    funLevel: 4
  },
  {
    id: 'atl_2',
    oceanId: 'atlantic',
    title: 'Titanic Location',
    fact: 'The Titanic rests 12,500 feet deep in the North Atlantic. The water pressure there is so intense it would crush a human instantly - over 370 times stronger than surface pressure!',
    category: 'history',
    funLevel: 4
  },
  {
    id: 'atl_3',
    oceanId: 'atlantic',
    title: 'Sargasso Sea Mystery',
    fact: 'The Sargasso Sea in the North Atlantic has no land boundaries - it\'s defined entirely by ocean currents and is the only sea like this on Earth. It\'s also where European eels mysteriously migrate to spawn!',
    category: 'wildlife',
    funLevel: 5
  },
  {
    id: 'atl_4',
    oceanId: 'atlantic',
    title: 'Atlantic Hurricane Power',
    fact: 'A single Atlantic hurricane releases the energy equivalent to 200 times the world\'s total electrical generating capacity. The eye can be so calm that birds have been spotted flying inside it!',
    category: 'climate',
    funLevel: 4
  },

  // Indian Ocean Facts
  {
    id: 'ind_1',
    oceanId: 'indian',
    title: 'Monsoon Winds',
    fact: 'The Indian Ocean is the only ocean where winds completely reverse direction seasonally. These monsoon winds affect the lives of over 1 billion people and can shift entire ocean currents!',
    category: 'climate',
    funLevel: 4
  },
  {
    id: 'ind_2',
    oceanId: 'indian',
    title: 'Coelacanth Discovery',
    fact: 'In 1938, a "living fossil" coelacanth was discovered in the Indian Ocean off South Africa. These fish were thought extinct for 66 million years and have barely changed since the time of dinosaurs!',
    category: 'wildlife',
    funLevel: 5
  },
  {
    id: 'ind_3',
    oceanId: 'indian',
    title: 'Kerguelen Plateau',
    fact: 'Hidden beneath the Indian Ocean is the Kerguelen Plateau - a submerged continent larger than India that was once above water and may have supported unique ecosystems!',
    category: 'geology',
    funLevel: 5
  },
  {
    id: 'ind_4',
    oceanId: 'indian',
    title: 'Coral Triangle Biodiversity',
    fact: 'The Coral Triangle in the Indo-Pacific contains 76% of all coral species and 6 times more fish species than the Caribbean. It\'s like the Amazon rainforest, but underwater!',
    category: 'wildlife',
    funLevel: 4
  },

  // Arctic Ocean Facts
  {
    id: 'arc_1',
    oceanId: 'arctic',
    title: 'Ice-Free Predictions',
    fact: 'The Arctic Ocean could be ice-free in summer within 20-30 years. When sea ice melts, it doesn\'t raise sea levels (since it\'s already floating), but it dramatically changes ocean currents worldwide!',
    category: 'climate',
    funLevel: 4
  },
  {
    id: 'arc_2',
    oceanId: 'arctic',
    title: 'Polar Bear Swimming',
    fact: 'Polar bears have been tracked swimming continuously for over 400 miles in the Arctic Ocean! They can swim at 6 mph and have partially webbed paws that work like paddles.',
    category: 'wildlife',
    funLevel: 4
  },
  {
    id: 'arc_3',
    oceanId: 'arctic',
    title: 'Lomonosov Ridge',
    fact: 'The Lomonosov Ridge is an underwater mountain range that runs across the Arctic Ocean floor from Russia to Canada. It was discovered by submarines during the Cold War!',
    category: 'exploration',
    funLevel: 3
  },
  {
    id: 'arc_4',
    oceanId: 'arctic',
    title: 'Arctic Tern Migration',
    fact: 'Arctic terns migrate from the Arctic to Antarctic and back each year - the longest migration on Earth at roughly 44,000 miles! They experience two summers per year and see more daylight than any other animal.',
    category: 'wildlife',
    funLevel: 5
  },

  // Antarctic Ocean Facts
  {
    id: 'ant_1',
    oceanId: 'antarctic',
    title: 'Circumpolar Current',
    fact: 'The Antarctic Circumpolar Current is the only current that flows around the entire globe uninterrupted. It moves 600 times more water than the Amazon River and helps keep Antarctica frozen!',
    category: 'climate',
    funLevel: 4
  },
  {
    id: 'ant_2',
    oceanId: 'antarctic',
    title: 'Krill Superswarms',
    fact: 'Antarctic krill form the largest animal congregations on Earth - some swarms contain several million tons of krill and can be seen from space! They\'re the keystone species of the entire Antarctic ecosystem.',
    category: 'wildlife',
    funLevel: 4
  },
  {
    id: 'ant_3',
    oceanId: 'antarctic',
    title: 'Ice Shelf Sounds',
    fact: 'Antarctic ice shelves make haunting sounds as they crack and shift - scientists have recorded "songs" that sound like science fiction movie soundtracks. These sounds can travel hundreds of miles underwater!',
    category: 'geology',
    funLevel: 5
  },
  {
    id: 'ant_4',
    oceanId: 'antarctic',
    title: 'Antifreeze Fish',
    fact: 'Antarctic fish have antifreeze proteins in their blood that prevent ice crystals from forming, allowing them to survive in water that\'s below the normal freezing point of fish blood!',
    category: 'wildlife',
    funLevel: 5
  }
];
