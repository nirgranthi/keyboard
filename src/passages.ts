export interface Passage {
  id: string
  title: string
  subtitle: string
  lines: string[]
}

export const defaultPassages: Passage[] = [
  {
    id: 'three-body-orbit',
    title: 'The Three-Body Problem',
    subtitle: 'Orbital Chaos & The Tri-Solar System',
    lines: [
      'In the unfathomable depths of space, three massive suns execute an eternal dance.',
      'Their gravitational tides weave an insoluble equation of celestial mechanics.',
      'No analytical solution can foretell where their fiery orbits will lead.',
      'Under a stable dawn, great towers of glass and crystal ascend toward heaven.',
      'Then three fiery spheres converge, and civilizations vanish in a storm of flames.',
      'Centuries pass in deep slumber, awaiting the next unpredictable temperate era.',
      'From the red mountaintop antenna, an ultra-frequency transmission pierces the dark.',
      'A solitary signal echoes across four light-years into the silent stellar void.',
      'Do not answer. If you answer, the source coordinates will be laid bare.',
      'The silent cosmos awakens to the rhythm of three celestial bodies in chaos.'
    ]
  },
  {
    id: 'dark-forest',
    title: 'Cosmic Sociology',
    subtitle: 'The Dark Forest Postulate',
    lines: [
      'The universe is a dark forest where every civilization is an armed hunter.',
      'Each hunter glides through the dense shadows like a phantom amongst ancient trees.',
      'Survival is the primary need of every civilization in the cosmos.',
      'Civilizations continuously expand, but total matter in the universe remains constant.',
      'If you discover another life form, the only true safety is absolute silence.',
      'In the silent black expanse, even a spark of light can invite the hunter’s arrow.',
      'Yet across the gulf of years, the song of humanity whispers toward the stars.'
    ]
  },
  {
    id: 'red-coast',
    title: 'Red Coast Base',
    subtitle: 'Signal into the Deep Universe',
    lines: [
      'The colossal parabolic dish rose like a metallic blossom above the mountain ridge.',
      'High-voltage cables hummed as power surged through the microwave amplifier.',
      'The solar convection zone served as an immense celestial amplifier for the message.',
      'A beam of modulated radiation leaped outward at the speed of light.',
      'Eight years later, a faint whisper returned through the cold interstellar night.',
      'Our world is dying, and the three suns have left us nowhere to flee.'
    ]
  }
]
