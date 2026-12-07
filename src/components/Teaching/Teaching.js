import React from "react";
import talk from "../../Assets/images/talk-university.jpg";
import sync from "../../Assets/images/sync-event.jpg";
import RevealWrapper from "../RevealWrapper";

const ITEMS = [
  { name: "ICPC Collegiate Programming Contests", detail: "12th and 19th place" },
  { name: "ACPC 2021 Kick-off, individual contest", detail: "146th of 400+" },
  { name: "RBCs Team, volunteer tutor", detail: "2021 – 2023" },
  { name: "Study Corner, Damascus University", detail: "Volunteer lecturer" },
  { name: "Syria Data Science", detail: "Community member" },
];

function Teaching() {
  return (
    <section id="teaching" className="section">
      <div className="container split split--center teaching">
        <RevealWrapper className="teaching__photos">
          <img src={talk} alt="Yassin speaking at a Damascus University event" loading="lazy" />
          <img
            src={sync}
            alt="Yassin at the SYNC 25 tech event"
            loading="lazy"
            className="teaching__photo--offset"
          />
        </RevealWrapper>
        <RevealWrapper delay={0.1} className="stack-24">
          <span className="kicker">04 / Teaching &amp; community</span>
          <h2 className="h2">Teaching the next group of engineers.</h2>
          <p className="body-lg">
            I've been in front of a classroom since my second year of university, from
            volunteer Flutter lectures to running AI and ML courses today.
          </p>
          <ul className="line-list">
            {ITEMS.map((it) => (
              <li key={it.name} className="line-list__item">
                <span className="line-list__name">{it.name}</span>
                <span className="line-list__detail">{it.detail}</span>
              </li>
            ))}
          </ul>
        </RevealWrapper>
      </div>
    </section>
  );
}

export default Teaching;
