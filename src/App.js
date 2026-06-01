import { useState } from "react";
import "./App.css";

function App() {
  const [sameAddress, setSameAddress] = useState(true);

  const [paymentMethod, setPaymentMethod] =
    useState("credit");

  const [orderPlaced, setOrderPlaced] =
    useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",

    billingAddress: "",

    cardNumber: "",
    cvv: "",
    expiry: "",

    upi: "",
  });

  const [errors, setErrors] = useState({});
  const getInputClass = (field) => {
    if (!form[field]) return "";

    return errors[field]
      ? "invalid"
      : "valid";
  };
  const validate = () => {
    const err = {};

    if (form.fullName.trim().length < 3)
      err.fullName = "Enter valid name";

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        form.email
      )
    )
      err.email = "Invalid Email";

    if (!/^[6-9]\d{9}$/.test(form.phone))
      err.phone = "Invalid Phone";

    if (!form.address)
      err.address = "Address required";

    if (!form.city)
      err.city = "City required";

    if (!/^\d{6}$/.test(form.pincode))
      err.pincode = "Pincode must be 6 digits";

    if (
      !sameAddress &&
      !form.billingAddress
    ) {
      err.billingAddress =
        "Billing Address required";
    }

    if (
      paymentMethod === "credit" ||
      paymentMethod === "debit"
    ) {
      if (
        !/^\d{16}$/.test(form.cardNumber)
      )
        err.cardNumber =
          "Card must be 16 digits";

      if (!/^\d{3}$/.test(form.cvv))
        err.cvv = "CVV must be 3 digits";

      if (!form.expiry)
        err.expiry = "Expiry required";
    }

    if (paymentMethod === "upi") {
      if (
        !/^[a-zA-Z0-9._-]+@[a-zA-Z]+$/.test(
          form.upi
        )
      )
        err.upi = "Invalid UPI";
    }

    setErrors(err);

    return Object.keys(err).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    let error = "";

    switch (name) {
      case "fullName":
        if (!value.trim())
          error = "Name is required";
        else if (value.trim().length < 3)
          error = "Enter valid name";
        break;

      case "email":
        if (!value.trim())
          error = "Email is required";
        else if (
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
            value
          )
        )
          error = "Invalid Email";
        break;

      case "phone":
        if (!value.trim())
          error = "Phone is required";
        else if (!/^[6-9]\d{9}$/.test(value))
          error = "Invalid Phone";
        break;

      case "address":
        if (!value.trim())
          error = "Address required";
        break;

      case "city":
        if (!value.trim())
          error = "City required";
        break;

      case "pincode":
        if (!value.trim())
          error = "Pincode required";
        else if (!/^\d{6}$/.test(value))
          error = "Pincode must be 6 digits";
        break;

      case "billingAddress":
        if (!sameAddress && !value.trim())
          error = "Billing Address required";
        break;

      case "cardNumber":
        if (
          (paymentMethod === "credit" ||
            paymentMethod === "debit") &&
          !/^\d{16}$/.test(value)
        )
          error = "Card must be 16 digits";
        break;

      case "cvv":
        if (
          (paymentMethod === "credit" ||
            paymentMethod === "debit") &&
          !/^\d{3}$/.test(value)
        )
          error = "CVV must be 3 digits";
        break;

      case "expiry":
        if (
          (paymentMethod === "credit" ||
            paymentMethod === "debit") &&
          !value
        )
          error = "Expiry required";
        break;

      case "upi":
        if (
          paymentMethod === "upi" &&
          !/^[a-zA-Z0-9._-]+@[a-zA-Z]+$/.test(
            value
          )
        )
          error = "Invalid UPI";
        break;

      default:
        break;
    }

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      console.log(form);

      setOrderPlaced(true);
    }
  };

  return (
    <div className="checkout-container">

      <div className="left">
        {orderPlaced && (
          <div className="success">
            Order Placed Successfully 
          </div>
        )}
        <div className="checkout-header">
          <h1>E-Commerce Checkout</h1>
          <p>Complete your purchase securely</p>
        </div>
        <form onSubmit={handleSubmit}>

          {/* Shipping */}

          <section>
            <h3>Shipping Address</h3>

            <input
              name="fullName"
              value={form.fullName}
              placeholder="Full Name"
              onChange={handleChange}
              className={getInputClass("fullName")}
            />
            <small>{errors.fullName}</small>

            <input
              name="email"
              value={form.email}
              className={getInputClass("email")}
              placeholder="Email"
              onChange={handleChange}
            />
            <small>{errors.email}</small>

            <input
              name="phone"
              value={form.phone}
              className={getInputClass("phone")}
              placeholder="Phone"
              onChange={handleChange}
            />
            <small>{errors.phone}</small>

            <input
              name="address"
              value={form.address}
              className={getInputClass("address")}
              placeholder="Address"
              onChange={handleChange}
            />
            <small>{errors.address}</small>

            <input
              name="city"
              value={form.city}
              className={getInputClass("city")}
              placeholder="City"
              onChange={handleChange}
            />
            <small>{errors.city}</small>

            <input
              name="pincode"
              value={form.pincode}
              className={getInputClass("pincode")}
              placeholder="Pincode"
              onChange={handleChange}
            />
            <small>{errors.pincode}</small>

            <label>
              <input
                type="checkbox"
                checked={sameAddress}
                onChange={() =>
                  setSameAddress(
                    !sameAddress
                  )
                }
              />
              Same as Billing
            </label>
          </section>

          {!sameAddress && (
            <section>
              <h3>Billing Address</h3>

              <input
                name="billingAddress"
                value={form.billingAddress}
                className={getInputClass("billingAddress")}
                placeholder="Billing Address"
                onChange={handleChange}
              />

              <small>
                {errors.billingAddress}
              </small>
            </section>
          )}

          <section>
            <h3>Payment Method</h3>

            <div className="radio-group">

              <label>
                <input
                  type="radio"
                  checked={
                    paymentMethod ===
                    "credit"
                  }
                  onChange={() =>
                    setPaymentMethod(
                      "credit"
                    )
                  }
                />
                Credit Card
              </label>

              <label>
                <input
                  type="radio"
                  checked={
                    paymentMethod ===
                    "debit"
                  }
                  onChange={() =>
                    setPaymentMethod(
                      "debit"
                    )
                  }
                />
                Debit Card
              </label>

              <label>
                <input
                  type="radio"
                  checked={
                    paymentMethod ===
                    "wallet"
                  }
                  onChange={() =>
                    setPaymentMethod(
                      "wallet"
                    )
                  }
                />
                Wallet
              </label>

              <label>
                <input
                  type="radio"
                  checked={
                    paymentMethod === "upi"
                  }
                  onChange={() =>
                    setPaymentMethod("upi")
                  }
                />
                UPI
              </label>
            </div>

            {(paymentMethod ===
              "credit" ||
              paymentMethod ===
              "debit") && (
                <>
                  <input
                    name="cardNumber"
                    value={form.cardNumber}
                    className={getInputClass("cardNumber")}
                    placeholder="Card Number"
                    onChange={handleChange}
                  />
                  <small>
                    {errors.cardNumber}
                  </small>

                  <input
                    name="cvv"
                    value={form.cvv}
                    className={getInputClass("cvv")}
                    placeholder="CVV"
                    onChange={handleChange}
                  />
                  <small>{errors.cvv}</small>

                  <input
                    name="expiry"
                    value={form.expiry}
                    className={getInputClass("expiry")}
                    type="month"
                    onChange={handleChange}
                  />
                  <small>
                    {errors.expiry}
                  </small>
                </>
              )}

            {paymentMethod === "upi" && (
              <>
                <input
                  name="upi"
                  value={form.upi}
                  className={getInputClass("upi")}
                  placeholder="UPI ID"
                  onChange={handleChange}
                />
                <small>{errors.upi}</small>
              </>
            )}
          </section>

          <button type="submit">
            Place Order
          </button>

        </form>
      </div>

      <div className="right">
        <h3>Order Summary</h3>

        <div className="item">
          <span>Wireless Mouse</span>
          <span>₹999</span>
        </div>

        <div className="item">
          <span>Mechanical Keyboard</span>
          <span>₹2000</span>
        </div>

        <hr />

        <h4>Total ₹2,999</h4>
      </div>

    </div>
  );
}

export default App;