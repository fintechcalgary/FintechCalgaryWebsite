"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect, useCallback, useMemo } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { usePathname } from "next/navigation";

function DesktopNavLink({ href, external, isActive, isScrolled, children }) {
  const className = `rounded-xl px-6 py-2.5 text-sm font-medium tracking-wide text-white hover:glass focus-visible:glass motion-safe:transition-transform motion-safe:hover:scale-105 motion-safe:active:scale-95 ${
    isActive
      ? isScrolled
        ? "bg-gray-700/50"
        : "bg-gray-700/30"
      : ""
  }`;

  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return <Link href={href} className={className}>{children}</Link>;
}

export default function PublicNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const navigationItems = useMemo(
    () => [
      ["About", "/about"],
      ["Insights", "/insights"],
      ["Events", "/events"],
      ["Community", "/community"],
      ["Executives", "/executives"],
      ["Partners", "/partners"],
      ["Contact", "/contact"],
      [
        "Ignite",
        "https://suuofc.campuslabs.ca/engage/organization/fintechcalgary",
      ],
    ],
    []
  );

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  useEffect(() => {
    let lastScrollY = 0;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;

          if (currentScrollY > 60 && lastScrollY <= 60) {
            setIsScrolled(true);
          } else if (currentScrollY < 50 && lastScrollY >= 50) {
            setIsScrolled(false);
          }

          lastScrollY = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navBarInner = (
    <>
      {isScrolled && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
        >
          <Link href="/" className="group mr-4 flex items-center">
            <motion.img
              src="/logo.svg"
              alt="FinTech Calgary"
              className="h-11 w-11 transition-all group-hover:brightness-110"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            />
          </Link>
        </motion.div>
      )}
      <div className="flex items-center space-x-4">
        {navigationItems.map(([title, path]) => (
          <DesktopNavLink
            key={path}
            href={path}
            external={path.startsWith("http")}
            isActive={!path.startsWith("http") && pathname === path}
            isScrolled={isScrolled}
          >
            {title}
          </DesktopNavLink>
        ))}
      </div>
    </>
  );

  return (
    <nav className="fixed top-0 z-50 mt-4 w-full transform-gpu transition-all duration-300">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="hidden h-24 items-center lg:flex">
          <motion.div
            className={`flex w-full ${isScrolled ? "justify-center" : "justify-between"}`}
            animate={{
              scale: isScrolled ? 0.95 : 1,
              x: isScrolled ? "0%" : "0%",
            }}
            layout
            transition={{
              duration: 0.3,
              ease: "easeOut",
              layout: {
                duration: 0.3,
                ease: "easeOut",
              },
            }}
          >
            {!isScrolled && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Link href="/" className="group flex items-center">
                  <motion.img
                    src="/logo.svg"
                    alt="FinTech Calgary"
                    className="h-11 w-11 transition-all group-hover:brightness-110"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  />
                </Link>
              </motion.div>
            )}

            <div className={`flex items-center gap-2 rounded-2xl px-3 py-2 ${isScrolled ? "glass glass-lens" : ""}`}>
              {navBarInner}
            </div>
          </motion.div>
        </div>

        <div className="flex h-20 items-center justify-between lg:hidden">
          <Link href="/">
            <motion.img
              src="/logo.svg"
              alt="FinTech Calgary"
              className="h-10 w-10"
              whileHover={{ scale: 1.05 }}
            />
          </Link>

          <motion.button
            type="button"
            onClick={toggleMenu}
            className="rounded-xl p-2.5 tracking-wide text-white transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </motion.button>
        </div>

        <motion.div
          initial={false}
          animate={{
            height: isMenuOpen ? "auto" : 0,
            opacity: isMenuOpen ? 1 : 0,
          }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
          className="overflow-hidden lg:hidden"
        >
          <div className="glass mb-4 space-y-1 rounded-2xl p-3 [--glass-opacity:0.94]">
            {navigationItems.map(([title, path]) => {
              const isExternal = path.startsWith("http");
              const isActive = !isExternal && pathname === path;
              const mobileClass = `rounded-xl px-4 py-3 tracking-wide text-white transition-colors ${
                isActive ? "bg-gray-700/50" : "hover:bg-gray-700/30"
              }`;
              const motionDiv = (
                <motion.div className={mobileClass} whileTap={{ scale: 0.98 }}>
                  {title}
                </motion.div>
              );
              if (isExternal) {
                return (
                  <a
                    key={path}
                    href={path}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                  >
                    {motionDiv}
                  </a>
                );
              }
              return (
                <Link key={path} href={path} onClick={closeMenu}>
                  {motionDiv}
                </Link>
              );
            })}
          </div>
        </motion.div>
      </div>
    </nav>
  );
}