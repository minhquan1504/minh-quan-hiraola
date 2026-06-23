export const ShoplistRightSidebar = () => {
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
          <li className="active">Shop List Right Sidebar</li>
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
                <li>
                  <a href="javascript:void(0)">Brand 1(15)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Brand 2(16)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Brand 3(16)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Brand 4(17)</a>
                </li>
              </ul>
            </div>
            <div className="hiraola-sidebar_categories">
              <div className="hiraola-categories_title">
                <h5>Size</h5>
              </div>
              <ul className="sidebar-checkbox_list">
                <li>
                  <a href="javascript:void(0)">Size 1(17)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Size 2(16)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Size 3(17)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Size 4(17)</a>
                </li>
              </ul>
            </div>
            <div className="hiraola-sidebar_categories">
              <div className="hiraola-categories_title">
                <h5>Weight</h5>
              </div>
              <ul className="sidebar-checkbox_list">
                <li>
                  <a href="javascript:void(0)">Weight 1(16)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Weight 2(17)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Weight 3(17)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Weight 4(17)</a>
                </li>
              </ul>
            </div>
            <div className="category-module hiraola-sidebar_categories">
              <div className="category-module_heading">
                <h5>Categories</h5>
              </div>
              <div className="module-body">
                <ul className="module-list_item">
                  <li>
                    <a href="javascript:void(0)">Hand Harness (18)</a>
                    <ul className="module-sub-list_item">
                      <li>
                        <a href="javascript:void(0)">Maang Tika (18)</a>
                        <a href="javascript:void(0)">Toe Rings (18)</a>
                        <a href="javascript:void(0)">
                          Traditional Earrings (18)
                        </a>
                        <a href="javascript:void(0)">Kada Cum Bracelet (18)</a>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <a href="javascript:void(0)">Exquisite Rings (18)</a>
                    <a href="javascript:void(0)">Necklaces (18)</a>
                    <a href="javascript:void(0)">Foot Harness (18)</a>
                    <a href="javascript:void(0)">Braid Jewels (18)</a>
                    <a href="javascript:void(0)">Anklet (18)</a>
                    <a href="javascript:void(0)">Graceful Armlet (18)</a>
                    <a href="javascript:void(0)">Magna Pellentesq (18)</a>
                    <a href="javascript:void(0)">Molestie Tortor (18)</a>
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
                className="grid-3"
                data-target="gridview-3"
                data-toggle="tooltip"
                data-placement="top"
                title="Grid View"
              >
                <i className="fa fa-th" />
              </a>
              <a
                className="active list"
                data-target="listview"
                data-toggle="tooltip"
                data-placement="top"
                title="List View"
              >
                <i className="fa fa-th-list" />
              </a>
            </div>
            <div className="product-item-selection_area">
              <div className="product-short">
                <label className="select-label">Short By:</label>
                <select className="nice-select">
                  <option value={1}>Relevance</option>
                  <option value={2}>Name, A to Z</option>
                  <option value={3}>Name, Z to A</option>
                  <option value={4}>Price, low to high</option>
                  <option value={5}>Price, high to low</option>
                  <option value={5}>Rating (Highest)</option>
                  <option value={5}>Rating (Lowest)</option>
                  <option value={5}>Model (A - Z)</option>
                  <option value={5}>Model (Z - A)</option>
                </select>
              </div>
            </div>
          </div>
          <div className="shop-product-wrap grid listview row">
            <div className="col-lg-4">
              <div className="slide-item">
                <div className="single_product">
                  <div className="product-img">
                    <a href="single-product.html">
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-9.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-8.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            <i className="ion-bag" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Flash Furniture Alonza Se...
                        </a>
                      </h6>
                      <div className="price-box">
                        <span className="new-price">£90.36</span>
                      </div>
                      <div className="additional-add_action">
                        <ul>
                          <li>
                            <a
                              className="hiraola-add_compare"
                              href="wishlist.html"
                              data-bs-toggle="tooltip"
                              data-placement="top"
                              title="Add To Wishlist"
                            >
                              <i className="ion-android-favorite-outline" />
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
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
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-9.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-8.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Flash Furniture Alonza Se...
                        </a>
                      </h6>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
                        </ul>
                      </div>
                      <div className="price-box">
                        <span className="new-price">£90.36</span>
                      </div>
                      <div className="product-short_desc">
                        <p>
                          The effects of gold are subtle, but definitely
                          apparent. ... It was considered that gold possessed an
                          energy that brought warm, soothing vibrations to the
                          body to aid healing, for when the body relaxes and the
                          blood vessels in the cells aren't as constricted,
                          blood can move through the tissue spaces more easily.
                        </p>
                      </div>
                    </div>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            Add To Cart
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="wishlist.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Wishlist"
                          >
                            <i className="ion-android-favorite-outline" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="slide-item">
                <div className="single_product">
                  <div className="product-img">
                    <a href="single-product.html">
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-7.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-6.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                    <span className="sticker-2">Sale</span>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            <i className="ion-bag" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Global Knives: Profession...
                        </a>
                      </h6>
                      <div className="price-box">
                        <span className="new-price">£60.25</span>
                      </div>
                      <div className="additional-add_action">
                        <ul>
                          <li>
                            <a
                              className="hiraola-add_compare"
                              href="wishlist.html"
                              data-bs-toggle="tooltip"
                              data-placement="top"
                              title="Add To Wishlist"
                            >
                              <i className="ion-android-favorite-outline" />
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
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
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-7.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-6.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Global Knives: Profession...
                        </a>
                      </h6>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
                        </ul>
                      </div>
                      <div className="price-box">
                        <span className="new-price">£60.25</span>
                      </div>
                      <div className="product-short_desc">
                        <p>
                          The effects of gold are subtle, but definitely
                          apparent. ... It was considered that gold possessed an
                          energy that brought warm, soothing vibrations to the
                          body to aid healing, for when the body relaxes and the
                          blood vessels in the cells aren't as constricted,
                          blood can move through the tissue spaces more easily.
                        </p>
                      </div>
                    </div>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            Add To Cart
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="wishlist.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Wishlist"
                          >
                            <i className="ion-android-favorite-outline" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="slide-item">
                <div className="single_product">
                  <div className="product-img">
                    <a href="single-product.html">
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-5.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-4.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            <i className="ion-bag" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Flash Furniture Alonza Se...
                        </a>
                      </h6>
                      <div className="price-box">
                        <span className="new-price">£76.44</span>
                      </div>
                      <div className="additional-add_action">
                        <ul>
                          <li>
                            <a
                              className="hiraola-add_compare"
                              href="wishlist.html"
                              data-bs-toggle="tooltip"
                              data-placement="top"
                              title="Add To Wishlist"
                            >
                              <i className="ion-android-favorite-outline" />
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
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
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-5.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-4.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Ipoly and Bark Eames Style...
                        </a>
                      </h6>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
                        </ul>
                      </div>
                      <div className="price-box">
                        <span className="new-price">£90.36</span>
                      </div>
                      <div className="product-short_desc">
                        <p>
                          The effects of gold are subtle, but definitely
                          apparent. ... It was considered that gold possessed an
                          energy that brought warm, soothing vibrations to the
                          body to aid healing, for when the body relaxes and the
                          blood vessels in the cells aren't as constricted,
                          blood can move through the tissue spaces more easily.
                        </p>
                      </div>
                    </div>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            Add To Cart
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="wishlist.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Wishlist"
                          >
                            <i className="ion-android-favorite-outline" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="slide-item">
                <div className="single_product">
                  <div className="product-img">
                    <a href="single-product.html">
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-3.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-2.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                    <span className="sticker-2">Sale</span>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            <i className="ion-bag" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Work Lamp Silver Proin he...
                        </a>
                      </h6>
                      <div className="price-box">
                        <span className="new-price">£35.20</span>
                      </div>
                      <div className="additional-add_action">
                        <ul>
                          <li>
                            <a
                              className="hiraola-add_compare"
                              href="wishlist.html"
                              data-bs-toggle="tooltip"
                              data-placement="top"
                              title="Add To Wishlist"
                            >
                              <i className="ion-android-favorite-outline" />
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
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
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-3.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-2.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Flash Furniture Alonza Se...
                        </a>
                      </h6>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
                        </ul>
                      </div>
                      <div className="price-box">
                        <span className="new-price">£54.36</span>
                      </div>
                      <div className="product-short_desc">
                        <p>
                          The effects of gold are subtle, but definitely
                          apparent. ... It was considered that gold possessed an
                          energy that brought warm, soothing vibrations to the
                          body to aid healing, for when the body relaxes and the
                          blood vessels in the cells aren't as constricted,
                          blood can move through the tissue spaces more easily.
                        </p>
                      </div>
                    </div>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            Add To Cart
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="wishlist.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Wishlist"
                          >
                            <i className="ion-android-favorite-outline" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="slide-item">
                <div className="single_product">
                  <div className="product-img">
                    <a href="single-product.html">
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-2.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-9.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                    <span className="sticker">New</span>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            <i className="ion-bag" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Global Knives: Profession...
                        </a>
                      </h6>
                      <div className="price-box">
                        <span className="new-price">£60.25</span>
                      </div>
                      <div className="additional-add_action">
                        <ul>
                          <li>
                            <a
                              className="hiraola-add_compare"
                              href="wishlist.html"
                              data-bs-toggle="tooltip"
                              data-placement="top"
                              title="Add To Wishlist"
                            >
                              <i className="ion-android-favorite-outline" />
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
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
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-2.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-1.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Flash Furniture Alonza Se...
                        </a>
                      </h6>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
                        </ul>
                      </div>
                      <div className="price-box">
                        <span className="new-price">£40.36</span>
                      </div>
                      <div className="product-short_desc">
                        <p>
                          The effects of gold are subtle, but definitely
                          apparent. ... It was considered that gold possessed an
                          energy that brought warm, soothing vibrations to the
                          body to aid healing, for when the body relaxes and the
                          blood vessels in the cells aren't as constricted,
                          blood can move through the tissue spaces more easily.
                        </p>
                      </div>
                    </div>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            Add To Cart
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="wishlist.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Wishlist"
                          >
                            <i className="ion-android-favorite-outline" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="slide-item">
                <div className="single_product">
                  <div className="product-img">
                    <a href="single-product.html">
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-5.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-6.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            <i className="ion-bag" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Flash Furniture Alonza Se...
                        </a>
                      </h6>
                      <div className="price-box">
                        <span className="new-price">£77.44</span>
                      </div>
                      <div className="additional-add_action">
                        <ul>
                          <li>
                            <a
                              className="hiraola-add_compare"
                              href="wishlist.html"
                              data-bs-toggle="tooltip"
                              data-placement="top"
                              title="Add To Wishlist"
                            >
                              <i className="ion-android-favorite-outline" />
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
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
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-3.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-5.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Flash Furniture Alonza Se...
                        </a>
                      </h6>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
                        </ul>
                      </div>
                      <div className="price-box">
                        <span className="new-price">£98.36</span>
                      </div>
                      <div className="product-short_desc">
                        <p>
                          The effects of gold are subtle, but definitely
                          apparent. ... It was considered that gold possessed an
                          energy that brought warm, soothing vibrations to the
                          body to aid healing, for when the body relaxes and the
                          blood vessels in the cells aren't as constricted,
                          blood can move through the tissue spaces more easily.
                        </p>
                      </div>
                    </div>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            Add To Cart
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="wishlist.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Wishlist"
                          >
                            <i className="ion-android-favorite-outline" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="slide-item">
                <div className="single_product">
                  <div className="product-img">
                    <a href="single-product.html">
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-4.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-7.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            <i className="ion-bag" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Utensils and Knives Block...
                        </a>
                      </h6>
                      <div className="price-box">
                        <span className="new-price">£50.43</span>
                      </div>
                      <div className="additional-add_action">
                        <ul>
                          <li>
                            <a
                              className="hiraola-add_compare"
                              href="wishlist.html"
                              data-bs-toggle="tooltip"
                              data-placement="top"
                              title="Add To Wishlist"
                            >
                              <i className="ion-android-favorite-outline" />
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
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
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-7.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-9.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Pendant, Made of White...
                        </a>
                      </h6>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
                        </ul>
                      </div>
                      <div className="price-box">
                        <span className="new-price">£90.36</span>
                      </div>
                      <div className="product-short_desc">
                        <p>
                          The effects of gold are subtle, but definitely
                          apparent. ... It was considered that gold possessed an
                          energy that brought warm, soothing vibrations to the
                          body to aid healing, for when the body relaxes and the
                          blood vessels in the cells aren't as constricted,
                          blood can move through the tissue spaces more easily.
                        </p>
                      </div>
                    </div>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            Add To Cart
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="wishlist.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Wishlist"
                          >
                            <i className="ion-android-favorite-outline" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="slide-item">
                <div className="single_product">
                  <div className="product-img">
                    <a href="single-product.html">
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-5.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-3.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                    <span className="sticker">New</span>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            <i className="ion-bag" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          JWDA Penant Lamp Brshed S...
                        </a>
                      </h6>
                      <div className="price-box">
                        <span className="new-price">£602.00</span>
                      </div>
                      <div className="additional-add_action">
                        <ul>
                          <li>
                            <a
                              className="hiraola-add_compare"
                              href="wishlist.html"
                              data-bs-toggle="tooltip"
                              data-placement="top"
                              title="Add To Wishlist"
                            >
                              <i className="ion-android-favorite-outline" />
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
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
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-2.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-4.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Pendant, Made of White Pl...
                        </a>
                      </h6>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
                        </ul>
                      </div>
                      <div className="price-box">
                        <span className="new-price">£90.36</span>
                      </div>
                      <div className="product-short_desc">
                        <p>
                          The effects of gold are subtle, but definitely
                          apparent. ... It was considered that gold possessed an
                          energy that brought warm, soothing vibrations to the
                          body to aid healing, for when the body relaxes and the
                          blood vessels in the cells aren't as constricted,
                          blood can move through the tissue spaces more easily.
                        </p>
                      </div>
                    </div>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            Add To Cart
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="wishlist.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Wishlist"
                          >
                            <i className="ion-android-favorite-outline" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="slide-item">
                <div className="single_product">
                  <div className="product-img">
                    <a href="single-product.html">
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-2.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-9.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                    <span className="sticker">New</span>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            <i className="ion-bag" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Light Inverted Pendant Qu...
                        </a>
                      </h6>
                      <div className="price-box">
                        <span className="new-price">£110.00</span>
                        <span className="old-price">£110.00</span>
                      </div>
                      <div className="additional-add_action">
                        <ul>
                          <li>
                            <a
                              className="hiraola-add_compare"
                              href="wishlist.html"
                              data-bs-toggle="tooltip"
                              data-placement="top"
                              title="Add To Wishlist"
                            >
                              <i className="ion-android-favorite-outline" />
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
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
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-6.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-8.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Pendant, Made of White Pl...
                        </a>
                      </h6>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
                        </ul>
                      </div>
                      <div className="price-box">
                        <span className="new-price">£90.36</span>
                      </div>
                      <div className="product-short_desc">
                        <p>
                          The effects of gold are subtle, but definitely
                          apparent. ... It was considered that gold possessed an
                          energy that brought warm, soothing vibrations to the
                          body to aid healing, for when the body relaxes and the
                          blood vessels in the cells aren't as constricted,
                          blood can move through the tissue spaces more easily.
                        </p>
                      </div>
                    </div>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            Add To Cart
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="wishlist.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Wishlist"
                          >
                            <i className="ion-android-favorite-outline" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="slide-item">
                <div className="single_product">
                  <div className="product-img">
                    <a href="single-product.html">
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-9.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-1.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                    <span className="sticker-2">Sale</span>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            <i className="ion-bag" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Vitra Sunburst Clock pret...
                        </a>
                      </h6>
                      <div className="price-box">
                        <span className="new-price">£1199.60</span>
                      </div>
                      <div className="additional-add_action">
                        <ul>
                          <li>
                            <a
                              className="hiraola-add_compare"
                              href="wishlist.html"
                              data-bs-toggle="tooltip"
                              data-placement="top"
                              title="Add To Wishlist"
                            >
                              <i className="ion-android-favorite-outline" />
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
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
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-7.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-4.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Pendant, Made of White Pl...
                        </a>
                      </h6>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
                        </ul>
                      </div>
                      <div className="price-box">
                        <span className="new-price">£90.36</span>
                      </div>
                      <div className="product-short_desc">
                        <p>
                          The effects of gold are subtle, but definitely
                          apparent. ... It was considered that gold possessed an
                          energy that brought warm, soothing vibrations to the
                          body to aid healing, for when the body relaxes and the
                          blood vessels in the cells aren't as constricted,
                          blood can move through the tissue spaces more easily.
                        </p>
                      </div>
                    </div>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            Add To Cart
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="wishlist.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Wishlist"
                          >
                            <i className="ion-android-favorite-outline" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="slide-item">
                <div className="single_product">
                  <div className="product-img">
                    <a href="single-product.html">
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-7.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-8.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                    <span className="sticker">New</span>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            <i className="ion-bag" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Work Lamp Silver Proin he...
                        </a>
                      </h6>
                      <div className="price-box">
                        <span className="new-price">£135.20</span>
                      </div>
                      <div className="additional-add_action">
                        <ul>
                          <li>
                            <a
                              className="hiraola-add_compare"
                              href="wishlist.html"
                              data-bs-toggle="tooltip"
                              data-placement="top"
                              title="Add To Wishlist"
                            >
                              <i className="ion-android-favorite-outline" />
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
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
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-8.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-9.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Pendant, Made of White Pl...
                        </a>
                      </h6>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
                        </ul>
                      </div>
                      <div className="price-box">
                        <span className="new-price">£90.36</span>
                      </div>
                      <div className="product-short_desc">
                        <p>
                          The effects of gold are subtle, but definitely
                          apparent. ... It was considered that gold possessed an
                          energy that brought warm, soothing vibrations to the
                          body to aid healing, for when the body relaxes and the
                          blood vessels in the cells aren't as constricted,
                          blood can move through the tissue spaces more easily.
                        </p>
                      </div>
                    </div>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            Add To Cart
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="wishlist.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Wishlist"
                          >
                            <i className="ion-android-favorite-outline" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="slide-item">
                <div className="single_product">
                  <div className="product-img">
                    <a href="single-product.html">
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-7.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-6.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                    <span className="sticker">New</span>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            <i className="ion-bag" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Suspensions Aplomb Large ...
                        </a>
                      </h6>
                      <div className="price-box">
                        <span className="new-price">£602.00</span>
                      </div>
                      <div className="additional-add_action">
                        <ul>
                          <li>
                            <a
                              className="hiraola-add_compare"
                              href="wishlist.html"
                              data-bs-toggle="tooltip"
                              data-placement="top"
                              title="Add To Wishlist"
                            >
                              <i className="ion-android-favorite-outline" />
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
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
                      <img
                        className="primary-img"
                        src="/assets/images/product/medium-size/1-5.jpg"
                        alt="Hiraola's Product Image"
                      />
                      <img
                        className="secondary-img"
                        src="/assets/images/product/medium-size/1-6.jpg"
                        alt="Hiraola's Product Image"
                      />
                    </a>
                  </div>
                  <div className="hiraola-product_content">
                    <div className="product-desc_info">
                      <h6>
                        <a className="product-name" href="single-product.html">
                          Flash Furniture Alonza Se...
                        </a>
                      </h6>
                      <div className="rating-box">
                        <ul>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li>
                            <i className="fa fa-star-of-david" />
                          </li>
                          <li className="silver-color">
                            <i className="fa fa-star-of-david" />
                          </li>
                        </ul>
                      </div>
                      <div className="price-box">
                        <span className="new-price">£90.36</span>
                      </div>
                      <div className="product-short_desc">
                        <p>
                          The effects of gold are subtle, but definitely
                          apparent. ... It was considered that gold possessed an
                          energy that brought warm, soothing vibrations to the
                          body to aid healing, for when the body relaxes and the
                          blood vessels in the cells aren't as constricted,
                          blood can move through the tissue spaces more easily.
                        </p>
                      </div>
                    </div>
                    <div className="add-actions">
                      <ul>
                        <li>
                          <a
                            className="hiraola-add_cart"
                            href="cart.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Cart"
                          >
                            Add To Cart
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="compare.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Compare This Product"
                          >
                            <i className="ion-ios-shuffle-strong" />
                          </a>
                        </li>
                        <li
                          className="quick-view-btn"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModalCenter"
                        >
                          <a
                            href="javascript:void(0)"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Quick View"
                          >
                            <i className="ion-eye" />
                          </a>
                        </li>
                        <li>
                          <a
                            className="hiraola-add_compare"
                            href="wishlist.html"
                            data-bs-toggle="tooltip"
                            data-placement="top"
                            title="Add To Wishlist"
                          >
                            <i className="ion-android-favorite-outline" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12">
              <div className="hiraola-paginatoin-area">
                <div className="row">
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <ul className="hiraola-pagination-box">
                      <li className="active">
                        <a href="javascript:void(0)">1</a>
                      </li>
                      <li>
                        <a href="javascript:void(0)">2</a>
                      </li>
                      <li>
                        <a href="javascript:void(0)">3</a>
                      </li>
                      <li>
                        <a className="Next" href="javascript:void(0)">
                          <i className="ion-ios-arrow-right" />
                        </a>
                      </li>
                      <li>
                        <a className="Next" href="javascript:void(0)">
                          &gt;|
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <div className="product-select-box">
                      <div className="product-short">
                        <p>Showing 1 to 12 of 18 (2 Pages)</p>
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