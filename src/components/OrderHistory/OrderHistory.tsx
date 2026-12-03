import './OrderHistory.css'
import {useEffect, useState} from "react";
import {getOrders} from "../../api/orders.ts";
import {Link} from "react-router-dom";
import Loading from "../Loading/Loading.tsx";
import type {Order} from "../../types/orders.ts";


function OrderHistory() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');


  useEffect(() => {
    let cancelled = false;

    async function loadOrders() {
      try {
        const data = await getOrders();

        if (!data) throw new Error("Error getting orders.");

        if (!cancelled) {
          setOrders(data);
        }
      } catch (error) {
        console.error('Orders loading error:', error);

        if (!cancelled) {
          setError('Не удалось загрузить историю заказов');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadOrders();

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return <Loading text='Загрузка заказов...'/>;
  }

  if (error) {
    return <p className='text text_type_main-medium'>{error}</p>;
  }

  if (orders.length === 0) {
    return <p className='text text_type_main-medium'>У вас пока нет заказов</p>;
  }


  return (
    <section className="order-history">
      {orders.map((order) => (
        <div key={order.id} className='order-wrapper'>
          <article className="order-card">
            <h3 className="text text_type_main-medium order-card__title">
              Заказ № {order.id.slice(0, 8)}
            </h3>

            <p className="text text_type_main-default order-card__date">
              Дата: {new Date(order.created_at).toLocaleDateString('ru-RU')}
            </p>

            <p className="text text_type_main-default order-card__status">
              Статус: {order.status}
            </p>
            <ul className="order-card__items">
              {order.order_items.map((item) => (
                <li key={item.id} className="order-card__item">
                  <Link to={`/good/${item.good_id}`}>
                    <img
                      className="order-card__image"
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                    />
                  </Link>

                  <div className="order-card__item-info">
                    <h3 className="text text_type_main-default order-card__item-title">
                      {item.title}
                    </h3>

                    <p className="text text_type_main-default order-card__item-price">
                      {item.quantity} шт. × {item.price} ₽
                    </p>
                  </div>

                  <strong className="text text_type_digits-default order-card__item-total">
                    {item.quantity * item.price} ₽
                  </strong>
                </li>
              ))}
            </ul>

            <strong className="text text_type_digits-medium order-card__total">
              Итого: {order.total} ₽
            </strong>
          </article>
        </div>
      ))}
    </section>
  );
}

export default OrderHistory;