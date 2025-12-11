import { useListCartContext } from '../../componate/context/CartAndFavoritesContext';
import PageAnimate from '../../componate/PageAnimate';
import Product from '../../componate/slideProduct/Product';
import './favPage.css';

function FavPage() {
    const { favorites } = useListCartContext();
    return (
        <PageAnimate>
            <div className='fav_product'>
                <div className="container">
                    <div className="top-product">
                        <h2>Your Favorites</h2>
                    </div>
                    {
                        favorites.length < 1 ? (
                            <p>No Favorites Products yet.</p>
                        ) : (
                            <div className="products">
                                {
                                    favorites.map(item =>{
                                        return(
                                            <Product key={item.id} product={item}/>
                                        )
                                    })
                                }
                            </div>
                        )
                    }
                </div>
            </div>
        </PageAnimate>
    )
}

export default FavPage;