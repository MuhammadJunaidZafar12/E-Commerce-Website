import { DataGrid } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";
import { useDispatch, useSelector } from "react-redux";
// import { styled } from "@mui/material/styles";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { ordersEdit, ordersFetch } from "../../../features/ordersSlice";
import moment from "moment";
const paginationModel = { page: 0, pageSize: 5 };

export default function OrdersList() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { list } = useSelector((state) => state.orders);
  console.log(list);
  useEffect(() => {
    dispatch(ordersFetch());
  }, [dispatch]);

  const handleOrderDispatch = (id)=>{
    dispatch(ordersEdit({
      id,
      delivry_status: 'dispatched'
    }))
  }

  const handleOrderDeliver = (id)=>{
    dispatch(ordersEdit({
      id,
      delivry_status: 'delivered'
    }))
  }

  const rows =
    list &&
    list.map((order) => {
      return {
        id: order._id,
        cName: order.shipping.name,
        amount: (order.total / 100).toLocaleString(),
        dStatus: order.delivry_status,
        date: moment(order.createdAt).fromNow(),
      };
    });

  const columns = [
    { field: "id", headerName: "ID", width: 220 },
    {
      field: "cName",
      headerName: "Name",
      width: 120,
    },
    { field: "amount", headerName: "Amount($)", width: 100 },
    {
      field: "dStatus",
      headerName: "Status",
      width: 100,
      renderCell: (params) => {
        return (
          <div>
            {params.row.dStatus === "pending" ? (
              <Pending>Pending</Pending>
            ) : params.row.dStatus === "dispatched" ? (
              <Dispatched>Dispached</Dispatched>
            ) : params.row.dStatus === "delivered" ? (
              <Delivered>Delivered</Delivered>
            ) : (
              "Error"
            )}
          </div>
        );
      },
    },
    {
      field: "date",
      headerName: "Date",
      width: 120,
    },
    {
      field: "actions",
      headerName: "Actions",
      sortable: false,
      width: 220,
      renderCell: (params) => {
        return <Actions>
          <DispatchBtn onClick={()=>handleOrderDispatch(params.row.id)}>Dispatch</DispatchBtn>
          <DeliveryBtn onClick={()=>handleOrderDeliver(params.row.id)}>Deliver</DeliveryBtn>
          <View onClick={()=>navigate(`/order/${params.row.id}`)}>View</View>
        </Actions>
      },
    },
  ];

  return (
    <Paper sx={{ height: 400, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{ pagination: { paginationModel } }}
        pageSizeOptions={[5, 10]}
        checkboxSelection
        disableRowSelectionOnClick
        sx={{ border: 0 }}
      />
    </Paper>
  );
}

const Actions = styled.div`
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center; 
    button{
      border: none;
      outline: none;
      padding: 3px 5px;
      /* margin: 7px 0; */
      color: white;
      border-radius: 3px;
      cursor: pointer;
    }
`;

const DispatchBtn = styled.button`
  background-color: rgb(38, 198, 249)
`;
const DeliveryBtn = styled.button`
  background-color: rgb(102, 108, 255)
`;

const View = styled.button`
  background-color: rgb(114, 155, 40)
`;

const Pending = styled.button`
  color: rgb(253, 181, 40);
  background: rgba(253, 181, 40, 0.12);
  border: none;
  outline: none;
  padding: 3px 5px;
  border-radius: 3px;
  font-size: 0.9rem;
`;
const Dispatched = styled.button`
  color: rgb(38, 198, 249);
  background: rgba(38, 198, 249, 0.12);
  border: none;
  outline: none;
  padding: 3px 5px;
  border-radius: 3px;
  font-size: 0.9rem;
`;

const Delivered = styled.button`
  color: rgb(102, 108, 255);
  background-color: rgba(102, 108, 255, 0.12);
  border: none;
  outline: none;
  padding: 3px 5px;
  border-radius: 3px;
  font-size: 0.9rem;
`;

