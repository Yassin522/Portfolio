import React from "react";

// Kicker ("02 / Experience") + h2, with an optional right-hand aside (a
// paragraph or a button) that wraps underneath on narrow screens.
export function SectionHead({ kicker, title, aside, className = "" }) {
  const head = (
    <div className="section-head__main">
      <span className="kicker">{kicker}</span>
      <h2 className="h2">{title}</h2>
    </div>
  );
  if (!aside) return <div className={`section-head ${className}`}>{head}</div>;
  return (
    <div className={`section-head section-head--split ${className}`}>
      {head}
      {aside}
    </div>
  );
}

export function LogoMark({ small = false }) {
  return (
    <span className={`logo-mark${small ? " logo-mark--sm" : ""}`} aria-hidden="true">
      YA
    </span>
  );
}
