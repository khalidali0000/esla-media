export interface Testimonial {
  id: number
  name: string
  position: string
  company: string
  review: string
  avatar: string
  rating: number
}

export const testimonialsData: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    position: '',
    company: 'Bright Solutions',
    review:
      'Our social media engagement increased dramatically within just a few months. Their creative campaigns delivered outstanding results and helped us reach a much wider audience.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael Anderson',
    position: '',
    company: 'Nova Tech',
    review:
      'The team managed our advertising campaigns professionally and significantly improved our lead generation. Communication was excellent throughout the project.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily Carter',
    position: '',
    company: 'Bloom Studio',
    review:
      'They completely transformed our online presence. From branding to digital marketing, every detail was handled with professionalism and creativity.',
    avatar: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=300&q=80',
    rating: 5,
  },
  {
    id: 4,
    name: 'Mohamed khalid',
    position: '',
    company: 'Prime Digital',
    review:
      "Professional, creative, and always responsive. They understood our vision from day one and delivered a digital experience that perfectly represents our brand.",
    avatar: '/images/avatars/profile.jpg',
    rating: 5,
  },
  {
    id: 5,
    name: 'Daniel Brown',
    position: '',
    company: 'Next Horizon',
    review:
      "From SEO to social media management, every campaign was data-driven and focused on real business growth. We couldn't be happier with the results.",
    avatar: '/images/avatars/profile2.png',
    rating: 5,
  },
]
