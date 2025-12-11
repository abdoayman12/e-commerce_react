import "./ProductDetails.css";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import SlideProduct from "../../componate/slideProduct/SlideProduct";
import ProductDetailsLouding from "./ProductDetailsLouding";
import ProductImages from "./ProductImages";
import ProductInfo from "./ProductInfo";
import PageAnimate from "../../componate/PageAnimate";

function ProductDetails() {
    const { productID } = useParams();
    const [productDetails, setProductDetails] = useState(null);
    const [louding, setLouding] = useState(true);
    useEffect(() => {
        const fetchApiProduct = async () => {
            try {
                const response = await fetch(
                    `https://dummyjson.com/products/${productID}`
                );
                const data = await response.json();
                setProductDetails(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLouding(false);
            }
        };
        fetchApiProduct();
    }, [productID]);
    return (
        <PageAnimate key={productID}>
            {louding ? (
                <ProductDetailsLouding />
            ) : !productDetails ? (
                <p>product is not found</p>
            ) : (
                <div className="item_details">
                    <div className="container">
                        <ProductImages productDetails={productDetails} />
                        <ProductInfo productDetails={productDetails} />
                    </div>
                    <SlideProduct
                        title={productDetails.category.replace("-", " ")}
                    />
                </div>
            )}
        </PageAnimate>
    );
}

export default ProductDetails;
