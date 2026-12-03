export type ServerOrder = {
  id: string;
  status: string;
  total: number;
  created_at: string
  order_items: ServerOrderItem[];
}

type ServerOrderItem = {
  id: number;
  good_id: number | null;
  title: string;
  price: number;
  quantity: number;
  image_path: string;
}

export type OrderItem = ServerOrderItem & {image: string}

export type Order = Omit<ServerOrder, 'order_items'> & {
  order_items: OrderItem[];
};