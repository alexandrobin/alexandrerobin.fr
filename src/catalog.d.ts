interface Entry {
  featured: boolean
  featuredOrder?: number
  shortTitle: string
  title: string; slug: string; collection: string; href: string; excerpt: string
  date: string; updated: string; topics: string[]; minutes: number
}
declare const __CATALOG__: Entry[]
