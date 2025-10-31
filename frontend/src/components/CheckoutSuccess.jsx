import { useEffect } from "react"
import {useSelector, useDispatch} from "react-redux"
import styled from "styled-components"

import { clearCart, getTotal } from "../features/cartSlice"

const CheckoutSuccess = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(clearCart());
  }, [dispatch])
  
  useEffect(() => {
    dispatch(getTotal());
  }, [cart, dispatch])
  
  return ( 
    <Container>
      <h2>Checkout Successfull</h2>
      <p>Your order might take some time to process</p>
      <p>Check your order status at your profile after 5 min</p>
      <p>
        Incase of any issues, please contact us at{" "}
        <strong>junaidzafar434@.com</strong>
      </p>
    </Container>
  )
}

export default CheckoutSuccess

const Container = styled.div`
  height: 80vh;
  max-width: 800px;
  width: 100%;
  margin: auto;
  margin-top: 10vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  h2 {
    margin-bottom: 0.5rem;
    color: #029e02;
  }
`;
