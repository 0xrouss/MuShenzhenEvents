import type { Language } from "../../lib/events/types";
import type { PhotoCredit } from "./photo-credits";
import styles from "./photo-attribution.module.css";

const creditText = {
  en: { info: "Photo info", by: "Photo by ", edits: "resized and cropped" },
  zh: { info: "照片信息", by: "图片来源 ", edits: "已缩放并裁剪" },
};

export function PhotoAttribution({ credit, language }: { credit: PhotoCredit; language: Language }) {
  const { author, source, license } = credit;
  if (!license || license.name === "CC0") return null;

  const text = creditText[language];

  return (
    <details className={styles.photoInfo}>
      <summary>{text.info}</summary>
      <p>
        {text.by}<a href={source} target="_blank" rel="noreferrer">{author}</a>
        {" · "}<a href={license.url} target="_blank" rel="noreferrer">{license.name}</a>
        {" · "}{text.edits}
      </p>
    </details>
  );
}
