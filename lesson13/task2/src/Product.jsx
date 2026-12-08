import React from 'react';

const Product = () => {
    const { productId } = useParams();
    return (
        <div className="product">{productId}</div>
    )
}
export default Product;