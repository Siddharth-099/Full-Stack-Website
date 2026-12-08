import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import style from './Checkout.module.css';
// import React, { useState } from 'react';

const Checkout = () => {

    const [showCoupon, setShowCoupon] = useState(false);
    const [couponCode, setCouponCode] = useState('');

    const { cartItems, cartTotal } = useCart();

    const [coupon, setCoupon] = useState('');
    const [couponMessage, setCouponMessage] = useState('');

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        company: '',
        country: 'India',
        address: '',
        apartment: '',
        city: '',
        state: '',
        zip: '',
        phone: '',
        email: '',
        notes: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleCoupon = (e) => {
        e.preventDefault();

        if (!coupon.trim()) {
            setCouponMessage('Please enter a coupon code.');
            return;
        }

        setCouponMessage('This coupon code is not valid.');
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log('Customer Details:', formData);
        console.log('Order Items:', cartItems);
        console.log('Order Total:', cartTotal);

        alert('Checkout details submitted successfully!');
    };

    if (cartItems.length === 0) {
        return (
            <div className={style.emptyCart}>
                <h2>Your cart is empty!</h2>

                <NavLink to="/shop">
                    RETURN TO SHOP
                </NavLink>
            </div>
        );
    }

    return (
        <main className={style.checkoutPage}>

            {/* PAGE BANNER */}

            <section className={style.pageBanner}>
                <div className={style.container}>
                    <h1>Checkout</h1>

                    <div className={style.breadcrumb}>
                        <NavLink to="/">Home</NavLink>
                        <span>›</span>
                        <span>Checkout</span>
                    </div>
                </div>
            </section>

            <section className={style.checkoutContent}>

                <div className={style.container}>

                    {/* COUPON */}

                    {/* COUPON SECTION */}

                    <div className="coupon-section">

                        <div className="coupon-heading">
                            <span>ⓘ</span>

                            <span>HAVE A COUPON?</span>

                            <button
                                type="button"
                                onClick={() => setShowCoupon(!showCoupon)}
                            >
                                CLICK HERE TO ENTER YOUR CODE
                            </button>
                        </div>

                        {showCoupon && (
                            <div className="coupon-form">

                                <input
                                    type="text"
                                    placeholder="Coupon code"
                                    value={couponCode}
                                    onChange={(e) => setCouponCode(e.target.value)}
                                />

                                <button
                                    type="button"
                                    onClick={() => {
                                        if (!couponCode.trim()) {
                                            alert('Please enter coupon code');
                                            return;
                                        }

                                        alert('Coupon entered: ' + couponCode);
                                    }}
                                >
                                    APPLY COUPON
                                </button>

                            </div>
                        )}

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className={style.checkoutGrid}>

                            {/* BILLING DETAILS */}

                            <div className={style.billingDetails}>

                                <h3>BILLING DETAILS</h3>

                                <div className={style.formRow}>

                                    <div className={style.formGroup}>
                                        <label>
                                            First name <span>*</span>
                                        </label>

                                        <input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className={style.formGroup}>
                                        <label>
                                            Last name <span>*</span>
                                        </label>

                                        <input
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                </div>

                                <div className={style.formGroup}>
                                    <label>Company name (optional)</label>

                                    <input
                                        type="text"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className={style.formGroup}>
                                    <label>
                                        Country / Region <span>*</span>
                                    </label>

                                    <select
                                        name="country"
                                        value={formData.country}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="India">India</option>
                                        <option value="United States">United States</option>
                                        <option value="United Kingdom">United Kingdom</option>
                                        <option value="Canada">Canada</option>
                                        <option value="Australia">Australia</option>
                                    </select>
                                </div>

                                <div className={style.formGroup}>
                                    <label>
                                        Street address <span>*</span>
                                    </label>

                                    <input
                                        type="text"
                                        name="address"
                                        placeholder="House number and street name"
                                        value={formData.address}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className={style.formGroup}>
                                    <input
                                        type="text"
                                        name="apartment"
                                        placeholder="Apartment, suite, unit, etc. (optional)"
                                        value={formData.apartment}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className={style.formGroup}>
                                    <label>
                                        Town / City <span>*</span>
                                    </label>

                                    <input
                                        type="text"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className={style.formGroup}>
                                    <label>
                                        State <span>*</span>
                                    </label>

                                    <input
                                        type="text"
                                        name="state"
                                        value={formData.state}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className={style.formGroup}>
                                    <label>
                                        ZIP Code <span>*</span>
                                    </label>

                                    <input
                                        type="text"
                                        name="zip"
                                        value={formData.zip}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className={style.formGroup}>
                                    <label>
                                        Phone <span>*</span>
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className={style.formGroup}>
                                    <label>
                                        Email address <span>*</span>
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                {/* ADDITIONAL INFORMATION */}

                                <div className={style.additionalInfo}>

                                    <h3>ADDITIONAL INFORMATION</h3>

                                    <div className={style.formGroup}>
                                        <label>Order notes (optional)</label>

                                        <textarea
                                            name="notes"
                                            placeholder="Notes about your order, e.g. special notes for delivery."
                                            value={formData.notes}
                                            onChange={handleChange}
                                        />
                                    </div>

                                </div>

                            </div>

                            {/* YOUR ORDER */}

                            <div className={style.orderDetails}>

                                <h3>YOUR ORDER</h3>

                                <div className={style.orderTable}>

                                    <div className={style.tableHeading}>
                                        <strong>PRODUCT</strong>
                                        <strong>SUBTOTAL</strong>
                                    </div>

                                    {cartItems.map((item) => (

                                        <div
                                            className={style.orderProduct}
                                            key={item.id}
                                        >

                                            <span>
                                                {item.name} × {item.quantity}
                                            </span>

                                            <strong>
                                                ${(Number(item.price) * item.quantity).toFixed(2)}
                                            </strong>

                                        </div>

                                    ))}

                                    <div className={style.orderTotal}>
                                        <strong>Subtotal</strong>

                                        <strong>
                                            ${cartTotal.toFixed(2)}
                                        </strong>
                                    </div>

                                    <div className={style.orderTotal}>
                                        <strong>Total</strong>

                                        <strong>
                                            ${cartTotal.toFixed(2)}
                                        </strong>
                                    </div>

                                </div>

                                {/* PAYMENT INFORMATION */}

                                <div className={style.paymentBox}>
                                    <p>
                                        Sorry, it seems that there are no available
                                        payment methods. Please contact us if you
                                        require assistance or wish to make
                                        alternate arrangements.
                                    </p>
                                </div>

                                {/* COUPON FORM */}

                                <div
                                    className={style.couponForm}
                                    id="coupon-form"
                                >
                                    <form onSubmit={handleCoupon}>

                                        <input
                                            type="text"
                                            placeholder="Coupon code"
                                            value={coupon}
                                            onChange={(e) =>
                                                setCoupon(e.target.value)
                                            }
                                        />

                                        <button type="submit">
                                            APPLY COUPON
                                        </button>

                                    </form>

                                    {couponMessage && (
                                        <p>{couponMessage}</p>
                                    )}
                                </div>

                                <p className={style.privacyText}>
                                    Your personal data will be used to process
                                    your order, support your experience
                                    throughout this website, and for other
                                    purposes described in our privacy policy.
                                </p>

                                <button
                                    type="submit"
                                    className={style.placeOrder}
                                >
                                    PLACE ORDER
                                </button>

                            </div>

                        </div>

                    </form>

                </div>

            </section>

        </main>
    );
};

export default Checkout;