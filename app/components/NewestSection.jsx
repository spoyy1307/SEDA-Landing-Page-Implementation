"use client";

import { useState } from "react";
import Image from "next/image";
import PostCard from "./PostCard";

const newestPosts = [
  {
    id: 1,
    title:
      "ปิดเทอมนี้ SEDA จัดเต็ม กิจกรรมนอกหลักสูตรด้านความเป็นผู้ประกอบการ (Entrepreneurship)",
    description:
      "ปิดเทอมนี้ SEDA จัดเต็ม!! กับกิจกรรมที่จะช่วยเพิ่มสมรรถนะ ติดปีกความรู้ ด้านความเป็นผู้ประกอบการ (Entrepreneurship) สำหรับนักศึกษา มทส. สมรรถนะ ต่าง ๆ ถูกออกแบบผ่านกระบวนเรียนรู้และลงมือทำ หากเข้าร่วมกิจกรรมเหล่านี้ นักศึกษาได้ฝึกการริเริ่มลงมือทำ การทำงานร่วมกับผู้อื่น การสื่อสาร การคิดวิเคราะห์อย่างมีวิจารณญาณ...",
    date: "2024-12-01",
    views: "220",
    category: "Education",
    image: "/seda/post-newest-01-v2.png",
  },
  {
    id: 2,
    title:
      "ปิดเทอมนี้ SEDA จัดเต็ม กิจกรรมนอกหลักสูตรด้านความเป็นผู้ประกอบการ สำหรับนักศึกษามข.",
    description:
      "ปิดเทอมนี้ SEDA จัดเต็ม!! กับกิจกรรมที่จะช่วยเพิ่มสมรรถนะ ติดปีกความรู้ ด้านความเป็นผู้ประกอบการ (Entrepreneurship) สำหรับนักศึกษา มทส. สมรรถนะ ต่าง ๆ ถูกออกแบบผ่านกระบวนเรียนรู้และลงมือทำ หากเข้าร่วมกิจกรรมเหล่านี้ นักศึกษาได้ฝึกการริเริ่มลงมือทำ การทำงานร่วมกับผู้อื่น การสื่อสาร การคิดวิเคราะห์อย่างมีวิจารณญาณ...",
    date: "2024-12-01",
    views: "220",
    category: "Education",
    image: "/seda/post-newest-02-v2.png",
  },
  {
    id: 3,
    title:
      "ปิดเทอมนี้ SEDA จัดเต็ม กิจกรรม Innovation playground สำหรับว่าที่ผู้ประกอบการรุ่นใหม่",
    description:
      "ปิดเทอมนี้ SEDA จัดเต็ม!! กับกิจกรรมที่จะช่วยเพิ่มสมรรถนะ ติดปีกความรู้ ด้านความเป็นผู้ประกอบการ (Entrepreneurship) สำหรับนักศึกษา มทส. สมรรถนะ ต่าง ๆ ถูกออกแบบผ่านกระบวนเรียนรู้และลงมือทำ หากเข้าร่วมกิจกรรมเหล่านี้ นักศึกษาได้ฝึกการริเริ่มลงมือทำ การทำงานร่วมกับผู้อื่น การสื่อสาร การคิดวิเคราะห์อย่างมีวิจารณญาณ...",
    date: "2024-12-01",
    views: "220",
    category: "Education",
    image: "/seda/post-newest-03-v2.png",
  },
];

export default function NewestSection() {
  const [viewMode, setViewMode] = useState("grid"); 

  return (
    <section className="section-block">
      <header className="section-header">
        <h2 className="section-title">Newest</h2>

        <div className="view-toggle" aria-label="เปลี่ยนมุมมอง">
          <button
            type="button"
            className={
              "icon-toggle" + (viewMode === "list" ? " is-active" : "")
            }
            onClick={() => setViewMode("list")}
            aria-label="List view"
          >
            <Image
              src="/seda/icon-list.png"
              alt=""
              width={16}
              height={16}
            />
          </button>
          <button
            type="button"
            className={
              "icon-toggle" + (viewMode === "grid" ? " is-active" : "")
            }
            onClick={() => setViewMode("grid")}
            aria-label="Grid view"
          >
            <Image
              src="/seda/icon-grid.png"
              alt=""
              width={16}
              height={16}
            />
          </button>
        </div>
      </header>

      {viewMode === "grid" ? (
        <div className="post-grid post-grid--newest">
          {newestPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              variant="newest"
              viewMode="grid"
            />
          ))}
        </div>
      ) : (
        <div className="post-list">
          {newestPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              variant="newest"
              viewMode="list"
            />
          ))}
        </div>
      )}
    </section>
  );
}
