import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const ListCartContext = createContext();

function CartProvider({ children }) {
    // favorites
    const [favorites, setFavorites] = useState(
        () => JSON.parse(localStorage.getItem("favoritesItem")) ?? []
    );
    // function add product in favorites
    const addProductInFavorites = (item, prevStat) => {
        if (prevStat.some((i) => i.id === item.id))
            setFavorites(prevStat.filter((i) => i.id !== item.id));
        else setFavorites([...prevStat, item]);
    };
    useEffect(() => {
        // save favorites product in localStorage
        localStorage.setItem("favoritesItem", JSON.stringify(favorites));
    }, [favorites]);
    // cart
    const [listCart, setListCart] = useState(
        () => JSON.parse(localStorage.getItem("listCart")) ?? []
    );
    const navigate = useNavigate();
    // function add product in cart
    const addProductInCart = (item, prevStat) => {
        setListCart([...prevStat, { ...item, count: 1 }]);
    };
    // function delet product for cart
    const deletProductForCart = (id, prevStat) => {
        setListCart(prevStat.filter((i) => i.id !== id));
    };
    // function plus product count
    const plusCount = (id, prevStat) => {
        let newArr = prevStat.map((i) => {
            if (i.id === id) {
                return { ...i, count: i.count + 1 };
            } else {
                return i;
            }
        });
        setListCart(newArr);
    };
    // function mines product count
    const minesCount = (id, prevStat) => {
        let newArr = prevStat.map((i) => {
            if (i.id === id && i.count > 1) {
                return { ...i, count: i.count - 1 };
            } else {
                return i;
            }
        });
        setListCart(newArr);
    };
    // show toast when cart change
    const showToast = (item) => {
        toast.success(
            <div className="toast">
                <img src={item.images[0]} alt="product img" />
                <div className="toast_content">
                    <strong>{item.title}</strong>
                    Added In Cart
                    <button className="btn" onClick={() => navigate("/cart")}>
                        view cart
                    </button>
                </div>
            </div>,
            { duration: 3500 }
        );
    };
    useEffect(() => {
        // save cart product in localStorage
        localStorage.setItem("listCart", JSON.stringify(listCart));
    }, [listCart]);
    return (
        <ListCartContext.Provider
            value={{
                listCart,
                favorites,
                addProductInCart,
                deletProductForCart,
                plusCount,
                minesCount,
                showToast,
                addProductInFavorites,
            }}
        >
            {children}
        </ListCartContext.Provider>
    );
}
// eslint-disable-next-line react-refresh/only-export-components
export const useListCartContext = () => useContext(ListCartContext);
export default CartProvider;
