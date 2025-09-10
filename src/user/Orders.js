import React, { useState, useEffect } from "react";
import { isAuthenticated } from "../auth/helper";
import Base from "../core/Base";
import { getAllUserOrders } from "./helper/userapicalls";
import moment from "moment";
import "../core/css/order-style.css";
const Orders = () => {
   const [orders, setOrders] = useState([]);
   const userId = isAuthenticated() && isAuthenticated().user._id;
   const token = isAuthenticated() && isAuthenticated().token;

   const preload = () => {
      getAllUserOrders(userId, token).then((data) => {
         if (data.error) {
            console.log(data.error);
         } else {
            console.log(data);
            setOrders(data);
         }
      });
   };

   useEffect(() => {
      preload();
   },[]);

return (
  <div>
    <div className="row">
      <div className="col-12">
        <h2 className="text-center my-3">All Orders</h2>
        {orders.length > 0 ? (
          orders.map((order, index) => {
            return (
              <div key={index} className="order-card">
                <div className="title">Order Details</div>
                <div className="info">
                  <div className="row">
                    <div className="col-7">
                      <span id="heading">Date</span>
                      <br />
                      <span id="details">
                        {moment(order.updatedAt).format("DD-MMM-YYYY")}
                      </span>
                    </div>
                    <div className="col-5 pull-right">
                      <span id="heading">Order No.</span>
                      <br />
                      <span id="details">{order._id.slice(0, 8)}</span>
                    </div>
                  </div>
                </div>

                <div className="pricing">
                  {order.products.map((product, idx) => (
                    <div key={idx} className="row">
                      <div className="col-9">
                        <span id="name">
                          <span>{idx + 1}. </span>
                          {product.name}
                        </span>
                      </div>
                      <div className="col-3">
                        <span id="price">₹ {product.price}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="total">
                  <div className="row">
                    <div className="col-6">
                      <span>Total Price :</span>
                    </div>
                    <div className="col-6">
                      <big>₹ {order.total_amount}</big>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <h5 className="text-center my-3">No Orders</h5>
        )}
      </div>
    </div>
  </div>
);

};
export default Orders;
