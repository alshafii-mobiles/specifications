import { Json } from ".";

type OUTPUTS = {
  brand: {
    name: string;
    slug: string;
  };
  model: {
    type: string;
    name: string;
    slug: string;
    image: string;
    status: string;
    launch: number;
  };
};

export default function models(brand: string, model: string) {
  if (brand == "" || model == "")
    throw Error("brand and model slugs is required");
  const path = `${brand}/${model}.json`;
  return Json<OUTPUTS>(path);
}
