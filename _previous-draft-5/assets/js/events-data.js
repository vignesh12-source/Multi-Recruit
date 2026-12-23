/* All event content lives here. See README.md.
   Events move from "Upcoming" to "Past" by themselves once `end` has passed.
   type:  Summit, Webinar, Roundtable Discussion, Networking, Conference, Forum, Conclave, Workshop
   mode:  "In-Person" (shown as Offline Event), "Online" or "Hybrid"
   venue: shown for In-Person and Hybrid;  platform: shown for Online and Hybrid
   poster: true shows the banner image uncropped; use it for artwork that contains text
   about: paragraphs for "About the Event";  topics: its bullet points
   purpose, audience: optional; one paragraph each under "About the Event"
   highlights: optional; "Key highlights" as { title, text }, best in fours
   speakers: any number of { name, designation, company, photo, bio }. photo and bio are optional; use square photos
             bio is the short area of expertise shown next to the microphone
   speakersIntro: optional line under "Meet the Speakers"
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
        'Tech hiring is changing quickly. AI is now part of how candidates are found and assessed, skills are starting to matter more than job titles, and Global Capability Centres are competing for the same specialists as product companies and startups.',
        'The Future of Tech Hiring Summit brings together the people who plan, run and support tech hiring for a full day of open conversation. Speakers and participants will compare what is working in their organisations, what is not, and what they plan to change next.'
      ],
      purpose: 'To give hiring leaders a clear view of where tech recruitment is heading, and practical ideas they can use in their next hiring plan.',
      audience: 'CHROs, HR and talent acquisition leaders, GCC heads, and technology leaders who build and manage teams.',
      highlights: [
        { title: 'Leadership perspectives', text: 'Hear how HR and technology leaders are rethinking the way they build tech teams.' },
        { title: 'AI in practice', text: 'See where AI helps in sourcing and screening, and where human judgement still matters.' },
        { title: 'Skills over titles', text: 'Explore ways to assess what candidates can do, not only where they have worked.' },
        { title: 'Peer networking', text: 'Meet others who are solving the same hiring challenges and exchange ideas in person.' }
      ],
      speakersIntro: 'Leaders from talent acquisition, HR and technology share how they find, assess and keep tech talent.',
      topics: ['AI in sourcing and screening', 'Skills-based hiring', 'Talent for Global Capability Centres'],
      speakers: [
        { name: 'Speaker Name', designation: 'Designation', company: 'Company Name', bio: 'Area of expertise' },
        { name: 'Speaker Name', designation: 'Designation', company: 'Company Name', bio: 'Area of expertise' },
        { name: 'Speaker Name', designation: 'Designation', company: 'Company Name', bio: 'Area of expertise' }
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
        'A CV shows where someone has worked. It says much less about what they can do today or how quickly they can learn. When roles change faster than job descriptions, relying on the CV alone means good candidates are missed.',
        'This one-hour online session looks at how to bring skills into every stage of hiring, from writing the role to the final interview. It covers how to recognise potential, adaptability and experience that transfers from one field to another, with time for your questions at the end.'
      ],
      purpose: 'To help hiring teams make skills part of every interview, so that decisions are fairer and rest on evidence.',
      audience: 'Recruiters, talent acquisition managers, HR business partners, and hiring managers who interview candidates.',
      highlights: [
        { title: 'Beyond the CV', text: 'Learn which signals of potential and adaptability to look for, and how to spot them.' },
        { title: 'Better interviews', text: 'Find ways to make interviews shorter, fairer and more consistent.' },
        { title: 'Transferable experience', text: 'Recognise strong candidates who come from a different industry or role.' },
        { title: 'Live Q&A', text: 'Bring a hiring question from your own team and put it to the speaker.' }
      ],
      speakersIntro: 'Get a practitioner’s view on assessing skills, potential and adaptability.',
      topics: ['What to assess beyond experience', 'Fairer, shorter interviews', 'Open Q&A'],
      speakers: [
        { name: 'Speaker Name', designation: 'Designation', company: 'Company Name', bio: 'Area of expertise' }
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
        'Global Capability Centres in India are taking on more strategic work, and that changes the talent they need. Leaders have to decide which skills to develop in-house, which to hire for, and when to bring in outside expertise for a time.',
        'This roundtable keeps the group small so that every leader can take part. There are no long presentations. The conversation is guided by the topics that matter most to people who are building and scaling centres today.'
      ],
      purpose: 'To create an open exchange, among peers, on the talent decisions capability centres face as they grow.',
      audience: 'GCC heads, HR and talent acquisition leaders, and business leaders who are setting up or scaling a centre in India.',
      highlights: [
        { title: 'Small-group format', text: 'A limited group, so that everyone has time to speak and to be heard.' },
        { title: 'Build, buy or borrow', text: 'Compare how other centres choose between upskilling, hiring and flexible talent.' },
        { title: 'Retention of critical skills', text: 'Discuss what keeps specialists engaged as a centre grows.' },
        { title: 'Peer connections', text: 'Get to know leaders who are working through similar decisions.' }
      ],
      speakersIntro: 'Leaders with experience of building and scaling capability centres guide the discussion.',
      topics: ['When to build, buy or borrow talent', 'Retaining critical skills', 'Sharing what works with peers'],
      speakers: [
        { name: 'Speaker Name', designation: 'Designation', company: 'Company Name', bio: 'Area of expertise' },
        { name: 'Speaker Name', designation: 'Designation', company: 'Company Name', bio: 'Area of expertise' }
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
      about: [
        'Initiated by The Forum House, The House of CHRO Summit & Awards brought together CHROs and business leaders for a day of conversation, guided by the theme “Belong. Express. Co-Create.” It gave leaders a platform to exchange ideas and discuss the evolving role of HR.',
        'Leaders from diverse industries shared experiences, challenged established views and explored new approaches to people management. Multi Recruit took part in the summit, and Vachi HR was an Exhibit Partner.'
      ],
      purpose: 'To explore how businesses can adapt their people practices to meet emerging workplace needs, and to encourage collaboration among HR leaders.',
      highlights: [
        { title: 'Workplace of tomorrow', text: 'How HR leaders shape workplace experience and organisational direction.' },
        { title: 'Culture and retention', text: 'Perspectives on workplace culture and keeping talent.' },
        { title: 'AI and redesign', text: 'The influence of artificial intelligence and organisational redesign on HR.' },
        { title: 'Professional connections', text: 'Open conversations between leaders from many industries.' }
      ],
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
      about: [
        'As Global Capability Centres (GCCs) take on more strategic roles, organisations need to rethink how they attract, develop and manage talent. Teams have to adapt to changing business priorities, emerging technologies and new skill requirements.',
        'Multi Recruit hosted this webinar to explore the Build, Buy and Borrow approach to talent acquisition. The panel discussed how organisations can combine internal talent development, specialised recruitment and flexible workforce models to meet their evolving requirements.'
      ],
      purpose: 'To show that GCC hiring is not a choice between building, buying or borrowing talent, but a question of when and how to use each one.',
      highlights: [
        { title: 'Build', text: 'Finding skill gaps and developing people through upskilling and internal mobility.' },
        { title: 'Buy', text: 'Using skills-based hiring to reach niche expertise and leadership capabilities.' },
        { title: 'Borrow', text: 'Bringing in external expertise for specific projects and short-term needs.' },
        { title: 'AI in GCC recruitment', text: 'Improving efficiency and supporting better-informed hiring decisions.' }
      ],
      speakersIntro: 'The webinar brought together leaders from HR business partnering, talent acquisition and talent management to discuss the new GCC talent equation.',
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
