import type { LocalizedText } from "./recommendations";

export type VisitReference = { label: LocalizedText; href: string };

export type VisitInformation = {
  about: LocalizedText;
  address?: LocalizedText;
  transit?: LocalizedText;
  hours?: LocalizedText;
  admission?: LocalizedText;
  tips?: readonly LocalizedText[];
  related?: readonly string[];
  references?: readonly VisitReference[];
};
