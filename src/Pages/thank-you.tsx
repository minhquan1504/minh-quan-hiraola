import { getLastOrder, formatPrice } from "../utils/store";

export const ThankYou = () => {
  const order = getLastOrder();

  return (
    <>
      <div className="breadcrumb-area">
        <div className="container">
          <div className="breadcrumb-content">
            <h2>Thank You</h2>
            <ul>
              <li>
                <a href="index.html">Home</a>
              </li>
              <li className="active">Thank You</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="thank-you-area">
        <div className="container">
          <div className="thank-you-box" style={{ maxWidth: "760px", margin: "0 auto", textAlign: "center" }}>
            <i className="fa fa-check-circle" style={{ fontSize: "70px", color: "#cda557", marginBottom: "20px" }} />
            <h2>Thank you for your order!</h2>
            <p>
              Your jewellery order has been placed successfully. We will confirm
              your order and contact you as soon as possible.
            </p>

            <div className="your-order-table table-responsive" style={{ marginTop: "25px", textAlign: "left" }}>
              <table className="table">
                <tbody>
                  <tr>
                    <th>Order Code</th>
                    <td>{order?.code ?? "HJ000000"}</td>
                  </tr>
                  <tr>
                    <th>Customer</th>
                    <td>{order?.customerName ?? "Guest"}</td>
                  </tr>
                  <tr>
                    <th>Phone</th>
                    <td>{order?.phone ?? "Not provided"}</td>
                  </tr>
                  <tr>
                    <th>Payment</th>
                    <td>{order?.paymentMethod ?? "COD"}</td>
                  </tr>
                  <tr>
                    <th>Order Date</th>
                    <td>{order?.createdAt ?? new Date().toLocaleString("vi-VN")}</td>
                  </tr>
                  <tr>
                    <th>Total</th>
                    <td><strong>{formatPrice(order?.total ?? 0)}</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="thank-you-actions">
              <a className="hiraola-btn" href="shop-left-sidebar.html">
                Continue Shopping
              </a>
              <a className="hiraola-btn hiraola-btn_dark" href="index.html">
                Back To Home
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
