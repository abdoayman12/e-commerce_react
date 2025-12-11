import "./header.css";
import logo from "../../img/logo.png";
import { Link } from "react-router-dom";
import { BsCart4 } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa";
import { useListCartContext } from "../context/CartAndFavoritesContext";
import FormSearch from "./FormSearch";

function TopHeader() {
    const { listCart, favorites } = useListCartContext();
    return (
        <div className="top_header">
            <div className="container">
                <Link className="logo" to={"/"}>
                    <img src={logo} alt="logo img" />
                </Link>
                <FormSearch />
                <div className="icon-btn">
                    <div className="icon">
                        <Link to={'/fav'}>
                            <FaRegHeart />
                            <span className="count">{favorites.length}</span>
                        </Link>
                    </div>
                    <div className="icon">
                        <Link to={"/cart"}>
                            <BsCart4 />
                            <span className="count">{listCart.length}</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TopHeader;
