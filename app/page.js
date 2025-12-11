"use client";

import Image from "next/image";
import { useState } from "react";


const heroPost = {
  id: 0,
  title: "ปิดเทอมนี้ SEDA จัดเต็ม กิจกรรมนอกหลักสูตรด้านความเป็นผู้ประกอบการ",
  date: "2024-12-01",
  views: "220 Views",
  image: "/seda/hero-main.png",
};

const mostViewerPosts = [
  {
    id: 1,
    image: "/seda/post-most-01.png",
    title:
      "ปิดเทอมนี้ เลือดกรุ๊ปบีก็ร่วมได้ มาเพิ่มสมรรถนะ ความรู้ให้กับตัวเอง ด้าน Entrepreneurship",
    date: "2024-12-01",
    views: "2K Views",
    category: "Education",
  },
  {
    id: 2,
    image: "/seda/post-most-02.png",
    title:
      "ปิดเทอมนี้ SEDA จัดเต็ม! กิจกรรมพัฒนาทักษะด้านผู้ประกอบการสำหรับนักศึกษา",
    date: "2024-12-01",
    views: "1.8K Views",
    category: "Education",
  },
];

const newestPosts = [
  {
    id: 3,
    image: "/seda/post-newest-01-v2.png",
    title:
      "ปิดเทอมนี้ SEDA จัดเต็ม กิจกรรมนอกหลักสูตรด้านความเป็นผู้ประกอบการ (Entrepreneurship)",
    date: "2024-12-01",
    views: "220 Views",
    category: "Education",
  },
  {
    id: 4,
    image: "/seda/post-newest-02-v2.png",
    title:
      "ปิดเทอมนี้ SEDA จัดเต็ม กิจกรรมนอกหลักสูตรด้านความเป็นผู้ประกอบการ สำหรับนักศึกษา มทส.",
    date: "2024-12-01",
    views: "220 Views",
    category: "Education",
  },
  {
    id: 5,
    image: "/seda/post-newest-03-v2.png",
    title:
      "ปิดเทอมนี้ SEDA จัดเต็ม กิจกรรม Innovation playground สำหรับว่าที่ผู้ประกอบการรุ่นใหม่",
    date: "2024-12-01",
    views: "220 Views",
    category: "Education",
  },
];



function Header({ onOpenMenu }) {
  return (
    <header className="header">
      <div className="header-inner">
      
        <div className="header-left">
          <a href="#" className="logo-link" aria-label="SEDA Home">
            <Image
              src="/seda/logo-seda.png"
              alt="SEDA"
              width={90}
              height={32}
              className="logo-image"
              priority
            />
          </a>

       
          <div className="search-wrapper">
            <span className="search-icon">
              <img src="/seda/icon-search.png" alt="ค้นหา" />
            </span>
            <input
              type="text"
              className="search-input"
              placeholder="ค้นหาที่นี่"
            />
          </div>

    
          <button
            className="search-compact-btn"
            type="button"
            aria-label="ค้นหา"
          >
            <img src="/seda/icon-search.png" alt="ค้นหา" />
          </button>
        </div>

 
        <div className="header-center">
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
            className="search-compact-btn-mobile"
            type="button"
            aria-label="ค้นหา"
          >
            <img src="/seda/icon-search.png" alt="ค้นหา" />
          </button>

       
          <button
            className="icon-button icon-button--lang"
            type="button"
            aria-label="เปลี่ยนภาษา"
          >
            <Image
              src="/seda/icon-flag-th.png"
              alt="TH"
              width={24}
              height={24}
            />
          </button>

       
          <button
            className="icon-button icon-button--avatar"
            type="button"
            aria-label="Profile"
          />

      
          <button
            className="icon-button icon-button--menu"
            type="button"
            aria-label="Open menu"
            onClick={onOpenMenu}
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
  );
}

function MobileMenu({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="mobile-menu-backdrop" onClick={onClose}>
      <div
        className="mobile-menu"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <div className="mobile-menu-header">
          <span className="mobile-menu-title">Menu</span>
          <button
            className="mobile-menu-close"
            aria-label="ปิดเมนู"
            type="button"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <nav className="nav-mobile">
          <button className="nav-link nav-link--active" type="button">
            News
          </button>
          <button className="nav-link" type="button">
            Events
          </button>
        </nav>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-card">
        <Image
          src={heroPost.image}
          alt={heroPost.title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 960px"
          className="hero-image"
        />

       
        <div className="hero-dots">
          <span className="hero-dot hero-dot--active" />
          <span className="hero-dot" />
          <span className="hero-dot" />
        </div>

    
        <div className="hero-footer">
          <div className="hero-footer-title">
            {heroPost.title.slice(0, 60)}...
          </div>
          <div className="hero-footer-meta">

            <span className="hero-meta-item">
              <span className="meta-icon-circle meta-icon-circle--hero">
                <Image
                  src="/seda/icon-date-gray.png"
                  alt="Date"
                  width={14}
                  height={14}
                />
              </span>
              {heroPost.date}
            </span>
            <span className="hero-meta-item">
              <span className="meta-icon-circle meta-icon-circle--hero">
                <span className="meta-icon">👁</span>
              </span>
              {heroPost.views}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function PostCard({ post, variant = "default" }) {
  const isMost = variant === "most";

  return (
    <article
      className={`post-card ${
        isMost ? "post-card--most" : "post-card--newest"
      }`}
    >
     
      <div className="post-card-image">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="post-image"
        />


        {isMost && (
          <div className="post-card-title-bar">
            <h3 className="post-card-title post-card-title--on-image">
              {post.title}
            </h3>
          </div>
        )}
      </div>

    
      <div className={`post-card-body ${isMost ? "post-card-body--most" : ""}`}>
        {!isMost && <h3 className="post-card-title">{post.title}</h3>}

      
        <p className="post-card-desc">
          ปิดเทอมนี้ SEDA จัดเต็ม!! กับกิจกรรมที่จะช่วยเพิ่มสมรรถนะ ติดปีกความรู้{" "}
          ด้านความเป็นผู้ประกอบการ (Entrepreneurship) สำหรับนักศึกษา มทส. สมรรถนะ
          ต่าง ๆ ...
        </p>
        <div className="post-card-meta">
    
          <span className="meta-item">
            <span className="meta-icon">
              <Image
                src="/seda/icon-date-gray.png"
                alt="Date"
                width={14}
                height={14}
              />
            </span>
            {post.date}
          </span>
          <span className="meta-item">
            <span className="meta-icon">👁</span>
            {post.views}
          </span>
        </div>
        <div className="post-card-tag">{post.category}</div>
      </div>
    </article>
  );
}

function PostCardList({ post }) {
  return (
    <article className="post-card post-card--list">
      <div className="post-card-image post-card-image--list">
        <Image
          src={post.image}
          alt={post.title}
          width={400}
          height={300}
          className="post-image"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
      <div className="post-card-body post-card-body--list">
        <h3 className="post-card-title">{post.title}</h3>

       
        <p className="post-card-desc">
          ปิดเทอมนี้ SEDA จัดเต็ม!! กับกิจกรรมที่จะช่วยเพิ่มสมรรถนะ ติดปีกความรู้{" "}
          ด้านความเป็นผู้ประกอบการ (Entrepreneurship) สำหรับนักศึกษา มทส. สมรรถนะ
          ต่าง ๆ ถูกออกแบบผ่านกระบวนเรียนรู้และลงมือทำ หากเข้าร่วมกิจกรรมเหล่านี้{" "}
          นักศึกษาได้ฝึกการริเริ่มลงมือทำ การทำงานร่วมกับผู้อื่น การสื่อสาร
          การคิดวิเคราะห์อย่างมีวิจารณญาณ...
        </p>
        <div className="post-card-meta">
          
          <span className="meta-item">
            <span className="meta-icon">
              <Image
                src="/seda/icon-date-gray.png"
                alt="Date"
                width={14}
                height={14}
              />
            </span>
            {post.date}
          </span>
          <span className="meta-item">
            <span className="meta-icon">👁</span>
            {post.views}
          </span>
        </div>
        <div className="post-card-tag">{post.category}</div>
      </div>
    </article>
  );
}





export default function HomePage() {
  const [viewMode, setViewMode] = useState("grid"); 
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="page-root">
      <Header onOpenMenu={() => setMenuOpen(true)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main className="page-wrapper">
        <div className="page-container">
          <HeroSection />

     
          <section className="section-block">
            <div className="section-header">
              <h2 className="section-title">Most Viewer</h2>
            </div>
            <div className="post-grid post-grid--most">
              {mostViewerPosts.map((post) => (
                <PostCard key={post.id} post={post} variant="most" />
              ))}
            </div>
          </section>

          <section className="section-block">
            <div className="section-header">
              <h2 className="section-title">Newest</h2>
              <div className="view-toggle" aria-label="เปลี่ยนมุมมอง">
                <button
                  type="button"
                  className={`icon-toggle ${
                    viewMode === "list" ? "is-active" : ""
                  }`}
                  onClick={() => setViewMode("list")}
                >
                  <img src="/seda/icon-list.png" alt="List view" />
                </button>
                <button
                  type="button"
                  className={`icon-toggle ${
                    viewMode === "grid" ? "is-active" : ""
                  }`}
                  onClick={() => setViewMode("grid")}
                >
                  <img src="/seda/icon-grid.png" alt="Grid view" />
                </button>
              </div>
            </div>

            {viewMode === "grid" ? (
              <div className="post-grid post-grid--newest">
                {newestPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <div className="post-list">
                {newestPosts.map((post) => (
                  <PostCardList key={post.id} post={post} />
                ))}
              </div>
            )}
          </section>

          <div className="load-more-wrapper">
            <button type="button" className="load-more-btn">
              ดูเพิ่มเติม
            </button>
          </div>
        </div>

     
      </main>
    </div>
  );
}
