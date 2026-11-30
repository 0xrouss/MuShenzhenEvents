import { cookies } from "next/headers";
import { chooseLanguage, languageCookie } from "./language";

export async function getRequestLanguage() {
  return chooseLanguage((await cookies()).get(languageCookie)?.value);
}
