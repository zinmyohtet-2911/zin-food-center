
"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="header">

      {/* Mobile Menu Button */}
      <button
        type="button"
        className="menu-btn"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={toggleMenu}
      >
        <Image
          src="/icon.png"
          alt=""
          width={30}
          height={30}
          className="menu-icon"
        />
      </button>

      {/* Title & Subtitle */}
      <div className="header-text">
        <h1 className="header-title">
          Zin Food Center
        </h1>
        <p className="header-subtitle">
          By Zin Myo Htet
        </p>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav
          className="mobile-menu"
          id="mobile-navigation"
        >
          <Link href="/" className="mobile-menu-link" onClick={closeMenu}>
            ပင်မစာမျက်နှာ
          </Link>

          <Link href="/menu" className="mobile-menu-link" onClick={closeMenu}>
            Menu
          </Link>

          <Link href="/address/mandalay" className="mobile-menu-link" onClick={closeMenu}>
            မန္တလေးဆိုင်ခွဲ
          </Link>

          <Link href="/address/yangon" className="mobile-menu-link" onClick={closeMenu}>
            ရန်ကုန်ဆိုင်ခွဲ
          </Link>

          
        </nav>
      )}

    </header>
  );
}
