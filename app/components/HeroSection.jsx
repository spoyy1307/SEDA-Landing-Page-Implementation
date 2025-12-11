import Image from "next/image";

export default function HeroSection() {
  const heroPost = {
    title:
      "ปิดเทอมนี้ SEDA จัดเต็ม!! กับกิจกรรมที่จะช่วยเพิ่มสมรรถนะ...",
    date: "2024-12-01",
    views: "220 Views",
    image: "/seda/hero-main.png",
  };

  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="hero-card">
        <Image
          src={heroPost.image}
          alt={heroPost.title}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1100px"
          className="hero-image"
        />

        <div className="hero-footer">
          <div className="hero-footer-title" id="hero-heading">
            {heroPost.title}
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
                <span className="hero-meta-icon">👁</span>
              </span>
              {heroPost.views}
            </span>
          </div>
        </div>

      
        <div className="hero-dots">
          <span className="hero-dot hero-dot--active" />
          <span className="hero-dot" />
          <span className="hero-dot" />
        </div>
      </div>
    </section>
  );
}
