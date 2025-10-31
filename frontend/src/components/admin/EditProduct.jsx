import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import styled from "styled-components";
import { useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import { PrimaryButton } from "./CommonStyled";
import { useSelector } from "react-redux";
import { productsEdit } from "../../features/productsSlice";

export default function EditProduct({prodId}) {
  const [open, setOpen] = React.useState(false);
  const dispatch = useDispatch();
  const {allItems, editStatus} = useSelector(state=> state.products)

  const [currentProd, setCurrentProd] = useState({})

  const [previewImg, setPreviewImg] = useState("")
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
        setPreviewImg(reader.result)
      };
    } else {
      setProductImg("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log("Submitting product:", {
    //   name,
    //   brand,
    //   price,
    //   desc,
    //   image: productImg,
    // });
    dispatch(
      productsEdit({
        productImg,
        product: {
          ...currentProd,
          name: name,
          brand: brand,
          price: price,
          desc: desc,
        }
        
      })
    );
  };

  const handleClickOpen = () => {
    setOpen(true);

    let selectedProd = allItems.filter((item)=>item._id === prodId)
    selectedProd = selectedProd[0]
    // console.log(selectedProd)
    setCurrentProd(selectedProd)
    setPreviewImg(selectedProd.image.url); 
    setProductImg("")
    setBrand(selectedProd.brand)
    setName(selectedProd.name)
    setPrice(selectedProd.price)
    setDesc(selectedProd.desc)
  };

  const handleClose = () => {
    setOpen(false);
  };

  // const handleSubmit = (event) => {
  //   event.preventDefault();
  //   const formData = new FormData(event.currentTarget);
  //   const formJson = Object.fromEntries(formData.entries());
  //   const email = formJson.email;
  //   console.log(email);
  //   handleClose();
  // };

  return (
    <React.Fragment>
      <Edit onClick={handleClickOpen}>Edit</Edit>
      <Dialog
        open={open}
        onClose={handleClose}
        // fullWidth={true}
        // maxWidth={"md"}
      >
        <DialogTitle>Edit Product</DialogTitle>
        <DialogContent>
          <StyledEditProduct>
            <StyledForm onSubmit={handleSubmit}>
              <h3>Create Product</h3>
              <input
                type="file"
                accept="image/"
                onChange={handleProductImageUpload}
              
              />
              <select onChange={(e) => setBrand(e.target.value)} value={brand} required>
                <option value="">Select Brand</option>
                <option value="iPhone">iPhone</option>
                <option value="Samsong">Samsong</option>
                <option value="Vivo">Vivo</option>
                <option value="other">other</option>
              </select>
              <input
                type="text"
                value = {name}
                required
                placeholder="Name"
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="text"
                value = {price}
                required
                placeholder="Price"
                onChange={(e) => setPrice(e.target.value)}
              />
              <input
                type="text"
                value = {desc}
                required
                placeholder="Short Description"
                onChange={(e) => setDesc(e.target.value)}
              />
              {/* Button changes text based on status */}
              <PrimaryButton
                type="submit"
                disabled={editStatus === "loading"}
              >
                {editStatus === "loading" ? "Submitting..." : "Submit"}
              </PrimaryButton>
            </StyledForm>
            <ImagePreview>
              {previewImg ? (
                <img src={previewImg} alt="product image" />
              ) : (
                "Image Preview"
              )}
            </ImagePreview>
          </StyledEditProduct>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}

const Edit = styled.button`
  border: none;
  outline: none;
  padding: 2px 5px;
  color: white;
  border-radius: 3px;
  cursor: pointer;
  background-color: #4b70e2;
`;

/* parent container: row layout */
const StyledEditProduct = styled.div`
  display: flex;
  align-items: flex-start; /* top-align form & preview */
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
