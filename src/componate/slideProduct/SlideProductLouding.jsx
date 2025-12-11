function SlideProductLouding() {
    return (
        <div className="slideProductLouding">
            <div className="slide-product slide">
                <div className="container">
                    <div className="top-product">
                        <h2 className="louding"></h2>
                        <p className="louding"></p>
                    </div>
                    <div className="productLouding">
                        {
                            [1,2,3].map((i)=>{
                                return(
                                    <div key={i} className="product">
                                        <div className="img-product louding"></div>
                                        <div className="content">
                                            <h5 className="louding"></h5>
                                            <p className="louding"></p>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SlideProductLouding;