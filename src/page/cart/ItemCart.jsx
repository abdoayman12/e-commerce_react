import { FaTrashAlt } from "react-icons/fa";
import { useListCartContext } from "../../componate/context/CartAndFavoritesContext";
import { useNavigate } from "react-router-dom";

function ItemCart({ item }) {
    const {listCart, deletProductForCart, plusCount, minesCount} = useListCartContext();
    const navigation = useNavigate();
    return (
        <div className="itemCart">
            <div className="imgName">
                <img onClick={() => navigation(`/products/${item.id}`)} src={item.images[0]} alt="img cart item" />
                <div className="info_item">
                    <h4 className="name">{item.title}</h4>
                    <p className="price">$ {item.price}</p>
                    <div className="quantity_control">
                        <button onClick={() => minesCount(item.id, listCart)}>-</button>
                        <span className="quantity">{item.count}</span>
                        <button onClick={() => plusCount(item.id, listCart)}>+</button>
                    </div>
                </div>
            </div>
            <div onClick={() => deletProductForCart(item.id, listCart)} className="delet">
                <FaTrashAlt />
            </div>
        </div>
    );
}

export default ItemCart;
