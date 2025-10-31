import { useState } from "react";
import styled from "styled-components";
import { PrimaryButton } from "./CommonStyled";
import { useDispatch } from "react-redux";
import { productsCreate } from "../../features/productsSlice";
import { useSelector } from "react-redux";

const CreateProduct = () => {
  const dispatch = useDispatch(); 

  const [productImg, setProductImg] = useState("");
  const [name, setName] = useState("");
  const [brand, setBrand] = useState(""); 
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState("");
  
  const { createStatus } = useSelector((state) => state.products);

  // console.log(productImg);
  const handleProductImageUpload = (e) => {
    const file = e.target.files[0];
    TransFormFile(file);
  };

  const TransFormFile = (file) => {
    const reader = new FileReader();
    if (file) {
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        setProductImg(reader.result);
      };
    } else {
      setProductImg("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting product:", {
      name,
      brand,
      price,
      desc,
      image: productImg,
    });
    dispatch(
      productsCreate({
        name,
        brand,
        price,
        desc,
        image: productImg,
      })
    );
    
  };

  return (

    <StyledCreateProduct>
      <StyledForm onSubmit={handleSubmit}>
        <h3>Create Product</h3>
        <input
          type="file"
          accept="image/"
          onChange={handleProductImageUpload}
          required
        />
        <select onChange={(e) => setBrand(e.target.value)} required>
          <option value="">Select Brand</option>
          <option value="iPhone">iPhone</option>
          <option value="Samsong">Samsong</option>
          <option value="Vivo">Vivo</option>
          <option value="other">other</option>
        </select>
        <input
          type="text"
          required
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          required
          placeholder="Price"
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          type="text"
          required
          placeholder="Short Description"
          onChange={(e) => setDesc(e.target.value)}
        />
        {/* Button changes text based on status */}
        <PrimaryButton type="submit" disabled={createStatus === "loading"}>
          {createStatus === "loading" ? "Submitting..." : "Submit"}
        </PrimaryButton>
      </StyledForm>
      <ImagePreview>
        {productImg ? (
          <img src={productImg} alt="product image" />
        ) : (
          "Image Preview"
        )}
      </ImagePreview>
    </StyledCreateProduct>
  );
};

export default CreateProduct;

/* parent container: row layout */
const StyledCreateProduct = styled.div`
  display: flex;
  align-items: flex-start; /* top-align form & preview */
  justify-content: space-between;
  gap: 2rem; /* space between form and preview */
  
`;

/* form stays narrow on left */
const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  min-width: 220px;

  select,
  input {
    padding: 7px;
    min-height: 30px;
    outline: none;
    border-radius: 5px;
    border: 1px solid rgb(182, 182, 182);
    margin: 0.3rem 0;

    &:focus {
      border: 2px solid rgb(0, 208, 255);
    }
  }
`;

/* fixed-size preview box on the right */
const ImagePreview = styled.div`
  width: 300px; /* adjust as needed */
  height: 300px;
  border: 1px solid rgb(183, 183, 183);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: #fff;
  color: rgb(78, 78, 78);

  .placeholder {
    font-size: 14px;
    color: #777;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: contain; /* or cover */
    display: block;
  }
`;
