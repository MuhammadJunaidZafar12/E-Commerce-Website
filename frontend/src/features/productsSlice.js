import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { setHeaders, url } from './api'
import { toast } from 'react-toastify'
import { useState, useEffect } from 'react'
import axios, { all } from 'axios'

const initialState = {
  items: [],
  allItems: [],
  topSellers: [],
  status: null,
  createStatus: null,
  editStatus: null,
  deleteStatus: null,
  topSellersStatus: null, 
  currentPage: 1,
  totalPages: 1,
  limit: 4,
}

export const productsFetch = createAsyncThunk(
  "products/productsFetch",
  async (page = 1, { getState }) => {
    const { limit } = getState().products; // get limit from state
    const response = await fetch(`${url}/products?page=${page}&limit=${limit}`, {
      method: "GET",
      headers: { 
        "Content-Type": "application/json",
        ...setHeaders()?.headers,   // attach token here
      },
    });
    const data = await response.json();
    return data; // expect { products, totalPages }
  }
);

export const allProductsFetch = createAsyncThunk(
  "products/allProductsFetch",
  async () => {// get limit from state
    const response = await fetch(`${url}/products/all`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...setHeaders()?.headers,   // attach token here
      },
    });
    const data = await response.json();
    return data; // expect all data
  }
);


export const productsCreate = createAsyncThunk(
  "products/productsCreate",
  async (values, { rejectWithValue }) => {
    try {
      console.log("Creating product with values:", values);
      const response = await axios.post(`
        ${url}/products`,
        values,
        setHeaders()
      )
      return response.data

    } catch (err) {
      console.log(err)
      toast.error(err.response?.data)
      return rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
)
export const productsEdit = createAsyncThunk(
  "products/productsEdit",
  async (values) => {
    try {
      console.log("Creating product with values:", values);
      const response = await axios.put(`
        ${url}/products/${values.product._id}`,
        values,
        setHeaders()
      )
      return response.data

    } catch (err) {
      console.log(err)
      toast.error(err.response?.data)
    }
  }
)

export const productsDelete = createAsyncThunk(
  "products/productsDelete",
  async (id) => {
    try {
      console.log("Deleting product with id:", id);
      const response = await axios.delete(
        `${url}/products/${id}`,
        setHeaders(),
      )

      return response.data

    } catch (err) {
      console.log(err)
      toast.error(err.response?.data)
    }
  }
)

// Fetch top sellers
export const fetchTopSales = createAsyncThunk(
  "products/fetchTopSellers",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${url}/products/top-sellers`);
      return response.data;
    } catch (error) {
      console.error("Error fetching top sellers:", error);
      return rejectWithValue(error.response?.data || "Server Error");
    }
  }
);


const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(productsFetch.pending, (state) => {
        state.status = "loading";
      })
      .addCase(productsFetch.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.products;   // ✅ update product list
        state.totalPages = action.payload.totalPages; // ✅ store total pages
      })
      .addCase(productsFetch.rejected, (state) => {
        state.status = "failed";
      });
    builder
      .addCase(allProductsFetch.pending, (state) => {
        state.status = "loading";
      })
      .addCase(allProductsFetch.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.allItems = action.payload;  // ✅ update product list
      })
      .addCase(allProductsFetch.rejected, (state) => {
        state.status = "failed";
      });
    builder
      .addCase(productsCreate.pending, (state) => {
        state.createStatus = "loading";
      })
      .addCase(productsCreate.fulfilled, (state, action) => {
        state.items.push(action.payload);
        state.allItems.push(action.payload)
        state.createStatus = "succeeded";
        toast.success("Product created successfully")
      })
      .addCase(productsCreate.rejected, (state) => {
        state.createStatus = "failed";
      });
    builder
      .addCase(productsEdit.pending, (state) => {
        state.editStatus = "loading";
      })
      .addCase(productsEdit.fulfilled, (state, action) => {

        const updateProducts = state.allItems.map((product) =>
          product._id === action.payload._id ? action.payload : product
        )
        state.allItems = updateProducts;
        state.editStatus = "succeeded";

        toast.info("Product updated successfully")
      })
      .addCase(productsEdit.rejected, (state) => {
        state.editStatus = "failed";
      });
    builder
      .addCase(productsDelete.pending, (state) => {
        state.deleteStatus = "loading";
      })
      .addCase(productsDelete.fulfilled, (state, action) => {

        
        state.items = state.items.filter((item) => item._id !== action.payload._id);
        state.allItems = state.items.filter((item) => item._id !== action.payload._id);
        state.deleteStatus = "succeeded";

        toast.error("Product deleted successfully")
      })
      .addCase(productsDelete.rejected, (state) => {
        state.deleteStatus = "failed";
      });
    builder
      .addCase(fetchTopSales.pending, (state) => {
        state.topSellersStatus = "loading";
      })
      .addCase(fetchTopSales.fulfilled, (state, action) => {
        state.topSellers = action.payload;
        state.topSellersStatus = "succeeded";
      })
      .addCase(fetchTopSales.rejected, (state) => {
        state.topSellersStatus = "failed";
      });
  }
})

// Action creators are generated for each case reducer function

export default productsSlice.reducer