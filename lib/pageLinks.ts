/* export type PageLinkProps = {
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
 */


export type PageSubLink = {
  title: string
  path: string
}

export type PageLinkItem = {
  title: string
  path?: string
  children?: PageSubLink[]
}

const pageLinks: PageLinkItem[] = [
  {
    title: 'Hem',
    path: '/',
  },
  {
    title: 'Tjänster',
    children: [
      {
        title: 'Murstock & Skorstenar',
        path: '/chimneys',
      },
      {
        title: 'Kakelugnar',
        path: '/ovens',
      },
      {
        title: 'Övriga Tjänster',
        path: '/features',
      },
    ],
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