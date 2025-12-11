import PostCard from "./PostCard";

const mostViewerPosts = [
  {
    id: 1,
    title:
      "ปิดเทอมนี้ เลือดกรุ๊ปนี้ก็ร่วมได้ มาเพิ่มสมรรถนะ ความรู้ให้กับตัวเอง ด้าน Entrepreneurship",
    description:
      "ปิดเทอมนี้ SEDA จัดเต็ม!! กับกิจกรรมที่จะช่วยเพิ่มสมรรถนะ...",
    date: "2024-12-01",
    views: "2K",
    category: "Education",
    image: "/seda/post-most-01.png",
  },
  {
    id: 2,
    title:
      "ปิดเทอมนี้ SEDA จัดเต็ม! กิจกรรมพัฒนาทักษะด้านผู้ประกอบการสำหรับนักศึกษา",
    description:
      "ปิดเทอมนี้ SEDA จัดเต็ม!! กับกิจกรรมที่จะช่วยเพิ่มสมรรถนะ...",
    date: "2024-12-01",
    views: "1.8K",
    category: "Education",
    image: "/seda/post-most-02.png",
  },
];

export default function MostViewerSection() {
  return (
    <section className="section-block">
      <header className="section-header">
        <h2 className="section-title">Most Viewer</h2>
      </header>

      <div className="post-grid post-grid--most">
        {mostViewerPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            variant="most"
            viewMode="grid"
          />
        ))}
      </div>
    </section>
  );
}
