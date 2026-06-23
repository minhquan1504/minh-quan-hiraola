import { useEffect, useMemo, useState } from "react";
import type { ComponentType } from "react";
import { Footer } from "./Components/Footer";
import { Header } from "./Components/Header";
import { Home } from "./Pages/Home";
import { AboutUs } from "./Pages/about-us";
import { Blog2Column } from "./Pages/blog-2-column";
import { Blog3Column } from "./Pages/blog-3-column";
import { BlogaudioFormat } from "./Pages/blog-audio-format";
import { BlogdetailsLeftSidebar } from "./Pages/blog-details-left-sidebar";
import { DetailsRightSidebar } from "./Pages/blog-details-right-sidebar";
import { BloggeryFormat } from "./Pages/blog-gallery-format";
import { BlogLeftSidebar } from "./Pages/blog-left-sidebar";
import { Bloglistfullwidth } from "./Pages/blog-list-fullwidth";
import { Bloglistleftsidebar } from "./Pages/blog-list-left-sidebar";
import { BlofListRightSidebar } from "./Pages/blog-list-right-sidebar";
import { Blogrightsidebar } from "./Pages/blog-right-sidebar";
import { Blogvideoformat } from "./Pages/blog-video-format";
import { Cart } from "./Pages/cart";
import { Checkout } from "./Pages/checkout";
import { CommingSoon } from "./Pages/comming-soon";
import { Compare } from "./Pages/compare";
import { Contact } from "./Pages/contact";
import { Error404 } from "./Pages/404er";
import { faq as FAQ } from "./Pages/faq";
import { LoginRegister } from "./Pages/login-register";
import { myAccount as MyAccount } from "./Pages/my-account";
import { Shop3column } from "./Pages/shop-3-column";
import { ShopLeftSidebar } from "./Pages/shop-left-sidebar";
import { ShoplistFullwidth } from "./Pages/shop-list-fullwidth";
import { ShoplistLeftSidebar } from "./Pages/shop-list-left-sidebar";
import { ShoplistRightSidebar } from "./Pages/shop-list-right-sidebar";
import { ShopRightSidebar } from "./Pages/shop-right-sidebar";
import { SingleProductAffiliate } from "./Pages/single-product-affiliate";
import { singleProductGalleryLeft as SingleProductGalleryLeft } from "./Pages/single-product-gallery-left";
import { singleProductGalleryRight as SingleProductGalleryRight } from "./Pages/single-product-gallery-right";
import { singleProductGroup as SingleProductGroup } from "./Pages/single-product-group";
import { singleProductSale as SingleProductSale } from "./Pages/single-product-sale";
import { singleProductSlider as SingleProductSlider } from "./Pages/single-product-slider";
import { singleStickyLeft as SingleStickyLeft } from "./Pages/single-product-sticky-left";
import { singleStickyRight as SingleStickyRight } from "./Pages/single-product-sticky-right";
import { singleProductTabStyleLeft as SingleProductTabStyleLeft } from "./Pages/single-product-tab-style-left";
import { singleProductTabStyleRight as SingleProductTabStyleRight } from "./Pages/single-product-tab-style-right";
import { singleProductvariable as SingleProductVariable } from "./Pages/single-product-variable";
import { singleProduct as SingleProduct } from "./Pages/single-product";
import { wishlist as Wishlist } from "./Pages/wishlist";
import { ThankYou } from "./Pages/thank-you";
import { addWishlistItem, addCartItem } from "./utils/store";

const routes: Record<string, ComponentType> = {
  "": Home,
  "/": Home,
  "/index.html": Home,
  "/about-us.html": AboutUs,
  "/blog-2-column.html": Blog2Column,
  "/blog-3-column.html": Blog3Column,
  "/blog-audio-format.html": BlogaudioFormat,
  "/blog-details-left-sidebar.html": BlogdetailsLeftSidebar,
  "/blog-details-right-sidebar.html": DetailsRightSidebar,
  "/blog-gallery-format.html": BloggeryFormat,
  "/blog-left-sidebar.html": BlogLeftSidebar,
  "/blog-list-fullwidth.html": Bloglistfullwidth,
  "/blog-list-left-sidebar.html": Bloglistleftsidebar,
  "/blog-list-right-sidebar.html": BlofListRightSidebar,
  "/blog-right-sidebar.html": Blogrightsidebar,
  "/blog-video-format.html": Blogvideoformat,
  "/cart.html": Cart,
  "/checkout.html": Checkout,
  "/comming-soon.html": CommingSoon,
  "/compare.html": Compare,
  "/contact.html": Contact,
  "/404.html": Error404,
  "/faq.html": FAQ,
  "/login-register.html": LoginRegister,
  "/my-account.html": MyAccount,
  "/shop-3-column.html": Shop3column,
  "/shop-left-sidebar.html": ShopLeftSidebar,
  "/shop-list-fullwidth.html": ShoplistFullwidth,
  "/shop-list-left-sidebar.html": ShoplistLeftSidebar,
  "/shop-list-right-sidebar.html": ShoplistRightSidebar,
  "/shop-right-sidebar.html": ShopRightSidebar,
  "/single-product-affiliate.html": SingleProductAffiliate,
  "/single-product-gallery-left.html": SingleProductGalleryLeft,
  "/single-product-gallery-right.html": SingleProductGalleryRight,
  "/single-product-group.html": SingleProductGroup,
  "/single-product-sale.html": SingleProductSale,
  "/single-product-slider.html": SingleProductSlider,
  "/single-product-sticky-left.html": SingleStickyLeft,
  "/single-product-sticky-right.html": SingleStickyRight,
  "/single-product-tab-style-left.html": SingleProductTabStyleLeft,
  "/single-product-tab-style-right.html": SingleProductTabStyleRight,
  "/single-product-variable.html": SingleProductVariable,
  "/single-product.html": SingleProduct,
  "/wishlist.html": Wishlist,
  "/thank-you.html": ThankYou,
};

function normalizePath(pathname: string) {
  if (!pathname || pathname === "/") return "/index.html";
  return pathname.startsWith("/") ? pathname : `/${pathname}`;
}

function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  const Page = useMemo(() => routes[path] ?? Error404, [path]);

  useEffect(() => {
    const handlePopState = () => {
      setPath(normalizePath(window.location.pathname));
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a") as HTMLAnchorElement | null;

      if (!link) return;

      const href = link.getAttribute("href");
      if (!href) return;

      const isWishlistAddButton =
        href.includes("wishlist.html") &&
        link.classList.contains("hiraola-add_compare") &&
        !link.classList.contains("wishlist-btn") &&
        Boolean(link.closest(".single_product") || link.closest(".list-slide_item"));

      if (isWishlistAddButton) {
        event.preventDefault();

        const productCard = link.closest(".single_product") || link.closest(".list-slide_item");
        const productName =
          productCard?.querySelector(".product-name")?.textContent?.trim() ||
          "Wishlist Product";
        const priceText =
          productCard?.querySelector(".new-price, .amount")?.textContent || "0";
        const price = Number(priceText.replace(/[^0-9.]/g, "")) || 0;
        const image =
          productCard?.querySelector("img")?.getAttribute("src") ||
          "/assets/images/product/small-size/2-1.jpg";

        addWishlistItem({
          id: `${productName}-${image}`.replace(/\s+/g, "-").toLowerCase(),
          name: productName,
          price,
          image: image.startsWith("/") ? image : `/${image}`,
          quantity: 1,
        });

        link.classList.add("is-added");
        link.setAttribute("title", "Added To Wishlist");
        return;
      }

      const isCartAddButton =
        href.includes("cart.html") &&
        (link.classList.contains("hiraola-add_cart") || link.classList.contains("qty-cart_btn")) &&
        Boolean(link.closest(".single_product") || link.closest(".list-slide_item") || link.closest(".sp-content"));

      if (isCartAddButton) {
        event.preventDefault();

        const productCard = link.closest(".single_product") || link.closest(".list-slide_item") || link.closest(".sp-content");
        const productName =
          productCard?.querySelector(".product-name")?.textContent?.trim() ||
          productCard?.querySelector(".sp-heading h5 a")?.textContent?.trim() ||
          "Cart Product";
        const priceText =
          productCard?.querySelector(".new-price, .amount")?.textContent || "0";
        const price = Number(priceText.replace(/[^0-9.]/g, "")) || 0;
        const image =
          productCard?.querySelector("img")?.getAttribute("src") ||
          "/assets/images/product/small-size/2-1.jpg";

        let quantity = 1;
        const qtyInput = productCard?.querySelector(".cart-plus-minus-box") as HTMLInputElement;
        if (qtyInput) {
             quantity = parseInt(qtyInput.value, 10) || 1;
        }

        addCartItem({
          id: `${productName}-${image}`.replace(/\s+/g, "-").toLowerCase(),
          name: productName,
          price,
          image: image.startsWith("/") ? image : `/${image}`,
          quantity,
        });

        alert("Đã thêm sản phẩm vào giỏ hàng!");
        return;
      }

      // Xử lý khi nhấn vào icon giỏ hàng trên Header (tránh đụng độ main.js)
      const isCartIconClick = link.classList.contains("hm-minicart-trigger") || link.closest(".hm-minicart-trigger") || link.closest(".minicart-item_area");
      if (isCartIconClick) {
        event.preventDefault();
        window.history.pushState({}, "", "/cart.html");
        setPath("/cart.html");
        return;
      }

      const isSidebarAction = Boolean(
        link.closest(".sidebar-checkbox_list") ||
          link.closest(".module-list_item") ||
          link.closest(".category-module")
      );

      if (href.startsWith("javascript:") && isSidebarAction) {
        event.preventDefault();

        const sidebar = link.closest(".hiraola-sidebar-catagories_area");
        sidebar?.querySelectorAll("a.active").forEach((item) => {
          item.classList.remove("active");
        });

        link.classList.add("active");

        const productWrap = document.querySelector(".shop-product-wrap");
        productWrap?.setAttribute("data-filter", link.textContent?.trim() || "all");
        return;
      }

      if (href.startsWith("#")) return;
      if (href.startsWith("javascript:")) return;
      if (href.startsWith("mailto:")) return;
      if (href.startsWith("callto:")) return;
      if (href.startsWith("tel:")) return;
      if (link.target === "_blank") return;

      const url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin) return;

      const nextPath = normalizePath(url.pathname);
      if (!routes[nextPath]) return;

      event.preventDefault();
      window.history.pushState({}, "", nextPath);
      setPath(nextPath);
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);

    const oldScript = document.getElementById("main-script");
    oldScript?.remove();

    const timer = window.setTimeout(() => {
      const script = document.createElement("script");
      script.id = "main-script";
      script.src = "/assets/js/main.js";
      script.async = true;
      document.body.appendChild(script);
    }, 80);

    return () => {
      window.clearTimeout(timer);
      document.getElementById("main-script")?.remove();
    };
  }, [path]);

  return (
    <div className="main-wrapper">
      <Header />
      <Page />
      <Footer />
    </div>
  );
}

export default App;
