import React, { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import style from './Shop.module.css';
import { NavLink } from 'react-router-dom';
import Product2 from '../components/Product2';

const Shop = () => {

    const [products, setProducts] = useState([]);
    const [sortOrder, setSortOrder] = useState("id,asc");

    const getProducts = async () => {

        try {

            const response = await axiosInstance.get(
                "/api/products",
                {
                    params: {
                        page: 0,
                        size: 100,
                        sort: sortOrder
                    }
                }
            );

            setProducts(response.data.content || []);

            console.log("Products Loaded:", response.data.content);

        } catch (error) {

            console.log("Product Fetch Error:", error);
            console.log("Response:", error.response?.data);

        }

    };

    useEffect(() => {

        getProducts();

    }, [sortOrder]);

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

                            <a
                                className={`${style.nava} ${style.lo}`}
                                href="#"
                            ></a>

                            <a
                                className={style.nava}
                                href="#"
                            ></a>

                        </nav>

                        <form>

                            <select
                                className={style.ss}
                                value={sortOrder}
                                onChange={(e) =>
                                    setSortOrder(e.target.value)
                                }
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

                            <li className={style.ulli}>
                                View:
                            </li>

                            <li className={style.ulli}>
                                {products.length}
                            </li>

                            <li className={style.ulli}>
                                Products
                            </li>

                        </ul>

                    </div>

                </div>

                <Product2 products={products} />

            </div>

        </>

    );

};

export default Shop;