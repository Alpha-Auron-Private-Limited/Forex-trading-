// All course copy lives here. Source of truth: the Alpha Auron Academy brief.

export type Module = {
  no: string;
  level: 1 | 2 | 3;
  title: string;
  description: string;
  topics: string[];
};

export const MODULES: Module[] = [
  {
    no: "01",
    level: 1,
    title: "Introduction to Forex Markets",
    description:
      "Understand what the Forex market actually is, who participates, and how price is formed. Learn the global 24-hour market structure, central bank involvement, institutions, retail participants and currency quotation mechanics.",
    topics: [
      "What is Forex Trading and why currencies move.",
      "Global Forex market structure and major participants.",
      "Major, Minor and Exotic currency pairs – characteristics and liquidity.",
      "Base vs Quote currency.",
      "Bid, Ask, Spread, Pip, Point and Lot sizing.",
      "Leverage and Margin – opportunity and risk explained clearly.",
      "Trading sessions: Asian, London and New York.",
      "Trading session overlaps and market behaviour.",
    ],
  },
  {
    no: "02",
    level: 1,
    title: "Trading Platforms & Order Execution",
    description:
      "Master the tools you will use every day. Set up demo accounts, navigate charts, understand order execution and learn stop-loss and take-profit mechanics.",
    topics: [
      "MetaTrader 4 – interface, navigation and practical setup.",
      "MetaTrader 5 – interface, navigation and practical setup.",
      "TradingView – charting power and multi-timeframe workflow.",
      "Chart types, timeframes, templates and essential settings.",
      "Market Orders.",
      "Limit Orders.",
      "Stop Orders.",
      "Stop-Limit Orders.",
      "Stop Loss – correct placement logic.",
      "Take Profit – target setting and execution.",
      "Trailing Stops – managing profitable trades.",
      "Demo account setup and practice workflow.",
      "Common trading platform mistakes.",
    ],
  },
  {
    no: "03",
    level: 1,
    title: "Candlestick & Chart Analysis",
    description:
      "Train students to read Japanese candlesticks, identify chart patterns, locate support and resistance and understand market trends.",
    topics: [
      "Japanese candlestick construction.",
      "Psychology behind each candlestick.",
      "Open, High, Low and Close – OHLC.",
      "Doji.",
      "Hammer.",
      "Shooting Star.",
      "Pin Bar.",
      "Marubozu.",
      "Bullish and Bearish Engulfing patterns.",
      "Inside Bar patterns.",
      "Morning Star combinations.",
      "Evening Star combinations.",
      "Support and Resistance – drawing and testing.",
      "Support and Resistance invalidation rules.",
      "Higher Highs and Higher Lows.",
      "Lower Highs and Lower Lows.",
      "Early market structure recognition.",
      "Introduction to classic chart patterns.",
      "Introduction to simple technical indicators.",
    ],
  },
  {
    no: "04",
    level: 1,
    title: "Risk Management, Psychology & Practice",
    description:
      "Learn capital preservation, position sizing, risk-to-reward calculations, trading psychology and disciplined demo trading.",
    topics: [
      "Trading risk fundamentals.",
      "Mathematics of capital preservation.",
      "Position sizing formulas.",
      "Risk-per-trade discipline.",
      "Risk-to-Reward ratio.",
      "Minimum risk-to-reward thresholds.",
      "Trading expectancy thinking.",
      "Trading discipline systems.",
      "Basic trading psychology.",
      "Emotional control and decision-making.",
      "Structured demo trading exercises with defined objectives.",
      "Introduction to trading journals.",
      "Final Chart Reading Assessment.",
    ],
  },
  {
    no: "05",
    level: 2,
    title: "Advanced Technical Analysis & Market Structure",
    description:
      "Move beyond basic support and resistance into advanced market structure, liquidity concepts and multi-timeframe analysis.",
    topics: [
      "Advanced market structure.",
      "Higher Highs and Higher Lows.",
      "Lower Highs and Lower Lows.",
      "Trend strength and market direction.",
      "Break of Structure (BOS).",
      "Change of Character (CHOCH).",
      "BOS and CHOCH confirmation rules.",
      "Supply and Demand zones.",
      "Order Blocks.",
      "Premium and Discount arrays.",
      "Liquidity concepts.",
      "Equal Highs and Equal Lows.",
      "Buy-side liquidity.",
      "Sell-side liquidity.",
      "Fair Value Gaps (FVG).",
      "Market imbalances.",
      "Rebalancing behaviour.",
      "Fibonacci retracement.",
      "Trendline analysis.",
      "Channel analysis.",
      "Multi-timeframe alignment.",
    ],
  },
  {
    no: "06",
    level: 2,
    title: "Trading Strategies & Edge Development",
    description:
      "Build, test and refine complete trading approaches for London and New York sessions, focusing on confluence, entry and exit models and measurable expectancy.",
    topics: [
      "Price Action trading frameworks.",
      "Breakout trading strategies.",
      "Pullback trading strategies.",
      "Trend-following strategies.",
      "Reversal trading frameworks.",
      "London Open session strategies.",
      "New York Open session strategies.",
      "Session timing filters.",
      "Entry confirmation models.",
      "Confluence stacking – structure, liquidity and timing.",
      "Trade management.",
      "Partial profit-taking methods.",
      "Breakeven rules.",
      "Trailing methods.",
      "Strategy development process.",
      "Basic backtesting methodology.",
      "Building a written trading plan.",
      "Following trading rules under pressure.",
    ],
  },
  {
    no: "07",
    level: 2,
    title: "Prop Firm Business Models & Rule Mastery",
    description:
      "Understand proprietary trading firms, evaluation models, drawdown restrictions, payout conditions and challenge rules.",
    topics: [
      "What proprietary trading firms are.",
      "How prop firm business models actually work.",
      "One-step evaluation challenges.",
      "Two-step evaluation challenges.",
      "Profit targets.",
      "Consistency requirements.",
      "Daily drawdown rules.",
      "Maximum drawdown rules.",
      "Drawdown calculations and real impact.",
      "Minimum trading day requirements.",
      "News trading restrictions.",
      "Overnight holding restrictions.",
      "Weekend holding restrictions.",
      "Prohibited trading practices.",
      "Common reasons traders fail evaluations.",
      "Payout conditions.",
      "Scaling plans.",
      "How to select and evaluate prop firms.",
    ],
  },
  {
    no: "08",
    level: 2,
    title: "Prop Firm Challenge Preparation",
    description:
      "Students plan a simulated challenge, calculate risk limits, practise under realistic constraints and receive readiness feedback.",
    topics: [
      "Challenge planning – targets, risk budget and trade frequency.",
      "Risk-per-trade calculations for different account sizes.",
      "Daily risk limit calculations.",
      "Drawdown management protocols.",
      "Recovery thinking and risk control.",
      "Full trading plan development tailored to challenge rules.",
      "Simulated prop firm challenge practice.",
      "Performance tracking.",
      "Challenge readiness assessment.",
      "Personal performance feedback.",
    ],
  },
  {
    no: "09",
    level: 3,
    title: "Institutional Trading & Smart Money Concepts",
    description:
      "Deepen liquidity theory, inducement, advanced order block concepts, institutional market structure and multi-timeframe trading models.",
    topics: [
      "Institutional market structure.",
      "Smart Money Concepts (SMC) framework.",
      "Advanced liquidity theory.",
      "Buy-side liquidity.",
      "Sell-side liquidity.",
      "Liquidity sweeps.",
      "Engineered liquidity concepts.",
      "Inducement concepts.",
      "How retail traders may be positioned against institutional flow.",
      "Advanced Order Blocks.",
      "Breaker Blocks.",
      "Mitigation Blocks.",
      "Fair Value Gap refinement.",
      "Imbalance sequences.",
      "Rebalancing sequences.",
      "Premium and Discount arrays.",
      "Dealing Ranges.",
      "Multi-timeframe institutional alignment.",
      "Institutional trading models.",
      "Session-based delivery concepts.",
    ],
  },
  {
    no: "10",
    level: 3,
    title: "Building Your Personal Trading System",
    description:
      "Construct, personalise, measure and stress-test an individual trading model using structure, confirmation rules, advanced risk management and performance statistics.",
    topics: [
      "Building a personal trading model using structure, confirmation and management.",
      "Strategy refinement loops.",
      "Confluence mapping.",
      "Advanced trade management.",
      "Partial profit-taking systems.",
      "Advanced trailing systems.",
      "Multi-scenario planning.",
      "Volatility-based position sizing.",
      "Dynamic risk adjustment.",
      "Advanced backtesting.",
      "Forward testing.",
      "Sample-size thinking.",
      "Win rate analysis.",
      "Trading expectancy.",
      "Maximum drawdown.",
      "Recovery factor.",
      "Strategy performance evaluation.",
      "Continuous improvement process.",
    ],
  },
  {
    no: "11",
    level: 3,
    title: "Advanced Prop Firm Training & Mentorship",
    description:
      "Learn firm selection due diligence, multi-stage planning, evaluation psychology, simulated funded-account management and recovery protocols.",
    topics: [
      "Prop firm selection and due diligence.",
      "Comparing evaluation models objectively.",
      "Advanced challenge planning.",
      "Risk allocation across multiple trades.",
      "Daily drawdown calculations.",
      "Overall drawdown calculations under pressure scenarios.",
      "Psychological pressure during evaluations.",
      "Maintaining consistency under trading rules.",
      "Simulated funded account management.",
      "Payout policy understanding.",
      "Scaling plans.",
      "Account restrictions.",
      "Recognising unsustainable trading behaviour.",
      "Challenge failure analysis.",
      "Recovery planning.",
      "Reset strategies.",
    ],
  },
  {
    no: "12",
    level: 3,
    title: "Professional Trading Development",
    description:
      "Develop advanced psychology, journaling discipline, professional trading routines, personal playbook creation and comprehensive practical assessment skills.",
    topics: [
      "Advanced trading psychology.",
      "Emotional control.",
      "Professional trading discipline systems.",
      "Professional trading journal architecture.",
      "Weekly performance review.",
      "Monthly performance review.",
      "Building a sustainable trading routine.",
      "Personal performance rituals.",
      "Creating your Personal Trading Playbook.",
      "Live market observation sessions.",
      "Advanced case study analysis.",
      "Final strategy presentation.",
      "Comprehensive Practical Assessment.",
    ],
  },
];

export const LEVEL_NAMES: Record<1 | 2 | 3, string> = {
  1: "Level 01 – Foundation Trader",
  2: "Level 02 – Professional Trader",
  3: "Level 03 – Elite Trader",
};

export type Pkg = {
  id: "foundation" | "professional" | "elite";
  number: string;
  name: string;
  level: string;
  price: number;
  core: string;
  ideal: string;
  includes: string;
  highlights: string[];
  benefits: string[];
  moduleRange: string;
};

export const PACKAGES: Pkg[] = [
  {
    id: "foundation",
    number: "PACKAGE 01",
    name: "Foundation Trader",
    level: "Level 01 · Beginner Pathway",
    price: 4999,
    core: "Forex Fundamentals, Platforms, Candlestick Analysis & Risk Foundations.",
    ideal: "Ideal for complete beginners and students who need a solid, structured restart.",
    includes: "Modules 01 – 04",
    moduleRange: "01–04",
    highlights: [
      "Introduction to Forex Markets",
      "Trading Platforms & Order Execution",
      "Candlestick & Chart Analysis",
      "Risk Management, Psychology & Practice",
    ],
    benefits: [
      "Four-week instructor-led classroom training.",
      "Complete digital and printable study materials.",
      "Guided demo trading practice sessions.",
      "Practical chart-reading exercises.",
      "Basic trading journal template.",
      "Foundation-level course assessment.",
    ],
  },
  {
    id: "professional",
    number: "PACKAGE 02",
    name: "Professional Trader",
    level: "Level 02 · Advanced Pathway",
    price: 9999,
    core: "Advanced Technical Analysis, Strategy Development & Prop Firm Preparation.",
    ideal: "Includes the Foundation Trader curriculum and four additional advanced modules.",
    includes: "Foundation Trader + Modules 05 – 08",
    moduleRange: "05–08",
    highlights: [
      "Advanced Technical Analysis & Market Structure",
      "Trading Strategies & Edge Development",
      "Prop Firm Business Models & Rule Mastery",
      "Prop Firm Challenge Preparation",
    ],
    benefits: [
      "Everything included in Foundation Trader.",
      "Advanced technical analysis and market structure training.",
      "Full prop firm evaluation and rules training.",
      "Simulated challenge exercises with tracking.",
      "Strategy development workshops.",
      "Trainer-guided chart analysis sessions.",
      "Individual performance feedback.",
      "Advanced trading journal system.",
      "Professional-level course assessment.",
    ],
  },
  {
    id: "elite",
    number: "PACKAGE 03",
    name: "Elite Trader",
    level: "Level 03 · Institutional Pathway",
    price: 14999,
    core: "Institutional Concepts, Strategy Mastery, Personal Trading Model & Prop Firm Mentorship.",
    ideal: "Includes the Professional Trader curriculum and four additional elite modules.",
    includes: "Professional Trader + Modules 09 – 12",
    moduleRange: "09–12",
    highlights: [
      "Institutional Trading & Smart Money Concepts",
      "Building Your Personal Trading System",
      "Advanced Prop Firm Training & Mentorship",
      "Professional Trading Development",
    ],
    benefits: [
      "Everything included in Professional Trader.",
      "Advanced institutional and SMC concepts.",
      "Extended prop firm preparation and simulations.",
      "Individual mentorship sessions.",
      "Personal strategy and model development.",
      "Detailed performance evaluation.",
      "Personal Trading Playbook creation.",
      "Final practical assessment.",
    ],
  },
];

export const ROADMAP = [
  {
    week: "01",
    foundation: "Forex Fundamentals & Platforms",
    professional: "Market Structure & Advanced Technical Analysis",
    elite: "Institutional & Smart Money Concepts",
  },
  {
    week: "02",
    foundation: "Candlesticks & Chart Analysis",
    professional: "Strategy Development & Backtesting",
    elite: "Advanced Trading Systems",
  },
  {
    week: "03",
    foundation: "Risk Management & Demo Practice",
    professional: "Prop Firm Rules & Planning",
    elite: "Prop Firm Mentorship & Simulations",
  },
  {
    week: "04",
    foundation: "Assessment & Journal Review",
    professional: "Challenge Simulation & Feedback",
    elite: "Strategy Evaluation & Personal Playbook",
  },
];

export const COMPARISON_HEADERS = ["Foundation Trader", "Professional Trader", "Elite Trader"] as const;

// "Included" / "Not included" are normalised by the UI; other strings are shown as written.
export const COMPARISON_ROWS: { feature: string; values: [string, string, string] }[] = [
  { feature: "Forex Fundamentals", values: ["Included", "Included", "Included"] },
  { feature: "Trading Platforms", values: ["Included", "Included", "Included"] },
  { feature: "Candlestick Analysis", values: ["Included", "Included", "Included"] },
  { feature: "Chart Analysis", values: ["Included", "Included", "Included"] },
  { feature: "Risk Management", values: ["Core", "Advanced", "Advanced"] },
  { feature: "Trading Psychology", values: ["Core", "Advanced", "Advanced"] },
  { feature: "Advanced Market Structure", values: ["Not included", "Included", "Included"] },
  { feature: "Price Action Strategies", values: ["Introductory", "Advanced", "Advanced"] },
  { feature: "Smart Money Concepts", values: ["Not included", "Introductory", "Full"] },
  { feature: "Institutional Concepts", values: ["Not included", "Introductory", "Full"] },
  { feature: "Prop Firm Rules", values: ["Not included", "Included", "Included"] },
  { feature: "Prop Firm Simulations", values: ["Not included", "Included", "Extended"] },
  { feature: "Strategy Development", values: ["Basic", "Advanced", "Advanced"] },
  { feature: "Individual Mentorship", values: ["Not included", "Limited feedback", "Extended sessions"] },
  { feature: "Personal Trading Model", values: ["Not included", "Not included", "Included"] },
  { feature: "Personal Trading Playbook", values: ["Not included", "Not included", "Included"] },
  { feature: "Final Practical Assessment", values: ["Basic", "Advanced", "Comprehensive"] },
];

export const FREE_CERTIFICATES = [
  { title: "Certificate of Enrollment", desc: "Joining an AAU course." },
  { title: "Certificate of Participation", desc: "Participating in course classes." },
  { title: "Certificate of Workshop Participation", desc: "Attending AAU workshops." },
  { title: "Certificate of Seminar Participation", desc: "Attending seminars." },
  { title: "Certificate of Learning Engagement", desc: "Completing learning activities." },
  { title: "Certificate of Practical Participation", desc: "Participating in practical sessions." },
  { title: "Certificate of Community Participation", desc: "Participating in AAU student activities." },
  { title: "Certificate of Event Participation", desc: "Participating in AAU events and competitions." },
];

export const PAID_CERTIFICATES = [
  { title: "Course Completion Certificate", price: 150 },
  { title: "Certificate of Achievement", price: 150 },
  { title: "Skill Proficiency Certificate", price: 150 },
  { title: "Project Completion Certificate", price: 150 },
  { title: "Certificate of Competency", price: 150 },
  { title: "Certificate of Excellence", price: 150 },
  { title: "Professional Development Certificate", price: 150 },
];

export const WHY_CHOOSE = [
  {
    title: "Structured Professional Education",
    text: "A progressive learning pathway from beginner fundamentals to advanced concepts.",
  },
  {
    title: "Instructor-Led Training",
    text: "Three on-site training days per week with three hours of classroom learning per day.",
  },
  {
    title: "Practical Chart Analysis",
    text: "Learn to interpret market charts and practise analysis.",
  },
  {
    title: "Risk Management First",
    text: "Understand capital preservation, position sizing and trading discipline.",
  },
  {
    title: "Strategy Development",
    text: "Build and evaluate trading approaches through practical exercises.",
  },
  {
    title: "Prop Firm Preparation",
    text: "Understand evaluation structures, trading rules and simulated challenges.",
  },
  {
    title: "Institutional Trading Concepts",
    text: "Explore liquidity, order blocks, market structure and Smart Money Concepts.",
  },
  {
    title: "Student Recognition",
    text: "Academy-issued participation and assessment-based certificates.",
  },
];

export const PROCESS = [
  { step: "01", title: "Submit your application", text: "Submit your application through the website." },
  {
    step: "02",
    title: "Connect with admissions",
    text: "Our admissions team contacts you through WhatsApp or phone.",
  },
  {
    step: "03",
    title: "Receive programme details",
    text: "Receive programme details, fee information and admission guidance.",
  },
  {
    step: "04",
    title: "Complete registration",
    text: "Complete registration and receive January batch confirmation.",
  },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: "Who can join the Forex Trading & Analysis programme?",
    a: "Anyone interested in understanding Forex markets, technical analysis, trading concepts and financial market education can enquire.",
  },
  {
    q: "Do I need previous Forex knowledge?",
    a: "No. The Foundation Trader curriculum begins with the basics.",
  },
  {
    q: "What is the duration of the course?",
    a: "Four weeks, from 1 January to 28 January 2027.",
  },
  {
    q: "Is the training online or offline?",
    a: "The January programme includes offline, on-site classroom training at Alpha Auron Academy.",
  },
  {
    q: "How many training days are there per week?",
    a: "Three days per week, with three hours of classroom training per day.",
  },
  {
    q: "What is included in the ₹4,999 offer?",
    a: "All three training packages and their complete 12-module curriculum.",
  },
  {
    q: "Can I access the Elite Trader curriculum?",
    a: "Yes. The January special offer includes Foundation, Professional and Elite curriculum access.",
  },
  {
    q: "What is the certificate combo price?",
    a: "₹1,050 for the assessment certificate combo covering all three package levels.",
  },
  {
    q: "How many certificates are available?",
    a: "Up to 29 certificates across eight free participation certificates, 21 assessment certificate opportunities and three separate package certificates, subject to eligibility and assessment results.",
  },
  {
    q: "Does the certificate combo guarantee certificates?",
    a: "No. Assessment-based certificates and package certificates require completion and passing the relevant assessments.",
  },
  {
    q: "Will I learn prop firm trading?",
    a: "You will learn prop firm business models, evaluation rules, drawdown management and simulated challenge preparation.",
  },
  {
    q: "Will I earn money after this course?",
    a: "No income or profit is guaranteed. Trading involves substantial risk.",
  },
  {
    q: "Where is Alpha Auron Academy located?",
    a: "28-39/6, First Floor, Punganur, 28th Block, Kothaindlu, Madanapalli Road, Chittoor District, Andhra Pradesh – 517247, India.",
  },
  {
    q: "How can I apply?",
    a: "Apply through the website and connect with the admissions team on WhatsApp at +91 6303059843.",
  },
];

export const RISK_DISCLAIMER =
  "Forex trading and leveraged financial products involve substantial financial risk, including the possibility of losing capital. This programme is for educational purposes and does not constitute investment advice, trading recommendations or guaranteed financial returns. No profits, funded accounts, employment or prop firm evaluation success are guaranteed. Prop firm participation is subject to the relevant firm's rules and applicable Indian laws and FEMA regulations. Students should independently verify regulatory requirements before participating in any overseas trading arrangement. Certificates are privately issued Alpha Auron Academy credentials and do not represent government accreditation or regulatory trading licences.";
