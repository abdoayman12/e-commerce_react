import './categoryPage.css'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import Product from '../../componate/slideProduct/Product';
import SlideProductLouding from '../../componate/slideProduct/SlideProductLouding';
import PageAnimate from '../../componate/PageAnimate';

function CategoryPage() {
    const {category} = useParams();
    const [categoryProduct, setCategoryProduct] = useState([])
    const [louding, setLouding] = useState(true);
    useEffect(() =>{
        fetch(`https://dummyjson.com/products/category/${category}`)
        .then(res => res.json())
        .then(data => {
            setCategoryProduct(data);
        })
        .catch(error => console.error(error))
        .finally(() => setLouding(false));
    }, [category]);
    return (
        <PageAnimate key={category}>
            <div className='category_product'>
                {
                    louding ? (
                        <SlideProductLouding key={category}/>
                    ) : (
                        <div className="container">
                            <div className="top-product">
                                <h2>{`${category.replace("-", " ")}: ${categoryProduct.limit}`}</h2>
                                <p>
                                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deleniti,
                                    aliquid!
                                </p>
                            </div>
                            <div className="products">
                                {
                                    categoryProduct.products.map(item =>{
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

export default CategoryPage;