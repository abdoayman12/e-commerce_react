import "./header.css";
import { IoCloseSharp, IoMenu } from "react-icons/io5";
import { IoMdArrowDropdown } from "react-icons/io";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaUserPlus } from "react-icons/fa6";
import { PiSignIn } from "react-icons/pi";

// this is array links
const linksNav = [
    { title: "home", links: "/" },
    { title: "About", links: "/About" },
    { title: "Accessories", links: "/Accessories" },
    { title: "Blog", links: "/Blog" },
    { title: "Contact", links: "/Contact" },
];
function BottomHeader() {
    const location = useLocation();
    const [categories, setCategories] = useState([]);
    const [showList, setShowList] = useState(false);
    const [showMune, setShowMune] = useState(false);
    useEffect(() => {
        fetch("https://dummyjson.com/products/categories")
            .then((response) => response.json())
            .then((data) => setCategories(data))
            .catch((error) => {
                console.error(error);
            });
    }, [categories]);
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setShowList(false);
        setShowMune(false);
    }, [location.pathname]);
    return (
        <div className="bottomHeader">
            <div className="container">
                <nav className="nav">
                    <div onClick={() => setShowMune(true)} className="icon_Nav">
                        <IoMenu />
                    </div>
                    {showMune ? (
                        <div className="pop-up">
                            <ul className="modal">
                                <li style={{ textAlign: "right" }}>
                                    <button
                                        onClick={() => setShowMune(false)}
                                        className="close-icon"
                                    >
                                        <IoCloseSharp />
                                    </button>
                                </li>
                                {linksNav.map((item) => {
                                    return (
                                        <li key={item.id}>
                                            <Link to={item.links}>
                                                {item.title}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ) : null}
                    <div className="category-nav">
                        <div
                            onClick={() => {
                                setShowList(!showList);
                            }}
                            className="btn-category"
                        >
                            <h3>Browse Category</h3>
                            <IoMdArrowDropdown />
                        </div>
                        <div className={showList ? "list show" : "list"}>
                            {categories.map((categorie) => (
                                <Link
                                    key={categorie.slug}
                                    to={`/category/${categorie.slug}`}
                                >
                                    {categorie.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                    <ul className="links-nav">
                        {linksNav.map((item) => {
                            return (
                                <li
                                    className={
                                        location.pathname === item.links
                                            ? "active"
                                            : ""
                                    }
                                    key={item.links}
                                >
                                    <Link to={item.links}>{item.title}</Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
                <div className="icons">
                    <PiSignIn />
                    <FaUserPlus />
                </div>
            </div>
        </div>
    );
}

export default BottomHeader;
