export function amapSearchUrl(keyword: string, city = "深圳"): string {
  const params = new URLSearchParams({ keyword, city, view: "map", src: "muShenzhen", callnative: "1" });
  return `https://uri.amap.com/search?${params}`;
}
