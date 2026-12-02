"use client";

import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useId, useLayoutEffect, useRef } from "react";
import { formatDay } from "../../lib/events/days";
import { useLanguage } from "../language-provider";
import type { MapLocation } from "./explore-map";
import { ExploreMapView } from "./explore-map-view";
import { CopyAddress } from "./copy-address";
import { PhotoAttribution } from "./photo-attribution";
import type { ExplorePhotoId, PhotoCredit } from "./photo-credits";
import { guideText, type LocalizedText, type Coordinates } from "./recommendations";
import type { VisitInformation } from "./visit-information";
import styles from "./visit.module.css";

const visitText = {
  en: {
    about: "Overview",
    tips: "Before you go",
    visit: "Plan your visit",
    dates: "Dates",
    hours: "Hours",
    admission: "Admission",
    location: "Getting there",
    transit: "Transport",
    mapOf: (name: string) => `Map of ${name}`,
    related: "Also in Explore",
  },
  zh: {
    about: "概览",
    tips: "到访提示",
    visit: "到访信息",
    dates: "日期",
    hours: "开放时间",
    admission: "入场",
    location: "交通与位置",
    transit: "交通",
    mapOf: (name: string) => `${name}的位置地图`,
    related: "也可去看看",
  },
};

const dateFormat = { year: "numeric", month: "short", day: "numeric", weekday: "short" } as const;

type VisitPageProps = {
  name: LocalizedText;
  description?: LocalizedText;
  category: LocalizedText;
  district?: LocalizedText;
  appointment?: boolean;
  photo?: { id: ExplorePhotoId; credit: PhotoCredit };
  details: VisitInformation;
  dates?: readonly { start: string; end?: string }[];
  programLinks?: VisitInformation["references"];
  coordinates?: Coordinates;
  copyAddress?: string;
  back: { href: string; label: LocalizedText };
  related?: readonly { href: string; name: LocalizedText }[];
};

export function VisitPage({
  name, description, category, district, appointment, photo, details, dates, programLinks, coordinates, copyAddress,
  back, related,
}: VisitPageProps) {
  const { language, locale, text: siteText } = useLanguage();
  const visitId = useId();
  const locationRef = useRef<HTMLElement>(null);
  const text = visitText[language];
  const labels = guideText[language];
  const title = name[language];
  const subject = photo?.credit.subject?.[language];
  const photoCaption = subject === title ? undefined : subject;
  const mapPlaces: readonly MapLocation[] = coordinates ? [{ name, coordinates }] : [];
  const hasVisitFacts = dates?.length || details.hours || details.admission;
  const address = details.address?.[language];
  const chineseAddress = copyAddress ?? details.address?.zh;

  useLayoutEffect(() => {
    const section = locationRef.current;
    if (!section) return;
    section.id = "location";
    if (window.location.hash === "#location") {
      section.scrollIntoView();
      section.focus({ preventScroll: true });
    }
    // Hidden routes retain their DOM. Only the active visit page owns the fragment target.
    return () => section.removeAttribute("id");
  }, []);

  return (
    <div className={`shell detail-page ${styles.visitPage}`}>
      <Link className="detail-back" href={back.href}>
        <ArrowLeft aria-hidden="true" size={17} /> {back.label[language]}
      </Link>

      <header className={`detail-hero ${styles.hero}${photo ? ` ${styles.heroWithPhoto}` : ""}`}>
        <div className="detail-heading">
          <p className={`detail-date ${styles.context}`}>
            {category[language]}{district && ` · ${district[language]}`}
            {appointment && ` · ${labels.appointment}`}
          </p>
          <h1>{title}</h1>
          {language === "en" && name.zh !== name.en && <p className={styles.chineseName} lang="zh-CN">{name.zh}</p>}
          {description && <p className={styles.lead}>{description[language]}</p>}
        </div>
        {photo && (
          <figure className={styles.photo}>
            <Image
              src={`/explore/${photo.id}.webp`}
              alt=""
              width={800}
              height={500}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 640px) calc(100vw - 72px), (max-width: 1224px) 36vw, 440px"
            />
            {photoCaption && <figcaption>{photoCaption}</figcaption>}
          </figure>
        )}
      </header>

      <div className={`${styles.bodyGrid}${hasVisitFacts ? ` ${styles.bodyWithFacts}` : ""}`}>
        <section className={`detail-panel ${styles.panel}`} aria-labelledby={`${visitId}-about`}>
          <h2 id={`${visitId}-about`}>{text.about}</h2>
          <p>{details.about[language]}</p>
          {details.tips && details.tips.length > 0 && (
            <>
              <h3>{text.tips}</h3>
              <ul>
                {details.tips.map((tip) => <li key={tip.en}>{tip[language]}</li>)}
              </ul>
            </>
          )}
          {photo && <PhotoAttribution credit={photo.credit} language={language} />}
        </section>

        {hasVisitFacts && (
          <section className={`detail-panel ${styles.panel}`} aria-labelledby={`${visitId}-facts`}>
            <h2 id={`${visitId}-facts`}>{text.visit}</h2>
            <dl className={styles.facts}>
              {dates && dates.length > 0 && (
                <div>
                  <dt>{text.dates}</dt>
                  <dd>
                    <ul className={styles.dates}>
                      {dates.map(({ start, end }) => (
                        <li key={start}>
                          <time dateTime={start}>{formatDay(start, dateFormat, locale)}</time>
                          {end && <> – <time dateTime={end}>{formatDay(end, dateFormat, locale)}</time></>}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}
              {details.hours && (
                <div>
                  <dt>{dates ? `${text.hours} · ${siteText.shenzhenTime}` : text.hours}</dt>
                  <dd>{details.hours[language]}</dd>
                </div>
              )}
              {details.admission && <div><dt>{text.admission}</dt><dd>{details.admission[language]}</dd></div>}
            </dl>
            {programLinks && programLinks.length > 0 && (
              <ul className={styles.programLinks} role="list">
                {programLinks.map(({ href, label }) => <li key={href}><a href={href}>{label[language]}</a></li>)}
              </ul>
            )}
          </section>
        )}
      </div>

      <section id="location" ref={locationRef} className={`detail-panel ${styles.location}`} aria-labelledby={`${visitId}-location`} tabIndex={-1}>
        <h2 id={`${visitId}-location`}><MapPin aria-hidden="true" size={17} /> {text.location}</h2>
        {address && (!copyAddress || address !== copyAddress) && <p>{address}</p>}
        {copyAddress ? (
          <CopyAddress key={copyAddress} address={copyAddress} />
        ) : language === "en" && chineseAddress && chineseAddress !== address && (
          <p className={styles.addressChinese} lang="zh-CN">{chineseAddress}</p>
        )}
        {details.transit && (
          <dl className={styles.transit}><div><dt>{text.transit}</dt><dd>{details.transit[language]}</dd></div></dl>
        )}
        {mapPlaces.length > 0 && <ExploreMapView places={mapPlaces} language={language} label={text.mapOf(title)} />}
      </section>

      {related && related.length > 0 && (
        <section className={`detail-panel ${styles.panel} ${styles.related}`} aria-labelledby={`${visitId}-related`}>
          <h2 id={`${visitId}-related`}>{text.related}</h2>
          <ul>
            {related.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.name[language]} <ArrowRight aria-hidden="true" size={15} /></Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
