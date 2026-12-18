"use client";
import { useState } from "react";
import { teams, clubMatchcenterUrl } from "@/content/site-data";
import { fixtures } from "@/content/fixtures";
import { Icon } from "./icon";
export function Matches() {
  const [team, pick] = useState(teams[0]);
  const [expanded, expand] = useState(false);
  const rows = fixtures[team.slug].slice().reverse();
  return (
    <section className="wrap blockspace" id="matchcenter">
      <div className="sectionhead">
        <h2>Matchcenter</h2>
        <a href={clubMatchcenterUrl} className="textlink">
          Alle Spiele beim FVNWS <Icon name="arrowUpRight" />
        </a>
      </div>
      <div className="filter" aria-label="Team auswählen" role="group">
        {teams.map((t) => (
          <button
            key={t.slug}
            aria-pressed={t === team}
            onClick={() => {
              expand(false);
              pick(t);
            }}
          >
            {t.name.split(" (")[0]}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <div className="scheduleTitle">
          <strong>Archiv · Herbst 2026</strong>
          <a href={team.officialUrl} className="textlink">
            Resultate & Tabelle <Icon name="arrowUpRight" />
          </a>
        </div>
        {rows.slice(0, expanded ? rows.length : 3).map((g) => (
          <div key={g.dateIso} className="game">
            <time dateTime={g.dateIso}>
              {g.dateIso.split("-").reverse().slice(0, 2).join(".")}.{" "}
              <small>{g.time}</small>
            </time>
            <div>
              <strong>{g.homeTeam}</strong>
              <span>–</span>
              <strong>{g.awayTeam}</strong>
            </div>
            <small>
              {g.cancelled ? g.status : g.location}
              {g.competition ? " · " + g.competition : ""}
            </small>
          </div>
        ))}
      </div>
      <button
        className="more"
        aria-expanded={expanded}
        onClick={() => expand(!expanded)}
      >
        {expanded
          ? "Weniger anzeigen"
          : "Alle " + rows.length + " Spiele anzeigen"}{" "}
        <span>{expanded ? "−" : "+"}</span>
      </button>
    </section>
  );
}
