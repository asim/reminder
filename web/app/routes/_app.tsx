import { QuranSettingsProvider } from '~/components/quran/reading-settings';
import { Bookmark, Download, Search } from 'lucide-react';
import { NavLink, Outlet } from 'react-router';
import { usePwaInstall } from '~/hooks/use-pwa-install';
import { cn } from '~/utils/classname';

export default function AppLayout() {
  const { canInstall, install } = usePwaInstall();

  const buttonClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'bg-white transition-colors hover:opacity-100 flex items-center gap-1 text-black px-2 py-0.5 rounded-md text-xs',
      isActive
        ? 'bg-white opacity-100 text-black'
        : 'bg-black text-white hover:bg-white hover:text-black'
    );

  return (
    <QuranSettingsProvider><div className='flex flex-col h-dvh overflow-hidden'>
      <a href='#main-content' className='skip-link' onClick={event => { event.preventDefault(); document.getElementById('main-content')?.focus(); }}>Skip to content</a>
      <nav aria-label='Main navigation' className='w-full text-sm py-2 px-2 bg-black text-white flex flex-row flex-wrap items-center gap-1 flex-shrink-0'>
        {/* Left-aligned reminder link with R logo */}
        <div className="inline-block order-1">
          <a aria-label="Reminder home" href="/" className="border border-gray-600 rounded px-2 py-1 hover:border-gray-400 transition-colors">
            &nbsp;R&nbsp;
          </a>
        </div>
        {/* Centered nav links */}
        <div className="flex-1 flex flex-row flex-wrap justify-center gap-1 order-2">
          <NavLink className={buttonClass} to='/home'>
            Home
          </NavLink>
          <NavLink className={buttonClass} to='/daily'>
            Daily
          </NavLink>
          <NavLink className={buttonClass} to='/quran'>
            Quran
          </NavLink>
          <NavLink className={buttonClass} to='/hadith'>
            Hadith
          </NavLink>
          <NavLink className={buttonClass} to='/names'>
            Names
          </NavLink>
        </div>
        {/* Right-aligned links */}
        <div className='hidden lg:flex items-center gap-2 order-3'>
          {canInstall && (
            <button
              aria-label="Install Reminder"
              onClick={install}
              className='bg-white text-black hover:opacity-80 flex items-center gap-1 px-2 py-0.5 rounded-md text-xs transition-colors'
            >
              <Download className='size-3' />
              Install
            </button>
          )}
          <NavLink className={buttonClass} to='/bookmarks'>
            <Bookmark className='size-3' />
            Bookmarks
          </NavLink>
          <NavLink className={buttonClass} to='/search'>
            <Search className='size-3' />
            Search
          </NavLink>
        </div>
        <div className='lg:hidden flex items-center gap-1 ml-auto order-4'>
          {canInstall && (
            <button
              aria-label="Install Reminder"
              onClick={install}
              className='bg-white text-black hover:opacity-80 flex items-center gap-1 px-2 py-0.5 rounded-md text-xs transition-colors'
            >
              <Download className='size-3' />
            </button>
          )}
          <NavLink aria-label='Bookmarks' to='/bookmarks' className={buttonClass}>
            <Bookmark className='size-3' />
          </NavLink>
          <NavLink to='/search' className={buttonClass}>
            <Search className='size-3' />
            Ask
          </NavLink>
        </div>
      </nav>
      <main id='main-content' tabIndex={-1} className='flex-1 min-h-0 overflow-y-auto'>
        <Outlet />
      </main>
    </div></QuranSettingsProvider>
  );
}
