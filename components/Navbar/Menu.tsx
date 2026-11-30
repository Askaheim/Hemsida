'use client'

import Button from '@/components/Button/Button'
import { MenuContext } from '@/context/MenuProvider'
import useEventListener from '@/hooks/useEventListener'
import pageLinks from '@/lib/pageLinks'
import { cn, isBrowser } from '@/utils/utils'
import Image from 'next/image'
import Link from 'next/link'
import { useContext, useState } from 'react'
import Typography from '../Typography/Typography'

const Menu = ({ withBg = true, variant = 'light' }) => {
  const context = useContext(MenuContext)
  if (!context) {
    throw new Error('Menu must be used within a MenuContextProvider')
  }

  const { showMenu, toggle, navbarData } = context
  const [isNavDown, setIsNavDown] = useState(true)
  const [scrollPos, setScrollPos] = useState(0)
  const [openDesktopDropdown, setOpenDesktopDropdown] = useState<string | null>(null)

  const isNavBellow = () => {
    if (!isBrowser()) return false

    return isNavDown && scrollPos > window.innerHeight / 3
  }
  const handleKeyDown = (ev: KeyboardEvent) => {
    if (ev.key === 'Escape' && showMenu) {
      ev.preventDefault()
      toggle(false)
    }
  }

  const handleScroll = () => {
    const { scrollY } = window
    const isScrollingDown = scrollY > scrollPos
    const isScrollingUp = scrollY < scrollPos
    const isPastThreshold = Math.abs(scrollY - scrollPos) > 5
    const isPastScreenThird = scrollPos > window.innerHeight / 3 - 50

    if (isNavDown && isPastScreenThird && isScrollingDown && isPastThreshold) {
      setIsNavDown(false)
      if (showMenu) toggle(false)
    }

    if (isScrollingUp && isPastThreshold && !isNavDown) {
      setIsNavDown(true)
    }

    setScrollPos(scrollY)
  }

  const handleToggle = () => {
    if (!isNavDown) return
    toggle(!showMenu)
  }

  useEventListener<KeyboardEvent>({
    event: 'keydown',
    callback: handleKeyDown,
  })

  useEventListener({
    event: 'scroll',
    callback: handleScroll,
  })
  return (
    <>
      <nav
        className={cn(
          'fixed inset-0 z-30 flex h-20 items-center justify-between overflow-y-visible bg-transparent px-4 text-white transition-all duration-300 select-none md:px-6 xl:px-6',
          { 'opacity-0': !isNavDown },
          { 'bg-primary-100 shadow-lg': withBg || isNavBellow() },
          { 'bg-primaryBgDark': variant === 'dark' },
        )}
      >
        <Link href={'/'} className="hover:bg-primary-accent hover:rounded-lg hover:p-1 transition-all duration-300 hover:ring-1 hover:ring-primary-accent">
          {variant === 'dark' ? (
            <Image
              src={navbarData.logoDark}
              alt='corporate logo'
              width={65 / 1.1}
              height={36 / 1.1}
              className='max-w-25 md:max-w-none'
              loading='eager'
            />
          ) : (
            <Image
              src={navbarData.logo}
              alt='corporate logo'
              width={65 / 1.1}
              height={36 / 1.1}
              className='max-w-25 md:max-w-none'
              loading='eager'
            />
          )}
        </Link>
        <div className='hidden xl:flex xl:items-center xl:justify-center xl:gap-5 xl:py-5 xl:pr-5'>
          {pageLinks.map((link) => {
            const hasChildren = Boolean(link.children?.length)

            if (!hasChildren && link.path) {
              return (
                <Link key={link.title} href={link.path}>
                  <Typography
                    variant='p'
                    className={cn(
                      'group font-advisor text-text-primary-light relative text-2xl font-normal transition-colors duration-300 hover:text-slate-900',
                      { 'text-text-primary-dark': variant === 'dark' },
                    )}
                  >
                    {link.title}
                    <span className='bg-primary-accent absolute inset-x-0 -bottom-px h-0.5 opacity-0 transition group-hover:opacity-100' />
                  </Typography>
                </Link>
              )
            }

            const isOpen = openDesktopDropdown === link.title

            return (
              <div
                key={link.title}
                className='relative'
                onMouseEnter={() => setOpenDesktopDropdown(link.title)}
                onMouseLeave={() => setOpenDesktopDropdown(null)}
              >
                <button
                  type='button'
                  aria-expanded={isOpen}
                  onClick={() => setOpenDesktopDropdown(isOpen ? null : link.title)}
                  className={cn(
                    'group font-advisor text-text-primary-light relative flex items-center gap-1.5 text-2xl font-normal transition-colors duration-300 hover:text-slate-900',
                    { 'text-text-primary-dark': variant === 'dark' },
                  )}
                >
                  <span>{link.title}</span>
                  <span
                    className={cn(
                      'text-sm transition-transform duration-200',
                      { 'rotate-180': isOpen },
                    )}
                  >
                    ▾
                  </span>
                  <span className='bg-primary-accent absolute inset-x-0 -bottom-px h-0.5 opacity-0 transition group-hover:opacity-100' />
                </button>

                {isOpen && link.children && (
                  <div className='absolute top-full left-0 z-40 pt-2'>
                    <div
                      className={cn(
                        'bg-primary-100 border-primary-400/15 min-w-56 rounded-md border py-2 shadow-lg',
                        { 'bg-primaryBgDark': variant === 'dark' },
                      )}
                    >
                      {link.children.map((subLink) => (
                        <Link
                          key={subLink.path}
                          href={subLink.path}
                          onClick={() => setOpenDesktopDropdown(null)}
                          className='hover:bg-primary-400/10 block px-4 py-2 text-lg transition-colors'
                        >
                          <Typography
                            variant='p'
                            className={cn(
                              'font-advisor text-text-primary-light hover:text-primary-accent transition-colors',
                              { 'text-text-primary-dark': variant === 'dark' },
                            )}
                          >
                            {subLink.title}
                          </Typography>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </nav>
      {/* on mobile show hamburger menu */}
      <Button
        onClick={handleToggle}
        className={cn(
          'hover:bg-primary-accent fixed top-10 right-6 z-50 flex h-10 w-10 -translate-y-1/2 flex-col items-center justify-center gap-1 p-0 transition-opacity duration-300 xl:right-16 xl:hidden',
          { 'bg-transparent hover:bg-transparent': !withBg && !isNavBellow() },
          { 'cursor-default opacity-0': !isNavDown },
        )}
        disabled={!isNavDown}
        variant={'primary'}
        aria-label='Open navigation menu'
      >
        <div className={cn('hamburger-line', { 'line-1': showMenu })} />
        <div className={cn('hamburger-line', { 'line-2': showMenu })} />
        <div className={cn('hamburger-line', { 'line-3': showMenu })} />
      </Button>
    </>
  )
}

export default Menu
