import { useState, useRef } from 'react';
import { Menu, X } from 'lucide-react';

import { EditorPanel } from './editor/EditorPanel';
import { NavigationPanel } from './navigation/NavigationPanel';

export function AppLayout() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(320); // Default width in pixels
  const isResizingRef = useRef(false);

  const openMobileNav = () => {
    setMobileNavOpen(true);
  };

  const closeMobileNav = () => {
    setMobileNavOpen(false);
  };

  const handleMouseDown = () => {
    isResizingRef.current = true;
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isResizingRef.current) return;
    const newWidth = Math.max(300, Math.min(600, e.clientX)); // Min 200px, max 600px
    setSidebarWidth(newWidth);
  };

  const handleMouseUp = () => {
    isResizingRef.current = false;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  };

  return (
    <div className="relative flex h-screen flex-col bg-slate-950 text-slate-100">
      <button
        type="button"
        onClick={openMobileNav}
        className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-800 bg-slate-900/90 text-slate-300 shadow transition hover:bg-slate-800 md:hidden"
        aria-label="Open navigation"
      >
        <Menu className="h-4 w-4" />
      </button>
      <div className="relative flex flex-1 overflow-hidden">
        <NavigationPanel className="hidden md:flex" width={sidebarWidth} />
        <div
          className="hidden md:block absolute top-0 bottom-0 w-1 bg-slate-800 cursor-col-resize hover:bg-slate-600 transition-colors z-10"
          style={{ left: `${sidebarWidth}px` }}
          onMouseDown={handleMouseDown}
        />
        <EditorPanel />
        {mobileNavOpen ? (
          <div className="fixed inset-0 z-50 flex md:hidden">
            <button
              type="button"
              className="absolute inset-0 bg-slate-950/70"
              onClick={closeMobileNav}
              aria-label="Close navigation overlay"
            />
            <NavigationPanel
              className="relative h-full w-72 max-w-[85vw] border-r border-slate-800 bg-slate-950 shadow-2xl"
              onClose={closeMobileNav}
            />
            <button
              type="button"
              onClick={closeMobileNav}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-900/90 text-slate-200 shadow"
              aria-label="Close navigation"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}