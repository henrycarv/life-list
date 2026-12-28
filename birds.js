// EDIT THIS LIST: one { ... } block per species.
// photo: a file in the "photos" folder next to this page, or "" if you have none.
// date: YYYY-MM-DD, or "".
// seen: true or false. Only shows when there is no photo.
// description: optional, leave it out if you have nothing to add.
const birds = [
  { name: "American Oystercatcher", scientific: "Haematopus palliatus", place: "Ilha do Boi, Espirito Santo", country: "Brazil", date: "2026-12-27", seen: true, photo: "photos/Brazil/espirito-santo/american-oystercatcher-ilhadoboi-12-27-26.jpg", description: "Flock of 109 individuals." },
  { name: "Brown Booby", scientific: "X", place: "Ilha do Boi, Espirito Santo", country: "Brazil", date: "2026-12-27", seen: true, photo: "photos/Brazil/espirito-santo/brown-booby-ilhadoboi-12-27-26.jpg" },
  { name: "Sayaca Tanager", scientific: "X", place: "Ilha do Boi, Espirito Santo", country: "Brazil", date: "2026-12-27", seen: true, photo: "photos/Brazil/espirito-santo/sayaca-tanager-ilhadoboi-12-27-26.jpg" },
  { name: "Spotted Sandpiper", scientific: "X", place: "Ilha do Boi, Espirito Santo", country: "Brazil", date: "2026-12-27", seen: true, photo: "photos/Brazil/espirito-santo/spotted-sandpiper-ilhadoboi-12-27-26.jpg" },

  { name: "Turkey Vulture", scientific: "X", place: "Parque Estadual Paulo Cesar Vinha, Espirito Santo", country: "Brazil", date: "2026-12-26", seen: true, photo: "photos/Brazil/espirito-santo/turkey-vulture-paulo-cesar-12-26-26.jpg" },
  { name: "Common Tody Flycatcher", scientific: "X", place: "Parque Estadual Paulo Cesar Vinha, Espirito Santo", country: "Brazil", date: "2026-12-26", seen: true, photo: "photos/Brazil/espirito-santo/common-tody-flycatcher-paulo-cesar-12-26-26.jpg" },
  { name: "Red-Legged Honeycreeper", scientific: "X", place: "Parque Estadual Paulo Cesar Vinha, Espirito Santo", country: "Brazil", date: "2026-12-26", seen: true, photo: "photos/Brazil/espirito-santo/red-legged-honeycreeper-paulo-cesar-12-26-26.jpg" },
  { name: "Tropical Parula", scientific: "X", place: "Parque Estadual Paulo Cesar Vinha, Espirito Santo", country: "Brazil", date: "2026-12-26", seen: true, photo: "photos/Brazil/espirito-santo/tropical-parula-paulo-cesar-12-26-26.jpg" },
  
  { name: "Black-Crowned Night Heron", scientific: "X", place: "Ponte na Foz do Rio Jucu, Espirito Santo", country: "Brazil", date: "2026-12-25", seen: true, photo: "photos/Brazil/espirito-santo/black-crowned-night-heron-jucu-12-25-26.jpg" },
  { name: "Little Blue Heron", scientific: "X", place: "Ponte na Foz do Rio Jucu, Espirito Santo", country: "Brazil", date: "2026-12-24", seen: true, photo: "photos/Brazil/espirito-santo/little-blue-heron-jucu-12-24-26.jpg" },
  { name: "Semipalmated Plover", scientific: "X", place: "Ponte na Foz do Rio Jucu, Espirito Santo", country: "Brazil", date: "2026-12-24", seen: true, photo: "photos/Brazil/espirito-santo/semipalmated-plover-jucu-12-24-26.jpg" },
  { name: "Brazilian Teal", scientific: "X", place: "Ponte na Foz do Rio Jucu, Espirito Santo", country: "Brazil", date: "2026-12-24", seen: true, photo: "photos/Brazil/espirito-santo/brazilian-teal-jucu-12-24-26.jpg" },
  { name: "Gray-Breasted Martin", scientific: "X", place: "Ponte na Foz do Rio Jucu, Espirito Santo", country: "Brazil", date: "2026-12-24", seen: true, photo: "photos/Brazil/espirito-santo/gray-breasted-martin-jucu-12-24-26.jpg" },
  { name: "Brown-Chester Martin", scientific: "X", place: "Ponte na Foz do Rio Jucu, Espirito Santo", country: "Brazil", date: "2026-12-24", seen: true, photo: "photos/Brazil/espirito-santo/brown-chested-martin-jucu-12-24-26.jpg" },

  { name: "Tropical Mockingbird", scientific: "X", place: "Vila Velha, Espirito Santo", country: "Brazil", date: "2026-12-23", seen: true, photo: "photos/Brazil/espirito-santo/tropical-mockingbird-vila-velha-12-23-26.jpg" },
  { name: "Ruddy Ground Dove", scientific: "X", place: "Vila Velha, Espirito Santo", country: "Brazil", date: "2026-12-22", seen: true, photo: "photos/Brazil/espirito-santo/ruddy-ground-dove-vila-velha-12-22-26.jpg" },
  { name: "Saffron Finch", scientific: "X", place: "Vila Velha, Espirito Santo", country: "Brazil", date: "2026-12-23", seen: true, photo: "photos/Brazil/espirito-santo/saffron-finch-vila-velha-12-23-26.jpg" },
  { name: "Blond-Crested Woodpecker", scientific: "X", place: "Vila Velha, Espirito Santo", country: "Brazil", date: "2026-12-23", seen: true, photo: "photos/Brazil/espirito-santo/blond-crested-woodpecker-vila-velha-12-23-26.jpg" },
  { name: "Wing-Banded Hornero", scientific: "X", place: "Vila Velha, Espirito Santo", country: "Brazil", date: "2026-12-22", seen: true, photo: "photos/Brazil/espirito-santo/wing-banded-hornero-vila-velha-12-22-26.jpg" },
  { name: "Gray-Cowled Wood-Rail", scientific: "X", place: "Vila Velha, Espirito Santo", country: "Brazil", date: "2026-12-22", seen: true, photo: "photos/Brazil/espirito-santo/gray-cowled-wood-rail-vila-velha-12-22-26.jpg" },
  { name: "Zone-Tailed Hawk", scientific: "X", place: "Vila Velha, Espirito Santo", country: "Brazil", date: "2026-12-22", seen: true, photo: "photos/Brazil/espirito-santo/zone-tailed-hawk-vila-velha-12-22-26.jpg" },

  { name: "Common Pauraque", scientific: "Nyctidromus albicolis", place: "Vila Velha, Espirito Santo", country: "Brazil", date: "2026-12-27", seen: false, photo: "", description: "Nocturnal bird." },
];
