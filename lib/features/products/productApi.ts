import { ProductResponse } from "../types/product-type";
import { fakeStoreApi } from "../api/api";
// import { ProductResponse } from "../types/product-type";

// import { fakeStoreApi } from "../api/api"
// import { ProductResponse } from "../types/product-type"

export const productApi = fakeStoreApi.injectEndpoints({

    //  endpoints: (builder) => ({
    // getProducts: builder.query<ProductResponse[], void>({
    //   query: () => "/products",
    //   providesTags: ['products'],
    // }),


    // addProduct: builder.mutation<ProductResponse, Partial<ProductResponse>>({
    //   query: (body) => ({
    //     url: "/products",
    //     method: "POST",
    //     body,
    //   }),
    //   invalidatesTags: ['products'],
    // }),


    // updateProduct: builder.mutation<ProductResponse, { id: number; body: Partial<ProductResponse>}> ({
    //     query: ({ id, body }) => ({
    //     url: `/products/${id}`,
    //     method: "PUT",
    //     body,
    //   }),
    //   invalidatesTags: (_result, _error, { id }) => [
    //     "products",
    //     { type: "products", id },
    //   ],
    // }),
    //  deleteProduct: builder.mutation<{ message: string }, number>({
    //   query: (id) => ({
    //     url: `/products/${id}`,
    //     method: "DELETE",
    //   }),
    //   invalidatesTags: (_result, _error, id) => [
    //     "products",
    //     { type: "products", id },
    //   ],
      endpoints: (builder) => ({
    getProducts: builder.query<ProductResponse[], void>({
      query: () => "/products",
      providesTags: ['products'],
    }),

  

    addProduct: builder.mutation<ProductResponse, Partial<ProductResponse>>({
      query: (body) => ({
        url: "/products",
        method: "POST",
        body,
      }),
      invalidatesTags: ['products'],
    }),
    updateProduct: builder.mutation<ProductResponse, { id: number; body: Partial<ProductResponse>}> ({
        query: ({ id, body }) => ({
        url: `/products?id=${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        "products",
        { type: "products", id },
      ],
    }),
     deleteProduct: builder.mutation<{ message: string }, number>({
      query: (id) => ({
        url: `/products?id=${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [
        "products",
        { type: "products", id },
      ],
    }),



})
})

export const { useGetProductsQuery, 
  useAddProductMutation ,
  useUpdateProductMutation,
  useDeleteProductMutation, } = productApi;

// export const {useGetProductsQuery , useAddProductMutation } = productApi

// import build from "next/dist/build";
// import { fakeStoreApi } from "../feature/api/api";
// import { ProdectRespone } from "../types/product";



// export const productApi = fakeStoreApi.injectEndpoints({
//     endpoints:(builder)=>({
//         getProducts: builder.query<ProductResponse[],void>({
//             query: () => '/products/${id}',
//             providesTags:['Products'],
//         }),
//         addProduct: builder.mutation({
//            query: (newProduct) => ({
//                 url: "/products",
//                 method: "POST",
//                 body: newProduct
//             }),
//             invalidatesTags:['Products']
//         })
//     })
// })

// export const {useGetProductsQuery, useAddProductMutation} = productApi