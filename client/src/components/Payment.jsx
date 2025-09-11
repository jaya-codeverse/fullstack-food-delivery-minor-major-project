import React, { useState } from "react";
import { CardPayments2 } from "../assets";
import { NavLink } from "react-router-dom";

const Payment = () => {
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    addressLine1: "",
    addressLine2: "",
    country: "",
    city: "",
    state: "",
    zipCode: "",
    nameOnCard: "",
    cardNumber: "",
    expMonth: "",
    expYear: "",
    cvv: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission, e.g., send data to a server
    console.log(formData);
    const validationErr = {};
    if (!formData.firstName.trim()) {
      validationErr.firstName = "firstName is required!";
    }
    if (!formData.lastName.trim()) {
      validationErr.lastName = "lastName is required!";
    }
    setErrors(validationErr);

    if (Object.keys(validationErr).length === 0) {
      alert("Form Submitted Successfully");
    }
  };

  return (
    <div className="py-5">
      <div className="container-fluid mx-auto px-4 ">
        <div className="flex flex-wrap p-3">
          <div className="w-full lg:w-1/2">
            <div className="text-3xl pb-3">SHIPPING ADDRESS</div>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-wrap -mx-3 mt-4">
                <div className="w-full md:w-1/2 px-3 mb-3">
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-semibold"
                  >
                    First name
                  </label>
                  <input
                    type="text"
                    className="form-input mt-1  w-full border p-2"
                    id="firstName"
                    name="firstName"
                    placeholder="First name"
                    required
                    onChange={handleChange}
                  />
                  {errors.firstName && <span>{errors.firstName}</span>}
                </div>
                <div className="w-full md:w-1/2 px-3 mb-3">
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-semibold"
                  >
                    Last name
                  </label>
                  <input
                    type="text"
                    className="form-input mt-1 block w-full border p-2"
                    id="lastName"
                    name="lastName"
                    placeholder="Last name"
                    required
                    onChange={handleChange}
                  />
                  {errors.lastName && <span>{errors.lastName}</span>}
                </div>
              </div>
              <div className="mb-3">
                <label
                  htmlFor="phoneNumber"
                  className="block text-sm font-semibold"
                >
                  Phone Number:
                </label>
                <input
                  type="tel"
                  className="form-input mt-1 block w-full border p-2"
                  id="phoneNumber"
                  name="phoneNumber"
                  required
                  onChange={handleChange}
                />
              </div>
              <div className="mb-3">
                <label
                  htmlFor="addressLine1"
                  className="block text-sm font-semibold"
                >
                  Address Line 1
                </label>
                <textarea
                  className="form-textarea mt-1 block w-full border p-2"
                  rows="2"
                  id="addressLine1"
                  name="addressLine1"
                  required
                  onChange={handleChange}
                ></textarea>
              </div>
              <div className="mb-3">
                <label
                  htmlFor="addressLine2"
                  className="block text-sm font-semibold"
                >
                  Address Line 2
                </label>
                <textarea
                  className="form-textarea mt-1 block w-full border p-2"
                  rows="2"
                  id="addressLine2"
                  name="addressLine2"
                  onChange={handleChange}
                ></textarea>
              </div>
              <div className="flex flex-wrap -mx-3 pt-2">
                <div className="w-full md:w-1/4 px-3 mb-3">
                  <label
                    htmlFor="country"
                    className="block text-sm font-semibold"
                  >
                    Country:
                  </label>
                  <select
                    id="country"
                    name="country"
                    className="form-select mt-1 block w-full border p-2"
                    required
                    onChange={handleChange}
                  >
                    <option value="">Choose...</option>
                    <option value="Country1">Country1</option>
                    <option value="Country2">Country2</option>
                  </select>
                </div>
                <div className="w-full md:w-1/4 px-3 mb-3">
                  <label htmlFor="city" className="block text-sm font-semibold">
                    City:
                  </label>
                  <input
                    type="text"
                    className="form-input mt-1 block w-full border p-2"
                    id="city"
                    name="city"
                    required
                    onChange={handleChange}
                  />
                </div>
                <div className="w-full md:w-1/4 px-3 mb-3">
                  <label
                    htmlFor="state"
                    className="block text-sm font-semibold"
                  >
                    State:
                  </label>
                  <select
                    id="state"
                    name="state"
                    className="form-select mt-1 block w-full border p-2"
                    required
                    onChange={handleChange}
                  >
                    <option value="">Choose...</option>
                    <option value="State1">State1</option>
                    <option value="State2">State2</option>
                  </select>
                </div>
                <div className="w-full md:w-1/4 px-3 mb-3">
                  <label
                    htmlFor="zipCode"
                    className="block text-sm font-semibold"
                  >
                    Zip Code:
                  </label>
                  <input
                    type="text"
                    className="form-input mt-1 block w-full border p-2"
                    id="zipCode"
                    name="zipCode"
                    required
                    onChange={handleChange}
                  />
                </div>
              </div>
            </form>
          </div>
          <div className="w-full lg:w-5/12 lg:ml-5">
            <div className="text-3xl pb-3">PAYMENT</div>
            <div className="flex items-center pt-4">
              <div className="w-3/4">
                <div className="mb-3">
                  <label
                    htmlFor="nameOnCard"
                    className="block text-sm font-semibold"
                  >
                    Name on Card:
                  </label>
                  <input
                    type="text"
                    className="form-input mt-1 block w-full border p-2"
                    id="nameOnCard"
                    name="nameOnCard"
                    required
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label
                    htmlFor="cardNumber"
                    className="block text-sm font-semibold"
                  >
                    Credit Card Number:
                  </label>
                  <input
                    type="text"
                    className="form-input mt-1 block w-full border p-2"
                    id="cardNumber"
                    name="cardNumber"
                    required
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label
                    htmlFor="expMonth"
                    className="block text-sm font-semibold"
                  >
                    Exp Month:
                  </label>
                  <div className="w-40 mt-1">
                    <img
                      src={CardPayments2}
                      alt="Accepted Cards"
                      className="w-full "
                    />
                  </div>
                  <input
                    type="month"
                    className="form-input mt-1 block w-full border p-2"
                    id="expMonth"
                    name="expMonth"
                    required
                    onChange={handleChange}
                  />
                </div>
                <div className="flex flex-wrap -mx-3">
                  <div className="w-full md:w-1/2 px-3 mb-3">
                    <label
                      htmlFor="expYear"
                      className="block text-sm font-semibold"
                    >
                      Exp Year:
                    </label>
                    <input
                      type="text"
                      className="form-input mt-1 block w-full border p-2"
                      id="expYear"
                      name="expYear"
                      required
                      onChange={handleChange}
                    />
                  </div>
                  <div className="w-full md:w-1/2 px-3 mb-3">
                    <label
                      htmlFor="cvv"
                      className="block text-sm font-semibold"
                    >
                      CVV:
                    </label>
                    <input
                      type="text"
                      className="form-input mt-1 block w-full border p-2"
                      id="cvv"
                      name="cvv"
                      required
                      onChange={handleChange}
                    />
                  </div>
                </div>
                {/* <NavLink to={"/confirmPayment"}> */}
                <button
                  type="submit"
                  className="btn btn-danger w-full mt-3 bg-red-500 text-white px-4 py-2 rounded"
                  // onClick={handleSubmit}
                >
                  Make Payment
                </button>
                {/* </NavLink> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
