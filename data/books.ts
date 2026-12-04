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
  // Full description for /books. Each block is a paragraph, or a short intro
  // line followed by bullet points. "Label: text" bullets show the label in bold.
  description: (string | { intro: string; items: string[] })[];
  // Short version (plain paragraphs) for the featured section on /resources.
  summary: string[];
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
      "Most studies of Scripture ask What does it say? and How does it apply? Genesis\u2026So What? slows down to ask the question in between: Why is this here, and why is it told this way?",
      {
        intro: "Volume 1 walks through Genesis 1\u201311:",
        items: [
          "Creation: a world spoken into being and called \u201cvery good\u201d",
          "The Fall: sin begins with the ear before it reaches the hand",
          "East of Eden: the first promise of a Redeemer",
          "The Flood: judgment and grace on the same waters",
          "Babel: the oldest attempt at unity without God",
        ],
      },
      "On every page, Pastor Matthew P. Smith shows how these opening chapters point forward to Christ, the promised offspring and the Last Adam.",
    ],
    summary: [
      "Most studies of Scripture ask What does it say? and How does it apply? Genesis\u2026So What? slows down to ask the question in between: Why is this here, and why is it told this way?",
      "On every page, Pastor Matthew P. Smith shows how the opening chapters of Genesis point forward to Christ, the promised offspring and the Last Adam.",
    ],
    audience: "For Christians who want to go deeper than a devotional, and for small group leaders, Bible study teachers and pastors.",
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
    summary: [
      "What does it actually mean to belong to a local church? In Mere Membership, Pastor Matt Smith argues that Christ already gave His church visible means by which belonging is known — Baptism and the Lord's Table — and that when these ordinances are allowed to function as Scripture intends, membership becomes something lived rather than managed.",
    ],
    audience: "Written for pastors, elders, and thoughtful Christians who sense that something essential has been displaced in the life of the local church.",
  },
];

export const FEATURED_BOOK = BOOKS[0];
