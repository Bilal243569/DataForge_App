'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: '/#capabilities', label: 'Capabilities' },
    { href: '/#services', label: 'Services' },
    { href: '/#how-it-works', label: 'How It Works' },
  ];

  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          <Link href="/" className="navbar-logo">
            <div className="logo-icon">D</div>
            <span>DataForge<span className="text-accent">.</span>AI</span>
          </Link>

          <ul className="navbar-links">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <Link href="/login" className="btn btn-ghost">Sign In</Link>
            <Link href="/login" className="btn btn-primary">Get Started</Link>
            <button
              className="hamburger"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="/login"
          className="btn btn-ghost"
          onClick={() => setMobileOpen(false)}
          style={{ marginTop: '16px', width: '100%', justifyContent: 'center' }}
        >
          Sign In
        </Link>
        <Link
          href="/login"
          className="btn btn-primary"
          onClick={() => setMobileOpen(false)}
          style={{ width: '100%', justifyContent: 'center' }}
        >
          Get Started
        </Link>
      </div>
    </>
  );
}
