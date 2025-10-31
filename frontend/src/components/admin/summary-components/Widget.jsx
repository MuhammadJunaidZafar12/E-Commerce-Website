// import styled from "styled-components";

// const Widget = ({ data }) => {
//   return (
//     <StyledWidget>
//       <Icon color={data.color} bgColor={data.bgColor}>
//         {data.icons}
//       </Icon>
//       <Text>
//         <h3>
//           {data.isMoney
//             ? "$" + data.digits?.toLocaleString()
//             : data.digits?.toLocaleString()}
//         </h3>
//         <p>{data.title}</p>
//       </Text>
//       {data.percentage < 0 ? (
//         <>
//           <Percentage isPositive={false}>
//             {Math.floor(data.percentage) + "%"}
//           </Percentage>
//         </>
//       ) : (
//         <>
//           <Percentage isPositive={true}>
//             {Math.floor(data.percentage) + "%"}
//           </Percentage>
//         </>
//       )}
//     </StyledWidget>
//   );
// };

// export default Widget;

// const StyledWidget = styled.div`
//   display: flex;
//   align-items: center;
// `;

// const Icon = styled.div`
//   margin-right: 0.5rem;
//   padding: 0.5rem;
//   color: ${({ color }) => color};
//   background: ${({ bgColor }) => bgColor};
//   border-radius: 3px;
//   font-size: 1.2rem;
// `;

// const Text = styled.div`
//   h3 {
//     font-weight: 900;
//   }
//   p {
//     font-size: 0.9rem;
//     color: rgba(234, 234, 255, 0.68);
//   }
// `;

// const Percentage = styled.div`
//   margin-left: 0.5rem;
//   font-size: 0.9rem;
//   color: ${({ isPositive }) =>
//     isPositive ? "rgb(114, 225, 40)" : "rgb(255, 77, 73)"};
// `;


import styled from "styled-components";

const Widget = ({ data }) => {
  return (
    <StyledWidget>
      <Icon color={data.color} $bgColor={data.bgColor}>
        {data.icons}
      </Icon> 
      <Text>
        <h3>
          {data.isMoney
            ? "$" + data.digits?.toLocaleString()
            : data.digits?.toLocaleString()}
        </h3>
        <p>{data.title}</p>
      </Text>
      {data.percentage < 0 ? (
        <Percentage $isPositive={false}>
          {Math.floor(data.percentage) + "%"}
        </Percentage>
      ) : (
        <Percentage $isPositive={true}>
          {Math.floor(data.percentage) + "%"}
        </Percentage>
      )}
    </StyledWidget>
  );
};

export default Widget;

const StyledWidget = styled.div`
  display: flex;
  align-items: center;
`;

const Icon = styled.div`
  margin-right: 0.5rem;
  padding: 0.5rem;
  color: ${({ color }) => color};
  background: ${({ $bgColor }) => $bgColor};
  border-radius: 3px;
  font-size: 1.2rem;
`;

const Text = styled.div`
  h3 {
    font-weight: 900;
  }
  p {
    font-size: 0.9rem;
    color: rgba(234, 234, 255, 0.68);
  }
`;

const Percentage = styled.div`
  margin-left: 0.5rem;
  font-size: 0.9rem;
  color: ${({ $isPositive }) =>
    $isPositive ? "rgb(114, 225, 40)" : "rgb(255, 77, 73)"};
`;
