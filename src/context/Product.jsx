import React, { createContext, useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';

export const myContext = createContext();

const Product = ({ children }) => {

    const [products, setProducts] = useState([]);

    useEffect(() => {

        const fetchProducts = async () => {

            try {

                const response = await axiosInstance.get(
                    "/api/products",
                    {
                        params: {
                            page: 0,
                            size: 100,
                            sort: "id,asc"
                        }
                    }
                );

                // GET PRODUCTS FROM API
                setProducts(response.data.content);

                console.log("Products:", response.data.content);

            } catch (error) {

                console.log("Product Fetch Error:", error);

            }

        };

        fetchProducts();

    }, []);

    return (
        <myContext.Provider value={{ products }}>
            {children}
        </myContext.Provider>
    );
};

export default Product;