import { Json } from ".";

type OUTPUTS = {
  brand: {
    name: string;
    slug: string;
  };
  page: {
    type: string;
    next?: number;
    current: number;
  };
  models: {
    name: string;
    slug: string;
    image: string;
    codes?: string;
  }[];
};

export default function pages(brand: string, type: string, page: number) {
  if (brand == "" || type == "")
    throw Error("brand and type slugs is required");
  const path = `pages/${brand}/${type}/${page}.json`;
  return Json<OUTPUTS>(path);
}
