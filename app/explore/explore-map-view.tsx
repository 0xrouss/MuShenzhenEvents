"use client";

import dynamic from "next/dynamic";
import styles from "./explore.module.css";

export const ExploreMapView = dynamic(() => import("./explore-map").then((mod) => mod.ExploreMap), {
  ssr: false,
  loading: () => <div className={styles.mapFrame} aria-hidden="true" />,
});
