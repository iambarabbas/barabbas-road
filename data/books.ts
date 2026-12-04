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
      "Most studies of Scripture ask two questions: What does it say? and How does it apply? But between those two lies a question that often gets rushed past: So what? Why is this here? Why this emphasis, this repetition, this silence?",
      "Genesis…So What? is a narrative-theological commentary for the church. It slows down and reads Genesis the way it was written: as a deliberate, God-breathed whole, where the shape of the story is part of its meaning.",
      {
        intro: "Volume 1 covers Genesis 1–11, the chapters that lay the foundation for everything else Scripture says:",
        items: [
          "Creation: a world spoken into being and called \u201cvery good\u201d",
          "The Fall: how sin begins with the ear before it reaches the hand",
          "East of Eden: two lines, two ways of life, and the first promise of a Redeemer",
          "The Flood: judgment and grace carried on the same waters",
          "Babel: humanity\u2019s oldest attempt to build unity without God",
        ],
      },
      "On every page, Pastor Matthew P. Smith traces how these opening chapters point forward to Christ, the promised offspring and the Last Adam.",
      {
        intro: "Written with a pastor\u2019s heart and a careful eye for the text, this book is for:",
        items: [
          "Christians who want to go deeper than a devotional",
          "Small group leaders, Bible study teachers and pastors",
          "Anyone who has read Genesis and wondered why it matters",
        ],
      },
      "Genesis is not just the beginning of the Bible. It is the foundation the rest of the story stands on.",
    ],
    summary: [
      "Most studies of Scripture ask two questions: What does it say? and How does it apply? But between those two lies a question that often gets rushed past: So what? Why is this here? Why this emphasis, this repetition, this silence?",
      "Genesis…So What? is a narrative-theological commentary for the church. It slows down and reads Genesis the way it was written: as a deliberate, God-breathed whole, where the shape of the story is part of its meaning.",
    ],
    audience: "Genesis is not just the beginning of the Bible. It is the foundation the rest of the story stands on.",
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
