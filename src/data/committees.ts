// Chapter-supplied roster, approved for current website use on December 1, 2026.
// Preserve assignments as listed; the merged program block remains grouped.
export type Committee = { title: string; people: string[]; initiatives?: string[] };
export type CommitteeGroup = { id: string; title: string; committees: Committee[] };
export const committeeGroups: CommitteeGroup[] = [
  {
    "id": "elected",
    "title": "Elected Committees",
    "committees": [
      {
        "title": "Internal Audit",
        "people": [
          "Soror Keishonza Jackson"
        ]
      },
      {
        "title": "Nominating Committee",
        "people": [
          "Soror Tamala Bailey (Chair)",
          "Soror Carolyn Carter",
          "Soror Temika Cooks",
          "Dr. Kema Dawson",
          "Soror Courtney Jacobs (formerly Parker)"
        ]
      }
    ]
  },
  {
    "id": "standing",
    "title": "Standing Committees",
    "committees": [
      {
        "title": "Arts and Letters",
        "people": [
          "Soror Tyiska Roe (Chair)",
          "Soror Debbie Blue"
        ]
      },
      {
        "title": "Program Planning and Development & Risk Management",
        "people": [
          "Dr. Felicia Sledge-Murphy (Chaired by 1st VP)"
        ]
      },
      {
        "title": "Programmatic Thrust, Scholarship & Youth Initiatives",
        "people": [
          "Soror Stephanie Arvie",
          "Soror Keishonza Jackson",
          "Soror Marquita Bowman",
          "Soror Lamekia Hardman",
          "Soror Tyiska Roe",
          "Soror Rosie Armstrong",
          "Soror Votika Lynch (Chair)",
          "Soror Destinee Matthews",
          "Soror Joy Price (Head Chair)",
          "Soror Jaclyn Blunt",
          "Soror Courtney Johnson Worthy",
          "Soror Astria Wilson",
          "Soror Leslie McMerchant",
          "Soror Daphne Gaulden"
        ],
        "initiatives": [
          "Economic Development (Adopt-A-Spot)",
          "Economic Development (Financial Literacy)",
          "Educational Development (Adopt-A-School)",
          "Scholarship, Awards, and Local Initiatives",
          "Monroe/West Monroe",
          "Bastrop",
          "Rayville (if any)",
          "Youth Initiatives",
          "Dr. Betty Shabazz Delta Academy",
          "Dr. Jeanne L. Noble Delta GEMS Institute",
          "EMBODI (Empowering Males to Build Opportunities for Developing Independence)",
          "International Awareness and Involvement",
          "Physical & Mental Health",
          "Political Awareness & Involvement"
        ]
      },
      {
        "title": "Emergency Preparedness and Response (ERT)",
        "people": [
          "Soror Kiara Kirk (Chair)",
          "Soror Kalincer Hunter (Co-Chair)"
        ]
      },
      {
        "title": "Fundraising",
        "people": [
          "Soror Temika Loyd-Cooks"
        ]
      },
      {
        "title": "Heritage and Archives/Historian",
        "people": [
          "Soror Tongia Reed (Chair)",
          "Soror Helen Sims",
          "Soror Courtney Johnson Worthy"
        ]
      },
      {
        "title": "Information and Communications",
        "people": [
          "Soror Stephanie Arvie"
        ]
      },
      {
        "title": "Membership Services",
        "people": [
          "Soror DeVaria Ponton (Chaired by 2nd VP)"
        ]
      },
      {
        "title": "Alumnae Collegiate Exchange",
        "people": [
          "Soror DeVaria Ponton"
        ]
      },
      {
        "title": "Courtesy/Hospitality",
        "people": [
          "Soror Tyiska Roe (Chair)",
          "Soror Summer Price-Moore",
          "Soror Freddie Varner"
        ]
      },
      {
        "title": "Delta Internal Development and Chapter Retreat",
        "people": [
          "Soror DeVaria Ponton (Chaired by 2nd VP)"
        ]
      },
      {
        "title": "Sisterhood/Reclamation/Retention",
        "people": [
          "Soror DeVaria Ponton (Chaired by 2nd VP)"
        ]
      },
      {
        "title": "Physical and Mental Health",
        "people": [
          "Soror Leslie McMerchant"
        ]
      },
      {
        "title": "Policies and Procedures",
        "people": [
          "Soror Lamekia Hardman"
        ]
      },
      {
        "title": "Political Awareness and Involvement/Social Action",
        "people": [
          "Soror Daphne Gaulden"
        ]
      },
      {
        "title": "Protocol and Traditions",
        "people": [
          "Soror Helen Collins (Chair)",
          "Soror Quaone Anders (Co-Chair)"
        ]
      },
      {
        "title": "Ritual and Ceremonies",
        "people": [
          "Soror Tyra Montgomery (Chair)"
        ]
      },
      {
        "title": "Technology",
        "people": [
          "Soror Courtney Jacobs"
        ]
      }
    ]
  },
  {
    "id": "special",
    "title": "Special Committees",
    "committees": [
      {
        "title": "Chaplain’s Council",
        "people": [
          "Soror Lori Seamster (Chair)"
        ]
      },
      {
        "title": "Prayer Breakfast",
        "people": [
          "Soror Astria Wilson (Co-Chair, Prayer Breakfast)",
          "Soror Debbie Blue",
          "Soror Wyvetta Pruitt"
        ]
      },
      {
        "title": "Delta DEARS",
        "people": [
          "Soror Wyvetta Pruitt (Chair)",
          "Soror Helen Collins (Co-Chair)",
          "Soror Sharon Williams (Co-Chair)"
        ]
      },
      {
        "title": "Dr. Martin Luther King, Jr.",
        "people": [
          "Soror Debbie Blue (Chair)",
          "Soror Wyvetta Pruitt (Co-Chair)",
          "Soror Rotena Russell (Co-Chair)"
        ]
      },
      {
        "title": "Elections",
        "people": [
          "To be announced"
        ]
      },
      {
        "title": "Founders Day",
        "people": [
          "Soror Votika Lynch (Chair)",
          "Soror Rosie Armstrong (Co-Chair)"
        ]
      },
      {
        "title": "May Week / Programmatic Thrust Chairs",
        "people": [
          "Dr. Felicia Sledge-Murphy (Chaired by 1st VP)"
        ]
      },
      {
        "title": "Minerva Circle",
        "people": [
          "Soror DeVaria Ponton (Chaired by 2nd VP)"
        ]
      },
      {
        "title": "Music/Delta Ensemble",
        "people": [
          "Dr. Kema Dawson (Chair)",
          "Soror Sharonda Highshaw (Co-Chair)"
        ]
      },
      {
        "title": "NPHC Liaison",
        "people": [
          "Soror Lamekia Hardman"
        ]
      },
      {
        "title": "Past President’s Council",
        "people": [
          "Soror Nora Brown",
          "Soror Barbara Davis",
          "Dr. Rochelle Gilbert",
          "Soror Elaine Coleman",
          "Soror Eleanor Smith",
          "Soror Rotena Russell",
          "Soror Eileene Victorian"
        ]
      },
      {
        "title": "Public Relations, Publicity, Marketing, and Outreach",
        "people": [
          "Soror Tamala Bailey (Chair)",
          "Soror Jamaica Below"
        ]
      },
      {
        "title": "Step-Team",
        "people": [
          "Soror Sh’Vante Williams"
        ]
      }
    ]
  },
  {
    "id": "appointed",
    "title": "Appointed Positions",
    "committees": [
      {
        "title": "Chaplain",
        "people": [
          "Soror Lori Seamster"
        ]
      },
      {
        "title": "Historian",
        "people": [
          "Soror Courtney Worthy"
        ]
      },
      {
        "title": "Election Chair",
        "people": [
          "To be announced"
        ]
      },
      {
        "title": "Parliamentarian",
        "people": [
          "Soror Eleanor A. Smith"
        ]
      },
      {
        "title": "Sergeant-At-Arms",
        "people": [
          "Soror Freddie Varner"
        ]
      },
      {
        "title": "Ritual and Ceremonies",
        "people": [
          "Soror Tyra Montgomery"
        ]
      }
    ]
  }
];
