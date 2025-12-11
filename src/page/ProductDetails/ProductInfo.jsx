import {
    TiShoppingCart,
    TiStarFullOutline,
    TiStarHalfOutline,
} from "react-icons/ti";
import { FaRegHeart, FaShare } from "react-icons/fa";
import { useListCartContext } from "../../componate/context/CartAndFavoritesContext";
import toast from "react-hot-toast";

function ProductInfo({ productDetails }) {
    const { listCart, addProductInCart, showToast, favorites, addProductInFavorites } = useListCartContext();
    // Cart
    const isInCart = listCart.some((item) => item.id === productDetails.id);
    function handleAddedToCart() {
        addProductInCart(productDetails, listCart);
        showToast(productDetails);
    }
    // Favorites
    const isInfav = favorites.some((item) => item.id === productDetails.id);
    function handleAddedToFav() {
        addProductInFavorites(productDetails, favorites);
        isInfav
            ? toast.error(`${productDetails.title} Removed From Favorites`)
            : toast.success(`${productDetails.title} Added In Favorites`);
    }
    return (
        <div className="info-product">
            <h1 className="name">{productDetails.title}</h1>
            <div className="star">
                <TiStarFullOutline />
                <TiStarFullOutline />
                <TiStarFullOutline />
                <TiStarFullOutline />
                <TiStarHalfOutline />
            </div>
            <p className="price">$ {productDetails.price}</p>
            <h5>
                Availability: <span>{productDetails.availabilityStatus}</span>
            </h5>
            <h5>
                Brand: <span>{productDetails.brand}</span>
            </h5>
            <p className="desc">{productDetails.description}</p>
            <h5 className="stock">
                <span>
                    Hurry Up! Only {productDetails.stock} products left in
                    stock.
                </span>
            </h5>
            <button
                onClick={handleAddedToCart}
                className={`btn ${isInCart ? "inCart" : ""}`}
            >
                {isInCart ? "item in cart" : "add to card"} <TiShoppingCart />
            </button>
            <div className="icons">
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

export default ProductInfo;
