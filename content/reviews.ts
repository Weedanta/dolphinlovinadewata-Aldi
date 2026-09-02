/**
 * Google reviews as published on the client's existing site. Names, dates and
 * wording are left exactly as the reviewers wrote them.
 */
export type Review = {
  name: string;
  date: string;
  body: string;
};

export const reviews: Review[] = [
  {
    name: "Keith Tresh",
    date: "2025-03-15",
    body: "Extraordinary experience. Left in a small boat just before the sun came up and got to see amazing sunrise views and watch the school of dolphins swimming in the Indian Ocean right next to our boat!!!",
  },
  {
    name: "Norah",
    date: "2025-03-23",
    body: "A great trip! We got to swim with the dolphins and snorkel. The staff was very kind and they give you a free lunch afterwards. There are also showers with soap to freshen up so that is great",
  },
  {
    name: "Ankur Nigam",
    date: "2025-06-08",
    body: "Well organised and patient. Spent time until we saw the dolphins. Gives free water and shower access.",
  },
  {
    name: "Meabh Ni Mhuilleoir",
    date: "2025-06-21",
    body: "The best company, towels, snorkels, shower and breakfast included. Thanks for the experience!",
  },
  {
    name: "Costel B",
    date: "2025-03-27",
    body: "Awesome people, awesome coffee, awesome everything! Suksma!",
  },
  {
    name: "Stephen Sukumaran",
    date: "2025-06-18",
    body: "Best Dolphin watch in Lovina Beach",
  },
  {
    name: "Theo Raillard",
    date: "2025-06-04",
    body: "Amazing spot a lot of dolphins",
  },
  {
    name: "Macnamee Donal",
    date: "2025-06-12",
    body: "Brilliant tour, great scenery",
  },
];
