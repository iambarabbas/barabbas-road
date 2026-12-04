// Books by Barabbas Road Church pastors.
// Newest first — the first book here is the one featured on /info and /resources.
// To add a book: put its image in public/assets/ and add an entry at the top.

export type Book = {
  slug: string;
  title: string;
  subtitle: string;
  author: string;
  series?: string;
  image: string;       // path under /public
  imageAlt: string;
  amazonUrl: string;
  description: string[]; // one string per paragraph
  audience?: string;
};

export const BOOKS: Book[] = [
  {
    slug: "genesis-so-what",
    title: "Genesis …So What?",
    subtitle: "A Narrative-Theological Commentary",
    author: "Matthew P. Smith",
    series: "Book One · Genesis 1–11",
    image: "/assets/genesis-so-what-book.jpg",
    imageAlt: "Genesis …So What? by Matthew P. Smith",
    amazonUrl: "https://www.amazon.com/dp/B0HTKRMK56",
    description: [
      "Creation, the fall, the flood, and Babel — the opening chapters of Genesis are some of the most familiar and most debated pages in the Bible. In Book One of this commentary, Pastor Matt Smith walks through Genesis 1–11 as one connected story and keeps pressing the question every reader eventually asks: so what?",
      "What do these ancient chapters reveal about God, about us, and about the gospel promised from the very beginning?",
    ],
    audience: "Written for pastors, small group leaders, and any Christian who wants to read Genesis with both care and conviction.",
  },
  {
    slug: "mere-membership",
    title: "Mere Membership",
    subtitle: "Belonging Made Visible Through Baptism and the Lord's Table",
    author: "Matthew P. Smith",
    image: "/assets/mere-membership-book.jpg",
    imageAlt: "Mere Membership by Matthew P. Smith",
    amazonUrl: "https://www.amazon.com/Mere-Membership-Belonging-Visible-Through/dp/B0GQ6FQT34/",
    description: [
      "What does it actually mean to belong to a local church? In Mere Membership, Pastor Matt Smith argues that Christ already gave His church visible means by which belonging is known — Baptism and the Lord's Table — and that when these ordinances are allowed to function as Scripture intends, membership becomes something lived rather than managed.",
    ],
    audience: "Written for pastors, elders, and thoughtful Christians who sense that something essential has been displaced in the life of the local church.",
  },
];

export const FEATURED_BOOK = BOOKS[0];
