export const church = {
  name: "Grace Harvest Church",
  tagline: "A family rooted in Christ",
  accent: "#C9A227",
  address: "123 Church Street",
  phone: "+1 (555) 000-0000",
  email: "hello@graceharvest.church",
};

export const services = [
  { label: "Sunday first service", time: "9:00 AM" },
  { label: "Sunday second service", time: "11:00 AM" },
  { label: "Midweek Bible study", time: "Wed 7:00 PM" },
];

export const about = [
  {
    n: "01",
    title: "Our story",
    text: "How the church began, the people who planted it, and how God has grown this family.",
  },
  {
    n: "02",
    title: "Our vision",
    text: "A community that belongs, believes, and becomes more like Christ together.",
  },
  {
    n: "03",
    title: "What we believe",
    text: "Scripture, the Trinity, salvation by grace, the church, and the life to come.",
  },
  {
    n: "04",
    title: "Our leadership",
    text: "Pastors, elders, and ministry leaders who shepherd this family with care.",
  },
];

export const sermons = [
  {
    title: "Faith That Moves Mountains",
    scripture: "Mark 11:22–24",
    preacher: "Senior Pastor",
    date: "Oct 25, 2026",
    duration: "42:10",
  },
  {
    title: "The Good Shepherd",
    scripture: "John 10:1–18",
    preacher: "Associate Pastor",
    date: "Oct 18, 2026",
    duration: "38:45",
  },
  {
    title: "Walking in the Spirit",
    scripture: "Galatians 5:16–26",
    preacher: "Senior Pastor",
    date: "Oct 11, 2026",
    duration: "45:02",
  },
];

export const ministries = [
  {
    name: "Mission",
    tagline: "Taking the gospel beyond our walls.",
    meets: "First Saturday monthly",
  },
  {
    name: "Men",
    tagline: "Brotherhood, discipleship, and accountability.",
    meets: "Saturday morning",
  },
  {
    name: "Women",
    tagline: "Faith, purpose, and sisterhood.",
    meets: "Thursday evening",
  },
  {
    name: "Youth",
    tagline: "A generation rooted in the Word.",
    meets: "Friday evening",
  },
  {
    name: "Children",
    tagline: "Safe spaces where children meet Jesus.",
    meets: "Sunday during services",
  },
  {
    name: "Media",
    tagline: "Sound, livestream, and design for the message.",
    meets: "Tuesday & Sunday",
  },
];

export const testimonials = [
  {
    cat: "Healing",
    quote:
      "After months of illness, the church prayed with me every week. Today I am back at work and serving again.",
    who: "Shared by a member",
    ministry: "Women Ministry",
  },
  {
    cat: "Salvation",
    quote:
      "I came to a youth night only for the music. I left knowing Jesus, and my life has never been the same.",
    who: "Shared by a student",
    ministry: "Youth Ministry",
  },
  {
    cat: "Provision",
    quote:
      "When our business was about to close, God opened a door we never expected. We have not lacked since.",
    who: "Shared by a family",
    ministry: "Men Ministry",
  },
];

export const events = [
  {
    mon: "NOV",
    day: "15",
    title: "Thanksgiving Service",
    time: "9:00 AM",
    venue: "Main sanctuary",
    desc: "A joint service of praise for all ministries, followed by fellowship lunch.",
  },
  {
    mon: "NOV",
    day: "21",
    title: "Youth Worship Night",
    time: "6:00 PM",
    venue: "Youth hall",
    desc: "Worship, testimonies, and a guest speaker for young people.",
  },
  {
    mon: "DEC",
    day: "24",
    title: "Christmas Eve Candlelight",
    time: "7:00 PM",
    venue: "Main sanctuary",
    desc: "Carols, Scripture readings, and candlelight.",
  },
];

export const connect = [
  {
    title: "Give online",
    text: "Tithes, offerings, and project contributions.",
    cta: "Ask about giving",
    href: `mailto:${church.email}?subject=Giving`,
  },
  {
    title: "Plan a visit",
    text: "Tell us you’re coming and we’ll welcome you at the door.",
    cta: "Plan my visit",
    href: "/visit",
  },
  {
    title: "Recent sermons",
    text: "Browse recent messages and their Scripture references.",
    cta: "Explore sermons",
    href: "/sermons",
  },
];

export const nav = [
  { label: "About", href: "/about" },
  { label: "Sermons", href: "/sermons" },
  { label: "Ministries", href: "/ministries" },
  { label: "Events", href: "/events" },
  { label: "Visit", href: "/visit" },
];
