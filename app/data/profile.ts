export interface SocialLink {
  name: string
  url: string
  icon: string
}

export interface HighlightItem {
  title: string
  description: string
}

export interface UpdateItem {
  category: string
  title: string
  excerpt: string
  date: string
  href: string
}

export interface Profile {
  name: string
  title: string
  tagline: string
  bio: string[]
  headshot: string
  email: string
  location: string
  highlights: HighlightItem[]
  socialLinks: SocialLink[]
  latestUpdates: UpdateItem[]
}

export const profile: Profile = {
  name: 'Jane Doe',
  title: 'Postdoctoral Researcher',
  tagline: 'Focusing on Human-Computer Interaction and Semantic Web technologies.',
  headshot: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKMqgONlfLL10USnj9TLGFyZzAAHcbD_HolfeJhUQoIGJmfGKxe_x1uh-BTzc9Xz8gJCFz0F7aaZskWReeOrmDSOAUeLsyQGH3ldvg0qYSwb9AfrfmOfDQR-D_O9PJ2r17HwE18ZUcTuoQXThuPewEZc_788lnStTO74Yj32oAwgyF8kOLlY1tjShB8WSscUfGc7GTIqLJp26PiOr6_S7SXQCzmH3_9SoND-NG2gXpi66a90bgMa2-Wz3IRcEBqRtKiFdfNUk7lw',
  email: 'contact@example.com',
  location: 'San Francisco, CA',
  bio: [
    'I am a dedicated researcher and developer passionate about creating intuitive digital experiences. My work sits at the intersection of academic rigor and practical application, aiming to solve complex data visualization challenges for modern web platforms.',
    'Currently, I am investigating how semantic web structures can improve accessibility in decentralized data stores. My background spans across software engineering and cognitive science, providing me with a unique lens to approach user-centered design and systemic architecture.',
    'Outside of the lab, I enjoy contributing to open-source projects, writing about emerging tech trends on my blog, and hiking through the Pacific Northwest.',
  ],
  highlights: [
    {
      title: 'Education',
      description: 'Ph.D. in Computer Science\nStanford University',
    },
    {
      title: 'Interests',
      description: 'Knowledge Graphs, UI/UX, Distributed Systems',
    },
  ],
  socialLinks: [
    { name: 'Twitter', url: '#', icon: 'i-simple-icons-x' },
    { name: 'GitHub', url: '#', icon: 'i-simple-icons-github' },
    { name: 'LinkedIn', url: '#', icon: 'i-simple-icons-linkedin' },
  ],
  latestUpdates: [
    {
      category: 'Research',
      title: 'Published: "Navigating Data Voids in Neural Networks"',
      excerpt: 'Our latest paper exploring edge cases in large language models has been accepted to ICML 2024.',
      date: 'May 12, 2024',
      href: '#',
    },
    {
      category: 'Project',
      title: 'Released OpenSource v2.1 of GraphVis Library',
      excerpt: 'A major update focusing on performance optimizations for massive datasets using WebGL.',
      date: 'April 28, 2024',
      href: '#',
    },
    {
      category: 'Blog',
      title: 'The Future of Semantic CSS in 2025',
      excerpt: 'Reflecting on how container queries and new selectors are changing the way we structure web content.',
      date: 'March 15, 2024',
      href: '#',
    },
  ],
}
