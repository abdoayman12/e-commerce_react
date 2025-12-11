import React from 'react'

function ProductImages({productDetails}) {
    return (
        <div className="imgs_item">
            <div className="big-img">
                <img
                    id="big-img"
                    src={productDetails.images[0]}
                    alt={productDetails.title}
                />
            </div>
            <div className="sm-img">
                {productDetails.images.map((item) => {
                    return (
                        <img
                            onClick={() => document.getElementById("big-img").src = item}
                            key={item}
                            src={item}
                            alt={productDetails.title}
                        />
                    );
                })}
            </div>
        </div>
    )
}

export default ProductImages
