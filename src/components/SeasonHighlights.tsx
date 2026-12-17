"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight, Clock, Headphones } from "lucide-react";
import { VideoEmbed } from "@/components/VideoEmbed";

export type SeasonMoment = {
  slug: string;
  number: number;
  artist: string;
  image: string;
  text: string;
  videoId?: string;
  start?: number;
  hasAudio: boolean;
};

export function SeasonHighlights({ moments, locale }: { moments: SeasonMoment[]; locale: string }) {
  const isEn = locale === "en";
  const [selected, setSelected] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const current = moments[selected];
  if (!current) return null;
  const href = `/${locale}/episodes/${current.slug}`;

  function choose(index: number) {
    setSelected(index);
    if (frame.current && frame.current.getBoundingClientRect().top < 0) {
      frame.current.focus({ preventScroll: true });
      frame.current.scrollIntoView({ block: "start" });
    }
  }

  return (
    <section className="season-deck" aria-label={isEn ? "Session highlights" : "Στιγμές των επεισοδίων"}>
      <div className="season-focus" ref={frame} id="season-feature" tabIndex={-1}>
        {current.videoId ? (
          <VideoEmbed key={current.slug} title={current.artist} locale={locale}
            poster={current.image} videoId={current.videoId} startSeconds={current.start} priority />
        ) : (
          <Link className="video-cover" href={href}>
            <Image src={current.image} alt={current.artist} fill sizes="(min-width: 900px) 60vw, 100vw" />
            <span className="video-shade" />
            <span className="video-caption">{isEn ? "Premiere details" : "Λεπτομέρειες πρεμιέρας"} ↗</span>
          </Link>
        )}
        <div className="season-caption" aria-live="polite">
          <h2 className="display-font">{current.artist}</h2>
          <p>{current.text}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href={href} className="text-link">
              {current.videoId ? (isEn ? "Full session" : "Όλο το επεισόδιο") : (isEn ? "Preview" : "Προεπισκόπηση")}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            {current.hasAudio ? (
              <Link href={`${href}/listen`} className="text-link">
                <Headphones size={16} aria-hidden="true" /> {isEn ? "Full podcast" : "Ολόκληρο podcast"}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
      <div className="season-index">
        <h2 className="season-label">
          {isEn ? "Pick a moment" : "Διάλεξε μια στιγμή"}
          <span>{isEn ? "Timecode" : "Χρόνος"}</span>
        </h2>
        <ol>
          {moments.map((moment, index) => (
            <li key={moment.slug}>
              <button type="button" className="season-choice" aria-pressed={selected === index}
                aria-controls="season-feature" onClick={() => choose(index)}>
                <span className="season-number">{String(moment.number).padStart(2, "0")}</span>
                <span className="season-thumb">
                  <Image src={moment.image} alt="" fill sizes="100px" loading="eager" className="object-cover" />
                </span>
                <span className="display-font">{moment.artist}</span>
                <span className="season-time">
                  {moment.start !== undefined
                    ? `${String(Math.floor(moment.start / 60)).padStart(2, "0")}:${String(moment.start % 60).padStart(2, "0")}`
                    : <><Clock size={16} aria-hidden="true" /><span className="sr-only">{isEn ? "Coming soon" : "Προσεχώς"}</span></>}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
