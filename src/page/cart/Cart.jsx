import { useListCartContext } from '../../componate/context/CartAndFavoritesContext';
import ItemCart from './itemCart';
import './cart.css';
import PageAnimate from '../../componate/PageAnimate';

function Cart() {
    const {listCart} = useListCartContext();
    const totalPrice = listCart.reduce((acc, item) => acc + item.price * item.count, 0);
    return (
        <PageAnimate>
            <div className='checkout'>
                <div className="ordersummary">
                    <h1>Order Summary</h1>
                    <div className="itemsInCart">
                        {
                            listCart.length === 0 ? (
                                <p>Your Cart is empty.</p>
                            ) : (
                                listCart.map(item => <ItemCart key={item.id} item={item}/>)
                            )
                        }
                    </div>
                    <div className="bottom_summary">
                        <div className="shop_table">
                            <p>total:</p>
                            <span className='total_checkout'>${(totalPrice).toFixed(2)}</span>
                        </div>
                        <div className="button_dev">
                            <button type='submit'>place order</button>
                        </div>
                    </div>
                </div>
            </div>
        </PageAnimate>
    )
}
export default Cart;