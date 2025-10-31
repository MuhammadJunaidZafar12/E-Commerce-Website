import React from "react";
import { useState, useEffect } from "react";
import styled from "styled-components";
import { useParams } from "react-router-dom";
import axios from "axios";
import { setHeaders, url } from "../../features/api";
const Orders = () => {
  const params = useParams();

  const [order, setOrder] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // const fetchOrder = async () => {
    //   try {
    //     setLoading(true);

    //     const headers = setHeaders();
    //     // setHeaders returns { headers: { 'x-auth-token': token } }

    //     const res = await fetch(`${url}/orders/findOne/${params.id}`, {
    //       method: "POST",
    //       headers: headers.headers, // fetch only needs the headers object
    //     });

    //     if (!res.ok) {
    //       // handle errors like 401, 403, 500
    //       const errorText = await res.text();
    //       throw new Error(`Error ${res.status}: ${errorText}`);
    //     }

    //     const data = await res.json();
    //     console.log("Fetched order:", data);
    //     setOrder(data);
    //   } catch (err) {
    //     console.error("Error fetching order:", err.message);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    const fetchOrder = async () => {
      try {
        setLoading(true);

        const headers = setHeaders();

        const res = await fetch(`${url}/orders/findOne/${params.id}`, {
          method: "GET", // ✅ most likely GET
          headers: headers.headers, // ✅ if setHeaders returns { headers: { "x-auth-token": token } }
        });

        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(`Error ${res.status}: ${errorText}`);
        }

        const data = await res.json();
        console.log("Fetched order:", data);
        setOrder(data);
      } catch (err) {
        console.error("Error fetching order:", err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [params.id]);

  return (
    <StyledOrder>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <OrdersContainer>
            <h2>Order Detailes</h2>
            <p>
              Delivery Status:{" "}
              {order.delivry_status === "pending" ? (
                <Pending>Pending</Pending>
              ) : order.delivry_status === "dispatched" ? (
                <Dispatched>Dispatched</Dispatched>
              ) : order.delivry_status === "delivered" ? (
                <Delivered>Delivered</Delivered>
              ) : (
                "error"
              )}
            </p>
            <h3>Ordered Products</h3>
            <Items>
              {order.products?.map((product, index) => (
                <Item key={index}>
                  <span>{product.description}</span>
                  <span>{product.quantity}</span>
                  <span>
                    {"$" + (product.amount_total / 100).toLocaleString()}
                  </span>
                </Item>
              ))}
            </Items>
            <div>
              <h3>Total Price</h3>
              <p>{"$" + (order.total / 100).toLocaleString()}</p>
            </div>
            <div>
              <h3>Shipping Details</h3>
              <p>customer: {order.shipping?.name}</p>
              <p>City: {order.shipping?.address.city}</p>
              <p>Email: {order.shipping?.email}</p>
            </div>
          </OrdersContainer>
        </>
      )}
    </StyledOrder>
  );
};

export default Orders;

const StyledOrder = styled.div`
  margin: 5rem;
  display: flex;
  justify-content: center;
  h3 {
    margin: 1.5rem 0 0.5rem 0;
  }
`;

const OrdersContainer = styled.div`
  max-width: 500px;
  width: 100%;
  height: auto;
  box-shadow: rgba(100, 100, 111, 0.2) 0px 7px 29px 0px;
  border-radius: 5px;
  padding: 2rem;
`;

const Items = styled.div`
  span {
    margin-right: 1.5rem;
    &:first-child {
      font-weight: bold;
    }
  }
`;

const Item = styled.li`
  margin-left: 0.5rem;
  margin-bottom: 0.5rem;
`;

const Pending = styled.span`
  color: rgb(253, 181, 40);
  background: rgba(253, 181, 40, 0.2);
  border: none;
  outline: none;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-size: 0.9rem;
`;

const Dispatched = styled.span`
  color: rgb(38, 198, 249);
  background: rgba(38, 198, 249, 0.2);
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-size: 0.9rem;
`;

const Delivered = styled.span`
  color: rgb(102, 108, 255);
  background: rgba(102, 108, 255, 0.2);
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-size: 0.9rem;
`;
