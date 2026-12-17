/* Portfolio: recent jobs, built from the photos FBS keeps in its Bee Pro Hub
   media storage (uploaded 16/12/2026). Text describes only what is visible in
   the photos. No customer names, street addresses or dates are published. */

export type PortfolioPhoto = { src: string; alt: string; stage: 'Before' | 'During' | 'After'; w: number; h: number };

export type PortfolioJob = {
  slug: string;
  title: string;
  city: string;
  category: string;
  /** Slug of the matching service page. */
  service: string;
  summary: string;
  scope: string[];
  cover: string;
  coverAlt: string;
  /** Silent walkthrough clip from the job site. */
  video?: string;
  photos: PortfolioPhoto[];
};

export const portfolio: PortfolioJob[] = [
  {
    "slug": "billerica-siding-renovation",
    "title": "Siding renovation with new blue-gray vinyl and white trim",
    "city": "Billerica",
    "category": "Siding",
    "service": "siding-installation",
    "summary": "Worn siding stripped off a Cape-style home and replaced with blue-gray vinyl, white trim and a rebuilt porch and garage elevation.",
    "scope": [
      "Removed the old siding and trim and checked the wall behind it.",
      "Wrapped the walls before new material went on.",
      "Installed blue-gray vinyl siding with white trim at every window and corner.",
      "Rebuilt the porch and entry details so the new siding meets them cleanly."
    ],
    "photos": [
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-01.webp",
        "alt": "Weathered siding and exposed framing on a side wall before the renovation in Billerica, MA",
        "stage": "Before",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-02.webp",
        "alt": "Aged wood siding on a side addition before the new siding went up in Billerica, MA",
        "stage": "Before",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-03.webp",
        "alt": "Porch framing wrapped and opened up during the siding renovation in Billerica, MA",
        "stage": "During",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-04.webp",
        "alt": "Deck and porch framing exposed next to new house wrap in Billerica, MA",
        "stage": "During",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-05.webp",
        "alt": "Rear elevation finished in blue-gray vinyl siding with white window trim in Billerica, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-06.webp",
        "alt": "Side of the home with new blue-gray siding and white trim in Billerica, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-07.webp",
        "alt": "Front of the home with new blue-gray siding, black shutters and white trim in Billerica, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-08.webp",
        "alt": "Entry porch and garage with new siding, white railings and stairs in Billerica, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-09.webp",
        "alt": "Front entry with white railings and new blue-gray siding in Billerica, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-10.webp",
        "alt": "Rear of the home finished in blue-gray siding after the renovation in Billerica, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-11.webp",
        "alt": "Garage and entry with new siding and trim in winter light in Billerica, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-12.webp",
        "alt": "Back of the home with new siding, sunroom windows and white trim in Billerica, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-13.webp",
        "alt": "Shed wall with bare sheathing before new siding in Billerica, MA",
        "stage": "Before",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-14.webp",
        "alt": "Shed with old panels before the siding work in Billerica, MA",
        "stage": "Before",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-15.webp",
        "alt": "Front of the shed before new siding in Billerica, MA",
        "stage": "Before",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-16.webp",
        "alt": "Shed corner and window before new siding in Billerica, MA",
        "stage": "Before",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-17.webp",
        "alt": "Front of the home finished in blue-gray siding in Billerica, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-18.webp",
        "alt": "Side wall with new blue-gray siding and white trim in Billerica, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-19.webp",
        "alt": "Rear entries and stairs with new siding in Billerica, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-20.webp",
        "alt": "Rear elevation with new siding and white windows in Billerica, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-21.webp",
        "alt": "Gable end with new blue-gray siding in Billerica, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-22.webp",
        "alt": "Shed finished in blue-gray siding with white trim in Billerica, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-23.webp",
        "alt": "Side of the finished shed with new siding in Billerica, MA",
        "stage": "After",
        "w": 768,
        "h": 1024
      }
    ],
    "cover": "/images/portfolio/billerica-siding-renovation/billerica-siding-renovation-05.webp",
    "coverAlt": "Rear elevation finished in blue-gray vinyl siding with white window trim in Billerica, MA"
  },
  {
    "slug": "pepperell-sun-room-siding-and-windows",
    "title": "Sun room rebuild with new windows, doors and siding",
    "city": "Pepperell",
    "category": "Sunroom",
    "service": "sunrooms",
    "summary": "A tired deck-side sun room opened up and rebuilt with new sliding doors, windows, house wrap and siding.",
    "scope": [
      "Opened the old sun room and reframed walls and roof.",
      "Set new sliding doors and windows.",
      "Wrapped the structure in house wrap and re-sided it.",
      "Finished the inside with new flooring and a ceiling fan."
    ],
    "photos": [
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-01.webp",
        "alt": "Sun room framing sheathed with new plywood on the back of the home in Pepperell, MA",
        "stage": "During",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-02.webp",
        "alt": "Sun room corner framed and sheathed during the rebuild in Pepperell, MA",
        "stage": "During",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-03.webp",
        "alt": "Sun room roof and posts framed, with house wrap going on above in Pepperell, MA",
        "stage": "During",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-04.webp",
        "alt": "Sun room framing with house wrap and new posts in Pepperell, MA",
        "stage": "During",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-05.webp",
        "alt": "New windows set in a wall wrapped in house wrap in Pepperell, MA",
        "stage": "During",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-06.webp",
        "alt": "Rear of the home wrapped in house wrap above the sun room in Pepperell, MA",
        "stage": "During",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-07.webp",
        "alt": "Sun room enclosed with new sliding doors and house wrap in Pepperell, MA",
        "stage": "During",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-08.webp",
        "alt": "Interior of the sun room with the new sliding door in place in Pepperell, MA",
        "stage": "During",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-09.webp",
        "alt": "Finished sun room interior with ceiling fan, wood paneling and sliding door in Pepperell, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-10.webp",
        "alt": "Sun room interior with new sliding door to the deck in Pepperell, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-11.webp",
        "alt": "Sun room finished with white trim and sliding glass doors in Pepperell, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-12.webp",
        "alt": "Rear of the home with the finished sun room and new siding in Pepperell, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-13.webp",
        "alt": "Sun room corner with new glass doors and white trim in Pepperell, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-14.webp",
        "alt": "Sun room framing open to the yard during the rebuild in Pepperell, MA",
        "stage": "During",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-15.webp",
        "alt": "New windows in the sun room before wall finishing in Pepperell, MA",
        "stage": "During",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-16.webp",
        "alt": "New windows in the wood paneled sun room in Pepperell, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-17.webp",
        "alt": "Sliding door from the sun room to the deck in Pepperell, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-18.webp",
        "alt": "Sun room sliding door with wood paneled walls in Pepperell, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-19.webp",
        "alt": "Pair of new windows in the sun room in Pepperell, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-20.webp",
        "alt": "Sun room with ceiling fan, new windows and flooring in Pepperell, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      }
    ],
    "cover": "/images/portfolio/pepperell-sun-room-siding-and-windows/pepperell-sun-room-siding-and-windows-09.webp",
    "coverAlt": "Finished sun room interior with ceiling fan, wood paneling and sliding door in Pepperell, MA"
  },
  {
    "slug": "groton-siding-windows-deck-and-front-porch",
    "title": "Whole-house re-side with new windows, covered deck and front portico",
    "city": "Groton",
    "category": "Exterior renovation",
    "service": "siding-installation",
    "summary": "Sage-green siding on the whole house, rotted wall bases repaired, a new bay window, a rebuilt front portico and a new covered deck with white railings.",
    "scope": [
      "Stripped the old siding and repaired rot at the base of the walls.",
      "Wrapped the house and installed new sage-green siding.",
      "Replaced windows, including a new bay window.",
      "Rebuilt the front portico and built a covered deck with white railings and stairs."
    ],
    "photos": [
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-01.webp",
        "alt": "Worn red-stained deck before it was replaced in Groton, MA",
        "stage": "Before",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-02.webp",
        "alt": "Rotted sill and trim exposed when the old siding came off in Groton, MA",
        "stage": "Before",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-03.webp",
        "alt": "Water damage found at the base of the wall behind the old siding in Groton, MA",
        "stage": "Before",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-04.webp",
        "alt": "Second-story deck with new house wrap during the re-side in Groton, MA",
        "stage": "During",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-05.webp",
        "alt": "Front portico being rebuilt over the entry door in Groton, MA",
        "stage": "During",
        "w": 1500,
        "h": 2000
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-06.webp",
        "alt": "Front portico framed and trimmed before final finishing in Groton, MA",
        "stage": "During",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-07.webp",
        "alt": "House wrap on the front elevation during the re-side in Groton, MA",
        "stage": "During",
        "w": 1125,
        "h": 2000
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-08.webp",
        "alt": "Window opening framed on the side of the house during the window work in Groton, MA",
        "stage": "During",
        "w": 1500,
        "h": 2000
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-09.webp",
        "alt": "Finished front entry with white portico and sage-green siding in Groton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-10.webp",
        "alt": "Front of the home with new siding and rebuilt portico in Groton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-11.webp",
        "alt": "Rear of the home with new siding, balcony and bay window in Groton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-12.webp",
        "alt": "Covered rear deck with composite decking and white railings in Groton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-13.webp",
        "alt": "Covered deck with white railings and gable roof in Groton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-14.webp",
        "alt": "White deck stairs with railings leading up to the covered deck in Groton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-15.webp",
        "alt": "Covered deck and second-floor balcony after the renovation in Groton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-16.webp",
        "alt": "Garage with new sage-green siding and white trim in Groton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-17.webp",
        "alt": "Front entry portico finished above brick steps in Groton, MA",
        "stage": "After",
        "w": 1500,
        "h": 2000
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-18.webp",
        "alt": "Black front door under the finished white portico in Groton, MA",
        "stage": "After",
        "w": 1500,
        "h": 2000
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-19.webp",
        "alt": "Old red-stained deck stairs before the replacement in Groton, MA",
        "stage": "Before",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-20.webp",
        "alt": "Front of the home with new siding and portico in Groton, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-21.webp",
        "alt": "Covered area between the house and garage after the work in Groton, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-22.webp",
        "alt": "New bay window and siding during the window work in Groton, MA",
        "stage": "During",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-23.webp",
        "alt": "Front entry portico during finishing in Groton, MA",
        "stage": "During",
        "w": 768,
        "h": 1024
      }
    ],
    "cover": "/images/portfolio/groton-siding-windows-deck-and-front-porch/groton-siding-windows-deck-and-front-porch-09.webp",
    "coverAlt": "Finished front entry with white portico and sage-green siding in Groton, MA"
  },
  {
    "slug": "groton-home-renovation",
    "title": "Second-story addition over the garage, from framing to finished rooms",
    "city": "Groton",
    "category": "Home addition",
    "service": "home-additions",
    "summary": "A new second story built over the garage, shown from winter framing to the finished hallway, bedrooms, walk-in closet and laundry room.",
    "scope": [
      "Framed and sheathed a new second story above the garage.",
      "Opened the existing wall to connect the new space.",
      "Finished drywall, recessed lighting, doors and carpet.",
      "Built shelving, a walk-in closet and a laundry room.",
      "Matched the siding, trim and shutters to the existing house."
    ],
    "photos": [
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-01.webp",
        "alt": "Front of the home with new sage-green siding and white trim in Groton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-02.webp",
        "alt": "Side and front of the colonial finished in sage-green siding in Groton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-03.webp",
        "alt": "Garage side with new siding and white trim in Groton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-04.webp",
        "alt": "Side of the home with new siding, black shutters and trim in Groton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-05.webp",
        "alt": "Home exterior with new siding and shutters in Groton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-06.webp",
        "alt": "Upper wall with new siding and windows in Groton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-07.webp",
        "alt": "Interior wall opened up and framed below the skylights in Groton, MA",
        "stage": "During",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-08.webp",
        "alt": "Framed opening high on an interior wall during the remodel in Groton, MA",
        "stage": "During",
        "w": 2000,
        "h": 1125
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-09.webp",
        "alt": "Second story over the garage framed and sheathed in winter in Groton, MA",
        "stage": "During",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-10.webp",
        "alt": "New second story with sheathing and house wrap in Groton, MA",
        "stage": "During",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-11.webp",
        "alt": "Garage with the new second story during construction in Groton, MA",
        "stage": "During",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-12.webp",
        "alt": "New dormer with windows in ZIP sheathing in Groton, MA",
        "stage": "During",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-13.webp",
        "alt": "Addition being framed above the garage in Groton, MA",
        "stage": "During",
        "w": 576,
        "h": 1024
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-14.webp",
        "alt": "New hallway with drywall before paint in Groton, MA",
        "stage": "During",
        "w": 768,
        "h": 1024
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-15.webp",
        "alt": "New bedroom with drywall and window before flooring in Groton, MA",
        "stage": "During",
        "w": 768,
        "h": 1024
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-16.webp",
        "alt": "Hallway and door openings during drywall in Groton, MA",
        "stage": "During",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-17.webp",
        "alt": "Finished hallway with built-in shelves and recessed lights in Groton, MA",
        "stage": "After",
        "w": 768,
        "h": 1024
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-18.webp",
        "alt": "Finished hallway with new carpet and recessed lights in Groton, MA",
        "stage": "After",
        "w": 768,
        "h": 1024
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-19.webp",
        "alt": "New bedroom seen from the doorway in Groton, MA",
        "stage": "After",
        "w": 768,
        "h": 1024
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-20.webp",
        "alt": "Bedroom with built-in nook, closet doors and ceiling fan in Groton, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-21.webp",
        "alt": "Finished bedroom with window and ceiling fan in Groton, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-22.webp",
        "alt": "Bedroom closet with double doors in Groton, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-23.webp",
        "alt": "New laundry room seen from the hallway in Groton, MA",
        "stage": "After",
        "w": 768,
        "h": 1024
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-24.webp",
        "alt": "Laundry room with shelves, cabinet and window in Groton, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-25.webp",
        "alt": "Tile floor in the new laundry room in Groton, MA",
        "stage": "After",
        "w": 768,
        "h": 1024
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-26.webp",
        "alt": "Built-in shelves and cabinet in Groton, MA",
        "stage": "After",
        "w": 768,
        "h": 1024
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-27.webp",
        "alt": "Finished bedroom with walk-in closet in Groton, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-28.webp",
        "alt": "Bedroom doorway and closet in Groton, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/groton-home-renovation/groton-home-renovation-29.webp",
        "alt": "Walk-in closet with shelving in Groton, MA",
        "stage": "After",
        "w": 768,
        "h": 1024
      }
    ],
    "video": "/images/portfolio/groton-home-renovation/walkthrough.mp4",
    "cover": "/images/portfolio/groton-home-renovation/groton-home-renovation-01.webp",
    "coverAlt": "Front of the home with new sage-green siding and white trim in Groton, MA"
  },
  {
    "slug": "north-andover-deck-renovation",
    "title": "Deck replacement with composite boards and white railings",
    "city": "North Andover",
    "category": "Decks",
    "service": "custom-deck-construction",
    "summary": "A weathered stained deck torn out and rebuilt with composite decking, white rails with black balusters and wide steps.",
    "scope": [
      "Removed the old stained deck.",
      "Framed a new deck on the same footprint.",
      "Installed composite decking, white rails with black balusters and white skirting."
    ],
    "photos": [
      {
        "src": "/images/portfolio/north-andover-deck-renovation/north-andover-deck-renovation-01.webp",
        "alt": "Old stained wood deck with dark railings before the replacement in North Andover, MA",
        "stage": "Before",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/north-andover-deck-renovation/north-andover-deck-renovation-02.webp",
        "alt": "Old deck steps and railing before the rebuild in North Andover, MA",
        "stage": "Before",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/north-andover-deck-renovation/north-andover-deck-renovation-03.webp",
        "alt": "New deck framing exposed above the garden in North Andover, MA",
        "stage": "During",
        "w": 1125,
        "h": 2000
      },
      {
        "src": "/images/portfolio/north-andover-deck-renovation/north-andover-deck-renovation-04.webp",
        "alt": "New composite deck with white railings and wide steps in North Andover, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/north-andover-deck-renovation/north-andover-deck-renovation-05.webp",
        "alt": "Finished deck with white skirting, stone border and planting in North Andover, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/north-andover-deck-renovation/north-andover-deck-renovation-06.webp",
        "alt": "Deck railing with black balusters and white posts in North Andover, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/north-andover-deck-renovation/north-andover-deck-renovation-07.webp",
        "alt": "Composite decking with white railing, black balusters and patio furniture in North Andover, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/north-andover-deck-renovation/north-andover-deck-renovation-08.webp",
        "alt": "White steps and railing leading up to the new deck in North Andover, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/north-andover-deck-renovation/north-andover-deck-renovation-09.webp",
        "alt": "Deck framing exposed above the stone border in North Andover, MA",
        "stage": "During",
        "w": 576,
        "h": 1024
      },
      {
        "src": "/images/portfolio/north-andover-deck-renovation/north-andover-deck-renovation-10.webp",
        "alt": "Old stained deck boards and railing in North Andover, MA",
        "stage": "Before",
        "w": 1024,
        "h": 768
      }
    ],
    "cover": "/images/portfolio/north-andover-deck-renovation/north-andover-deck-renovation-04.webp",
    "coverAlt": "New composite deck with white railings and wide steps in North Andover, MA"
  },
  {
    "slug": "windham-barn-siding-renovation",
    "title": "Barn-style home siding with timber accents and a three-bay garage",
    "city": "Windham",
    "category": "Siding",
    "service": "siding-installation",
    "summary": "Cream vertical and lap siding on a large barn-style home with cedar-toned shutters, timber brackets and a three-bay garage.",
    "scope": [
      "Installed cream siding on a new barn-style house.",
      "Added timber brackets and cedar-toned shutters.",
      "Trimmed the windows and three garage bays."
    ],
    "photos": [
      {
        "src": "/images/portfolio/windham-barn-siding-renovation/windham-barn-siding-renovation-01.webp",
        "alt": "Barn-style home with cream siding, cedar shutters and three garage bays in Windham, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/windham-barn-siding-renovation/windham-barn-siding-renovation-02.webp",
        "alt": "Garage side of the home with cream siding and timber details in Windham, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/windham-barn-siding-renovation/windham-barn-siding-renovation-03.webp",
        "alt": "Corner of the home with cream siding, shutters and garage doors in Windham, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/windham-barn-siding-renovation/windham-barn-siding-renovation-04.webp",
        "alt": "Tall window wall with timber brackets and cream siding in Windham, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/windham-barn-siding-renovation/windham-barn-siding-renovation-05.webp",
        "alt": "Side wall of the home with cream siding and timber details in Windham, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/windham-barn-siding-renovation/windham-barn-siding-renovation-06.webp",
        "alt": "Rear elevation with cream siding above a stone foundation in Windham, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/windham-barn-siding-renovation/windham-barn-siding-renovation-07.webp",
        "alt": "Rear of the home with cream siding and many windows in Windham, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      }
    ],
    "cover": "/images/portfolio/windham-barn-siding-renovation/windham-barn-siding-renovation-01.webp",
    "coverAlt": "Barn-style home with cream siding, cedar shutters and three garage bays in Windham, MA"
  },
  {
    "slug": "brockton-new-construction-siding",
    "title": "New construction siding in charcoal and cream",
    "city": "Brockton",
    "category": "New construction",
    "service": "siding-installation",
    "summary": "A new two-story home sided in dark charcoal lap with cream cedar-look accents and black windows.",
    "scope": [
      "Installed charcoal lap siding on the main walls.",
      "Added cream siding at the entry and gable.",
      "Fit black windows and trim."
    ],
    "photos": [
      {
        "src": "/images/portfolio/brockton-new-construction-siding/brockton-new-construction-siding-01.webp",
        "alt": "New construction home in charcoal siding with a cream entry bump-out in Brockton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/brockton-new-construction-siding/brockton-new-construction-siding-02.webp",
        "alt": "Front of the new home in charcoal and cream siding with black windows in Brockton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/brockton-new-construction-siding/brockton-new-construction-siding-03.webp",
        "alt": "Rear of the new home with charcoal siding and black windows in Brockton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/brockton-new-construction-siding/brockton-new-construction-siding-04.webp",
        "alt": "Side of the new home with charcoal siding in Brockton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/brockton-new-construction-siding/brockton-new-construction-siding-05.webp",
        "alt": "Entry and corner of the new home with cream and charcoal siding in Brockton, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      }
    ],
    "cover": "/images/portfolio/brockton-new-construction-siding/brockton-new-construction-siding-01.webp",
    "coverAlt": "New construction home in charcoal siding with a cream entry bump-out in Brockton, MA"
  },
  {
    "slug": "foxboro-new-construction-hardie-board-siding",
    "title": "New construction in fiber cement lap siding",
    "city": "Foxboro",
    "category": "New construction",
    "service": "siding-installation",
    "summary": "A large new two-story home clad in fiber cement lap siding with white trim, dormers and a covered entry.",
    "scope": [
      "Installed fiber cement lap siding.",
      "Trimmed windows, corners and gables in white."
    ],
    "photos": [
      {
        "src": "/images/portfolio/foxboro-new-construction-hardie-board-siding/foxboro-new-construction-hardie-board-siding-01.webp",
        "alt": "Front of a new home in tan fiber cement siding with white trim in Foxboro, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/foxboro-new-construction-hardie-board-siding/foxboro-new-construction-hardie-board-siding-02.webp",
        "alt": "New home with dormers and covered entry in fiber cement siding in Foxboro, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/foxboro-new-construction-hardie-board-siding/foxboro-new-construction-hardie-board-siding-03.webp",
        "alt": "Front elevation with gables and white trim in fiber cement siding in Foxboro, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/foxboro-new-construction-hardie-board-siding/foxboro-new-construction-hardie-board-siding-04.webp",
        "alt": "Rear and side of the home in fiber cement siding in Foxboro, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/foxboro-new-construction-hardie-board-siding/foxboro-new-construction-hardie-board-siding-05.webp",
        "alt": "Corner of the home with fiber cement siding and bumped-out windows in Foxboro, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      }
    ],
    "cover": "/images/portfolio/foxboro-new-construction-hardie-board-siding/foxboro-new-construction-hardie-board-siding-01.webp",
    "coverAlt": "Front of a new home in tan fiber cement siding with white trim in Foxboro, MA"
  },
  {
    "slug": "foxboro-new-construction-vinyl-siding",
    "title": "New construction townhomes in white vinyl siding",
    "city": "Foxboro",
    "category": "New construction",
    "service": "siding-installation",
    "summary": "A row of new townhomes finished in white vinyl siding with black windows and dark garage doors.",
    "scope": [
      "Installed white vinyl siding on the townhome row.",
      "Fit black windows and trim."
    ],
    "photos": [
      {
        "src": "/images/portfolio/foxboro-new-construction-vinyl-siding/foxboro-new-construction-vinyl-siding-01.webp",
        "alt": "Row of new townhomes in white vinyl siding with dark garage doors in Foxboro, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/foxboro-new-construction-vinyl-siding/foxboro-new-construction-vinyl-siding-02.webp",
        "alt": "Rear of the new townhomes with white vinyl siding and black windows in Foxboro, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/foxboro-new-construction-vinyl-siding/foxboro-new-construction-vinyl-siding-03.webp",
        "alt": "Side of the townhomes in white vinyl siding with black windows in Foxboro, MA",
        "stage": "After",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/images/portfolio/foxboro-new-construction-vinyl-siding/foxboro-new-construction-vinyl-siding-04.webp",
        "alt": "Gable end in white vinyl siding with black shutters in Foxboro, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      },
      {
        "src": "/images/portfolio/foxboro-new-construction-vinyl-siding/foxboro-new-construction-vinyl-siding-05.webp",
        "alt": "Rear of the townhomes with black windows and white siding in Foxboro, MA",
        "stage": "After",
        "w": 1024,
        "h": 768
      }
    ],
    "cover": "/images/portfolio/foxboro-new-construction-vinyl-siding/foxboro-new-construction-vinyl-siding-01.webp",
    "coverAlt": "Row of new townhomes in white vinyl siding with dark garage doors in Foxboro, MA"
  }
];

export function getJob(slug: string) {
  return portfolio.find((j) => j.slug === slug);
}
