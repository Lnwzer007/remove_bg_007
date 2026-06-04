import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/_core/hooks/useAuth';
import { getLoginUrl } from '@/const';

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    setIsOpen(false);
  };

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
        aria-label="Toggle menu"
      >
        <div className="w-6 h-5 flex flex-col justify-between">
          <span
            className={`h-0.5 w-full bg-gray-800 transition-all ${
              isOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`h-0.5 w-full bg-gray-800 transition-all ${
              isOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`h-0.5 w-full bg-gray-800 transition-all ${
              isOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </div>
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          />

          {/* Menu Panel */}
          <div className="fixed top-16 right-0 left-0 bg-white border-b border-gray-200 z-50 md:hidden animate-in slide-in-from-top-2">
            <nav className="flex flex-col p-4 space-y-2">
              <a
                href="/"
                className="px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Home
              </a>
              <a
                href="/#about"
                className="px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                About
              </a>

              <div className="border-t border-gray-200 pt-2">
                {user ? (
                  <>
                    <div className="px-4 py-2 text-sm text-gray-600">
                      Signed in as {user.name || user.email}
                    </div>
                    <Button
                      onClick={handleLogout}
                      variant="outline"
                      className="w-full justify-start"
                    >
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <a href={getLoginUrl()}>
                    <Button className="w-full">Sign In</Button>
                  </a>
                )}
              </div>
            </nav>
          </div>
        </>
      )}
    </>
  );
}
