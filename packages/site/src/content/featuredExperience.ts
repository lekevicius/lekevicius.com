type FeaturedExperience = {
  period: string;
  role?: string;
  company?: string;
  description: string;
};

const featuredExperience: FeaturedExperience[] = [
  {
    period: "2025 – now",
    role: "Co-founder",
    company: "Silent",
    description:
      "I work on product design and engineering for [Silent](https://silent.app/), an encrypted messaging app for teams.",
  },
  {
    period: "2023 – 2024",
    role: "Co-founder",
    company: "Orb Land",
    description:
      "Eric Wall and I built [Orb Land](/orb-land), a way to trade the right to ask someone a question. We used a Harberger tax to keep that right up for sale.",
  },
  {
    period: "2022 – 2023",
    role: "Head of Product",
    company: "CUBE3",
    description:
      "I helped design a system to protect smart contracts. The work led to [my first patent](https://patents.google.com/patent/US11902435B1).",
  },
  {
    period: "2019 – 2021",
    description:
      "I worked independently on products including a portable blender, a telehealth service and a platform for teachers.",
  },
  {
    period: "2015 – 2018",
    role: "Head of Product Design",
    company: "Treatwell",
    description:
      "I led the team designing the marketplace and the software salons used to manage bookings across ten markets.",
  },
  {
    period: "2015",
    description:
      "I released [∞ Loop](/loop), a puzzle game that has since been played by over 50 million people.",
  },
  {
    period: "2011 – 2015",
    role: "Head of Design",
    company: "Lemon Labs",
    description:
      "I co-founded an app studio in Vilnius. We worked on early versions of Vinted, Trafi and Memorado. Treatwell acquired the studio in 2015.",
  },
  {
    period: "Before 2011",
    description:
      "I made websites and Flash games, then studied multimedia design at Business Academy Aarhus in Denmark.",
  },
];

export default featuredExperience;
