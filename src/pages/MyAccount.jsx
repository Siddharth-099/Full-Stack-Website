// import React, { useState } from 'react';
// import style from './MyAccount.module.css';
// import { NavLink } from 'react-router-dom';
// import axios from 'axios';

// const MyAccount = () => {

//     const [user, setUser] = useState({
//         username: '',
//         email: '',
//         password: ''
//     });

//     const handleChange = (e) => {
//         setUser({
//             ...user,
//             [e.target.name]: e.target.value
//         });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         try {

//             const response = await axios.post(
//                 'http://localhost:8080/api/users',
//                 user
//             );

//             console.log('User created:', response.data);

//             alert('Account created successfully!');

//             // Form clear
//             setUser({
//                 username: '',
//                 email: '',
//                 password: ''
//             });

//         } catch (error) {

//             console.log('Error:', error);
//             console.log('Response:', error.response);
//             console.log('Data:', error.response?.data);
//             console.log('Status:', error.response?.status);

//             alert('Something went wrong');

//         }
//     };

//     return (
//         <>
//             {/* HEADER */}

//             <header className={style.MyAccount}>
//                 <div className={style.MyAccountinner}>

//                     <h1 className={style.MyAccounthead}>
//                         My Account
//                     </h1>

//                     <nav>
//                         <NavLink
//                             className={({ isActive }) =>
//                                 `${isActive ? style.co : ""} ${style.ss}`
//                             }
//                             to="/myaccount"
//                         >
//                             My Account
//                         </NavLink>
//                     </nav>  

//                 </div>
//             </header>


//             {/* ACCOUNT FORM */}

//             <div className={style.MyAccountnext}>

//                 <div className={style.nextinner}>

//                     <ul className={style.myul}>
//                         <li>
//                             <span>Register</span>
//                         </li>
//                     </ul>


//                     <form
//                         className={style.from}
//                         onSubmit={handleSubmit}
//                     >

//                         {/* USERNAME */}

//                         <div className={style.fromp}>

//                             <div className={style.lko}>

//                                 <label
//                                     className={style.label}
//                                     htmlFor="username"
//                                 >
//                                     Username *
//                                 </label>

//                             </div>

//                             <input
//                                 id="username"
//                                 type="text"
//                                 name="username"
//                                 value={user.username}
//                                 onChange={handleChange}
//                                 required
//                             />

//                         </div>


//                         {/* EMAIL */}

//                         <div className={style.fromp}>

//                             <div className={style.lko}>

//                                 <label
//                                     className={style.label}
//                                     htmlFor="email"
//                                 >
//                                     Email address *
//                                 </label>

//                             </div>

//                             <input
//                                 id="email"
//                                 type="email"
//                                 name="email"
//                                 value={user.email}
//                                 onChange={handleChange}
//                                 required
//                             />

//                         </div>


//                         {/* PASSWORD */}

//                         <div className={style.fromp}>

//                             <div className={style.lko}>

//                                 <label
//                                     className={style.label}
//                                     htmlFor="password"
//                                 >
//                                     Password *
//                                 </label>

//                             </div>

//                             <input
//                                 id="password"
//                                 type="password"
//                                 name="password"
//                                 value={user.password}
//                                 onChange={handleChange}
//                                 required
//                             />

//                         </div>


//                         {/* BUTTON */}

//                         <div className={style.fromps}>

//                             <button
//                                 type="submit"
//                                 className={style.checkbutton}
//                             >
//                                 CREATE ACCOUNT
//                             </button>

//                         </div>

//                     </form>

//                 </div>

//             </div>
//         </>
//     );
// };

// export default MyAccount;

import React, { useState, useContext } from 'react';
import style from './MyAccount.module.css';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const MyAccount = () => {

    const { login, register, isAuthenticated, logout } =
        useContext(AuthContext);

    const navigate = useNavigate();

    const [isLogin, setIsLogin] = useState(true);

    const [user, setUser] = useState({
        name: '',
        email: '',
        password: ''
    });

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);


    // INPUT CHANGE
    const handleChange = (e) => {

        setUser({
            ...user,
            [e.target.name]: e.target.value
        });

    };


    // FORM SUBMIT
    const handleSubmit = async (e) => {

        e.preventDefault();

        setMessage('');
        setError('');
        setLoading(true);

        try {

            if (isLogin) {

                // LOGIN API
                const response = await login(
                    user.email,
                    user.password
                );

                setMessage(response.message);

                setUser({
                    name: '',
                    email: '',
                    password: ''
                });

                navigate('/');

            } else {

                // REGISTER API
                const response = await register(
                    user.name,
                    user.email,
                    user.password
                );

                setMessage(response.message);

                setUser({
                    name: '',
                    email: '',
                    password: ''
                });

                setIsLogin(true);

            }

        } catch (err) {

            console.log('Authentication Error:', err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                'Something went wrong. Please try again.'
            );

        } finally {

            setLoading(false);

        }

    };


    // ALREADY LOGGED IN
    if (isAuthenticated) {

        return (

            <div className={style.MyAccountnext}>

                <div className={style.nextinner}>

                    <h2>You are already logged in!</h2>

                    <button
                        type="button"
                        className={style.checkbutton}
                        onClick={() => {
                            logout();
                            setMessage('Logged out successfully');
                        }}
                    >
                        LOGOUT
                    </button>

                </div>

            </div>

        );

    }


    return (

        <>

            {/* HEADER */}

            <header className={style.MyAccount}>

                <div className={style.MyAccountinner}>

                    <h1 className={style.MyAccounthead}>
                        My Account
                    </h1>

                    <nav>

                        <NavLink
                            className={({ isActive }) =>
                                `${isActive ? style.co : ""} ${style.ss}`
                            }
                            to="/myaccount"
                        >
                            My Account
                        </NavLink>

                    </nav>

                </div>

            </header>


            {/* ACCOUNT FORM */}

            <div className={style.MyAccountnext}>

                <div className={style.nextinner}>

                    <ul className={style.myul}>

                        <li>

                            <span>
                                {isLogin ? 'Login' : 'Register'}
                            </span>

                        </li>

                    </ul>


                    {/* SUCCESS MESSAGE */}

                    {message && (

                        <p style={{ color: 'green', textAlign: 'center' }}>
                            {message}
                        </p>

                    )}


                    {/* ERROR MESSAGE */}

                    {error && (

                        <p style={{ color: 'red', textAlign: 'center' }}>
                            {error}
                        </p>

                    )}


                    <form
                        className={style.from}
                        onSubmit={handleSubmit}
                    >


                        {/* NAME - REGISTER ONLY */}

                        {!isLogin && (

                            <div className={style.fromp}>

                                <div className={style.lko}>

                                    <label
                                        className={style.label}
                                        htmlFor="name"
                                    >
                                        Name *
                                    </label>

                                </div>

                                <input
                                    id="name"
                                    type="text"
                                    name="name"
                                    value={user.name}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                        )}


                        {/* EMAIL */}

                        <div className={style.fromp}>

                            <div className={style.lko}>

                                <label
                                    className={style.label}
                                    htmlFor="email"
                                >
                                    Email address *
                                </label>

                            </div>

                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={user.email}
                                onChange={handleChange}
                                required
                            />

                        </div>


                        {/* PASSWORD */}

                        <div className={style.fromp}>

                            <div className={style.lko}>

                                <label
                                    className={style.label}
                                    htmlFor="password"
                                >
                                    Password *
                                </label>

                            </div>

                            <input
                                id="password"
                                type="password"
                                name="password"
                                value={user.password}
                                onChange={handleChange}
                                required
                            />

                        </div>


                        {/* SUBMIT BUTTON */}

                        <div className={style.fromps}>

                            <button
                                type="submit"
                                className={style.checkbutton}
                                disabled={loading}
                            >

                                {loading
                                    ? 'PLEASE WAIT...'
                                    : isLogin
                                        ? 'LOGIN'
                                        : 'CREATE ACCOUNT'
                                }

                            </button>

                        </div>


                        {/* SWITCH LOGIN / REGISTER */}

                        <div className={style.last}>

                            {isLogin
                                ? "Don't have an account? "
                                : "Already have an account? "
                            }

                            <button
                                type="button"
                                onClick={() => {

                                    setIsLogin(!isLogin);

                                    setMessage('');
                                    setError('');

                                    setUser({
                                        name: '',
                                        email: '',
                                        password: ''
                                    });

                                }}
                            >

                                {isLogin ? 'Register' : 'Login'}

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </>

    );

};

export default MyAccount;