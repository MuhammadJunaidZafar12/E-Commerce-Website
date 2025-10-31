import { useState, useEffect } from "react";
import styled from "styled-components";
import { setHeaders, url } from "../../../features/api";
import moment from "moment";
import axios from "axios";
const Transections = () => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  // console.log(orders);

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      try {
        const res = await axios.get(`${url}/orders/?new=true`, setHeaders());
        setOrders(res.data);
      } catch (err) {
        console.log(err);
      }
      setIsLoading(false);
    }

    fetchData();
  }, []);

  return (
    <StyledTransections>
      {isLoading ? (
        <p>Transections loading...</p>
      ) : (
        <>
          <h3>Latest Transections</h3>
          {orders?.map((order, index) => (
            <Transection key={index}>
              <p>{order.shipping.name}</p>
              <p>${(order.total / 100).toLocaleString()}</p>
              <p>{moment(order.createdAt).fromNow()}</p>
            </Transection>
          ))}
        </>
      )}
    </StyledTransections>
  );
};

export default Transections;

const StyledTransections = styled.div`
  background: rgb(48, 51, 78);
  color: rgba(234, 234, 255, 0.87);
  padding: 1rem;
  border-radius: 5px;
`;

const Transection = styled.div`
  display: flex;
  font-size: 0.9rem;
  margin-top: 1rem;
  padding: 0.5rem;
  border-radius: 3px;
  background: rgba(38, 198, 249, 0.12);
  p {
    flex: 1;
  }
  &:nth-child(even) {
    background: rgba(102, 108, 255, 0.12);
  }
`;
