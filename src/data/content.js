export const conferenceData = {
  meta: {
    title: "ICACSET_2K26",
    tagline: "Convergence of AI, Quantum & Ethics",
    dates: "March 25-27, 2026",
    location: "Hyderabad, India"
  },
  about: {
    excerpt: "ICACSET_2K26 is an international forum for researchers and practitioners to share advances in AI, Quantum Computing, Cyber-Physical Systems and Green Technology.",
    full: "ICACSET_2K26 brings together leading scientists, industry experts and policymakers to discuss emerging technologies, ethical implications and collaborative research opportunities. The conference features keynotes, tutorials, workshops and poster sessions."
  },
  committees: {
    conference_chairs: ["Prof. A. Kumar (Chair)", "Dr. L. Mehta (Co-chair)"],
    organizing_committee: ["Dr. S. Rao", "Ms. P. Singh", "Mr. R. Das"],
    tpc: ["Dr. N. Bose", "Dr. R. Patel"],
  },
  cfp: {
    tracks_ref: "/#tracks",
    authors_guidelines: "Authors should submit original manuscripts not exceeding 8 pages. Use provided Word or LaTeX templates.",
    templates: [
      { type: "Word", href: "#" },
      { type: "LaTeX", href: "#" }
    ],
    ethics: "All submissions are checked for plagiarism and must follow ethical guidelines."
  },
  submission: {
    portal: "#",
    instructions: "Use the submission portal to upload full papers. Ensure author details and affiliations are correct."
  },
  // [cite: 25-32]
  timeline: [
    { id: 1, label: "Paper Submission", date: "Dec 15, 2025", status: "passed" },
    { id: 2, label: "Acceptance Notification", date: "Feb 05, 2026", status: "active" },
    { id: 3, label: "Camera Ready", date: "Feb 25, 2026", status: "upcoming" },
    { id: 4, label: "Registration Closes", date: "Mar 10, 2026", status: "upcoming" }
  ],
  // [cite: 33-34]
  tracks: [
    { title: "AI & Neural Networks", code: "TRK_01", desc: "LLMs, Computer Vision, Generative AI" },
    { title: "Quantum Computing", code: "TRK_02", desc: "Cryptography, Qubit Stability, Hardware" },
    { title: "Cyber-Physical Systems", code: "TRK_03", desc: "IoT Security, Robotics, Smart Grids" },
    { title: "Green Technology", code: "TRK_04", desc: "Sustainable AI, E-Waste, Energy Efficiency" }
  ],
  // [cite: 45-50]
  pricing: [
    { type: "Student", price: "$150", perks: ["Access to Sessions", "Proceedings", "Lunch"] },
    { type: "Academic", price: "$250", perks: ["All Access", "Gala Dinner", "Certificate"] },
    { type: "Corporate", price: "$450", perks: ["VIP Seating", "Networking Booth", "Recordings"] }
  ],
  // [cite: 70-72]
  sponsors: [
    { name: "NVIDIA", color: "#76b900" },
    { name: "Google", color: "#4285f4" },
    { name: "IBM Quantum", color: "#006699" },
    { name: "OpenAI", color: "#10a37f" },
    { name: "Microsoft", color: "#f25022" }
  ]
  ,
  speakers: [
    { name: "Dr. Aris V.", title: "Keynote: Future of AI", affiliation: "University of Tech", bio: "Leading researcher in generative models." }
  ],
  schedule: [
    { day: "Day 1", date: "Mar 25, 2026", sessions: [{ time: "09:00", title: "Opening & Keynote" }, { time: "11:00", title: "Track Sessions" }] },
    { day: "Day 2", date: "Mar 26, 2026", sessions: [{ time: "09:00", title: "Workshops" }, { time: "14:00", title: "Panel Discussion" }] }
  ],
  venue: {
    name: "Hyderabad Convention Center",
    address: "Hyderabad, Telangana, India",
    map: "#"
  },
  downloads: [
    { name: "Brochure (PDF)", href: "#" },
    { name: "Certificate Template", href: "#" }
  ],
  faq: [
    { q: "How do I submit a paper?", a: "Use the Submission portal link above and follow the author checklist." },
    { q: "Can I get a refund?", a: "Refunds are handled case-by-case; see Registration policy." }
  ],
  contact: {
    email: "info@icacset.org",
    phone: "+91-40-0000-0000",
    address: "Hyderabad, India"
  }
  ,
  gallery: [
    { title: "Opening Ceremony", src: "https://via.placeholder.com/800x500?text=Opening+Ceremony" },
    { title: "Keynote Session", src: "https://via.placeholder.com/800x500?text=Keynote+Session" },
    { title: "Workshops", src: "https://via.placeholder.com/800x500?text=Workshops" }
  ]
};
