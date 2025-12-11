import './searchPage.css';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SlideProductLouding from '../../componate/slideProduct/SlideProductLouding';
import Product from '../../componate/slideProduct/Product';
import PageAnimate from '../../componate/PageAnimate';

function SearchPage() {
    const query = new URLSearchParams(useLocation().search).get("query");
    const [productsResult, setProductsResult] = useState([]);
    const [louding, setLouding] = useState(true);
    useEffect(() =>{
        if (query){
            fetch(`https://dummyjson.com/products/search?q=${query}`)
            .then(res => res.json())
            .then(data =>{
                setProductsResult(data.products || []);
            })
            .catch(error => console.error(error))
            .finally(() => setLouding(false));
        }
    }, [query]);
    return (
        <PageAnimate key={query}>
            <div className='search_product'>
                {
                    louding ? (
                        <SlideProductLouding key={query}/>
                    ) : productsResult.length < 1 ? (
                        <div className="container">
                            <p>No Results found.</p>
                        </div>
                    ) : (
                        <div className="container">
                            <div className="top-product">
                                <h2>{`Results for : ${query}`}</h2>
                            </div>
                            <div className="products">
                                {
                                    productsResult.map(item =>{
                                        return(
                                            <Product key={item.id} product={item}/>
                                        )
                                    })
                                }
                            </div>
                        </div>
                    )
                }
            </div>
        </PageAnimate>
    )
}

export default SearchPage;