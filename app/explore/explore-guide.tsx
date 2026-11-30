"use client";

import { ArrowUpRight, Check, CircuitBoard, Clock3, Compass, Landmark, MapPin, Trees, Utensils, Waves } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { amapSearchUrl } from "../../lib/amap";
import { useLanguage } from "../language-provider";
import { categories, categoryLabels, type Category } from "./categories";
import { photoCredits } from "./photo-credits";
import { guideText, recommendations } from "./recommendations";
import styles from "./explore.module.css";

const categoryIcons = { all: Compass, outdoors: Trees, culture: Landmark, food: Utensils, tech: CircuitBoard, coast: Waves };
const filters = ["all", ...categories] as const;
const ExploreMap = dynamic(() => import("./explore-map").then((mod) => mod.ExploreMap), {
  ssr: false,
  loading: () => <div className={styles.mapFrame} aria-hidden="true" />,
});

export function ExploreGuide({ category }: { category?: Category }) {
  const { language } = useLanguage();
  const text = guideText[language];
  const places = useMemo(
    () => category ? recommendations.filter((place) => place.category === category) : recommendations,
    [category],
  );

  return (
    <main id="main-content" className="shell main-content" tabIndex={-1}>
      <header className={styles.hero}>
        <Image
          src="/explore/shenzhen-skyline.webp"
          className={styles.heroImage}
          alt=""
          fill
          preload
          sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1088px) calc(100vw - 64px), 1024px"
        />
        <div className={styles.heroText}>
          <h1>{text.title}</h1>
          <p>{text.intro}</p>
        </div>
      </header>

      <section className={styles.places}>
        <div className={styles.sectionHeading}>
          <h2>{text.thingsToDo}</h2>
          <p role="status">{text.placeCount(places.length)}</p>
        </div>
        <nav aria-label={text.filter} className={styles.categories}>
          <ul>
            {filters.map((filter) => {
              const active = filter === (category ?? "all");
              const Icon = active ? Check : categoryIcons[filter];
              return (
                <li key={filter}>
                  <Link
                    href={filter === "all" ? "/explore" : `/explore?category=${filter}`}
                    prefetch={false}
                    scroll={false}
                    aria-current={active ? "true" : undefined}
                  >
                    <Icon aria-hidden="true" size={16} />
                    {filter === "all" ? text.all : categoryLabels[filter][language]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {places.length > 0 && <ExploreMap places={places} language={language} />}

        <ul className={styles.grid} role="list">
          {places.map((place) => {
            const name = place.name[language];
            return (
              <li key={place.id}>
                <article className={styles.card} data-category={place.category}>
                  <Image
                    src={`/explore/${place.id}.webp`}
                    alt=""
                    className={styles.cardImage}
                    width={800}
                    height={500}
                    sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 673px) calc(100vw - 64px), (max-width: 987px) calc((100vw - 82px) / 2), 330px"
                  />
                  <header className={styles.cardHeader}>
                    <div className={styles.cardMeta}>
                      <span className={styles.categoryTag}>{categoryLabels[place.category][language]}</span>
                      <span className={styles.duration}><Clock3 aria-hidden="true" size={14} /> {place.duration[language]}</span>
                    </div>
                    <h3>{name}</h3>
                    <p className={styles.location}>
                      {language === "en" && <><span lang="zh-CN">{place.name.zh}</span> <span aria-hidden="true">·</span> </>}
                      {place.district[language]}
                    </p>
                  </header>
                  <p className={styles.description}>{place.description[language]}</p>
                  <footer className={styles.cardLinks}>
                    <a href={amapSearchUrl(place.mapQuery ?? place.name.zh)} target="_blank" rel="noreferrer" aria-label={text.mapFor(name)}>
                      <MapPin aria-hidden="true" size={15} /> {text.map}
                    </a>
                    <a href={place.source} target="_blank" rel="noreferrer" aria-label={text.visitorInfoFor(name)}>
                      {text.visitorInfo} <ArrowUpRight aria-hidden="true" size={14} />
                    </a>
                  </footer>
                </article>
              </li>
            );
          })}
        </ul>
      </section>

      <details className={styles.credits}>
        <summary>{text.photoCredits}</summary>
        <p>{text.editedPhotos}</p>
        <ul>
          {photoCredits.map(({ id, author, source, license, licenseUrl }) => (
            <li key={id}>
              <a href={source} target="_blank" rel="noreferrer">
                {recommendations.find((place) => place.id === id)?.name[language] ?? text.skyline}
              </a>
              {` · ${author} · `}
              <a href={licenseUrl} target="_blank" rel="noreferrer">{license}</a>
            </li>
          ))}
        </ul>
      </details>
    </main>
  );
}
