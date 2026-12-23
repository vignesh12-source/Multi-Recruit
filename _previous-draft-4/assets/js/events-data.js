/* All event content lives here. See README.md.
   Events move from "Upcoming" to "Past" by themselves once `end` has passed.
   type:  Summit, Webinar, Roundtable Discussion, Networking, Conference, Forum, Conclave, Workshop
   mode:  "In-Person" (shown as Offline Event), "Online" or "Hybrid"
   venue: shown for In-Person and Hybrid;  platform: shown for Online and Hybrid
   poster: true shows the banner image uncropped; use it for artwork that contains text
   about: paragraphs for "About the Event";  topics: its bullet points
   speakers: any number of { name, designation, company, photo, bio }. photo and bio are optional; use square photos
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
      type: 'Summit', mode: 'In-Person',
      start: '2027-02-19T10:00:00+05:30', end: '2027-02-19T17:00:00+05:30',
      venue: 'Bengaluru, venue to be announced',
      image: '2026/12/workplace.webp', alt: 'A presenter at a screen leading a session with colleagues around a table',
      summary: 'A day for HR, talent acquisition and technology leaders on how India finds, assesses and keeps tech talent.',
      about: [
        'The summit brings together the people who plan, run and support tech hiring to compare what is working in their organisations.',
        'The objective is for every participant to leave with practical ideas they can use in their next hiring plan.'
      ],
      topics: ['AI in sourcing and screening', 'Skills-based hiring', 'Talent for Global Capability Centres'],
      speakers: [
        { name: 'Speaker Name', designation: 'Designation', company: 'Company Name', bio: 'Short professional introduction.' },
        { name: 'Speaker Name', designation: 'Designation', company: 'Company Name', bio: 'Short professional introduction.' },
        { name: 'Speaker Name', designation: 'Designation', company: 'Company Name', bio: 'Short professional introduction.' }
      ]
    },
    {
      id: 'skills-first-hiring-webinar', sample: true,
      title: 'Skills-First Hiring: Looking Beyond the CV',
      type: 'Webinar', mode: 'Online',
      start: '2027-03-12T12:00:00+05:30', end: '2027-03-12T13:00:00+05:30',
      platform: 'Online platform to be announced',
      image: '2026/12/1-7.webp', alt: 'Three interviewers with a laptop speaking to a candidate across a table',
      summary: 'A one-hour online session on assessing potential, adaptability and transferable experience.',
      about: [
        'A CV shows where someone has worked. This session looks at how to assess what they can do and how quickly they can learn.',
        'The objective is to help hiring teams make skills part of every interview.'
      ],
      topics: ['What to assess beyond experience', 'Fairer, shorter interviews', 'Open Q&A'],
      speakers: [
        { name: 'Speaker Name', designation: 'Designation', company: 'Company Name', bio: 'Short professional introduction.' }
      ]
    },
    {
      id: 'gcc-talent-leaders-roundtable', sample: true,
      title: 'GCC Talent Leaders Roundtable',
      type: 'Roundtable Discussion', mode: 'In-Person',
      start: '2027-04-16T16:00:00+05:30', end: '2027-04-16T18:30:00+05:30',
      venue: 'Bengaluru, venue to be announced',
      image: '2026/11/banner_12.webp', alt: 'Talent leaders around a conference table at a Multi Recruit roundtable',
      summary: 'A small-group discussion for leaders who are building and scaling capability centres in India.',
      about: [
        'The roundtable keeps the group small so that every leader can take part in the conversation.',
        'The objective is an open exchange on the talent decisions capability centres face as they grow.'
      ],
      topics: ['When to build, buy or borrow talent', 'Retaining critical skills', 'Sharing what works with peers'],
      speakers: [
        { name: 'Speaker Name', designation: 'Designation', company: 'Company Name', bio: 'Short professional introduction.' },
        { name: 'Speaker Name', designation: 'Designation', company: 'Company Name', bio: 'Short professional introduction.' }
      ]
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
      image: '2026/10/banner_1.webp', poster: true, alt: 'GCC talent is changing. Build, buy, borrow: the new GCC talent equation',
      platform: 'Webinar',
      summary: 'A webinar on the Build, Buy and Borrow approach to talent acquisition for Global Capability Centres.',
      about: ['Multi Recruit hosted this webinar to explore the Build, Buy, and Borrow approach to talent acquisition, bringing attention to how organisations can combine internal talent development, specialised recruitment, and dynamic workforce models to meet their evolving requirements.'],
      topics: ['GCC workforce planning through upskilling', 'Skills-based hiring for GCCs', 'Flexible workforce models', 'AI, skills and the future of the GCC workforce'],
      speakers: [
        { name: 'Sneha Jaiswal', designation: 'Director HRBP, APAC', company: 'Barracuda Networks', photo: '2026/10/Sneha_Jaiswal__e6f618aa0e.webp', bio: 'HR business partnering and regional human resource leadership' },
        { name: 'Mir Nayazuddin', designation: 'Head of Talent Acquisition and Talent Management', company: 'Voya India', photo: '2026/10/nayazuddin-profile-picture__77199d6ca3.webp', bio: 'Talent acquisition and talent management' },
        { name: 'Karishma Sinha', designation: 'Talent Acquisition Lead – IT COE, India', company: 'Thermo Fisher Scientific', photo: '2026/10/karishma-sinha-6317094-profile-picture__4e5c6aa51f.webp', bio: 'Talent acquisition for IT Centres of Excellence' },
        { name: 'Neha Mishra', designation: 'Business Leader (Moderator)', photo: '2026/10/neha-mishra-308b68126-profile-picture__39be7b66cc.webp' }
      ],
      more: 'https://www.multirecruit.com/events/beyond-headcount-build-buy-borrow-the-new-gcc-talent-equation/',
      link: 'https://www.multirecruit.com/events/beyond-headcount-build-buy-borrow-the-new-gcc-talent-equation/'
    }
  ]
};
