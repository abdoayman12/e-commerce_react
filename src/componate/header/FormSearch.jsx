import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function FormSearch() {
    const [inputSearch, setInputSearch] = useState("");
    const [suggtion, setSuggtion] = useState([]);
    const navigate = useNavigate();
    function handleSubmit(e) {
        e.preventDefault();
        if (inputSearch.trim()) {
            navigate(`/search?query=${encodeURIComponent(inputSearch.trim())}`);
        } else {
            navigate(`/`);
        }
        setSuggtion([]);
    }
    useEffect(() => {
        const fetchSuggtion = async () => {
            if (inputSearch.trim().length < 1) {
                setSuggtion([]);
                return;
            }
            try {
                const res = await fetch(
                    `https://dummyjson.com/products/search?q=${inputSearch}`
                );
                const data = await res.json();
                setSuggtion(data.products.slice(0, 5) || []);
            } catch (error) {
                console.error(error);
                setSuggtion([]);
            }
        };
        const dubonuce = setTimeout(() => {
            fetchSuggtion();
        }, 300);
        return () => clearTimeout(dubonuce);
    }, [inputSearch]);
    return (
        <div className="container-form">
            <form onSubmit={handleSubmit} className="box-search">
                <input
                    type="text"
                    id="search"
                    name="search"
                    placeholder="Search for products"
                    autoComplete="off"
                    value={inputSearch}
                    onChange={(e) => setInputSearch(e.target.value)}
                />
                <button type="submit">
                    <FaSearch />
                </button>
            </form>
            {suggtion.length > 0 && (
                <ul className="search_result">
                    {suggtion.map((item) => (
                        <li
                            onClick={() => {
                                navigate(`/products/${item.id}`);
                                setInputSearch("");
                            }}
                            key={item.id}
                        >
                            <img src={item.images[0]} alt="product img" />
                            <span>{item.title}</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default FormSearch;