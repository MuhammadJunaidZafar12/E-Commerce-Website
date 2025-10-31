import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import productsReducer, { allProductsFetch, productsFetch } from "./features/productsSlice.js";
import ordersReduce, { ordersFetch } from './features/ordersSlice.js'

import cartReducer, { getTotal } from "./features/cartSlice.js"
import { productsApi } from "./features/productsApi.js";
import authReducer, { loadUser } from './features/authSlice.js'

import usersSlice, { usersFetch } from './features/usersSlice.js'

const store = configureStore({ 
  reducer: { 
    products: productsReducer,
    orders: ordersReduce,
    users: usersSlice,
    cart: cartReducer,
    auth: authReducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware)
});

store.dispatch(productsFetch())
store.dispatch(allProductsFetch())
store.dispatch(ordersFetch())
store.dispatch(usersFetch())
store.dispatch(getTotal())
store.dispatch(loadUser(null))
// store.dispatch(allProductsFetch())

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
);
