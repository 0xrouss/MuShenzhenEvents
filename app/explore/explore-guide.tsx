"use client";

import { ChevronDown, ChevronRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { useLanguage } from "../language-provider";
import { categories, categoryLabels, exploreCategory, withExploreCategory } from "./categories";
import type { MapLocation, MapSelection } from "./explore-map";
import { ExploreMapView } from "./explore-map-view";
import { PhotoAttribution } from "./photo-attribution";
import { photoCredits } from "./photo-credits";
import { guideText, recommendations } from "./recommendations";
import styles from "./explore.module.css";

const categoryOptions = categories.map((category) => ({
  category,
  count: recommendations.filter((place) => place.category === category).length,
}));

export function ExploreGuide() {
  const { language } = useLanguage();
  const categoryValues = useSearchParams().getAll("category");
  const category = exploreCategory(categoryValues.length === 1 ? categoryValues[0] : undefined);
  const text = guideText[language];
  const mapRef = useRef<HTMLDivElement>(null);
  const [mapSelection, setMapSelection] = useState<MapSelection>();
  const { places, mapPlaces } = useMemo(() => {
    const places = category ? recommendations.filter((place) => place.category === category) : recommendations;
    const mapPlaces = places.flatMap<MapLocation>((place) => place.coordinates ? [{
      id: place.id,
      name: place.name,
      coordinates: place.coordinates,
      subtitle: place.district,
      href: withExploreCategory(`/explore/${place.id}`, category),
    }] : []);
    return { places, mapPlaces };
  }, [category]);

  function selectCategory(value: string) {
    const url = new URL(window.location.href);
    if (value) url.searchParams.set("category", value);
    else url.searchParams.delete("category");
    window.history.pushState(null, "", url);
  }

  function showOnMap(placeId: string, keyboardTrigger?: HTMLButtonElement) {
    setMapSelection({ placeId, keyboardTrigger });
    mapRef.current?.scrollIntoView({ block: "start" });
  }

  return (
    <main id="main-content" className="shell main-content" tabIndex={-1}>
      <header className={styles.hero}>
        <Image
          src="/explore/shenzhen-skyline.webp"
          className={styles.heroImage}
          alt=""
          fill
          fetchPriority="high"
          loading="eager"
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
          <p role="status">
            {text.placeCount(places.length)}
            {mapPlaces.length < places.length && ` · ${text.mappedCount(mapPlaces.length)}`}
          </p>
        </div>
        <search className={styles.categoryPicker}>
          <label htmlFor="explore-category">{text.category}</label>
          <div className="select-field">
            <select id="explore-category" name="category" value={category ?? ""} onChange={(event) => selectCategory(event.currentTarget.value)}>
              <option value="">{text.all} ({recommendations.length})</option>
              {categoryOptions.map(({ category, count }) => (
                <option key={category} value={category}>{categoryLabels[category][language]} ({count})</option>
              ))}
            </select>
            <ChevronDown className="select-chevron" aria-hidden="true" size={16} />
          </div>
        </search>

        {mapPlaces.length > 0 && (
          <div id="explore-map" ref={mapRef} className={styles.guideMap}>
            <ExploreMapView places={mapPlaces} language={language} selection={mapSelection} />
          </div>
        )}

        <ul className={styles.grid} role="list">
          {places.map((place) => {
            const name = place.name[language];
            const href = withExploreCategory(`/explore/${place.id}`, category);
            const photoSubject = place.photo ? photoCredits[place.photo]?.subject?.[language] : undefined;
            return (
              <li key={place.id}>
                <article className={styles.card} data-category={place.category}>
                  {place.photo && (
                    <figure className={styles.cardPhoto}>
                      <Image
                        src={`/explore/${place.photo}.webp`}
                        alt=""
                        className={styles.cardImage}
                        width={800}
                        height={500}
                        loading="lazy"
                        sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 673px) calc(100vw - 64px), (max-width: 987px) calc((100vw - 82px) / 2), 330px"
                      />
                      {photoSubject && photoSubject !== name && (
                        <figcaption className={styles.photoCaption}>{photoSubject}</figcaption>
                      )}
                    </figure>
                  )}
                  <header className={styles.cardHeader}>
                    <div className={styles.cardMeta}>
                      <span className={styles.categoryTag}>{categoryLabels[place.category][language]}</span>
                      {place.appointment && <span className={styles.appointment}>{text.appointment}</span>}
                    </div>
                    <h3>
                      <Link className={styles.cardTitleLink} href={href} prefetch={false}>
                        {name} <ChevronRight aria-hidden="true" size={19} />
                      </Link>
                    </h3>
                    <p className={styles.location}>
                      {language === "en" && <><span lang="zh-CN">{place.name.zh}</span> <span aria-hidden="true">·</span> </>}
                      {place.district[language]}
                    </p>
                  </header>
                  <p className={styles.description}>{place.description[language]}</p>
                  {(place.coordinates || place.mapQuery) && (
                    <footer className={styles.cardActions}>
                      {place.coordinates ? (
                        <button
                          className={styles.cardMapAction}
                          type="button"
                          aria-label={text.showOnMapFor(name)}
                          aria-controls="explore-map"
                          onClick={(event) => showOnMap(place.id, event.detail === 0 ? event.currentTarget : undefined)}
                        >
                          <MapPin aria-hidden="true" size={15} /> {text.showOnMap}
                        </button>
                      ) : (
                        <Link className={styles.cardMapAction} href={`${href}#location`} prefetch={false} aria-label={text.locationFor(name)}>
                          <MapPin aria-hidden="true" size={15} /> {text.location}
                        </Link>
                      )}
                    </footer>
                  )}
                </article>
              </li>
            );
          })}
        </ul>
        <PhotoAttribution credit={photoCredits.hero} language={language} />
      </section>
    </main>
  );
}
