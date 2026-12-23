/* All event content lives here. See README.md.
   Events move from "Upcoming" to "Past" by themselves once `end` has passed.
   type:  Summit, Webinar, Roundtable Discussion, Networking, Conference, Forum, Conclave, Workshop
   mode:  "In-Person", "Online" or "Hybrid"
   link:  optional; sends the card to an existing page instead of event.html
   sample: true marks placeholder content and shows the draft notice */
window.MR_EVENTS = {
  // URL that receives registrations. While empty, visitors are offered a pre-filled email instead.
  formEndpoint: '',
  images: 'https://www.multirecruit.com/wp-content/uploads/',
  events: [
    /* ---------- UPCOMING: SAMPLES, replace with confirmed events ---------- */
    {
      id: 'future-of-tech-hiring-summit', sample: true,
      title: 'Future of Tech Hiring Summit',
      type: 'Summit', mode: 'Hybrid',
      start: '2027-02-19T10:00:00+05:30', end: '2027-02-19T17:00:00+05:30',
      venue: 'Bengaluru, venue to be announced',
      image: '2026/12/3_53_f5b46c57ee_r52.webp', alt: 'A guest speaking into a microphone at a Multi Recruit event',
      summary: 'A day for HR, talent acquisition and technology leaders on how India finds, assesses and keeps tech talent.',
      topics: ['AI in sourcing and screening', 'Skills-based hiring', 'Talent for Global Capability Centres']
    },
    {
      id: 'skills-first-hiring-webinar', sample: true,
      title: 'Skills-First Hiring: Looking Beyond the CV',
      type: 'Webinar', mode: 'Online',
      start: '2027-03-12T12:00:00+05:30', end: '2027-03-12T13:00:00+05:30',
      venue: 'Joining link sent by email',
      image: '2026/12/06-panel-interview.webp', alt: 'Two interviewers at a table with a laptop',
      summary: 'A one-hour online session on assessing potential, adaptability and transferable experience.',
      topics: ['What to assess beyond experience', 'Fairer, shorter interviews', 'Open Q&A']
    },
    {
      id: 'gcc-talent-leaders-roundtable', sample: true,
      title: 'GCC Talent Leaders Roundtable',
      type: 'Roundtable Discussion', mode: 'In-Person',
      start: '2027-04-16T16:00:00+05:30', end: '2027-04-16T18:30:00+05:30',
      venue: 'Bengaluru, venue to be announced',
      image: '2026/11/banner_12.webp', alt: 'Talent leaders around a conference table at a Multi Recruit roundtable',
      summary: 'A small-group discussion for leaders who are building and scaling capability centres in India.',
      topics: ['When to build, buy or borrow talent', 'Retaining critical skills', 'Sharing what works with peers']
    },

    /* ---------- PAST: from multirecruit.com/events ---------- */
    {
      id: 'the-great-workforce-reset',
      title: 'The Great Workforce Reset: What 2026 Taught Us and What 2027 Will Demand',
      type: 'Webinar', mode: 'Online',
      start: '2026-12-11T12:00:00+05:30', end: '2026-12-11T13:00:00+05:30',
      image: '2026/12/event_1-1-1.webp',
      link: 'https://www.multirecruit.com/the-great-workforce-reset-what-2026-taught-us-and-what-2027-will-demand/'
    },
    {
      id: 'the-house-of-chro-summit-awards',
      title: 'The House of CHRO Summit & Awards',
      type: 'Summit', mode: 'In-Person',
      start: '2026-12-10T00:00:00+05:30', end: '2026-12-10T23:59:00+05:30', allDay: true,
      venue: 'The Chancery Pavilion, Bengaluru',
      image: '2026/12/banner_.webp', alt: 'Participants gathered on stage at The House of CHRO Summit & Awards',
      summary: 'Initiated by The Forum House, the summit brought together CHROs and business leaders to discuss the evolving role of HR, guided by the theme “Belong. Express. Co-Create.” Multi Recruit took part, and Vachi HR was an Exhibit Partner.',
      topics: ['Workplace culture', 'Talent retention', 'Artificial intelligence', 'Organisational redesign'],
      more: 'https://www.multirecruit.com/events/the-house-of-chro-summit-awards/'
    },
    {
      id: 'beyond-headcount',
      title: 'Beyond Headcount: Build. Buy. Borrow. The New GCC Talent Equation',
      type: 'Webinar', mode: 'Online',
      start: '2026-10-09T00:00:00+05:30', end: '2026-10-09T23:59:00+05:30', allDay: true,
      image: '2026/10/banner_1.webp',
      link: 'https://www.multirecruit.com/events/beyond-headcount-build-buy-borrow-the-new-gcc-talent-equation/'
    }
  ]
};
