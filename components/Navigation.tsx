"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/lib/AuthContext";

export default function Navigation() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isLoggedIn, logout } = useAuth();

  const links = [
    { href: "/", label: "Domů" },
    { href: "/o-nas", label: "O nás" },
    { href: "/kontakt", label: "Kontakt" },
  ];

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex space-x-8">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="text-xl sm:text-2xl font-bold text-red-800">
                Vinotéka DIONYS
              </Link>
            </div>
            {/* Desktop menu */}
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    pathname === link.href
                      ? "border-red-800 text-gray-900"
                      : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Auth buttons - Desktop */}
          <div className="hidden sm:flex sm:items-center sm:space-x-4">
            {!isLoggedIn ? (
              <>
                <Link
                  href="/prihlaseni"
                  className="text-gray-700 hover:text-red-800 font-medium transition-colors"
                >
                  Přihlásit se
                </Link>
                <Link
                  href="/registrace"
                  className="bg-red-800 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-900 transition-colors"
                >
                  Registrace
                </Link>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">Ahoj, {user?.name}!</span>
                <button
                  onClick={handleLogout}
                  className="text-gray-700 hover:text-red-800 font-medium transition-colors"
                >
                  Odhlásit se
                </button>
              </div>
            )}
          </div>

          {/* Hamburger button */}
          <div className="flex items-center sm:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-red-800 hover:text-red-900 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-red-800"
              aria-expanded="false"
            >
              <span className="sr-only">Otevřít hlavní menu</span>
              {!isMenuOpen ? (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="sm:hidden">
          <div className="pt-2 pb-3 space-y-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${
                  pathname === link.href
                    ? "border-red-800 text-red-800 bg-red-50"
                    : "border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth buttons - Mobile */}
          <div className="pt-4 pb-3 border-t border-gray-200">
            {!isLoggedIn ? (
              <div className="space-y-2 px-3">
                <Link
                  href="/prihlaseni"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-center px-4 py-2 border border-red-800 rounded-lg font-medium text-red-800 hover:bg-red-50 transition-colors"
                >
                  Přihlásit se
                </Link>
                <Link
                  href="/registrace"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-center px-4 py-2 bg-red-800 rounded-lg font-medium text-white hover:bg-red-900 transition-colors"
                >
                  Registrace
                </Link>
              </div>
            ) : (
              <div className="px-3 space-y-2">
                <div className="px-4 py-2 text-gray-700 font-medium">
                  Ahoj, {user?.name}!
                </div>
                <button
                  onClick={handleLogout}
                  className="block w-full text-center px-4 py-2 border border-red-800 rounded-lg font-medium text-red-800 hover:bg-red-50 transition-colors"
                >
                  Odhlásit se
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
