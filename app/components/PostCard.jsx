"use client";

import Image from "next/image";

export default function PostCard(props) {
  const {
    post,
    variant = "newest",
    viewMode = "grid",

    title,
    description,
    date,
    views,
    imageSrc,
    category,
    tag,
  } = props;

  const isList = viewMode === "list";
  const isMost = variant === "most";

  
  const data = {
    title: post?.title ?? title ?? "",
    description: post?.description ?? description ?? "",
    date: post?.date ?? date ?? "",
    views: post?.views ?? views ?? "",
    category: post?.category ?? category ?? tag ?? "Education",
    image: post?.image ?? imageSrc ?? "",
  };

  const cardClassName = [
    "post-card",
    isMost ? "post-card--most" : "",
    isList ? "post-card--list" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const bodyClassName = [
    "post-card-body",
    isMost ? "post-card-body--most" : "",
    isList ? "post-card-body--list" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const imageWrapClassName = [
    "post-card-image",
    isList ? "post-card-image--list" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={cardClassName}>

      <div className={imageWrapClassName}>
        {data.image && (
          <Image
            src={data.image}
            alt={data.title}
            className="post-image"
          
            fill={!isList}
            sizes={
              isList
                ? "(max-width: 768px) 100vw, 50vw"
                : "(max-width: 768px) 100vw, 33vw"
            }
            {...(isList
              ? { fill: false, width: 400, height: 300 }
              : {})}
          />
        )}

       
        {isMost && (
          <div className="post-card-title-bar">
            <h3 className="post-card-title post-card-title--on-image">
              {data.title}
            </h3>
          </div>
        )}
      </div>

      
      <div className={bodyClassName}>
        {!isMost && <h3 className="post-card-title">{data.title}</h3>}

        {data.description && (
          <p className="post-card-desc">{data.description}</p>
        )}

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
            {data.date}
          </span>
          {data.views && (
            <span className="meta-item">
              <span className="meta-icon">👁</span>
              {data.views} Views
            </span>
          )}
        </div>

        <div className="post-card-tag">{data.category}</div>
      </div>
    </article>
  );
}
