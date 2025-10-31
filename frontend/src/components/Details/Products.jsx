import { useState, useEffect } from "react";
import styled from "styled-components";
import { useParams } from "react-router-dom";
import { setHeaders, url } from "../../features/api";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../../features/cartSlice";

const Product = () => {
  const params = useParams();
  const navigate = useNavigate()
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  
  // get order stats
useEffect(() => {
  setLoading(true);

  fetch(`${url}/products/find/${params.id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...setHeaders()?.headers, // if setHeaders returns { headers: {...} }
    },
  })
    .then((res) => {
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      return res.json();
    })
    .then((data) => {
      console.log("Product", data);
      setProduct(data); // set product data
    })
    .catch((err) => {
      console.log(err);
    })
    .finally(() => {
      setLoading(false);
    });
}, []);


  const handleAddToCart = (product)=>{
    dispatch(addToCart(product));
    navigate('/cart')
  }
  return (
    <StyledProduct>
      <ProductContainer>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <ImageContainer>
              <img src={product.image?.url} alt="Product" />
            </ImageContainer>
            <ProductDetailes>
              <h3>{product.name}</h3>
              <p><span>Brand:</span> {product.brand}</p>
              <p><span>Description:</span> {product.desc}</p>
              <Price>${product.price?.toLocaleString()}</Price>
              <button className = "product-add-to-cart" onClick={()=>handleAddToCart(product)}>
                Add to Cart
              </button>
            </ProductDetailes>
          </>
        )}
      </ProductContainer>
    </StyledProduct>
  );
};

export default Product;

const StyledProduct = styled.div`
  margin: 5rem;
  display: flex;
  justify-content: center;
`;

const ProductContainer = styled.div`
  max-width: 500px;
  width: 100%;
  height: auto;
  display: flex;
  box-shadow: rgba(100, 100, 111, 0.2) 0 7px 29px 0;
  border-radius: 5px;
  padding: 2rem;
`;

const ImageContainer = styled.div`
  flex: 1;
  img {
    width: 100%;
  }
`;

const ProductDetailes = styled.div`
  flex: 2;
  margin-left: 2rem;
  h3 {
    font-size: 35;
  }
  p span {
    font-weight: bold;
  }
`;

const Price = styled.div`
  margin: 1rem 0;
  font-weight: bold;
  font-size: 25px;
`;
