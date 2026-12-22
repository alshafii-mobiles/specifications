import { Json } from ".";

type OUTPUTS = {
  brand: { name: string; slug: string };
  pages: Record<string, number>;
  models: Record<string, number>;
}[];

export default function brands() {
  return Json<OUTPUTS>("brands.json");
}
