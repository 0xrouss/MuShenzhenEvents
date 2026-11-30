import { divIcon, map as createMap, marker, tileLayer, type Handler, type Layer, type Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-gesture-handling";
import "leaflet-gesture-handling/dist/leaflet-gesture-handling.css";
import { MarkerClusterGroup } from "leaflet.markercluster";
import { Maximize, Minus, Plus } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { amapSearchUrl } from "../../lib/amap";
import type { Language } from "../../lib/events/types";
import { guideText, type Recommendation } from "./recommendations";
import styles from "./explore.module.css";

const mapText = {
  en: {
    label: "Map of Explore locations",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    fit: "Fit map to places",
    close: "Close place details",
    gestures: {
      touch: "Use two fingers to move the map",
      scroll: "Hold Ctrl and scroll to zoom",
      scrollMac: "Hold ⌘ and scroll to zoom",
    },
  },
  zh: {
    label: "探索地点地图",
    zoomIn: "放大",
    zoomOut: "缩小",
    fit: "显示所有筛选结果",
    close: "关闭地点详情",
    gestures: {
      touch: "用双指移动地图",
      scroll: "按住 Ctrl 并滚动以缩放",
      scrollMac: "按住 ⌘ 并滚动以缩放",
    },
  },
};

function fitPlaces(map: LeafletMap | null, places: readonly Recommendation[]) {
  if (!map) return;
  map.closePopup();
  map.fitBounds(places.map((place) => place.coordinates), {
    paddingTopLeft: [24, 28],
    paddingBottomRight: [60, 28],
    maxZoom: 14,
    animate: false,
  });
}

function handleClusterSpace(event: KeyboardEvent<HTMLDivElement>) {
  const target = event.target;
  if (event.key !== " " || !(target instanceof HTMLElement) || !target.classList.contains(styles.mapCluster)) return;
  event.preventDefault();
  // Leaflet 1.9 activates clusters on Enter. Space follows the same click path.
  if (event.type === "keyup") target.click();
}

function placeMarker(map: LeafletMap, place: Recommendation, language: Language) {
  const name = place.name[language];
  const text = guideText[language];
  const pin = document.createElement("button");
  pin.type = "button";
  pin.className = styles.mapPin;
  pin.title = name;
  pin.setAttribute("aria-label", name);
  pin.setAttribute("aria-expanded", "false");

  const details = document.createElement("div");
  details.className = styles.mapPlace;
  const title = document.createElement("strong");
  title.textContent = name;
  const district = document.createElement("span");
  district.textContent = place.district[language];
  const directions = document.createElement("a");
  directions.href = amapSearchUrl(place.mapQuery ?? place.name.zh);
  directions.target = "_blank";
  directions.rel = "noreferrer";
  directions.textContent = text.map;
  directions.setAttribute("aria-label", text.mapFor(name));
  const close = document.createElement("button");
  close.type = "button";
  close.className = styles.mapPlaceClose;
  close.textContent = "×";
  close.setAttribute("aria-label", mapText[language].close);
  details.append(title, district, directions, close);

  const placePin = marker(place.coordinates, {
    keyboard: false,
    icon: divIcon({
      html: pin,
      className: "",
      iconSize: [32, 32],
      iconAnchor: [16, 28],
      popupAnchor: [0, -21],
    }),
  }).bindPopup(details, {
    closeButton: false,
    maxWidth: 216,
    autoPanPaddingTopLeft: [16, 20],
    autoPanPaddingBottomRight: [60, 20],
  });

  function closeDetails() {
    placePin.closePopup();
    pin.focus({ preventScroll: true });
  }

  pin.addEventListener("focus", () => {
    if (pin.matches(":focus-visible")) map.panInside(place.coordinates, { padding: [20, 20], animate: false });
  });
  close.addEventListener("click", closeDetails);
  details.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.stopPropagation();
    closeDetails();
  });
  placePin.on("popupopen", () => {
    pin.setAttribute("aria-expanded", "true");
    if (pin.matches(":focus-visible")) directions.focus({ preventScroll: true });
  });
  placePin.on("popupclose", () => pin.setAttribute("aria-expanded", "false"));
  return placePin;
}

export function ExploreMap({ places, language }: { places: readonly Recommendation[]; language: Language }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap>(null);
  const text = mapText[language];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const options = {
      minZoom: 8,
      maxZoom: 19,
      zoomSnap: 0.25,
      zoomControl: false,
      scrollWheelZoom: false,
      gestureHandling: true,
      gestureHandlingOptions: { text: text.gestures, duration: 1000 },
    };
    const map = createMap(container, options) as LeafletMap & { gestureHandling: Handler };
    map.attributionControl.setPrefix(false);
    tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);
    mapRef.current = map;

    return () => {
      // The plugin restores native drag and zoom when disabled. Let Leaflet remove those handlers last.
      map.gestureHandling.disable();
      map.remove();
      mapRef.current = null;
    };
  }, [text]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    fitPlaces(map, places);
    const group = new MarkerClusterGroup({
      maxClusterRadius: 34,
      showCoverageOnHover: false,
      clusterLabel: (cluster) => guideText[language].placeCount(cluster.getChildCount()),
      iconCreateFunction: (cluster) => divIcon({
        className: styles.mapCluster,
        html: String(cluster.getChildCount()),
        iconSize: [34, 34],
      }),
    }) as MarkerClusterGroup & Layer; // The cluster package ships types for Leaflet 2, but also supports 1.9.
    group.addLayers(places.map((place) => placeMarker(map, place, language)));
    group.addTo(map);
    return () => { group.remove(); };
  }, [places, language]);

  return (
    <div className={styles.mapFrame}>
      <div className={styles.mapControls}>
        <button type="button" aria-label={text.zoomIn} title={text.zoomIn} onClick={() => mapRef.current?.zoomIn()}>
          <Plus aria-hidden="true" size={19} />
        </button>
        <button type="button" aria-label={text.zoomOut} title={text.zoomOut} onClick={() => mapRef.current?.zoomOut()}>
          <Minus aria-hidden="true" size={19} />
        </button>
        <button type="button" aria-label={text.fit} title={text.fit} onClick={() => fitPlaces(mapRef.current, places)}>
          <Maximize aria-hidden="true" size={17} />
        </button>
      </div>
      <div
        ref={containerRef}
        className={styles.mapCanvas}
        role="group"
        aria-label={text.label}
        onKeyDown={handleClusterSpace}
        onKeyUp={handleClusterSpace}
      />
    </div>
  );
}
