import styled from "styled-components";
import {useSelector} from 'react-redux'

const AllTimeData = () => {

    const {allItems} = useSelector(state=>state.products)
    const {list} = useSelector(state=>state.users)
    const {list: orders} = useSelector(state=>state.orders)
    console.log(list)
    console.log(allItems)
    console.log("orders...", orders)
    let sum = 0;
    orders.map((order)=>{
      sum = sum + (order.total/100);
      return sum;
    })
  return <Main>
    <h3>All Time</h3>
    <Info>
        <Title>Users</Title>
        <Data>{list.length}</Data>
    </Info>
    <Info> 
        <Title>Products</Title>
        <Data>{allItems.length}</Data>
    </Info>
    <Info>
        <Title>Orders</Title>
        <Data>{orders.length}</Data>
    </Info>
    <Info>
        <Title>Earnings</Title>
        <Data>${sum}</Data>
    </Info>
  </Main>;
};

export default AllTimeData;

const Main = styled.div`
  background: rgb(48, 51, 78);
  color: rgba(234, 234, 255, 0.87);
  margin-top: 1rem;
  border-radius: 5px;
  padding: 1rem;
  font-size: 0.9rem;
`;

const Info = styled.div`
  display: flex;
  background: rgba(38, 198, 249, 0.12);
  margin-top: 1rem;
  border-radius: 3px;
  padding: 0.3rem;
  &:nth-child(even) {
    background: rgba(102, 108, 255, 0.12);
  }
`;
const Title = styled.div`
  flex: 1;
  
`;
const Data = styled.div`
  flex: 1;
  font-weight: 700;
`;
