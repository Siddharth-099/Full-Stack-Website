// import React from 'react'
// import style from './Shop.module.css';
// import { NavLink } from 'react-router-dom';
// import Product2 from '../components/Product2';

import React, { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import style from './Shop.module.css';
import { NavLink } from 'react-router-dom';
import Product2 from '../components/Product2';

const Shop = () => {

    const [products, setProducts] = useState([]);

    const [currentPage, setCurrentPage] = useState(0);

    const [totalPages, setTotalPages] = useState(0);

    const [sortOrder, setSortOrder] = useState("id,asc");

    const pageSize = 5;

    const getProducts = async () => {
        try {
            const response = await axiosInstance.get(
                `/api/products?page=${currentPage}&size=${pageSize}&sort=${sortOrder}`
            );

            setProducts(response.data.content);
            setTotalPages(response.data.totalPages);

        } catch (error) {
            console.log("Product Fetch Error:", error.response?.data || error.message);
        }
    };

    useEffect(() => {

        getProducts();

    }, [currentPage, sortOrder]);

    return (
        <>
            <header className={style.MyAccount}>
                <div className={style.MyAccountinner}>

                    <h1 className={style.MyAccounthead}>
                        Shop
                    </h1>

                    <nav>
                        <NavLink
                            className={({ isActive }) =>
                                `${isActive ? style.co : ""} ${style.ss}`
                            }
                            to="/shop"
                        >
                            Shop
                        </NavLink>
                    </nav>

                </div>
            </header>

            <div className={style.shop}>
                <div className={style.shopinner}>
                    <div className={style.shopmain}>
                        <nav className={style.nav}>
                            <a className={`${style.nava} ${style.lo}`} href="#"></a>
                            <a className={style.nava} href="#"></a>
                        </nav>

                        {/* <form action="#">
                            <select className={style.ss} name="" id="">
                                <option value="">Defaut Sorting</option>
                                <option value="">Sort by popularity</option>
                                <option value="">Sort by average rating</option>
                                <option value="">Sort by latest</option>
                                <option value="">Sort by price: low to high</option>
                                <option value="">Sort by price: high to low</option>
                            </select>
                        </form> */}

                        <form>

                            <select
                                className={style.ss}
                                value={sortOrder}
                                onChange={(e) => {

                                    setSortOrder(e.target.value);

                                    setCurrentPage(0);

                                }}
                            >

                                <option value="id,asc">
                                    Default Sorting
                                </option>

                                <option value="id,desc">
                                    Sort by latest
                                </option>

                                <option value="price,asc">
                                    Sort by price: low to high
                                </option>

                                <option value="price,desc">
                                    Sort by price: high to low
                                </option>

                            </select>

                        </form>

                        <ul className={style.ul}>
                            <li className={style.ulli}>View:</li>
                            <li className={style.ulli}>12</li>
                            <li className={style.ulli}>/24</li>
                            <li className={style.ulli}>/ALL</li>
                        </ul>
                    </div>
                </div>

                {/* <Product2 /> */}

                <Product2 products={products} />

                <div className={style.pagination}>

                    <button
                        disabled={currentPage === 0}
                        onClick={() => setCurrentPage(currentPage - 1)}
                    >
                        Previous
                    </button>


                    {Array.from({ length: totalPages }, (_, index) => (

                        <button
                            key={index}
                            className={currentPage === index ? style.active : ""}
                            onClick={() => setCurrentPage(index)}
                        >
                            {index + 1}
                        </button>

                    ))}


                    <button
                        disabled={currentPage >= totalPages - 1}
                        onClick={() => setCurrentPage(currentPage + 1)}
                    >
                        Next
                    </button>

                </div>

            </div>
        </>
    )
}

export default Shop
