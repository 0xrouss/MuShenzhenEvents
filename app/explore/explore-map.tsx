import { divIcon, map as createMap, marker, tileLayer, type Handler, type Layer, type Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-gesture-handling";
import "leaflet-gesture-handling/dist/leaflet-gesture-handling.css";
import { MarkerClusterGroup } from "leaflet.markercluster";
import { Maximize, Minus, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, type KeyboardEvent } from "react";
import type { Language } from "../../lib/events/types";
import { guideText, type Coordinates, type LocalizedText } from "./recommendations";
import styles from "./explore.module.css";

export type MapLocation = {
  id?: string;
  name: LocalizedText;
  coordinates: Coordinates;
  subtitle?: LocalizedText;
  href?: string;
};

export type MapSelection = {
  placeId: string;
  keyboardTrigger?: HTMLButtonElement;
};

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

function fitPlaces(map: LeafletMap | null, places: readonly MapLocation[]) {
  if (!map) return;
  map.closePopup();
  map.fitBounds(places.map((place) => place.coordinates), {
    paddingTopLeft: [24, 28],
    paddingBottomRight: [60, 28],
    maxZoom: places.length === 1 ? 16 : 14,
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

function placeMarker(map: LeafletMap, place: MapLocation, language: Language, router: ReturnType<typeof useRouter>) {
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
  details.append(title);
  if (place.subtitle) {
    const subtitle = document.createElement("span");
    subtitle.textContent = place.subtitle[language];
    details.append(subtitle);
  }
  const close = document.createElement("button");
  close.type = "button";
  close.className = styles.mapPlaceClose;
  close.textContent = "×";
  close.setAttribute("aria-label", mapText[language].close);
  let popupAction: HTMLElement = close;
  const href = place.href;
  if (href) {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = text.visitorInfo;
    link.setAttribute("aria-label", text.visitorInfoFor(name));
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      router.push(href);
    });
    popupAction = link;
    details.append(link);
  }
  details.append(close);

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

  function focusDetails() {
    popupAction.focus({ preventScroll: true });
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
    if (href) router.prefetch(href);
    if (pin.matches(":focus-visible")) focusDetails();
  });
  placePin.on("popupclose", () => pin.setAttribute("aria-expanded", "false"));
  return { place, layer: placePin, focusDetails };
}

export function ExploreMap({ places, language, label, selection }: {
  places: readonly MapLocation[];
  language: Language;
  label?: string;
  selection?: MapSelection;
}) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap>(null);
  const markersRef = useRef<{ group: MarkerClusterGroup; pins: ReturnType<typeof placeMarker>[] }>(null);
  const pendingSelectionRef = useRef<MapSelection>(null);
  const text = mapText[language];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const options = {
      minZoom: 8,
      maxZoom: 19,
      zoomSnap: 0.25,
      zoomControl: false,
      zoomAnimation: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      scrollWheelZoom: false,
      gestureHandling: true,
      gestureHandlingOptions: { text: text.gestures, duration: 1000 },
    };
    const map = createMap(container, options) as LeafletMap & { gestureHandling: Handler };
    map.attributionControl.setPrefix(false);
    tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a> · ODbL',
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
      animate: false, // Keep marker changes in sync with programmatic map moves and resets.
      showCoverageOnHover: false,
      clusterLabel: (cluster) => guideText[language].placeCount(cluster.getChildCount()),
      iconCreateFunction: (cluster) => divIcon({
        className: styles.mapCluster,
        html: String(cluster.getChildCount()),
        iconSize: [34, 34],
      }),
    }) as MarkerClusterGroup & Layer; // The cluster package ships types for Leaflet 2, but also supports 1.9.
    const pins = places.map((place) => placeMarker(map, place, language, router));
    group.addLayers(pins.map(({ layer }) => layer));
    group.addTo(map);
    markersRef.current = { group, pins };
    return () => {
      markersRef.current = null;
      group.remove();
    };
  }, [places, language, router]);

  useEffect(() => {
    if (!selection) return;
    const map = mapRef.current;
    const markers = markersRef.current;
    const target = markers?.pins.find(({ place }) => place.id === selection.placeId);
    if (!map || !markers || !target) return;

    pendingSelectionRef.current = selection;
    const { group } = markers;
    const { layer, place } = target;
    const frame = requestAnimationFrame(() => {
      if (pendingSelectionRef.current !== selection || markersRef.current !== markers) return;

      map.setView(place.coordinates, Math.max(map.getZoom(), 15), { animate: false });
      if (group.getVisibleParent(layer) !== layer) {
        map.setView(place.coordinates, map.getMaxZoom(), { animate: false });
        const cluster = group.getVisibleParent(layer);
        // Center the remaining cluster before it spreads out overlapping pins.
        if (cluster && cluster !== layer) map.panTo(cluster.getLatLng(), { animate: false });
      }

      group.zoomToShowLayer(layer, () => {
        if (pendingSelectionRef.current !== selection || markersRef.current !== markers) return;
        pendingSelectionRef.current = null;
        layer.openPopup();
        if (selection.keyboardTrigger === document.activeElement) target.focusDetails();
      });
    });

    return () => {
      pendingSelectionRef.current = null;
      cancelAnimationFrame(frame);
    };
  }, [selection]);

  function resetView() {
    pendingSelectionRef.current = null;
    fitPlaces(mapRef.current, places);
  }

  return (
    <div className={styles.mapFrame}>
      <div className={styles.mapControls}>
        <button type="button" aria-label={text.zoomIn} title={text.zoomIn} onClick={() => mapRef.current?.zoomIn()}>
          <Plus aria-hidden="true" size={19} />
        </button>
        <button type="button" aria-label={text.zoomOut} title={text.zoomOut} onClick={() => mapRef.current?.zoomOut()}>
          <Minus aria-hidden="true" size={19} />
        </button>
        <button type="button" aria-label={text.fit} title={text.fit} onClick={resetView}>
          <Maximize aria-hidden="true" size={17} />
        </button>
      </div>
      <div
        ref={containerRef}
        className={styles.mapCanvas}
        role="group"
        aria-label={label ?? text.label}
        onKeyDown={handleClusterSpace}
        onKeyUp={handleClusterSpace}
      />
    </div>
  );
}
