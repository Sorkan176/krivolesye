import './CartButton.css'
import useShop from "../../context/useShop.ts";
import type {Good} from "../../types/goods.ts";

function CartButton({ good }: {good: Good}) {
  const {
    cart,
    addToCart,
    changeQuantity,
  } = useShop();

  const goodInCart = cart.find((item) => item.id === good.id);

  const handleChangeQuantity = async (goodId: number, quantity: number) => {
    try {
      await changeQuantity(goodId, quantity);
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddToCart = async (good: Good) => {
    try {
      await addToCart(good);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      {goodInCart ?
        <div className="cart-add-good__button">
          <button type="button"
                  className='text text_type_digits-small cart-add-good__button_minus'
                  onClick={() => handleChangeQuantity(goodInCart.id, goodInCart.quantity-1)}>-</button>
          <p className='text text_type_digits-default'>{goodInCart.quantity}</p>
          <button type="button"
                  className='text text_type_digits-small cart-add-good__button_plus'
                  onClick={() => handleChangeQuantity(goodInCart.id, goodInCart.quantity+1)}>+</button>
        </div> :
        <button type="button"
                className="button cart-add-good__button"
                aria-label="В корзину"
                onClick={() => handleAddToCart(good)}>
          <span className='cart-add-good__icon' />
        </button>
    }
    </>
  )
}

export default CartButton;