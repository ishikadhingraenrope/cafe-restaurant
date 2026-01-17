"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`z-50 w-full transition-all duration-500
        ${
          scrolled
            ? "fixed top-0 bg-black/90 backdrop-blur-md shadow-lg"
            : "absolute top-0 bg-transparent border-b border-[#a3a3a34f]"
        }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Logo"
            width={120}
            height={120}
            priority
            className="w-40 h-auto"
          />
        </Link>

        {/* DESKTOP MENU */}
        <NavigationMenu className="hidden md:block">
          <NavigationMenuList className="flex gap-8 text-[13px] tracking-widest uppercase">
            <NavItem href="/" label="HOME" />
            <NavItem href="/about" label="ABOUT" />
            <NavItem href="/menu" label="MENU" />
            <NavItem href="/wine" label="WINE" />
            <NavItem href="/blog" label="BLOG" />
            <NavItem href="/contact" label="CONTACT" />
          </NavigationMenuList>
        </NavigationMenu>

        {/* HAMBURGER (MOBILE) */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500
          ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <div className="bg-black/95 backdrop-blur-md px-6 py-6 space-y-4">
          <MobileNavItem href="/" label="HOME" />
          <MobileNavItem href="/about" label="ABOUT" />
          <MobileNavItem href="/menu" label="MENU" />
          <MobileNavItem href="/wine" label="WINE" />
          <MobileNavItem href="/blog" label="BLOG" />
          <MobileNavItem href="/contact" label="CONTACT" />
        </div>
      </div>
    </header>
    
  );
}

/* Desktop Nav Item */
function NavItem({ href, label }: any) {
  return (
    <NavigationMenuItem>
      <Link
        href={href}
        className="text-white text-xl hover:text-[#bf9e5e] transition"
      >
        {label}
      </Link>
    </NavigationMenuItem>
  );
}

/* Mobile Nav Item */
function MobileNavItem({ href, label }: any) {
  return (
    <Link
      href={href}
      className="block text-white text-lg tracking-widest hover:text-[#bf9e5e] transition"
    >
      {label}
    </Link>
  );
}
