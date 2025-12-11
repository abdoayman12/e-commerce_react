import { Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';
import TopHeader from './componate/header/TopHeader';
import BoottmHeader from './componate/header/BottomHeader';
import Home from './page/home/Home';
import ProductDetails from './page/ProductDetails/ProductDetails';
import Cart from './page/cart/Cart';
import ToTop from './componate/ToTop';
import CategoryPage from './page/CategoryPage/CategoryPage';
import SearchPage from './page/SearchPage/SearchPage';
import CartProvider from './componate/context/CartAndFavoritesContext';
import FavPage from './page/favPage/FavPage';

function App() {
  return (
    <CartProvider>
      <div className='App'>
        <header>
          <TopHeader />
          <BoottmHeader />
        </header>
        <Toaster position="bottom-right" toastOptions={{
          style: {
            backgroundColor: '#e9e9e9',
            borderRadius: '5px',
            padding: '14px',
          }
        }}/>
        {/* this is componate to scroll top if changed pathName */}
        <ToTop />
        <AnimatePresence mode='wait'>
          <Routes>
            <Route path='/' element={<Home />}/>
            <Route path='/products/:productID' element={<ProductDetails />}/>
            <Route path='/category/:category' element={<CategoryPage />}/>
            <Route path='/cart' element={<Cart />}/>
            <Route path='/search' element={<SearchPage />}/>
            <Route path='/fav' element={<FavPage />}/>
          </Routes>
        </AnimatePresence>
      </div>
    </CartProvider>
  )
}
export default App;