import { TiStarFullOutline, TiStarHalfOutline } from "react-icons/ti";
import { FaShare, FaCartArrowDown, FaRegHeart } from "react-icons/fa";
import { BsCartDashFill } from "react-icons/bs";
import { Link } from "react-router-dom";
import { useListCartContext } from "../context/CartAndFavoritesContext";
import { FaCheck } from "react-icons/fa";
import toast from "react-hot-toast";

function Product({ product }) {
    const {
        listCart,
        addProductInCart,
        deletProductForCart,
        showToast,
        favorites,
        addProductInFavorites,
    } = useListCartContext();
    const isInCart = listCart.some((item) => item.id === product.id);
    function handleAddedToCart() {
        addProductInCart(product, listCart);
        showToast(product);
    }
    const isInfav = favorites.some((item) => item.id === product.id);
    function handleAddedToFav() {
        addProductInFavorites(product, favorites);
        isInfav
            ? toast.error(`${product.title} Removed From Favorites`)
            : toast.success(`${product.title} Added In Favorites`);
    }
    return (
        <div className="product">
            <p className={`textinCart ${isInCart ? "show" : ""}`}>
                <FaCheck /> In Cart
            </p>
            <Link to={`/products/${product.id}`}>
                <div className="img-product">
                    <img src={product.images[0]} alt="img this product" />
                </div>
                <p className="name">{product.title}</p>
                <div className="star">
                    <TiStarFullOutline />
                    <TiStarFullOutline />
                    <TiStarFullOutline />
                    <TiStarFullOutline />
                    <TiStarHalfOutline />
                </div>
                <span className="price">$ {product.price}</span>
            </Link>
            <div className="icons">
                {isInCart ? (
                    <span
                        onClick={() =>
                            deletProductForCart(product.id, listCart)
                        }
                    >
                        <BsCartDashFill />
                    </span>
                ) : (
                    <span onClick={handleAddedToCart}>
                        <FaCartArrowDown />
                    </span>
                )}
                <span className={isInfav ? "active" : ""} onClick={handleAddedToFav}>
                    <FaRegHeart />
                </span>
                <span>
                    <FaShare />
                </span>
            </div>
        </div>
    );
}
export default Product;
