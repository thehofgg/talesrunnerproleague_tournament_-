import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { ExternalLink, Search, Sparkles } from "lucide-react";
import { qualifiedTeams, reserveTeams } from "./data/teams";
import logoSrc from "./assets/tales-runner-logo.png";
import eventLogoSrc from "./assets/tales-pro-league-logo.png";
import footerSrc from "./assets/footer-tr.png";
import "./styles.css";

const notes = [
  "หากทีมที่ผ่านเข้ารอบไม่มายืนยันตัวตนใน Discord ภายในวันที่ 1 ก.ค. – 3 ก.ค. (ก่อนเวลา 12:00 น.) จะถือว่าสละสิทธิ์ทันที",
  "ทีมงานจะเรียกทีมสำรองเข้าแทนที่ ตามลำดับ (สำรอง 1 → 2 → 3 → 4 → 5) ในวันที่ 3 ก.ค. 2569 12:00 น. เป็นต้นไป",
  "ทีมสำรองที่ถูกเรียกจะต้องยืนยันตัวตนใน Discord ภายใน 24 ชั่วโมง หลังได้รับแจ้ง",
  "หัวหน้าทีมทุกทีม ตรวจสอบอีเมลที่ใช้สมัคร — ทีมงานจะส่งลิงก์ Discord ไปทางอีเมล",
  "ห้ามส่งต่อลิงก์ Discord ให้บุคคลภายนอก หากตรวจพบอาจถูกตัดสิทธิ์ทีมทันที",
  "ID Discord ต้องตรงกับข้อมูลที่ลงทะเบียนไว้ หากไม่ตรงจะถูกตัดสิทธิ์",
  "ทีมที่มีรายชื่อเข้าร่วมไม่อนุญาตให้สละสิทธิ์ทุกกรณี หากสละสิทธิ์จะถูกตัดสิทธิ์การแข่งอื่นในอนาคต"
];

function chunkTeams(teams, columnCount) {
  const rowsPerColumn = Math.ceil(teams.length / columnCount);
  return Array.from({ length: columnCount }, (_, index) =>
    teams.slice(index * rowsPerColumn, (index + 1) * rowsPerColumn)
  );
}

function TeamRow({ team }) {
  return (
    <li className="team-row">
      <span className="team-rank">{String(team.rank).padStart(2, "0")}</span>
      <span className="team-name">{team.name}</span>
    </li>
  );
}

function TeamGrid({ teams }) {
  const columns = useMemo(() => chunkTeams(teams, 4), [teams]);

  if (teams.length === 0) {
    return (
      <div className="empty-state">
        <Sparkles size={22} />
        <span>ไม่พบชื่อทีมที่ค้นหา</span>
      </div>
    );
  }

  return (
    <div className="team-grid" aria-live="polite">
      {columns.map((column, index) => (
        <ol className="team-column" key={index}>
          {column.map((team) => (
            <TeamRow key={team.rank} team={team} />
          ))}
        </ol>
      ))}
    </div>
  );
}

function ReserveStrip({ teams }) {
  return (
    <section className="reserve-section" aria-labelledby="reserve-heading">
      <div className="reserve-heading-wrap">
        <span className="wing-star" aria-hidden="true">✦</span>
        <h2 id="reserve-heading">ทีมสำรอง 5 ทีม</h2>
        <span className="wing-star" aria-hidden="true">✦</span>
      </div>
      <div className="reserve-list">
        {teams.map((team) => (
          <article className="reserve-card" key={team.rank}>
            <span className="reserve-rank">R{team.rank}</span>
            <span className="reserve-name">{team.name}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function NotesSection() {
  return (
    <section className="notes-section" aria-labelledby="notes-heading">
      <h2 id="notes-heading">📌 หมายเหตุ</h2>
      <ol className="notes-list">
        {notes.map((note, index) => (
          <li key={index}>{note}</li>
        ))}
      </ol>
    </section>
  );
}

function App() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredTeams = qualifiedTeams.filter((team) =>
    team.name.toLowerCase().includes(normalizedQuery)
  );

  return (
    <main className="page-shell">
      <div className="sky-overlay" aria-hidden="true" />
      <header className="topbar">
        <img src={logoSrc} alt="Tales Runner The Hall of Fame" className="brand-logo" />
        <div className="event-title">
          <img src={eventLogoSrc} alt="TALES PRO LEAGUE 2026" className="event-logo" />
        </div>
        <a className="schedule-link" href="https://talesrunner.thehof.gg/" target="_blank" rel="noreferrer">
          <ExternalLink size={18} aria-hidden="true" />
          <span>Tales Runner</span>
        </a>
      </header>

      <section className="announcement-board" aria-labelledby="page-title">
        <div className="board-corners" aria-hidden="true" />
        <div className="board-header">
          <div>
            <h1 id="page-title">ประกาศรายชื่อ <strong>64 ทีม</strong></h1>
            <p>หัวหน้าทีมตรวจสอบอีเมลเพื่อรับลิงก์ Discord และยืนยันตัวตนตามกำหนด</p>
          </div>
          <div className="controls">
            <label className="search-box">
              <Search size={19} aria-hidden="true" />
              <span className="sr-only">ค้นหาชื่อทีม</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="ค้นหาชื่อทีม"
              />
            </label>
            <div className="count-chip">{filteredTeams.length}/64 ทีม</div>
          </div>
        </div>

        <TeamGrid teams={filteredTeams} />
        <ReserveStrip teams={reserveTeams} />
        <NotesSection />
      </section>

      <footer className="site-footer" aria-label="Tales Runner copyright footer">
        <img src={footerSrc} alt="© RHAON Entertainment and Hall of Fame Interactive" />
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
