import { supabase } from '../lib/supabase.ts';
import type {Good, ServerGood} from "../types/goods.ts";


export async function getGoods(): Promise<Good[]> {
  const { data, error } = await supabase
    .from('goods')
    .select(`
      id,
      title,
      price,
      created_at,
      categories (
        id,
        slug,
        name
      ),
      fandoms (
        id,
        slug,
        name
      ),
      good_images (
        id,
        storage_path,
        alt,
        position
      )
    `)
    .order('created_at', { ascending: false })
    .order('position', {
      referencedTable: 'good_images',
      ascending: true,
    });

  if (error) throw error;

  if (data) return adaptGoods(data);

  return [];
}

export function adaptGoods(goods: ServerGood[]): Good[] {
  return goods.map((good) => ({
    id: good.id,
    title: good.title,
    fandom: good.fandoms.slug,
    price: Number(good.price),
    category: good.categories.slug,

    images: [...good.good_images]
      .sort((a, b) => a.position - b.position)
      .map((image) => {
        const { data } = supabase.storage
          .from('goods')
          .getPublicUrl(image.storage_path);

        return {
          imageId: image.id,
          src: data.publicUrl,
          alt: image.alt,
        };
      }),

  }));
}