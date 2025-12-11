"use client";

import Image from "next/image";
import { useState } from "react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="header">
        <div className="header-inner">
       
          <div className="header-left">
            <Image
              src="/seda/logo-seda.png"
              alt="SEDA logo"
              width={96}
              height={32}
              className="logo-image"
              priority
            />
          </div>

         
          <div className="header-center">
           
            <div className="search-wrapper search-wrapper--desktop">
              <span className="search-icon">
                <Image
                  src="/seda/icon-search.png"
                  alt="ค้นหา"
                  width={14}
                  height={14}
                />
              </span>
              <input
                type="text"
                className="search-input"
                placeholder="ค้นหาที่นี่"
              />
            </div>

            <nav className="nav-desktop" aria-label="Main navigation">
              <button className="nav-link nav-link--active" type="button">
                News
              </button>
              <span className="nav-separator" aria-hidden="true">
                |
              </span>
              <button className="nav-link" type="button">
                Events
              </button>
            </nav>
          </div>

          
          <div className="header-right">
           
            <button
              type="button"
              className="icon-button search-compact-btn"
              aria-label="Search"
            >
              <Image
                src="/seda/icon-search-circle.png"
                alt="Search"
                width={22}
                height={22}
              />
            </button>

           
            <button
              type="button"
              className="icon-button icon-button--lang"
              aria-label="Thai language"
            >
              <Image
                src="/seda/icon-flag-th.png"
                alt="Thai"
                width={22}
                height={22}
              />
            </button>

           
            <button
              type="button"
              className="icon-button icon-button--avatar"
              aria-label="Profile"
            />

            
            <button
              type="button"
              className="icon-button icon-button--menu"
              aria-label="Open menu"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Image
                src="/seda/icon-menu-mobile.png"
                alt="Menu"
                width={18}
                height={18}
              />
            </button>
          </div>
        </div>
      </header>

    
      {isMobileMenuOpen && (
        <div
          className="mobile-menu-backdrop"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="mobile-menu"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-menu-header">
              <span className="mobile-menu-title">Menu</span>
              <button
                type="button"
                className="mobile-menu-close"
                aria-label="Close menu"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                ✕
              </button>
            </div>

            <nav className="nav-mobile" aria-label="Mobile navigation">
              <button
                type="button"
                className="nav-link nav-link--active"
              >
                News
              </button>
              <button type="button" className="nav-link">
                Events
              </button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
