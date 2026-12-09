// All the text on the site lives here, so you can change it without touching the components.
// Filled in from your resume. Search for TODO to find the bits still missing.

export const profile = {
  name: 'Abhinav Subramanian',
  tagline: 'Student · Developer',
  bio: [
    'Hello there! I\'m Abhinav.',
    'I\'m a Computer Science Engineering (IoT) student at Shiv Nadar University Chennai, graduating in 2027.',
    'At Easy Design Systems I\'ve interned twice: as an SDE intern, building a warehouse package tracking system on AWS that processes RTSP camera streams, and as an IoT intern, designing a smart home assistant that controls devices over MQTT using a locally run LLM.',
    'I\'m currently learning full stack and cloud technologies.',
  ],
}

// tech is optional: a short "built with" line shown on the card.
// link is optional: leave it as '' and the card just won't show a link.
export const projects = [
  {
    title: 'Device Dashboard',
    description: 'A dashboard for real-time and historical sensor data, streaming live device updates over WebSockets and MQTT, with charts and filters for trend analysis.',
    tech: 'Node.js, React, MongoDB, WebSockets, MQTT',
    link: 'https://github.com/AbhinavS8/device_dashboard',
  },
  {
    title: 'Sproutique - Pest Detection System',
    description: 'Autonomous soil monitoring and real-time alerts for low-connectivity rural areas: ESP8266 sensors feed a Raspberry Pi gateway, which predicts pest risk and sends data to the cloud over GSM.',
    tech: 'ESP8266, Raspberry Pi, Python, Flask, GSM',
    link: '', // TODO: add the repo link if there is one
  },
  {
    title: 'Vehicle Invoice Management System',
    description: 'A team web app for uploading and analysing vehicle service invoices, using the Gemini API to pull insights from invoices and reference manuals.',
    tech: 'Next.js, PostgreSQL, Prisma, Google Gemini',
    link: '', // TODO: add the repo link if there is one
  },
]

// Each group becomes a heading with a row of skill tags under it
export const skills = [
  { group: 'Languages', items: ['Python', 'C', 'C++', 'Java', 'SQL', 'HTML/CSS/JavaScript'] },
  { group: 'Frameworks', items: ['Flask', 'Node.js', 'Express', 'React', 'MongoDB', 'PostgreSQL'] },
  { group: 'Developer tools', items: ['Git', 'Docker', 'AWS', 'GCP'] },
]

export const contact = [
  { label: 'Email', text: 'abhinav.subr@gmail.com', href: 'mailto:abhinav.subr@gmail.com' },
  { label: 'GitHub', text: 'github.com/AbhinavS8', href: 'https://github.com/AbhinavS8' },
  { label: 'LinkedIn', text: 'linkedin.com/in/abhinav-subramanian', href: 'https://www.linkedin.com/in/abhinav-subramanian-602a1828b' },
]
