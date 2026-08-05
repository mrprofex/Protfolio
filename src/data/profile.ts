export const profile = {
  name: 'Vivek Kumar Patar',
  shortName: 'Vivek',
  role: 'Full Stack Web Developer',
  tagline: 'Building real-world projects with clean code and modern design.',
  bio: [
    'I am a Computer Science Engineering student pursuing a Diploma in CSE, passionate about turning ideas into functional, beautiful web applications.',
    'I specialize in building responsive, user-friendly websites with a focus on clean architecture, performance, and modern UI/UX principles.',
    'My goal is to grow into a professional full stack developer — shipping real projects, learning continuously, and delivering value to clients and teams.',
  ],
  education: {
    degree: 'Diploma in Computer Science Engineering',
    
    status: 'Pursuing',
  },
  careerGoal:
    'Building real-world projects and becoming a professional full stack developer.',
  location: 'Jharkhand, India',
  email: 'vivekkumarpatar2007@gmail.com',
  phone: '+91 7970586436',
  birthday: 'July 11, 2007',
  availability: 'Open to opportunities',
  funFacts: [
    'I enjoy turning complex problems into simple, intuitive interfaces.',
    'Always experimenting with new frameworks and design trends.',
    'Believe great code and great design should work together.',
    'Motivated by building projects that solve real problems.',
  ],
  social: {
    github: 'https://github.com/mrprofex',
    linkedin: 'https://linkedin.com/in/vivek-kumar-patar-064953369',
    instagram: 'https://www.instagram.com/vivek.kr.patar?igsh=N3piODB1MGJybzQx',
    twitter: 'https://x.com/',
    whatsapp: 'https://wa.me/917970586436',
  },
  journey: [
    {
      year: '2024',
      title: 'Started CSE Diploma',
      description: 'Began formal education in Computer Science Engineering, exploring programming fundamentals.',
    },
    {
      year: '2024',
      title: 'Web Development Journey',
      description: 'Dived into HTML, CSS, JavaScript, and started building responsive websites and UI projects.',
    },
    {
      year: '2025',
      title: 'Full Stack Focus',
      description: 'Expanding into backend, databases, and modern frameworks to become a complete developer.',
    },
    {
      year: 'Present',
      title: 'Building Real Projects',
      description: 'Creating portfolio-worthy projects, seeking internships, and open to freelance opportunities.',
    },
  ],
} as const

export const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const
