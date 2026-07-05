export interface Course {
  id: number | string
  title: string
  cover: string
  description?: string
  rating?: number
  ratingCount?: number
  price?: number | string
  footerLabel?: string
  actionLabel?: string
  category?: string
}
