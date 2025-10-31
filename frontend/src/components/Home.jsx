import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cartSlice";
import { Link, useNavigate } from "react-router-dom";
import { useGetAllProductsQuery } from "../features/productsApi";
import { useState, useEffect } from "react";
import { productsFetch } from "../features/productsSlice";
// ✅ Import MUI Pagination
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton"; 
import { motion } from "framer-motion";
import Testimonials from "./Testimonials";
import HeroSection from "./HeroSection";
import TopSellers from "./TopSellers";
import IntroSection from "./IntroSection";
import FeaturesSection from "./FeaturesSection";

// ✅ MUI Skeleton Loader
function Media({ loading = false }) {
  return (
    <Grid container wrap="nowrap" sx={{ overflowX: "auto" }}>
      {(loading ? Array.from(new Array(3)) : []).map((item, index) => (
        <Box key={index} sx={{ width: 210, marginRight: 2, my: 5 }}>
          <Skeleton variant="rectangular" width={210} height={118} />
          <Box sx={{ pt: 0.5 }}>
            <Skeleton />
            <Skeleton width="80%" />
          </Box>
        </Box>
      ))}
    </Grid>
  );
}

const Home = () => {
  const {
    items: data,
    totalPages,
    status,
  } = useSelector((state) => state.products);
  // const { data, error, isLoading } = useGetAllProductsQuery();
  // console.log("totalpages: -->" + totalPages);
  const dispatch = useDispatch();
  const history = useNavigate();

  const [page, setPage] = useState(1);

  useEffect(() => {
    dispatch(productsFetch(page));
  }, [dispatch, page]);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    history("/cart");
  };
  return (
    // <div className="home-container">
    //   {status === "succeeded" ? (
    //     <>
    //       <h2>New Arrivals</h2>
    //       <div className="products">
    //         {data?.map((product) => (
    //           <div key={product._id} className="product">
    //             <h3>{product.name}</h3>
    //             <Link to={`/product/${product._id}`}>
    //               <img src={product.image.url} alt={product.name} />
    //             </Link>
    //             <div className="details">
    //               <span>{product.desc}</span>
    //               <span className="price">${product.price}</span>
    //             </div>
    //             <button onClick={() => handleAddToCart(product)}>
    //               Add to cart
    //             </button>
    //           </div>
    //         ))}
    //       </div>
    //       <div className="pagination" style={{ marginTop: "20px" }}>
    //         <button disabled={page === 1} onClick={() => setPage(page - 1)}>
    //           Prev
    //         </button>

    //         {Array.from({ length: totalPages }, (_, i) => (
    //           <button
    //             key={i}
    //             onClick={() => setPage(i + 1)}
    //             style={{
    //               margin: "0 5px",
    //               backgroundColor: page === i + 1 ? "black" : "white",
    //               color: page === i + 1 ? "white" : "black",
    //             }}
    //           >
    //             {i + 1}
    //           </button>
    //         ))}

    //         <button
    //           disabled={page === totalPages}
    //           onClick={() => setPage(page + 1)}
    //         >
    //           Next
    //         </button>
    //       </div>
    //     </>
    //   ) : status === "loading" ? (
    //     <h2>Loading...</h2>
    //   ) : (
    //     <h2>Something went wrong!</h2>
    //   )}
    // </div>
    <>
      <HeroSection />
      <FeaturesSection />
      <motion.h2
        className="text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        New Arrivals
      </motion.h2>

      <div className="home-container">
        {status === "succeeded" ? (
          <>
            {/* Pagination + Products Layout */}
            <div className="pagination-layout">

              {/* Center - Product Grid */}
              <motion.div
                className="products"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.15,
                    },
                  },
                }}
              >
                {data && data.length > 0 ? (
                  data.map((product) => (
                    <motion.div
                      key={product._id}
                      className="product"
                      variants={{
                        hidden: { opacity: 0, y: 40 },
                        visible: { opacity: 1, y: 0 },
                      }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      whileHover={{
                        scale: 1.03,
                        boxShadow: "0 6px 25px rgba(0,0,0,0.2)",
                      }}
                    >
                      <h3>{product.name}</h3>
                      <Link to={`/product/${product._id}`}>
                        <motion.img
                          src={product.image.url}
                          alt={product.name}
                          whileHover={{ scale: 1.08 }}
                          transition={{ duration: 0.3 }}
                        />
                      </Link>
                      <div className="details">
                        <span>{product.desc}</span>
                        <span className="price">${product.price}</span>
                      </div>
                      <motion.button
                        onClick={() => handleAddToCart(product)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                      >
                        Add to cart
                      </motion.button>
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "linear-gradient(135deg, #f9fafb, #ffffff)",
                      border: "1px solid #e5e7eb",
                      borderRadius: "12px",
                      padding: "2rem",
                      margin: "3rem auto",
                      maxWidth: "600px",
                      boxShadow: "0 6px 20px rgba(0,0,0,0.05)",
                      textAlign: "center",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "3rem",
                        marginBottom: "1rem",
                        color: "#4f46e5",
                      }}
                    >
                      🛍️
                    </span>

                    <h3
                      style={{
                        fontSize: "1.6rem",
                        fontWeight: "600",
                        color: "#111827",
                        marginBottom: "0.5rem",
                      }}
                    >
                      No Products Available
                    </h3>

                    <p
                      style={{
                        fontSize: "1rem",
                        color: "#6b7280",
                        maxWidth: "500px",
                        lineHeight: "1.6",
                      }}
                    >
                      We’re currently updating our collection. Please check back
                      soon for new arrivals and exciting deals!
                    </p>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        marginTop: "1.5rem",
                        backgroundColor: "#4f46e5",
                        color: "#fff",
                        border: "none",
                        borderRadius: "8px",
                        padding: "0.6rem 1.4rem",
                        cursor: "pointer",
                        fontWeight: "500",
                        boxShadow: "0 4px 12px rgba(79,70,229,0.2)",
                      }}
                      onClick={() => window.location.reload()}
                    >
                      Refresh Page
                    </motion.button>
                  </motion.div>
                )}
              </motion.div>

            </div>

            
            {/* ✅ MUI Pagination Component */}
            {totalPages > 1 && (
              <div
                className="page-numbers"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginTop: "30px",
                }}
              >
                <Stack spacing={2} alignItems="center">
                  <Pagination
                    count={totalPages}
                    page={page}
                    onChange={(event, value) => setPage(value)}
                    color="primary"
                    size="large"
                    variant="outlined"
                    shape="rounded"
                  />
                </Stack>
              </div>
            )}
            {/* </div> */}
          </>
        ) : status === "loading" ? (
          <div className="page-numbers">
            <Box sx={{ overflow: "hidden" }}>
              <Media loading />
            </Box>
          </div>
        ) : (
          <div className="page-numbers">
            <Box sx={{}}>
              <Media loading />
            </Box>
            <h2>Something went wrong!</h2>
          </div>
        )}

      </div>
        <IntroSection />
        <TopSellers/>
        <Testimonials />
    </>
  );
};

export default Home;
