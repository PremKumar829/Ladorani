import { Pause, Play } from 'lucide-react';

interface NavbarProps {
  isPlaying: boolean;
  onToggleMusic: () => void;
}

export function Navbar({ isPlaying, onToggleMusic }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E6DACB] bg-[#FAF6F0]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          className="font-editorial text-2xl font-semibold tracking-tight text-[#2A1218] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C81E4A]"
        >
          Sargam
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#6E565C]"
        >
          <a
            href="#top"
            className="hover:text-[#2A1218] transition-colors whitespace-nowrap shrink-0"
          >
            Moments
          </a>
          <a
            href="#letter"
            className="hover:text-[#2A1218] transition-colors whitespace-nowrap shrink-0"
          >
            Letter
          </a>
          <a
            href="#surprises"
            className="hover:text-[#2A1218] transition-colors whitespace-nowrap shrink-0"
          >
            Surprises
          </a>
          <a
            href="#gallery"
            className="hover:text-[#2A1218] transition-colors whitespace-nowrap shrink-0"
          >
            Album
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleMusic}
            className="inline-flex items-center gap-2 rounded-lg bg-[#C81E4A] px-4 py-2 text-xs font-medium text-white transition-all duration-150 hover:bg-[#A6173C] active:scale-[0.98] whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E4A]"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" />
                <span>Pause Song</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Play Song</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
