import { useState, useMemo, useEffect } from "react";

const ALL_PRODUCTS = [
  { id: 1, name: "Flash Furniture Alonza Se...", price: 90.36, oldPrice: null, image1: "/assets/images/product/medium-size/1-9.jpg", image2: "/assets/images/product/medium-size/1-8.jpg", badge: "", brand: "Brand 1(15)", size: "Size 1(17)", weight: "Weight 1(16)", category: "Hand Harness (18)" },
  { id: 2, name: "Global Knives: Profession...", price: 60.25, oldPrice: null, image1: "/assets/images/product/medium-size/1-7.jpg", image2: "/assets/images/product/medium-size/1-6.jpg", badge: "Sale", brand: "Brand 2(16)", size: "Size 2(16)", weight: "Weight 2(17)", category: "Maang Tika (18)" },
  { id: 3, name: "Ipoly and Bark Eames Style...", price: 76.44, oldPrice: null, image1: "/assets/images/product/medium-size/1-5.jpg", image2: "/assets/images/product/medium-size/1-4.jpg", badge: "", brand: "Brand 3(16)", size: "Size 3(17)", weight: "Weight 3(17)", category: "Exquisite Rings (18)" },
  { id: 4, name: "Work Lamp Silver Proin he...", price: 35.20, oldPrice: null, image1: "/assets/images/product/medium-size/1-3.jpg", image2: "/assets/images/product/medium-size/1-2.jpg", badge: "Sale", brand: "Brand 4(17)", size: "Size 4(17)", weight: "Weight 4(17)", category: "Necklaces (18)" },
  { id: 5, name: "George Nelson Sunburst Cl...", price: 40.36, oldPrice: null, image1: "/assets/images/product/medium-size/1-2.jpg", image2: "/assets/images/product/medium-size/1-1.jpg", badge: "New", brand: "Brand 1(15)", size: "Size 2(16)", weight: "Weight 1(16)", category: "Foot Harness (18)" },
  { id: 6, name: "Utensils and Knives Block...", price: 50.43, oldPrice: null, image1: "/assets/images/product/medium-size/1-4.jpg", image2: "/assets/images/product/medium-size/1-7.jpg", badge: "", brand: "Brand 2(16)", size: "Size 3(17)", weight: "Weight 2(17)", category: "Braid Jewels (18)" },
  { id: 7, name: "JWDA Penant Lamp Brshed S...", price: 602.00, oldPrice: null, image1: "/assets/images/product/medium-size/1-5.jpg", image2: "/assets/images/product/medium-size/1-3.jpg", badge: "New", brand: "Brand 3(16)", size: "Size 4(17)", weight: "Weight 3(17)", category: "Anklet (18)" },
  { id: 8, name: "Light Inverted Pendant Qu...", price: 110.00, oldPrice: 110.00, image1: "/assets/images/product/medium-size/1-2.jpg", image2: "/assets/images/product/medium-size/1-9.jpg", badge: "New", brand: "Brand 4(17)", size: "Size 1(17)", weight: "Weight 4(17)", category: "Graceful Armlet (18)" },
  { id: 9, name: "Suspensions Aplomb Large ...", price: 602.00, oldPrice: null, image1: "/assets/images/product/medium-size/1-7.jpg", image2: "/assets/images/product/medium-size/1-8.jpg", badge: "New", brand: "Brand 1(15)", size: "Size 2(16)", weight: "Weight 1(16)", category: "Hand Harness (18)" },
];

export const ShopRightSidebar = () => {
  const [viewMode, setViewMode] = useState<"gridview-3" | "listview">("gridview-3");
  const [activeBrand, setActiveBrand] = useState("");
  const [activeSize, setActiveSize] = useState("");
  const [activeWeight, setActiveWeight] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const [page, setPage] = useState(1);
  const [sortMode, setSortMode] = useState("relevance");
  const searchQuery = new URLSearchParams(window.location.search).get("search")?.toLowerCase().trim() || "";

  // Hàm tự động lọc sản phẩm mỗi khi người dùng chọn category/brand mới
  const filteredProducts = useMemo(() => {
    const result = ALL_PRODUCTS.filter((p) => {
      if (searchQuery && !`${p.name} ${p.category} ${p.brand}`.toLowerCase().includes(searchQuery)) return false;
      if (activeBrand && p.brand !== activeBrand) return false;
      if (activeSize && p.size !== activeSize) return false;
      if (activeWeight && p.weight !== activeWeight) return false;
      if (activeCategory && p.category !== activeCategory) return false;
      return true;
    });

    return [...result].sort((a, b) => {
      if (sortMode === "name-asc") return a.name.localeCompare(b.name);
      if (sortMode === "name-desc") return b.name.localeCompare(a.name);
      if (sortMode === "price-asc") return a.price - b.price;
      if (sortMode === "price-desc") return b.price - a.price;
      return 0;
    });
  }, [activeBrand, activeSize, activeWeight, activeCategory, searchQuery, sortMode]);

  // Phân trang
  const ITEMS_PER_PAGE = 6;
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE) || 1;
  const currentPage = Math.min(page, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  // Tự động quay về trang 1 nếu người dùng vừa mới bấm lọc 
  useEffect(() => {
    setPage(1);
  }, [activeBrand, activeSize, activeWeight, activeCategory, searchQuery, sortMode]);

  const getActiveStyle = (current: string, active: string) => ({
    color: current === active ? "#cda557" : "",
    fontWeight: current === active ? 600 : 400
  });

  return (
 <>
  {/* Begin Hiraola's Breadcrumb Area */}
  <div className="breadcrumb-area">
    <div className="container">
      <div className="breadcrumb-content">
        <h2>Shop</h2>
        <ul>
          <li>
            <a href="index.html">Home</a>
          </li>
          <li className="active">Shop Right Sidebar</li>
        </ul>
      </div>
    </div>
  </div>
  {/* Hiraola's Breadcrumb Area End Here */}
  {/* Begin Hiraola's Content Wrapper Area */}
  <div className="hiraola-content_wrapper">
    <div className="container">
      <div className="row">
        <div className="col-lg-3 order-2 order-lg-2">
          <div className="hiraola-sidebar-catagories_area">
            <div className="hiraola-sidebar_categories">
              <div className="hiraola-categories_title">
                <h5>Price</h5>
              </div>
              <div className="price-filter">
                <div id="slider-range" />
                <div className="price-slider-amount">
                  <div className="label-input">
                    <label>price : </label>
                    <input
                      type="text"
                      id="amount"
                      name="price"
                      placeholder="Add Your Price"
                    />
                  </div>
                  {/* <button type="button">Filter</button> */}
                </div>
              </div>
            </div>
            <div className="hiraola-sidebar_categories">
              <div className="hiraola-categories_title">
                <h5>Brand</h5>
              </div>
              <ul className="sidebar-checkbox_list">
                {['Brand 1(15)', 'Brand 2(16)', 'Brand 3(16)', 'Brand 4(17)'].map(brand => (
                  <li key={brand}>
                    <a href="#" style={getActiveStyle(brand, activeBrand)} onClick={(e) => { e.preventDefault(); setActiveBrand(activeBrand === brand ? "" : brand); }}>{brand}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="hiraola-sidebar_categories">
              <div className="hiraola-categories_title">
                <h5>Size</h5>
              </div>
              <ul className="sidebar-checkbox_list">
                {['Size 1(17)', 'Size 2(16)', 'Size 3(17)', 'Size 4(17)'].map(size => (
                  <li key={size}>
                    <a href="#" style={getActiveStyle(size, activeSize)} onClick={(e) => { e.preventDefault(); setActiveSize(activeSize === size ? "" : size); }}>{size}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="hiraola-sidebar_categories">
              <div className="hiraola-categories_title">
                <h5>Weight</h5>
              </div>
              <ul className="sidebar-checkbox_list">
                {['Weight 1(16)', 'Weight 2(17)', 'Weight 3(17)', 'Weight 4(17)'].map(weight => (
                  <li key={weight}>
                    <a href="#" style={getActiveStyle(weight, activeWeight)} onClick={(e) => { e.preventDefault(); setActiveWeight(activeWeight === weight ? "" : weight); }}>{weight}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="category-module hiraola-sidebar_categories">
              <div className="category-module_heading">
                <h5>Categories</h5>
              </div>
              <div className="module-body">
                <ul className="module-list_item">
                  <li>
                    <a href="#" style={getActiveStyle("Hand Harness (18)", activeCategory)} onClick={(e) => { e.preventDefault(); setActiveCategory(activeCategory === "Hand Harness (18)" ? "" : "Hand Harness (18)"); }}>Hand Harness (18)</a>
                    <ul className="module-sub-list_item">
                      <li>
                        {['Maang Tika (18)', 'Toe Rings (18)', 'Traditional Earrings (18)', 'Kada Cum Bracelet (18)'].map(cat => (
                           <a key={cat} href="#" style={getActiveStyle(cat, activeCategory)} onClick={(e) => { e.preventDefault(); setActiveCategory(activeCategory === cat ? "" : cat); }}>{cat}</a>
                        ))}
                      </li>
                    </ul>
                  </li>
                  <li>
                    {['Exquisite Rings (18)', 'Necklaces (18)', 'Foot Harness (18)', 'Braid Jewels (18)', 'Anklet (18)', 'Graceful Armlet (18)', 'Magna Pellentesq (18)', 'Molestie Tortor (18)'].map(cat => (
                        <a key={cat} href="#" style={getActiveStyle(cat, activeCategory)} onClick={(e) => { e.preventDefault(); setActiveCategory(activeCategory === cat ? "" : cat); }}>{cat}</a>
                    ))}
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="sidebar-banner_area">
            <div className="banner-item img-hover_effect">
              <a href="javascript:void(0)">
                <img
                  src="/assets/images/banner/1_1.jpg"
                  alt="Hiraola's Shop Banner Image"
                />
              </a>
            </div>
          </div>
        </div>
        <div className="col-lg-9 order-1 order-lg-1">
          <div className="shop-toolbar">
            <div className="product-view-mode">
              <a
                className={`grid-3 ${viewMode === "gridview-3" ? "active" : ""}`}
                data-target="gridview-3"
                onClick={() => setViewMode("gridview-3")}
                style={{ cursor: "pointer" }}
                data-placement="top"
                title="Grid View"
              >
                <i className="fa fa-th" />
              </a>
              <a
                className={`list ${viewMode === "listview" ? "active" : ""}`}
                data-target="listview"
                onClick={() => setViewMode("listview")}
                style={{ cursor: "pointer" }}
                data-placement="top"
                title="List View"
              >
                <i className="fa fa-th-list" />
              </a>
            </div>
            <div className="product-item-selection_area">
              <div className="product-short">
                <label className="select-label">Short By:</label>
                <select className="nice-select" value={sortMode} onChange={(e) => setSortMode(e.target.value)}>
                  <option value="relevance">Relevance</option>
                  <option value="name-asc">Name, A to Z</option>
                  <option value="name-desc">Name, Z to A</option>
                  <option value="price-asc">Price, low to high</option>
                  <option value="price-desc">Price, high to low</option>
                </select>
              </div>
            </div>
          </div>
          <div className={`shop-product-wrap grid ${viewMode} row`}>
            {paginatedProducts.length === 0 ? (
              <div className="col-12">
                <div className="alert alert-warning mb-4">
                  Không tìm thấy sản phẩm phù hợp. Hãy thử bỏ lọc hoặc tìm từ khóa khác.
                </div>
              </div>
            ) : (
              paginatedProducts.map((product) => (
                <div className="col-lg-4 col-md-6 col-sm-6" key={product.id}>
                  <div className="slide-item">
                    <div className="single_product">
                      <div className="product-img">
                        <a href="single-product.html">
                          <img className="primary-img" src={product.image1} alt={product.name} />
                          <img className="secondary-img" src={product.image2} alt={product.name} />
                        </a>
                        {product.badge && <span className="sticker-2">{product.badge}</span>}
                        <div className="add-actions">
                          <ul>
                            <li>
                              <a className="hiraola-add_cart" href="cart.html" data-bs-toggle="tooltip" data-placement="top" title="Add To Cart">
                                <i className="ion-bag" />
                              </a>
                            </li>
                            <li>
                              <a className="hiraola-add_compare" href="compare.html" data-bs-toggle="tooltip" data-placement="top" title="Compare This Product">
                                <i className="ion-ios-shuffle-strong" />
                              </a>
                            </li>
                            <li>
                              <a className="hiraola-add_compare" href="wishlist.html" data-bs-toggle="tooltip" data-placement="top" title="Add To Wishlist">
                                <i className="ion-android-favorite-outline" />
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                      <div className="hiraola-product_content">
                        <div className="product-desc_info">
                          <h6>
                            <a className="product-name" href="single-product.html">{product.name}</a>
                          </h6>
                          <div className="price-box">
                            <span className="new-price">£{product.price.toFixed(2)}</span>
                            {product.oldPrice && <span className="old-price">£{product.oldPrice.toFixed(2)}</span>}
                          </div>
                          <div className="additional-add_action">
                            <ul>
                              <li>
                                <a className="hiraola-add_compare" href="wishlist.html" data-bs-toggle="tooltip" data-placement="top" title="Add To Wishlist">
                                  <i className="ion-android-favorite-outline" />
                                </a>
                              </li>
                            </ul>
                          </div>
                          <div className="rating-box">
                            <ul>
                              <li><i className="fa fa-star-of-david" /></li>
                              <li><i className="fa fa-star-of-david" /></li>
                              <li><i className="fa fa-star-of-david" /></li>
                              <li><i className="fa fa-star-of-david" /></li>
                              <li className="silver-color"><i className="fa fa-star-of-david" /></li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="list-slide_item">
                    <div className="single_product">
                      <div className="product-img">
                        <a href="single-product.html">
                          <img className="primary-img" src={product.image1} alt={product.name} />
                          <img className="secondary-img" src={product.image2} alt={product.name} />
                        </a>
                      </div>
                      <div className="hiraola-product_content">
                        <div className="product-desc_info">
                          <h6><a className="product-name" href="single-product.html">{product.name}</a></h6>
                          <div className="rating-box">
                            <ul>
                              <li><i className="fa fa-star-of-david" /></li>
                              <li><i className="fa fa-star-of-david" /></li>
                              <li><i className="fa fa-star-of-david" /></li>
                              <li><i className="fa fa-star-of-david" /></li>
                              <li className="silver-color"><i className="fa fa-star-of-david" /></li>
                            </ul>
                          </div>
                          <div className="price-box"><span className="new-price">£{product.price.toFixed(2)}</span></div>
                          <div className="product-short_desc">
                            <p>Sản phẩm trang sức mô phỏng, dùng để trình bày trải nghiệm mua hàng đầy đủ trong đồ án.</p>
                          </div>
                        </div>
                        <div className="add-actions">
                          <ul>
                            <li><a className="hiraola-add_cart" href="cart.html" title="Add To Cart">Add To Cart</a></li>
                            <li><a className="hiraola-add_compare" href="compare.html" title="Compare This Product"><i className="ion-ios-shuffle-strong" /></a></li>
                            <li><a className="hiraola-add_compare" href="wishlist.html" title="Add To Wishlist"><i className="ion-android-favorite-outline" /></a></li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="row">
            <div className="col-lg-12">
              <div className="hiraola-paginatoin-area">
                <div className="row">
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <ul className="hiraola-pagination-box">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                        <li key={p} className={currentPage === p ? "active" : ""}>
                          <a href="#" onClick={(e) => { e.preventDefault(); setPage(p); }}>{p}</a>
                        </li>
                      ))}
                      <li>
                        <a className="Next" href="#" onClick={(e) => { e.preventDefault(); setPage(Math.min(totalPages, currentPage + 1)); }}>
                          <i className="ion-ios-arrow-right" />
                        </a>
                      </li>
                      <li>
                        <a className="Next" href="#" onClick={(e) => { e.preventDefault(); setPage(totalPages); }}>
                          &gt;|
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <div className="product-select-box">
                      <div className="product-short">
                        <p>Showing {filteredProducts.length > 0 ? (currentPage - 1) * ITEMS_PER_PAGE + 1 : 0} to {Math.min(currentPage * ITEMS_PER_PAGE, filteredProducts.length)} of {filteredProducts.length} ({totalPages} Pages)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Hiraola's Content Wrapper Area End Here */}
</>
   
  );
}