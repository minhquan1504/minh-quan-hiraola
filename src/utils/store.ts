export type StoreItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity?: number;
};

export type WishlistItem = StoreItem;
export type CartItem = StoreItem;

const WISHLIST_KEY = "wishlistItems";
const CART_KEY = "cartItems";
const CHECKOUT_KEY = "checkoutItems";

export function formatPrice(price: number) {
  return `£${price.toFixed(2)}`;
}

function readItems(key: string): StoreItem[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveItems(key: string, items: StoreItem[]) {
  localStorage.setItem(key, JSON.stringify(items));
}

/* CART */
export function getCartItems(): CartItem[] {
  return readItems(CART_KEY);
}

export function getCartCount() {
  return getCartItems().reduce((total, item) => total + (item.quantity ?? 1), 0);
}

export function addCartItem(item: CartItem) {
  const items = getCartItems();
  const exists = items.find((x) => x.id === item.id);

  const nextItems = exists
    ? items.map((x) =>
        x.id === item.id
          ? { ...x, quantity: (x.quantity ?? 1) + (item.quantity ?? 1) }
          : x
      )
    : [...items, { ...item, quantity: item.quantity ?? 1 }];

  saveItems(CART_KEY, nextItems);
  localStorage.setItem("cartCount", String(getCartCount()));
  window.dispatchEvent(new CustomEvent("cart-count-change", { detail: getCartCount() }));

  return nextItems;
}

export function removeCartItem(id: string) {
  const nextItems = getCartItems().filter((item) => item.id !== id);

  saveItems(CART_KEY, nextItems);
  localStorage.setItem("cartCount", String(getCartCount()));
  window.dispatchEvent(new CustomEvent("cart-count-change", { detail: getCartCount() }));

  return nextItems;
}

export function updateCartItemQuantity(id: string, quantity: number) {
  if (quantity < 1) return removeCartItem(id);

  const nextItems = getCartItems().map((item) =>
    item.id === id ? { ...item, quantity } : item
  );

  saveItems(CART_KEY, nextItems);
  localStorage.setItem("cartCount", String(getCartCount()));
  window.dispatchEvent(new CustomEvent("cart-count-change", { detail: getCartCount() }));

  return nextItems;
}

/* WISHLIST */
export function getWishlistItems(): WishlistItem[] {
  return readItems(WISHLIST_KEY);
}

export function getWishlistCount() {
  return getWishlistItems().length;
}

export function addWishlistItem(item: WishlistItem) {
  const items = getWishlistItems();
  const exists = items.some((x) => x.id === item.id);

  const nextItems = exists
    ? items
    : [...items, { ...item, quantity: item.quantity ?? 1 }];

  saveItems(WISHLIST_KEY, nextItems);
  localStorage.setItem("wishlistCount", String(nextItems.length));
  window.dispatchEvent(
    new CustomEvent("wishlist-count-change", { detail: nextItems.length })
  );

  return nextItems;
}

export function removeWishlistItem(id: string) {
  const nextItems = getWishlistItems().filter((item) => item.id !== id);

  saveItems(WISHLIST_KEY, nextItems);
  localStorage.setItem("wishlistCount", String(nextItems.length));
  window.dispatchEvent(
    new CustomEvent("wishlist-count-change", { detail: nextItems.length })
  );

  return nextItems;
}

/* CHECKOUT */
export function setCheckoutItems(items: StoreItem[]) {
  saveItems(
    CHECKOUT_KEY,
    items.map((item) => ({ ...item, quantity: item.quantity ?? 1 }))
  );
}

export function getCheckoutItems(): StoreItem[] {
  const checkoutItems = readItems(CHECKOUT_KEY);
  if (checkoutItems.length > 0) return checkoutItems;

  return getCartItems();
}

export function clearCheckoutItems() {
  localStorage.removeItem(CHECKOUT_KEY);
}

export function saveLastOrder(order: {
  code: string;
  total: number;
  items: StoreItem[];
  customerName: string;
  phone: string;
  paymentMethod: string;
  createdAt: string;
}) {
  localStorage.setItem("lastOrder", JSON.stringify(order));
}

export function getLastOrder() {
  try {
    const raw = localStorage.getItem("lastOrder");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearCartItems() {
  localStorage.removeItem(CART_KEY);
  localStorage.setItem("cartCount", "0");
  window.dispatchEvent(new CustomEvent("cart-count-change", { detail: 0 }));
}
