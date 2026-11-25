export type Level = "Beginner" | "Intermediate" | "Advanced";
export type Audience = "kids" | "school" | "university";

export type CategoryId =
  | "web-development"
  | "artificial-intelligence"
  | "graphic-design"
  | "digital-marketing"
  | "business-management"
  | "arabic-language"
  | "islamic-studies";

export interface Category {
  id: CategoryId;
  name: string;
  short: string;
  emoji: string;
  color: string; // tailwind-friendly hex used in art
  accent: string;
  description: string;
}

export interface Instructor {
  id: string;
  name: string;
  title: string;
  bio: string;
  rating: number;
  students: number;
  courses: number;
  skin: string;
  hair: string;
  hairStyle: "short" | "long" | "bun" | "wrap" | "curly";
  shirt: string;
  glasses?: boolean;
  beard?: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  duration: number; // minutes
  type: "video" | "reading" | "quiz";
  description: string;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Review {
  name: string;
  rating: number;
  date: string;
  text: string;
}

export interface Course {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: CategoryId;
  level: Level;
  audience: Audience;
  ages: string;
  price: number; // 0 = free
  oldPrice?: number;
  rating: number;
  reviewsCount: number;
  students: number;
  instructorId: string;
  tags: string[];
  objectives: string[];
  requirements: string[];
  modules: Module[];
  reviews: Review[];
  createdAt: string; // ISO date
  bestseller?: boolean;
  language: string;
}

export const categories: Category[] = [
  { id: "web-development", name: "Web Development", short: "Web Dev", emoji: "💻", color: "#059669", accent: "#a7f3d0", description: "HTML to full-stack apps" },
  { id: "artificial-intelligence", name: "Artificial Intelligence", short: "AI", emoji: "🤖", color: "#0e7490", accent: "#a5f3fc", description: "Robots, ML and GenAI" },
  { id: "graphic-design", name: "Graphic Design", short: "Design", emoji: "🎨", color: "#db2777", accent: "#fbcfe8", description: "Art, brands and visuals" },
  { id: "digital-marketing", name: "Digital Marketing", short: "Marketing", emoji: "📣", color: "#ea580c", accent: "#fed7aa", description: "Growth, social and SEO" },
  { id: "business-management", name: "Business Management", short: "Business", emoji: "📊", color: "#4f46e5", accent: "#c7d2fe", description: "Lead teams and ventures" },
  { id: "arabic-language", name: "Arabic Language", short: "Arabic", emoji: "✍️", color: "#b45309", accent: "#fde68a", description: "Read, write and speak" },
  { id: "islamic-studies", name: "Islamic Studies", short: "Islamic Studies", emoji: "🌙", color: "#047857", accent: "#d9f99d", description: "Faith, history and character" },
];

export const audiences: { id: Audience; name: string; ages: string; tagline: string; emoji: string; color: string }[] = [
  { id: "kids", name: "Kids Explorer", ages: "Ages 6 to 12", tagline: "Playful lessons, stickers and mini-games that make learning feel like an adventure.", emoji: "🚀", color: "#f59e0b" },
  { id: "school", name: "School Achiever", ages: "Ages 13 to 18", tagline: "Exam-smart courses, coding labs and real skills that put you ahead of the class.", emoji: "🎒", color: "#10b981" },
  { id: "university", name: "University & Pro", ages: "18 and up", tagline: "Career-ready programs with projects, certificates and mentors from the industry.", emoji: "🎓", color: "#6366f1" },
];

export const instructors: Instructor[] = [
  { id: "daniel-okafor", name: "Daniel Okafor", title: "Senior Full-Stack Engineer", bio: "Daniel has shipped web apps for fintech and media startups for 12 years and loves turning complex ideas into simple, buildable steps.", rating: 4.9, students: 48210, courses: 3, skin: "#8d5524", hair: "#1f1a17", hairStyle: "short", shirt: "#059669", glasses: true },
  { id: "amira-hassan", name: "Dr. Amira Hassan", title: "AI Researcher & Educator", bio: "Amira holds a PhD in machine learning and has taught AI to everyone from curious 8-year-olds to data science graduates.", rating: 4.9, students: 61540, courses: 3, skin: "#c68642", hair: "#2b1b12", hairStyle: "wrap", shirt: "#0e7490" },
  { id: "sofia-martinez", name: "Sofia Martínez", title: "Creative Director", bio: "Sofia has designed identities for 80+ brands and runs weekend art clubs for kids in her neighbourhood.", rating: 4.8, students: 33980, courses: 2, skin: "#e0ac69", hair: "#5a3825", hairStyle: "long", shirt: "#db2777" },
  { id: "priya-nair", name: "Priya Nair", title: "Growth Marketing Lead", bio: "Priya has scaled consumer brands across Asia and Europe and teaches data-driven marketing without the jargon.", rating: 4.8, students: 27450, courses: 2, skin: "#a86b3c", hair: "#111111", hairStyle: "bun", shirt: "#ea580c" },
  { id: "james-whitfield", name: "James Whitfield", title: "MBA, Strategy Consultant", bio: "James advised 40+ companies on growth and leadership, and mentors student founders at two university incubators.", rating: 4.7, students: 22310, courses: 2, skin: "#f1c27d", hair: "#a0522d", hairStyle: "short", shirt: "#4f46e5", beard: true },
  { id: "yusuf-rahman", name: "Ustadh Yusuf Rahman", title: "Arabic Language Teacher", bio: "Yusuf studied classical Arabic in Cairo and has taught learners of every age to read, write and speak with confidence.", rating: 4.9, students: 30120, courses: 2, skin: "#c68642", hair: "#1b1b1b", hairStyle: "short", shirt: "#b45309", beard: true, glasses: true },
  { id: "maryam-siddiqui", name: "Dr. Maryam Siddiqui", title: "Islamic Studies Scholar", bio: "Maryam lectures in Islamic history and ethics and writes story-based curricula for young learners.", rating: 4.9, students: 25870, courses: 2, skin: "#e0ac69", hair: "#2b1b12", hairStyle: "wrap", shirt: "#047857" },
];

let lessonCounter = 0;
function mod(id: string, title: string, lessons: string[], quiz = false): Module {
  const ls: Lesson[] = lessons.map((t, i) => {
    lessonCounter++;
    return {
      id: `${id}-l${i + 1}`,
      title: t,
      duration: 6 + ((lessonCounter * 7) % 17),
      type: i % 4 === 3 ? "reading" : "video",
      description: `In this lesson, "${t}", you will follow a short guided walkthrough, try a hands-on activity and finish with a quick recap so the idea sticks.`,
    };
  });
  if (quiz) {
    ls.push({ id: `${id}-quiz`, title: "Checkpoint Quiz", duration: 5, type: "quiz", description: "Test what you learned in this module and earn bonus XP." });
  }
  return { id, title, lessons: ls };
}

const r = (name: string, rating: number, date: string, text: string): Review => ({ name, rating, date, text });

export const courses: Course[] = [
  {
    slug: "code-quest-first-website",
    title: "Code Quest: Build Your First Website",
    subtitle: "A playful coding adventure where kids build a real web page about their favourite animal.",
    description: "Kids learn HTML and CSS by building a colourful page step by step. Every lesson is a short quest with a sticker reward, and by the end they publish a page they can show their family.",
    category: "web-development", level: "Beginner", audience: "kids", ages: "8–12", price: 0,
    rating: 4.9, reviewsCount: 1284, students: 15420, instructorId: "daniel-okafor",
    tags: ["HTML", "CSS", "Kids coding"],
    objectives: ["Understand what a web page is made of", "Write HTML tags for headings, images and lists", "Add colours and fonts with CSS", "Publish a finished one-page website"],
    requirements: ["A laptop or tablet with a browser", "No coding experience needed", "A grown-up nearby for the first lesson"],
    modules: [
      mod("cq1", "Welcome, Code Explorer!", ["What is a website?", "Meet your code editor", "Your very first tag"]),
      mod("cq2", "Building Blocks", ["Headings and paragraphs", "Adding pictures", "Making lists", "Links that jump"], true),
      mod("cq3", "Colour Magic with CSS", ["Painting with colours", "Fun fonts", "Boxes and borders"], true),
    ],
    reviews: [r("Aisha's mum", 5, "2026-10-14", "My daughter finished it in a week and keeps showing everyone her penguin website!"), r("Leo, age 10", 5, "2026-09-02", "The stickers are cool and I made my page purple."), r("Mr. Carter", 4, "2026-08-21", "I use it in my after-school club. Clear and well paced.")],
    createdAt: "2026-09-10", bestseller: true, language: "English",
  },
  {
    slug: "full-stack-nextjs",
    title: "Full-Stack Web Development with Next.js",
    subtitle: "Build and deploy production apps with React, TypeScript, Next.js and a real database.",
    description: "A project-driven program that takes you from React fundamentals to a deployed full-stack SaaS. You will design APIs, handle authentication, connect a database and ship to the cloud.",
    category: "web-development", level: "Advanced", audience: "university", ages: "18+", price: 89, oldPrice: 149,
    rating: 4.8, reviewsCount: 3410, students: 21890, instructorId: "daniel-okafor",
    tags: ["React", "Next.js", "TypeScript", "Databases"],
    objectives: ["Build typed React components and hooks", "Use the Next.js App Router, server components and API routes", "Model data and connect to Postgres", "Add authentication and role-based access", "Deploy with CI to the cloud"],
    requirements: ["Comfortable with JavaScript basics", "Node.js 18+ installed", "Some HTML and CSS experience"],
    modules: [
      mod("fs1", "Modern React Foundations", ["Components and props", "State and effects", "TypeScript for React", "Patterns that scale"]),
      mod("fs2", "Next.js App Router", ["Routing and layouts", "Server vs client components", "Data fetching and caching", "API route handlers"], true),
      mod("fs3", "Data & Auth", ["Designing the schema", "Queries and mutations", "Sessions and roles"], true),
      mod("fs4", "Ship It", ["Testing the critical paths", "Performance and SEO", "Deploying to production"]),
    ],
    reviews: [r("Hamza K.", 5, "2026-10-30", "Got my first junior role two months after finishing. The capstone is portfolio gold."), r("Elena V.", 5, "2026-10-02", "Best explanation of server components I've found."), r("Tom B.", 4, "2026-09-11", "Dense but worth it. Wish there were more testing lessons.")],
    createdAt: "2026-10-01", bestseller: true, language: "English",
  },
  {
    slug: "javascript-for-teens",
    title: "JavaScript Essentials for Teens",
    subtitle: "Make games, quizzes and interactive pages while learning real programming logic.",
    description: "Teens learn variables, loops, functions and events by building three mini-games. Perfect preparation for computer science classes and coding competitions.",
    category: "web-development", level: "Beginner", audience: "school", ages: "13–18", price: 29, oldPrice: 49,
    rating: 4.8, reviewsCount: 962, students: 9870, instructorId: "daniel-okafor",
    tags: ["JavaScript", "Games", "Logic"],
    objectives: ["Think like a programmer", "Use variables, conditions and loops", "Respond to clicks and key presses", "Build and share three browser games"],
    requirements: ["Basic computer skills", "Curiosity and patience"],
    modules: [
      mod("js1", "Thinking in Code", ["Variables and values", "Making decisions", "Loops that repeat"], true),
      mod("js2", "Functions & Events", ["Writing functions", "Listening for clicks", "Keyboard controls"]),
      mod("js3", "Game Studio", ["Build: Number Guesser", "Build: Click Racer", "Build: Quiz Master"], true),
    ],
    reviews: [r("Rayan, 15", 5, "2026-10-21", "I made a quiz game for my class. Teacher gave me extra credit!"), r("Sara, 14", 5, "2026-09-18", "Way more fun than the textbook."), r("Parent of two", 4, "2026-08-30", "Both my kids loved the game projects.")],
    createdAt: "2026-08-15", language: "English",
  },
  {
    slug: "ai-explorers-for-kids",
    title: "AI Explorers: How Robots Think",
    subtitle: "Discover artificial intelligence through stories, puzzles and friendly robot games.",
    description: "A gentle, screen-light introduction to AI for children. Kids train a pretend robot to sort fruit, learn how patterns work, and talk about using AI kindly and safely.",
    category: "artificial-intelligence", level: "Beginner", audience: "kids", ages: "7–12", price: 0,
    rating: 4.9, reviewsCount: 1102, students: 18760, instructorId: "amira-hassan",
    tags: ["AI basics", "Robots", "Safety"],
    objectives: ["Explain what AI is in your own words", "Spot patterns like a computer does", "Train a simple sorting robot game", "Use AI tools safely and kindly"],
    requirements: ["No experience needed", "Paper and coloured pencils for activities"],
    modules: [
      mod("ai1", "Meet the Robots", ["What is AI?", "Robots around us", "Can computers learn?"], true),
      mod("ai2", "Pattern Detectives", ["Finding patterns", "Train the fruit robot", "When robots get confused"], true),
      mod("ai3", "Smart & Safe", ["Kind AI rules", "Make your own robot story"]),
    ],
    reviews: [r("Noor, age 9", 5, "2026-11-01", "I trained the robot to know apples from bananas!"), r("Ms. Patel", 5, "2026-10-12", "Perfect for my Year 4 class, the safety module is excellent."), r("Dad of Omar", 5, "2026-09-25", "Finally an AI course that is actually for kids.")],
    createdAt: "2026-10-20", bestseller: true, language: "English",
  },
  {
    slug: "machine-learning-python",
    title: "Machine Learning Foundations with Python",
    subtitle: "From linear regression to neural networks, with hands-on Python notebooks.",
    description: "A rigorous yet friendly introduction to machine learning. You will clean real datasets, train and evaluate models with scikit-learn, and build your first neural network.",
    category: "artificial-intelligence", level: "Intermediate", audience: "university", ages: "18+", price: 99, oldPrice: 159,
    rating: 4.9, reviewsCount: 2760, students: 19340, instructorId: "amira-hassan",
    tags: ["Python", "scikit-learn", "Neural networks"],
    objectives: ["Prepare and explore data with pandas", "Train regression and classification models", "Evaluate models with the right metrics", "Build a neural network from scratch"],
    requirements: ["Basic Python", "High-school algebra", "A free Google account for notebooks"],
    modules: [
      mod("ml1", "Data First", ["The ML workflow", "Exploring data with pandas", "Cleaning and features"], true),
      mod("ml2", "Classic Models", ["Linear regression", "Logistic regression", "Decision trees and forests", "Evaluating models"], true),
      mod("ml3", "Neural Networks", ["Neurons and layers", "Training with gradient descent", "Your first image classifier"], true),
    ],
    reviews: [r("Kenji S.", 5, "2026-10-28", "The intuition-first approach finally made backprop click."), r("Fatima Z.", 5, "2026-10-05", "Great notebooks, I reused them for my thesis."), r("Mark D.", 4, "2026-09-14", "Math sections are tough but well explained.")],
    createdAt: "2026-09-01", bestseller: true, language: "English",
  },
  {
    slug: "prompt-engineering-genai",
    title: "Prompt Engineering & Generative AI",
    subtitle: "Use AI assistants to study smarter, create faster and build simple AI apps.",
    description: "Learn how large language models work, write prompts that get great results, and build responsible AI workflows for school projects, research and work.",
    category: "artificial-intelligence", level: "Intermediate", audience: "school", ages: "15+", price: 49,
    rating: 4.7, reviewsCount: 1540, students: 14520, instructorId: "amira-hassan",
    tags: ["Generative AI", "Prompts", "Ethics"],
    objectives: ["Understand how language models generate text", "Write clear, structured prompts", "Check AI output for accuracy", "Build a no-code AI study assistant"],
    requirements: ["Basic computer skills", "Access to any AI chat assistant"],
    modules: [
      mod("pe1", "How GenAI Works", ["Tokens and predictions", "Strengths and limits", "Academic honesty"], true),
      mod("pe2", "Prompt Craft", ["Role, task, format", "Few-shot examples", "Iterating like a pro"]),
      mod("pe3", "Build With AI", ["AI study assistant", "Research workflows", "Final project"], true),
    ],
    reviews: [r("Maya L.", 5, "2026-11-08", "Changed how I revise for exams, in a good honest way."), r("Ibrahim T.", 4, "2026-10-17", "Practical and up to date."), r("Grace O.", 5, "2026-10-01", "The ethics part is something every student needs.")],
    createdAt: "2026-11-05", language: "English",
  },
  {
    slug: "digital-art-for-kids",
    title: "Draw, Color & Create: Digital Art for Kids",
    subtitle: "Turn imagination into colourful digital drawings, stickers and comics.",
    description: "Kids learn shapes, colours and characters using free drawing apps. Each lesson ends with a creation they can print or share in the class gallery.",
    category: "graphic-design", level: "Beginner", audience: "kids", ages: "6–11", price: 19, oldPrice: 29,
    rating: 4.8, reviewsCount: 845, students: 11230, instructorId: "sofia-martinez",
    tags: ["Drawing", "Colour", "Comics"],
    objectives: ["Draw characters from simple shapes", "Mix colours and use layers", "Design your own sticker pack", "Create a 4-panel comic"],
    requirements: ["A tablet or computer with a free drawing app", "A big imagination"],
    modules: [
      mod("da1", "Shapes Become Friends", ["Circles, squares, triangles", "Drawing faces", "Silly monsters"], true),
      mod("da2", "Colour Lab", ["The colour wheel", "Warm and cool", "Layers are magic"]),
      mod("da3", "Mini Projects", ["Sticker pack", "My first comic", "Gallery day"], true),
    ],
    reviews: [r("Zara, age 8", 5, "2026-10-09", "I made a dragon sticker!!"), r("Mum of Adam", 5, "2026-09-20", "Keeps him creative instead of just watching videos."), r("Art teacher", 4, "2026-08-11", "Lovely structure for young learners.")],
    createdAt: "2026-07-22", language: "English",
  },
  {
    slug: "brand-identity-masterclass",
    title: "Brand Identity Design Masterclass",
    subtitle: "Design logos, colour systems and brand guidelines that clients love.",
    description: "Master the full brand identity process, from discovery and moodboards to logo design, typography and a complete brand guide, with real client-style briefs.",
    category: "graphic-design", level: "Intermediate", audience: "university", ages: "17+", price: 69, oldPrice: 119,
    rating: 4.8, reviewsCount: 1930, students: 13450, instructorId: "sofia-martinez",
    tags: ["Branding", "Logo", "Typography", "Figma"],
    objectives: ["Run a brand discovery session", "Design versatile logo systems", "Build colour and type palettes", "Present a professional brand guide"],
    requirements: ["Basic Figma or Illustrator knowledge", "A portfolio mindset"],
    modules: [
      mod("bi1", "Strategy Before Pixels", ["Discovery questions", "Moodboards that sell", "Positioning"], true),
      mod("bi2", "Logo Craft", ["Sketching concepts", "Grids and geometry", "Refining the mark"]),
      mod("bi3", "The System", ["Colour palettes", "Type pairings", "Brand guidelines"], true),
    ],
    reviews: [r("Lucas M.", 5, "2026-10-26", "Landed two freelance clients using the final project."), r("Hana A.", 5, "2026-10-03", "Sofia's critiques are gold."), r("Chris P.", 4, "2026-09-07", "Wanted more on motion branding, otherwise perfect.")],
    createdAt: "2026-08-28", language: "English",
  },
  {
    slug: "digital-marketing-strategy",
    title: "Digital Marketing Strategy 2027",
    subtitle: "Plan, launch and measure campaigns across search, social, email and ads.",
    description: "A complete, modern marketing playbook. Learn to research audiences, craft content, run paid campaigns and read analytics to grow any brand.",
    category: "digital-marketing", level: "Intermediate", audience: "university", ages: "18+", price: 59, oldPrice: 99,
    rating: 4.7, reviewsCount: 2210, students: 17680, instructorId: "priya-nair",
    tags: ["SEO", "Social ads", "Analytics", "Email"],
    objectives: ["Build a full-funnel marketing plan", "Rank content with SEO", "Run and optimise paid social ads", "Measure ROI with analytics"],
    requirements: ["No prior marketing experience", "A product or idea to practise on"],
    modules: [
      mod("dm1", "Strategy & Audience", ["The modern funnel", "Customer personas", "Positioning and offers"], true),
      mod("dm2", "Channels", ["SEO that works", "Social content", "Email automation", "Paid ads basics"]),
      mod("dm3", "Measure & Grow", ["Analytics dashboards", "A/B testing", "Growth loops"], true),
    ],
    reviews: [r("Olivia R.", 5, "2026-11-02", "Grew my Etsy shop traffic 3x."), r("Ahmed F.", 4, "2026-10-15", "Very practical templates."), r("Jen W.", 5, "2026-09-29", "Priya explains analytics better than anyone.")],
    createdAt: "2026-10-12", language: "English",
  },
  {
    slug: "social-media-smarts",
    title: "Social Media Smarts for Students",
    subtitle: "Create positive content, protect your privacy and build a personal brand.",
    description: "Teens learn how social platforms and algorithms work, how to stay safe and kind online, and how to create content for school clubs and causes they care about.",
    category: "digital-marketing", level: "Beginner", audience: "school", ages: "12–17", price: 0,
    rating: 4.8, reviewsCount: 730, students: 12890, instructorId: "priya-nair",
    tags: ["Digital citizenship", "Content", "Privacy"],
    objectives: ["Understand how feeds and algorithms work", "Protect your privacy and wellbeing", "Plan and create positive content", "Promote a school event or cause"],
    requirements: ["Nothing! Just bring your phone or laptop"],
    modules: [
      mod("sm1", "Inside the Feed", ["How algorithms choose", "Your digital footprint", "Spotting misinformation"], true),
      mod("sm2", "Create for Good", ["Storytelling basics", "Designing a post", "Promote a school event"], true),
    ],
    reviews: [r("Hira, 16", 5, "2026-10-19", "Our club's bake sale post got 400 likes!"), r("Counsellor Ms. Lee", 5, "2026-09-30", "Excellent wellbeing focus."), r("Daniel, 14", 4, "2026-09-03", "Learned how to check fake news.")],
    createdAt: "2026-06-30", language: "English",
  },
  {
    slug: "business-management-essentials",
    title: "Business Management Essentials",
    subtitle: "Lead people, manage projects and make confident decisions with real frameworks.",
    description: "Learn the core of business management: strategy, finance basics, operations, leadership and communication, taught through case studies from startups and global firms.",
    category: "business-management", level: "Beginner", audience: "university", ages: "18+", price: 79, oldPrice: 129,
    rating: 4.7, reviewsCount: 1680, students: 15210, instructorId: "james-whitfield",
    tags: ["Leadership", "Strategy", "Finance", "Projects"],
    objectives: ["Analyse a business with proven frameworks", "Read a simple P&L and budget", "Lead and motivate a team", "Run projects on time and on budget"],
    requirements: ["No business background needed"],
    modules: [
      mod("bm1", "Strategy Toolkit", ["SWOT and Five Forces", "Business model canvas", "Setting OKRs"], true),
      mod("bm2", "Money Matters", ["Reading a P&L", "Budgets and forecasts", "Unit economics"]),
      mod("bm3", "Leading People", ["Leadership styles", "Feedback that works", "Running great meetings"], true),
    ],
    reviews: [r("Priyanka D.", 5, "2026-10-24", "Got promoted to team lead, this course helped a lot."), r("Mohammed A.", 4, "2026-10-01", "Clear and practical."), r("Sophie T.", 5, "2026-09-10", "The case studies are excellent.")],
    createdAt: "2026-09-18", language: "English",
  },
  {
    slug: "young-entrepreneurs-lab",
    title: "Young Entrepreneurs Lab",
    subtitle: "Turn a big idea into a mini business: plan, pitch and launch with confidence.",
    description: "Students discover problems worth solving, design a product, price it, and pitch it in a final Demo Day, learning teamwork, money basics and public speaking along the way.",
    category: "business-management", level: "Beginner", audience: "school", ages: "12–17", price: 25,
    rating: 4.9, reviewsCount: 610, students: 7640, instructorId: "james-whitfield",
    tags: ["Entrepreneurship", "Pitching", "Money basics"],
    objectives: ["Find a real problem to solve", "Design and price a product", "Create a simple budget", "Pitch with confidence"],
    requirements: ["An idea notebook", "A friend or family member to practise pitching to"],
    modules: [
      mod("ye1", "Big Ideas", ["Spot a problem", "Brainstorm solutions", "Know your customer"], true),
      mod("ye2", "Make & Price", ["Prototype it", "Costs and prices", "Branding your business"]),
      mod("ye3", "Demo Day", ["Write your pitch", "Practise and present"], true),
    ],
    reviews: [r("Yusra, 13", 5, "2026-10-27", "I sold 30 bracelets at the school fair!"), r("Mr. Hughes", 5, "2026-10-04", "Brilliant for our enterprise week."), r("Ethan, 16", 5, "2026-09-16", "The pitch lessons made me way less nervous.")],
    createdAt: "2026-11-10", language: "English",
  },
  {
    slug: "arabic-alphabet-adventure",
    title: "Arabic Alphabet Adventure",
    subtitle: "Learn all 28 Arabic letters with songs, tracing games and colourful flashcards.",
    description: "A joyful first step into Arabic for children. Letters come alive through stories, tracing sheets and sound games, building a strong base for reading.",
    category: "arabic-language", level: "Beginner", audience: "kids", ages: "5–10", price: 0,
    rating: 5.0, reviewsCount: 1420, students: 20140, instructorId: "yusuf-rahman",
    tags: ["Alphabet", "Phonics", "Tracing"],
    objectives: ["Recognise and say all 28 letters", "Trace letters in their different forms", "Join letters into short words", "Read simple three-letter words"],
    requirements: ["Printable tracing sheets (included)", "Pencil and crayons"],
    modules: [
      mod("aa1", "Letter Land", ["Alif to Kha", "Dal to Shin", "Sad to Ya"], true),
      mod("aa2", "Shapes & Sounds", ["Short vowels", "Letters that join", "My first words"], true),
    ],
    reviews: [r("Umm Hamza", 5, "2026-11-04", "My 6-year-old now reads short words. The songs are so catchy!"), r("Teacher Aliya", 5, "2026-10-11", "I use the tracing sheets every week."), r("Ali, age 7", 5, "2026-09-21", "I like the Ba song.")],
    createdAt: "2026-08-05", bestseller: true, language: "English & Arabic",
  },
  {
    slug: "conversational-arabic-30-days",
    title: "Conversational Arabic in 30 Days",
    subtitle: "Speak everyday Arabic with confidence through dialogues and daily practice.",
    description: "Thirty short daily lessons covering greetings, travel, shopping and family, using Modern Standard Arabic with pronunciation coaching and speaking drills.",
    category: "arabic-language", level: "Intermediate", audience: "school", ages: "14+", price: 39, oldPrice: 69,
    rating: 4.8, reviewsCount: 1180, students: 10980, instructorId: "yusuf-rahman",
    tags: ["Speaking", "MSA", "Vocabulary"],
    objectives: ["Hold a basic everyday conversation", "Learn 400+ high-frequency words", "Improve pronunciation of difficult letters", "Understand simple dialogues"],
    requirements: ["Able to read the Arabic alphabet"],
    modules: [
      mod("ca1", "Week 1: Hello!", ["Greetings and names", "Numbers and time", "Family words"], true),
      mod("ca2", "Week 2: Out & About", ["At the market", "Asking directions", "At a restaurant"]),
      mod("ca3", "Week 3–4: Real Talk", ["Talking about your day", "Hobbies and plans", "Final conversation"], true),
    ],
    reviews: [r("Sarah J.", 5, "2026-10-29", "I can finally chat with my in-laws."), r("Bilal M.", 5, "2026-10-08", "Short daily lessons fit my schedule."), r("Anna K.", 4, "2026-09-12", "Great pronunciation tips.")],
    createdAt: "2026-07-15", language: "English & Arabic",
  },
  {
    slug: "stories-of-the-prophets-kids",
    title: "Stories of the Prophets for Young Hearts",
    subtitle: "Beautifully told stories that teach patience, honesty and kindness.",
    description: "Animated storytelling sessions introduce children to the Prophets, peace be upon them, with reflection questions, colouring pages and character-building challenges.",
    category: "islamic-studies", level: "Beginner", audience: "kids", ages: "5–11", price: 0,
    rating: 5.0, reviewsCount: 1360, students: 16820, instructorId: "maryam-siddiqui",
    tags: ["Stories", "Character", "Values"],
    objectives: ["Know the key stories of the Prophets", "Reflect on lessons of patience and honesty", "Practise a weekly kindness challenge", "Talk about the stories with family"],
    requirements: ["A quiet, cosy space to listen", "Colouring pencils"],
    modules: [
      mod("sp1", "In the Beginning", ["Prophet Adam", "Prophet Nuh and the Ark", "Prophet Ibrahim"], true),
      mod("sp2", "Courage & Patience", ["Prophet Yusuf", "Prophet Musa", "Prophet Yunus"], true),
    ],
    reviews: [r("Abu Zayd", 5, "2026-11-06", "Bedtime is now story time. The reflection questions are wonderful."), r("Umm Maryam", 5, "2026-10-13", "Gentle, authentic and beautifully paced."), r("Weekend school", 5, "2026-09-26", "We use it for our Sunday classes.")],
    createdAt: "2026-10-25", language: "English",
  },
  {
    slug: "foundations-islamic-studies",
    title: "Foundations of Islamic Studies",
    subtitle: "An academic introduction to Islamic beliefs, history, ethics and civilisation.",
    description: "A structured university-level overview covering core beliefs, the life of the Prophet ﷺ, sources of Islamic law, ethics and the contributions of Islamic civilisation to science.",
    category: "islamic-studies", level: "Beginner", audience: "university", ages: "16+", price: 35,
    rating: 4.9, reviewsCount: 980, students: 9120, instructorId: "maryam-siddiqui",
    tags: ["History", "Ethics", "Civilisation"],
    objectives: ["Explain the core pillars of belief and practice", "Outline the life of the Prophet ﷺ", "Understand the sources of Islamic law", "Discuss Islamic contributions to science"],
    requirements: ["An open, curious mind"],
    modules: [
      mod("is1", "Beliefs & Practice", ["The pillars", "Sources of knowledge", "Worship in daily life"], true),
      mod("is2", "History", ["The Seerah", "The early community", "Golden age of learning"]),
      mod("is3", "Ethics Today", ["Character and akhlaq", "Family and community", "Islam and modern life"], true),
    ],
    reviews: [r("Khadija N.", 5, "2026-10-22", "Balanced, well-referenced and engaging."), r("Daniel R.", 5, "2026-10-06", "As a non-Muslim student this was a respectful, clear introduction."), r("Hassan Q.", 4, "2026-09-19", "Would love a follow-up course.")],
    createdAt: "2026-09-25", language: "English",
  },
];

export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export const quizzes: Record<CategoryId, QuizQuestion[]> = {
  "web-development": [
    { q: "Which language gives a web page its structure?", options: ["CSS", "HTML", "Python", "SQL"], answer: 1, explain: "HTML describes the structure: headings, paragraphs, images and links." },
    { q: "What does CSS control?", options: ["Database queries", "Page style and layout", "Server security", "File uploads"], answer: 1, explain: "CSS is for colours, fonts, spacing and layout." },
    { q: "Which tag adds an image?", options: ["<img>", "<pic>", "<image-src>", "<src>"], answer: 0, explain: "The <img> tag with a src attribute shows an image." },
    { q: "What does JavaScript add to a page?", options: ["Only colours", "Interactivity and logic", "Fonts", "Domain names"], answer: 1, explain: "JavaScript makes pages respond to clicks, keys and data." },
  ],
  "artificial-intelligence": [
    { q: "How does a machine learning model learn?", options: ["By guessing randomly forever", "From examples and data", "From the keyboard", "It never learns"], answer: 1, explain: "Models find patterns in examples, called training data." },
    { q: "What should you always do with AI answers?", options: ["Trust them fully", "Check important facts", "Delete them", "Print them"], answer: 1, explain: "AI can make mistakes, so verify anything important." },
    { q: "Sorting fruit into apples and bananas is a…", options: ["Classification task", "Spreadsheet", "Browser", "Password"], answer: 0, explain: "Putting things into groups is called classification." },
    { q: "A 'neural network' is inspired by…", options: ["Spider webs", "The human brain", "Fishing nets", "Wi-Fi"], answer: 1, explain: "Layers of connected 'neurons' loosely mimic how brains process signals." },
  ],
  "graphic-design": [
    { q: "Which are primary colours in paint?", options: ["Red, yellow, blue", "Green, pink, grey", "Black and white", "Orange, purple, brown"], answer: 0, explain: "Red, yellow and blue mix to make other paint colours." },
    { q: "Warm colours include…", options: ["Blue and green", "Red and orange", "Grey and silver", "Teal and navy"], answer: 1, explain: "Reds, oranges and yellows feel warm and energetic." },
    { q: "Why use layers in digital art?", options: ["To slow the app", "To edit parts separately", "To print faster", "No reason"], answer: 1, explain: "Layers keep parts of a drawing independent and editable." },
    { q: "A good logo should be…", options: ["Very detailed", "Simple and memorable", "Always rainbow", "Text only"], answer: 1, explain: "Simple marks scale well and are easy to remember." },
  ],
  "digital-marketing": [
    { q: "What does SEO stand for?", options: ["Search Engine Optimisation", "Social Email Outreach", "Simple Editing Online", "Sales Every Order"], answer: 0, explain: "SEO helps pages rank in search results." },
    { q: "A customer persona is…", options: ["A real customer's password", "A profile of your ideal audience", "A logo", "An ad budget"], answer: 1, explain: "Personas describe who you are trying to reach." },
    { q: "What is an A/B test?", options: ["A school exam", "Comparing two versions to see which performs better", "A type of ad", "A font"], answer: 1, explain: "A/B tests compare variations with real users." },
    { q: "Before sharing a viral post you should…", options: ["Share instantly", "Check the source", "Add more emojis", "Tag everyone"], answer: 1, explain: "Checking sources stops misinformation spreading." },
  ],
  "business-management": [
    { q: "SWOT stands for…", options: ["Sales, Work, Orders, Time", "Strengths, Weaknesses, Opportunities, Threats", "Strategy With Our Team", "None"], answer: 1, explain: "SWOT is a classic strategic analysis tool." },
    { q: "Profit equals…", options: ["Revenue minus costs", "Costs minus revenue", "Revenue plus costs", "Price times zero"], answer: 0, explain: "Profit is what's left after costs are paid." },
    { q: "Good feedback is…", options: ["Vague", "Specific and kind", "Only negative", "Shouted"], answer: 1, explain: "Specific, respectful feedback helps people improve." },
    { q: "A pitch should open with…", options: ["Your pricing table", "The problem you solve", "Your font choice", "A long history"], answer: 1, explain: "Start with the problem so listeners care about your solution." },
  ],
  "arabic-language": [
    { q: "How many letters are in the Arabic alphabet?", options: ["26", "28", "30", "24"], answer: 1, explain: "Arabic has 28 letters." },
    { q: "Arabic is written…", options: ["Left to right", "Right to left", "Top to bottom", "In circles"], answer: 1, explain: "Arabic script runs from right to left." },
    { q: "What does 'Marhaban' mean?", options: ["Goodbye", "Hello / Welcome", "Thank you", "Please"], answer: 1, explain: "مرحبا (marhaban) is a friendly hello." },
    { q: "What does 'Shukran' mean?", options: ["Thank you", "Sorry", "Yes", "Water"], answer: 0, explain: "شكرا (shukran) means thank you." },
  ],
  "islamic-studies": [
    { q: "Which Prophet built the Ark?", options: ["Prophet Musa", "Prophet Nuh", "Prophet Yusuf", "Prophet Yunus"], answer: 1, explain: "Prophet Nuh (Noah) built the Ark by Allah's command." },
    { q: "Prophet Yusuf's story especially teaches…", options: ["Patience and forgiveness", "Fast running", "Cooking", "Sailing"], answer: 0, explain: "Yusuf showed patience in hardship and forgave his brothers." },
    { q: "How many pillars of Islam are there?", options: ["Three", "Five", "Seven", "Ten"], answer: 1, explain: "The five pillars are the core acts of worship." },
    { q: "The 'House of Wisdom' was a centre of learning in…", options: ["Baghdad", "Paris", "Tokyo", "Lima"], answer: 0, explain: "Baghdad's House of Wisdom translated and advanced science and philosophy." },
  ],
};

export const testimonials = [
  { name: "Layla Ahmed", role: "Grade 5 student", audience: "kids" as Audience, text: "I collected 14 badges and made my own website about cats. Learning here feels like playing a game!", rating: 5 },
  { name: "Omar Farouk", role: "High school senior", audience: "school" as Audience, text: "The JavaScript and AI courses helped me win our regional coding fair. The quizzes made revision actually fun.", rating: 5 },
  { name: "Chloe Bennett", role: "Computer Science undergrad", audience: "university" as Audience, text: "The Next.js program is better than my uni module. I shipped a real project and landed an internship.", rating: 5 },
  { name: "Rashid Khan", role: "Parent of two", audience: "kids" as Audience, text: "My kids ask to do their Arabic lessons. The progress reports and streaks keep them motivated every day.", rating: 5 },
  { name: "Nadia Petrova", role: "Marketing graduate", audience: "university" as Audience, text: "Practical, beautifully designed and the certificate helped my LinkedIn profile stand out.", rating: 5 },
  { name: "Ms. Joanna Reid", role: "Primary school teacher", audience: "school" as Audience, text: "I run three classes on EDUVERSE. The dashboard shows me exactly who needs a little extra help.", rating: 5 },
];

export const plans = [
  { id: "free", name: "Explorer", price: 0, period: "forever", tagline: "Start learning for free", features: ["All free courses", "Quizzes and XP badges", "Progress tracking", "Community Q&A"], cta: "Start free", highlight: false },
  { id: "pro", name: "Scholar Pro", price: 19, period: "month", tagline: "Everything for serious learners", features: ["Unlimited access to every course", "Verified certificates", "Downloadable resources", "Instructor Q&A within 24h", "Ad-free, offline lessons"], cta: "Try Pro free for 7 days", highlight: true },
  { id: "family", name: "Family & Schools", price: 39, period: "month", tagline: "Up to 5 learners or one classroom", features: ["Everything in Pro", "5 learner profiles", "Parent and teacher reports", "Kid-safe mode", "Priority support"], cta: "Choose Family", highlight: false },
];

export const faqs = [
  { q: "Who is EDUVERSE for?", a: "Everyone from age 5 to lifelong learners. Courses are grouped into Kids Explorer (6–12), School Achiever (13–18) and University & Pro (18+), so every learner sees content that fits their age and level." },
  { q: "Are there free courses?", a: "Yes. Many courses are completely free, including Code Quest, AI Explorers, Arabic Alphabet Adventure and Stories of the Prophets. Look for the green FREE label." },
  { q: "Do I get a certificate?", a: "When you complete every lesson in a course you can generate a certificate from your dashboard. In this portfolio demo, certificates are generated from demo data." },
  { q: "Is it safe for children?", a: "Kid courses have no public chat, no ads and are reviewed by educators. Parents can follow progress from the dashboard." },
  { q: "Can I learn on my phone?", a: "Absolutely. EDUVERSE is fully responsive, so lessons, quizzes and notes work on phones, tablets and laptops." },
  { q: "Is payment real on this site?", a: "No. This is a portfolio demo. Paid enrolment uses a clearly labelled demo checkout and no money is ever charged." },
];

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}
export function getInstructor(id: string) {
  return instructors.find((i) => i.id === id)!;
}
export function getCategory(id: CategoryId) {
  return categories.find((c) => c.id === id)!;
}
export function allLessons(course: Course) {
  return course.modules.flatMap((m) => m.lessons.map((l) => ({ ...l, moduleId: m.id, moduleTitle: m.title })));
}
export function courseMinutes(course: Course) {
  return allLessons(course).reduce((a, l) => a + l.duration, 0);
}
export function formatDuration(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return h ? `${h}h ${m}m` : `${m}m`;
}
export function formatPrice(p: number) {
  return p === 0 ? "Free" : `$${p}`;
}
