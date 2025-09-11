import React from "react";
import { Bill } from "../assets";
import { NavLink } from "react-router-dom";

const ConfirmPayment = () => {
  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-sm-12">
          <h1 className=" h1 text-center text-2xl fs-4 mt-5 mb-0">
            Success Payment
          </h1>
          <img src={Bill} alt="" className="w-100 h-100" />
          <NavLink to={"/"}>
            <div className="text-center">
              <button
                type="button"
                className="btn btn-danger  w-100 mb-5 bg-blue-500 text-white px-4 py-2 rounded"
                // onClick={handleSubmit}
              >
                Get Back Home
              </button>
            </div>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default ConfirmPayment;
