import { useState, useEffect } from "react";
import styled from "styled-components";
import { FaUsers, FaChartBar, FaClipboard } from "react-icons/fa";
import Widget from "./summary-components/widget";
import { setHeaders, url } from "../../features/api";
import axios from "axios";
import Chart from "./summary-components/Chart";
import Transections from "./summary-components/Transections";
import AllTimeData from "./summary-components/AllTimeData";

const Summary = () => {
  const [user, setUser] = useState([]);
  const [userPerc, setUserPerc] = useState(0);
  const [order, setOrder] = useState([]);
  const [orderPerc, setOrderPerc] = useState(0);
  const [income, setIncome] = useState([]);
  const [incomePerc, setIncomePerc] = useState(0);
  // console.log(userPerc);
  console.log(incomePerc);
  // console.log(orderPerc);
  // console.log(order);

  function compare(a, b) { 
    if (a._id < b._id) {
      return 1;
    }
    if (a._id > b._id) {
      return -1;
    }
    return 0;
  }
  // get user stats
  useEffect(() => {
    async function fetchData() {
      try {
        // const res = await axios.get(`${url}/users/stats`, setHeaders())
        // console.log("stats", res.data)
        const res = await fetch(`${url}/users/stats`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            ...setHeaders()?.headers, // if setHeaders returns { headers: {...} }
          },
        });

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();

        data.sort(compare);
        // console.log("stats", data);
        setUser(data);
        // check the percentage how many users use this site in this month as compare to privious month
        // if (data.length >= 2 && data[1]?.total > 0) {
        //   setUserPerc(((data[0].total - data[1].total) / data[1].total) * 100);
        // } else {
        //   setUserPerc(0); // or leave it null
        // }
        setUserPerc(
          ((data[0].total - data[1].total) / data[1].total) * 100);
        // ((this month - last month) / last month) * 100
      } catch (err) {
        console.log(err);
      }
    }

    fetchData();
  }, []);

  // get order stats
  useEffect(() => {
    async function fetchData() {
      try {
        // const res = await axios.get(`${url}/users/stats`, setHeaders())
        // console.log("stats", res.data)
        const res = await fetch(`${url}/orders/stats`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            ...setHeaders()?.headers, // if setHeaders returns { headers: {...} }
          },
        });

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();

        data.sort(compare);
        console.log("orders", data);
        setOrder(data);
        // check the percentage how many users use this site in this month as compare to privious month
        setOrderPerc(((data[0].total - data[1].total) / data[1].total) * 100);
        // setUserPerc(
        //   ((data[0].total - data[1].total) / data[1].total) * 100);
        // ((this month - last month) / last month) * 100
      } catch (err) {
        console.log(err);
      }
    }

    fetchData();
  }, []);


  // get INCOME stats
  useEffect(() => {
    async function fetchData() {
      try {
        // const res = await axios.get(`${url}/users/stats`, setHeaders())
        // console.log("stats", res.data)
        const res = await fetch(`${url}/orders/income/stats`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            ...setHeaders()?.headers, // if setHeaders returns { headers: {...} }
          },
        });

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();

        data.sort(compare);
        console.log("Income", data);
        setIncome(data); // set income data
        // check the percentage how many income earn this site in this month as compare to privious month
        setIncomePerc(((data[0].total - data[1].total) / data[1].total) * 100); // set income percentage
        // setUserPerc(
        //   ((data[0].total - data[1].total) / data[1].total) * 100);
        // ((this month - last month) / last month) * 100
      } catch (err) {
        console.log(err);
      }
    }

    fetchData();
  }, []);
  
  const data = [
    {
      icons: <FaUsers />,
      digits: user[0]?.total,
      isMoney: false,
      title: "Users",
      color: "rgb(102, 108, 255)",
      bgColor: "rgba(102, 108, 255, 0.12)",
      percentage: userPerc,
    },
    {
      icons: <FaClipboard />,
      digits: order[0]?.total,
      isMoney: false,
      title: "Orders",
      color: "rgb(38, 198, 249)",
      bgColor: "rgba(38, 198, 249, 0.12)",
      percentage: orderPerc,
    },
    {
      icons: <FaChartBar />,
      digits: income[0]?.total ? income[0]?.total / 100 : 0,
      isMoney: true,
      title: "Earnings",
      color: "rgb(253, 181, 40)",
      bgColor: "rgba(253, 181, 40, 0.12)",
      percentage: incomePerc,
    },
  ];

  return (
    <StyledSummary>
      <MainStates>
        <Overview>
          <Title>
            <h2>Overview</h2>
            <p>How your shop is performing compared to the privious month.</p>
          </Title>
          <WighetWrapper>
            {data?.map((data, index) => (
              <Widget key={index} data={data} />
            ))}
          </WighetWrapper>
        </Overview>
        <Chart />
      </MainStates>
      <SideStatus>
        <Transections />
        <AllTimeData /> 
      </SideStatus>
    </StyledSummary>
  );
};

export default Summary;

const StyledSummary = styled.div`
  width: 100%;
  display: flex;
`;

const MainStates = styled.div`
  flex: 2;
  width: 100%;
`;

const Title = styled.div`
  p {
    font-size: 0.9rem;
    color: rgba(234, 234, 255, 0.68);
  }
`;

const Overview = styled.div`
  background: rgb(48, 51, 78);
  color: rgba(234, 234, 255, 0.87);
  width: 100%;
  box-sizing: border-box;
  padding: 1.5rem;
  height: 170px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const WighetWrapper = styled.div`
  display: flex;
  width: 100%;
  justify-content: space-between;
`;

const SideStatus = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  margin-left: 2rem;
  width: 100%;
`;
