export type GoodImage = {
  imageId: number;
  src: string;
  alt: string;
}

export type Good = {
  id: number;
  title: string;
  fandom: string;
  price: number;
  category: string;
  images: GoodImage[];
}


type ServerImage = {
  id: number;
  storage_path: string;
  alt: string;
  position: number;
}

export type ServerGood = {
  id: number;
  title: string;
  fandoms: { id: number; slug: string; name: string };
  categories: { id: number; slug: string; name: string };
  price: number;
  good_images: ServerImage[];
  created_at: string;
}