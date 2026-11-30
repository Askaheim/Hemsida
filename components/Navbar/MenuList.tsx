'use client'

import { MenuContext } from '@/context/MenuProvider'
import pageLinks from '@/lib/pageLinks'
import { cn } from '@/utils/utils'
import Link from 'next/link'
import { useContext, useEffect, useState } from 'react'
import Typography from '../Typography/Typography'

const MenuList = () => {
  const context = useContext(MenuContext)
  if (!context) {
    throw new Error('Menu must be used within a MenuContextProvider')
  }
  const { showBackdrop, showMenu, toggle } = context
  const [linkIndex, setLinkIndex] = useState<number | null>(null)
  const [expandedTitle, setExpandedTitle] = useState<string | null>(null)

  useEffect(() => {
    if (!showMenu) {
      setExpandedTitle(null)
    }
  }, [showMenu])

  const handleCloseMenu = () => {
    setExpandedTitle(null)
    toggle(false)
  }

  return (
    <>
      <div
        onClick={handleCloseMenu}
        className={cn(
          'fixed inset-0 z-40 h-screen w-screen translate-x-0 bg-black/40 opacity-0 backdrop-blur-sm transition-opacity duration-300',
          { 'opacity-100': showMenu },
          { 'translate-x-full': !showBackdrop },
        )}
      />
      <aside
        className={cn(
          'bg-primary-400 fixed top-0 left-full z-50 flex h-screen w-full max-w-[500px] scroll-pt-20 flex-col overflow-y-auto px-6 pt-20 pb-6 text-white transition-all duration-300 xl:p-16',
          { '-translate-x-full': showMenu },
        )}
      >
        {pageLinks.map((link, index) => {
          const hasChildren = Boolean(link.children?.length)
          const isExpanded = expandedTitle === link.title

          return (
            <div
              key={link.title}
              className={cn('transition-colors duration-300', {
                'text-white': index !== linkIndex && linkIndex !== null,
              })}
              onMouseEnter={() => setLinkIndex(index)}
              onMouseLeave={() => setLinkIndex(null)}
            >
              {hasChildren && link.children ? (
                <div className='py-1'>
                  <button
                    type='button'
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedTitle(isExpanded ? null : link.title)
                    }
                    className='hover:text-primary-accent flex w-full items-center justify-end gap-2 py-2 text-end text-xl font-medium uppercase transition-colors duration-300'
                  >
                    <span
                      className={cn(
                        'text-sm transition-transform duration-200',
                        { 'rotate-180': isExpanded },
                      )}
                    >
                      ▾
                    </span>
                    <Typography component='span' size='lg'>
                      {link.title}
                    </Typography>
                  </button>

                  {isExpanded && (
                    <div className='border-white/20 mr-1 mb-2 flex flex-col items-end gap-1 border-r pr-4'>
                      {link.children.map((subLink) => (
                        <Link
                          key={subLink.path}
                          href={subLink.path}
                          onClick={handleCloseMenu}
                          className='hover:text-primary-accent py-1.5 text-end text-base font-normal text-white/90 transition-colors duration-200'
                        >
                          {subLink.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                link.path && (
                  <Link href={link.path} onClick={handleCloseMenu}>
                    <Typography
                      className='hover:text-primary-accent py-2 text-end text-xl font-medium uppercase transition-colors duration-300'
                      size='lg'
                    >
                      {link.title}
                    </Typography>
                  </Link>
                )
              )}
            </div>
          )
        })}
      </aside>
    </>
  )
}

export default MenuList