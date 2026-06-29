export interface Chapter {
  id: string;
  number: string;
  title: string;
  href: string;
  image: string;
}

export const chapters: Chapter[] = [
  {
    id: "story",
    number: "002",
    title: "Story",
    href: "/story",
    image: "https://images.unsplash.com/photo-1504279577054-acfeccf8fc52?w=600&q=80",
  },
  {
    id: "operations",
    number: "003",
    title: "Operations",
    href: "/operations",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
  },
  {
    id: "creations",
    number: "004",
    title: "Creations",
    href: "/creations",
    image: "https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=600&q=80",
  },
  {
    id: "experiences",
    number: "005",
    title: "Experiences",
    href: "/experiences",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
  },
  {
    id: "contact",
    number: "006",
    title: "Contact",
    href: "/contact",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
  },
];
