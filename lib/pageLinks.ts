export type PageLinkProps = {
  title: string
  path: string
}[]

const pageLinks: PageLinkProps = [
  {
    title: 'Hem',
    path: '/',
  },
  {
    title: 'Skorsten & Murstock',
    path: '/features',
  },
  {
    title: 'Kakelugnar',
    path: '/ovens',
  },
  {
    title: 'Övriga Tjänster',
    path: '/other',
  },
  {
    title: 'Om oss',
    path: '/about',
  },
  {
    title: 'Kontakt',
    path: '/contact',
  },
]

export default pageLinks
