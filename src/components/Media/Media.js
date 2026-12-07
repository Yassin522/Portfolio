import React from "react";
import RevealWrapper from "../RevealWrapper";
import { SectionHead } from "../Section";
import { PlayIcon } from "../Icons";
import { APPEARANCES } from "../../data/media";

function Img({ img, className = "" }) {
  const el = (
    <img
      src={img.src}
      alt={img.alt}
      loading="lazy"
      className={className}
      style={{ objectPosition: img.position }}
    />
  );
  if (!img.caption) return el;
  return (
    <figure className="media-figure">
      {el}
      <figcaption className="photo-caption photo-caption--sm">{img.caption}</figcaption>
    </figure>
  );
}

function Copy({ a }) {
  const isTv = a.layout === "tv";
  return (
    <div className={`media-card__body${isTv ? " media-card__body--center" : ""}`}>
      {isTv ? (
        <span className="meta">{a.meta}</span>
      ) : (
        <div className="badge-row">
          <span className="badge">{a.badge}</span>
          <span className="meta">{a.meta}</span>
        </div>
      )}
      {a.headlineAr && (
        <p lang="ar" dir="rtl" className="media-card__arabic">
          {a.headlineAr}
        </p>
      )}
      <h3 className={isTv ? "media-card__subtitle" : "media-card__title"}>{a.title}</h3>
      {a.paragraphs.map((p, i) => (
        <p key={i} className={i === 0 && !isTv ? "body-16" : "body-16 body-16--soft"}>
          {p}
        </p>
      ))}
      {a.quote && <blockquote className="media-card__quote">"{a.quote}"</blockquote>}
      {a.thanks && <span className="media-card__thanks">{a.thanks}</span>}
      {a.cta && (
        <div className="btn-row pt-4">
          <a className="btn btn-accent btn--md" href={a.cta.href}>
            <PlayIcon />
            {a.cta.label}
          </a>
        </div>
      )}
    </div>
  );
}

function MediaCard({ a }) {
  let visual;
  if (a.layout === "tv") {
    visual = (
      <div className="media-card__tv">
        <Img img={a.images[0]} />
        <span className="live-pill">
          <span className="live-pill__dot" />
          {a.badge}
        </span>
      </div>
    );
  } else if (a.layout === "mosaic") {
    visual = (
      <div className="media-card__mosaic">
        {a.images.map((img) => (
          <Img key={img.alt} img={img} />
        ))}
      </div>
    );
  } else {
    visual = (
      <div className="media-card__stack">
        {a.images.map((img) => (
          <Img key={img.alt} img={img} />
        ))}
      </div>
    );
  }

  const copyFirst = a.layout === "mosaic";
  return (
    <RevealWrapper>
      <article className={`card card--32 lift media-card media-card--${a.layout}${
          a.images.length === 1 ? " media-card--single" : ""
        }`}>
        {copyFirst ? (
          <>
            <Copy a={a} />
            {visual}
          </>
        ) : (
          <>
            {visual}
            <Copy a={a} />
          </>
        )}
      </article>
    </RevealWrapper>
  );
}

function Media() {
  return (
    <section id="media" className="section section--rule">
      <div className="container stack-media">
        <SectionHead
          kicker="05 / In the media"
          title="On air and in the room."
          aside={
            <p className="section-head__aside">
              TV interviews, conferences and the conversations around them.
            </p>
          }
        />
        {APPEARANCES.map((a) => (
          <MediaCard key={a.id} a={a} />
        ))}
      </div>
    </section>
  );
}

export default Media;
