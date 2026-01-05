import { Component } from "react"
import { ProductsData } from "../Features/ProductList/ProductsData"
import { ProductsRedux } from "../Redux/ProductsRedux/ProductsRedux"

export const Products = () => {
    return (
        <>
            <h1 className="text-center bg-light">This is Products Page</h1>
            <ProductsData/>
             {/* <ProductsRedux/> */}
        </>
    )
}