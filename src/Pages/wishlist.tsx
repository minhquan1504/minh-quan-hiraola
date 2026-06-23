import { useEffect, useMemo, useState } from "react";
import {
  formatPrice,
  getWishlistItems,
  removeWishlistItem,
  setCheckoutItems,
  type WishlistItem,
} from "../utils/store";

function goTo(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export const wishlist = () => {
  const [items, setItems] = useState<WishlistItem[]>(() => getWishlistItems());

  useEffect(() => {
    const handleWishlistChange = () => {
      setItems(getWishlistItems());
    };

    window.addEventListener("wishlist-count-change", handleWishlistChange);
    return () => window.removeEventListener("wishlist-count-change", handleWishlistChange);
  }, []);

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * (item.quantity ?? 1), 0),
    [items]
  );

  const handleRemove = (id: string) => {
    setItems(removeWishlistItem(id));
  };

  const handleCheckoutOne = (item: WishlistItem) => {
    setCheckoutItems([item]);
    goTo("/checkout.html");
  };

  const handleCheckoutAll = () => {
    if (items.length === 0) return;
    setCheckoutItems(items);
    goTo("/checkout.html");
  };

  return (
    <>
      {/* Begin Hiraola's Breadcrumb Area */}
      <div className="breadcrumb-area">
        <div className="container">
          <div className="breadcrumb-content">
            <h2>Other</h2>
            <ul>
              <li>
                <a href="index.html">Home</a>
              </li>
              <li className="active">Wishlist</li>
            </ul>
          </div>
        </div>
      </div>
      {/* Hiraola's Breadcrumb Area End Here */}

      {/*Begin Hiraola's Wishlist Area */}
      <div className="hiraola-wishlist_area">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <form action="javascript:void(0)">
                <div className="table-content table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th className="hiraola-product_remove">remove</th>
                        <th className="hiraola-product-thumbnail">images</th>
                        <th className="cart-product-name">Product</th>
                        <th className="hiraola-product-price">Unit Price</th>
                        <th className="hiraola-product-stock-status">Stock Status</th>
                        <th className="hiraola-cart_btn">Checkout</th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="text-center py-5">
                            Chưa có sản phẩm yêu thích. Bạn hãy bấm icon trái tim ở sản phẩm trước nhé.
                          </td>
                        </tr>
                      ) : (
                        items.map((item) => (
                          <tr key={item.id}>
                            <td className="hiraola-product_remove">
                              <button
                                type="button"
                                className="wishlist-remove-btn"
                                onClick={() => handleRemove(item.id)}
                              >
                                <i className="fa fa-trash" title="Remove" />
                              </button>
                            </td>
                            <td className="hiraola-product-thumbnail">
                              <a href="javascript:void(0)">
                                <img src={item.image} alt={item.name} />
                              </a>
                            </td>
                            <td className="hiraola-product-name">
                              <a href="javascript:void(0)">{item.name}</a>
                            </td>
                            <td className="hiraola-product-price">
                              <span className="amount">{formatPrice(item.price)}</span>
                            </td>
                            <td className="hiraola-product-stock-status">
                              <span className="in-stock">in stock</span>
                            </td>
                            <td className="hiraola-cart_btn">
                              <button
                                type="button"
                                className="wishlist-checkout-btn"
                                onClick={() => handleCheckoutOne(item)}
                              >
                                checkout
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {items.length > 0 && (
                  <div className="wishlist-bottom-actions">
                    <div className="wishlist-total">
                      Total: <strong>{formatPrice(total)}</strong>
                    </div>
                    <button
                      type="button"
                      className="hiraola-btn wishlist-checkout-all"
                      onClick={handleCheckoutAll}
                    >
                      Checkout All
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* Hiraola's Wishlist Area End Here */}
    </>
  );
};
