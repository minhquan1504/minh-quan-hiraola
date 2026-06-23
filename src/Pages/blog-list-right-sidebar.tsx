export const BlofListRightSidebar = () => {
  return (
   <>
  {/* Begin Hiraola's Breadcrumb Area */}
  <div className="breadcrumb-area">
    <div className="container">
      <div className="breadcrumb-content">
        <h2>Blog List View</h2>
        <ul>
          <li>
            <a href="index.html">Home</a>
          </li>
          <li className="active">Blog List Right Sidebar</li>
        </ul>
      </div>
    </div>
  </div>
  {/* Hiraola's Breadcrumb Area End Here */}
  {/* Begin Hiraola's Blog List Right Sidebar Area */}
  <div className="hiraola-blog_area hiraola-blog_area-2 blog-list-view_area hiraola-banner_area">
    <div className="container">
      <div className="row">
        <div className="col-lg-3 order-lg-2 order-2">
          <div className="hiraola-blog-sidebar-wrapper">
            <div className="hiraola-blog-sidebar">
              <div className="hiraola-sidebar-search-form">
                <form action="javascript:void(0)">
                  <input
                    type="text"
                    className="hiraola-search-field"
                    placeholder="search here"
                  />
                  <button type="submit" className="hiraola-search-btn">
                    <i className="fa fa-search" />
                  </button>
                </form>
              </div>
            </div>
            <div className="hiraola-blog-sidebar">
              <h4 className="hiraola-blog-sidebar-title">Categories</h4>
              <ul className="hiraola-blog-archive">
                <li>
                  <a href="javascript:void(0)">Necklaces (07)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Earrings (12)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Bracelet (05)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Anklet (18)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Braid Jewels (13)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Foot Harness (06)</a>
                </li>
              </ul>
            </div>
            <div className="hiraola-blog-sidebar">
              <h4 className="hiraola-blog-sidebar-title">Blog Archives</h4>
              <ul className="hiraola-blog-archive">
                <li>
                  <a href="javascript:void(0)">April (05)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">May (10)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">June (15)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">July (20)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">August(25)</a>
                </li>
                <li>
                  <a href="javascript:void(0)">September (30)</a>
                </li>
              </ul>
            </div>
            <div className="hiraola-blog-sidebar">
              <h4 className="hiraola-blog-sidebar-title">Recent Post</h4>
              <div className="hiraola-recent-post">
                <div className="hiraola-recent-post-thumb">
                  <a href="blog-details-left-sidebar.html">
                    <img
                      className="img-full"
                      src="/assets/images/product/small-size/2-1.jpg"
                      alt="Hiraola's Product Image"
                    />
                  </a>
                </div>
                <div className="hiraola-recent-post-des">
                  <span>
                    <a href="blog-details-left-sidebar.html">First Blog Post</a>
                  </span>
                  <span className="hiraola-post-date">28-05-19</span>
                </div>
              </div>
              <div className="hiraola-recent-post">
                <div className="hiraola-recent-post-thumb">
                  <a href="blog-details-left-sidebar.html">
                    <img
                      className="img-full"
                      src="/assets/images/product/small-size/2-2.jpg"
                      alt="Hiraola's Product Image"
                    />
                  </a>
                </div>
                <div className="hiraola-recent-post-des">
                  <span>
                    <a href="blog-details-left-sidebar.html">
                      Second Blog Post
                    </a>
                  </span>
                  <span className="hiraola-post-date">28-05-19</span>
                </div>
              </div>
              <div className="hiraola-recent-post">
                <div className="hiraola-recent-post-thumb">
                  <a href="blog-details-left-sidebar.html">
                    <img
                      className="img-full"
                      src="/assets/images/product/small-size/2-3.jpg"
                      alt="Hiraola's Product Image"
                    />
                  </a>
                </div>
                <div className="hiraola-recent-post-des">
                  <span>
                    <a href="blog-details-left-sidebar.html">Third Blog Post</a>
                  </span>
                  <span className="hiraola-post-date">28-05-19</span>
                </div>
              </div>
            </div>
            <div className="hiraola-blog-sidebar">
              <h4 className="hiraola-blog-sidebar-title">Tags</h4>
              <ul className="hiraola-blog-tags">
                <li>
                  <a href="javascript:void(0)">Rings</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Necklaces</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Bracelet</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Earrings</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Necklaces</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Braid</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Harness</a>
                </li>
                <li>
                  <a href="javascript:void(0)">Graceful Armlet</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-lg-9 order-lg-1 order-1">
          <div className="row blog-item_wrap">
            <div className="col-lg-12">
              <div className="blog-item">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="blog-img img-hover_effect">
                      <a href="blog-details-left-sidebar.html">
                        <img
                          src="/assets/images/blog/medium-size/3.jpg"
                          alt="Hiraola's Blog Image"
                        />
                      </a>
                      <div className="blog-meta-2">
                        <div className="blog-time_schedule">
                          <span className="day">25</span>
                          <span className="month">April</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="blog-content">
                      <div className="blog-heading">
                        <h5>
                          <a href="blog-details-left-sidebar.html">
                            Blog Image Post
                          </a>
                        </h5>
                      </div>
                      <div className="blog-short_desc">
                        <p>
                          The most popular color is yellow which is made by
                          adding silver and some copper. The metals are melted
                          together to form an alloy of the desired color and
                          karat. It is very important that all the ingredients
                          are pure and that the amounts of each are weighed very
                          accurately to prevent porosity, which weakens the
                          alloy.
                        </p>
                      </div>
                      <div className="hiraola-read-more_area">
                        <a
                          href="blog-details-left-sidebar.html"
                          className="hiraola-read_more"
                        >
                          Read More
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="hiraola-single-blog_slider">
                <div className="blog-item">
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="blog-img img-hover_effect">
                        <a href="blog-details-left-sidebar.html">
                          <img
                            src="/assets/images/blog/medium-size/4.jpg"
                            alt="Hiraola's Blog Image"
                          />
                        </a>
                        <div className="blog-meta-2">
                          <div className="blog-time_schedule">
                            <span className="day">25</span>
                            <span className="month">April</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="blog-content">
                        <div className="blog-heading">
                          <h5>
                            <a href="blog-details-left-sidebar.html">
                              Blog First Gallery Post
                            </a>
                          </h5>
                        </div>
                        <div className="blog-short_desc">
                          <p>
                            The most popular color is yellow which is made by
                            adding silver and some copper. The metals are melted
                            together to form an alloy of the desired color and
                            karat. It is very important that all the ingredients
                            are pure and that the amounts of each are weighed
                            very accurately to prevent porosity, which weakens
                            the alloy.
                          </p>
                        </div>
                        <div className="hiraola-read-more_area">
                          <a
                            href="blog-details-left-sidebar.html"
                            className="hiraola-read_more"
                          >
                            Read More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="blog-item">
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="blog-img img-hover_effect">
                        <a href="blog-details-left-sidebar.html">
                          <img
                            src="/assets/images/blog/medium-size/2.jpg"
                            alt="Hiraola's Blog Image"
                          />
                        </a>
                        <div className="blog-meta-2">
                          <div className="blog-time_schedule">
                            <span className="day">12</span>
                            <span className="month">April</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="blog-content">
                        <div className="blog-heading">
                          <h5>
                            <a href="blog-details-left-sidebar.html">
                              Blog Second Gallery Post
                            </a>
                          </h5>
                        </div>
                        <div className="blog-short_desc">
                          <p>
                            The most popular color is yellow which is made by
                            adding silver and some copper. The metals are melted
                            together to form an alloy of the desired color and
                            karat. It is very important that all the ingredients
                            are pure and that the amounts of each are weighed
                            very accurately to prevent porosity, which weakens
                            the alloy.
                          </p>
                        </div>
                        <div className="hiraola-read-more_area">
                          <a
                            href="blog-details-left-sidebar.html"
                            className="hiraola-read_more"
                          >
                            Read More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="blog-item">
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="blog-img img-hover_effect">
                        <a href="blog-details-left-sidebar.html">
                          <img
                            src="/assets/images/blog/medium-size/3.jpg"
                            alt="Hiraola's Blog Image"
                          />
                        </a>
                        <div className="blog-meta-2">
                          <div className="blog-time_schedule">
                            <span className="day">15</span>
                            <span className="month">April</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="blog-content">
                        <div className="blog-heading">
                          <h5>
                            <a href="blog-details-left-sidebar.html">
                              Blog Third Gallery Post
                            </a>
                          </h5>
                        </div>
                        <div className="blog-short_desc">
                          <p>
                            The most popular color is yellow which is made by
                            adding silver and some copper. The metals are melted
                            together to form an alloy of the desired color and
                            karat. It is very important that all the ingredients
                            are pure and that the amounts of each are weighed
                            very accurately to prevent porosity, which weakens
                            the alloy.
                          </p>
                        </div>
                        <div className="hiraola-read-more_area">
                          <a
                            href="blog-details-left-sidebar.html"
                            className="hiraola-read_more"
                          >
                            Read More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="blog-item">
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="blog-img img-hover_effect">
                        <a href="blog-details-left-sidebar.html">
                          <img
                            src="/assets/images/blog/medium-size/4.jpg"
                            alt="Hiraola's Blog Image"
                          />
                        </a>
                        <div className="blog-meta-2">
                          <div className="blog-time_schedule">
                            <span className="day">25</span>
                            <span className="month">April</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="blog-content">
                        <div className="blog-heading">
                          <h5>
                            <a href="blog-details-left-sidebar.html">
                              Blog Fourth Gallery Post
                            </a>
                          </h5>
                        </div>
                        <div className="blog-short_desc">
                          <p>
                            The most popular color is yellow which is made by
                            adding silver and some copper. The metals are melted
                            together to form an alloy of the desired color and
                            karat. It is very important that all the ingredients
                            are pure and that the amounts of each are weighed
                            very accurately to prevent porosity, which weakens
                            the alloy.
                          </p>
                        </div>
                        <div className="hiraola-read-more_area">
                          <a
                            href="blog-details-left-sidebar.html"
                            className="hiraola-read_more"
                          >
                            Read More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="blog-item">
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="blog-img img-hover_effect">
                        <a href="blog-details-left-sidebar.html">
                          <img
                            src="/assets/images/blog/medium-size/4.jpg"
                            alt="Hiraola's Blog Image"
                          />
                        </a>
                        <div className="blog-meta-2">
                          <div className="blog-time_schedule">
                            <span className="day">12</span>
                            <span className="month">April</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="blog-content">
                        <div className="blog-heading">
                          <h5>
                            <a href="blog-details-left-sidebar.html">
                              Blog Fifth Gallery Post
                            </a>
                          </h5>
                        </div>
                        <div className="blog-short_desc">
                          <p>
                            The most popular color is yellow which is made by
                            adding silver and some copper. The metals are melted
                            together to form an alloy of the desired color and
                            karat. It is very important that all the ingredients
                            are pure and that the amounts of each are weighed
                            very accurately to prevent porosity, which weakens
                            the alloy.
                          </p>
                        </div>
                        <div className="hiraola-read-more_area">
                          <a
                            href="blog-details-left-sidebar.html"
                            className="hiraola-read_more"
                          >
                            Read More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="blog-item">
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="blog-img img-hover_effect">
                        <a href="blog-details-left-sidebar.html">
                          <img
                            src="/assets/images/blog/medium-size/3.jpg"
                            alt="Hiraola's Blog Image"
                          />
                        </a>
                        <div className="blog-meta-2">
                          <div className="blog-time_schedule">
                            <span className="day">15</span>
                            <span className="month">April</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="blog-content">
                        <div className="blog-heading">
                          <h5>
                            <a href="blog-details-left-sidebar.html">
                              Blog Six Gallery Post
                            </a>
                          </h5>
                        </div>
                        <div className="blog-short_desc">
                          <p>
                            The most popular color is yellow which is made by
                            adding silver and some copper. The metals are melted
                            together to form an alloy of the desired color and
                            karat. It is very important that all the ingredients
                            are pure and that the amounts of each are weighed
                            very accurately to prevent porosity, which weakens
                            the alloy.
                          </p>
                        </div>
                        <div className="hiraola-read-more_area">
                          <a
                            href="blog-details-left-sidebar.html"
                            className="hiraola-read_more"
                          >
                            Read More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="blog-item">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="ratio ratio-16x9">
                      <iframe src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/342419243&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true" />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="blog-content">
                      <div className="blog-heading">
                        <h5>
                          <a href="blog-details-left-sidebar.html">
                            Blog Audio Post
                          </a>
                        </h5>
                      </div>
                      <div className="blog-short_desc">
                        <p>
                          The most popular color is yellow which is made by
                          adding silver and some copper. The metals are melted
                          together to form an alloy of the desired color and
                          karat. It is very important that all the ingredients
                          are pure and that the amounts of each are weighed very
                          accurately to prevent porosity, which weakens the
                          alloy.
                        </p>
                      </div>
                      <div className="hiraola-read-more_area">
                        <a
                          href="blog-details-left-sidebar.html"
                          className="hiraola-read_more"
                        >
                          Read More
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="blog-item">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="ratio ratio-16x9">
                      <iframe
                        src="https://www.youtube.com/embed/gvPetTPFsZM"
                        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="blog-content">
                      <div className="blog-heading">
                        <h5>
                          <a href="blog-details-left-sidebar.html">
                            Blog Video Post
                          </a>
                        </h5>
                      </div>
                      <div className="blog-short_desc">
                        <p>
                          The most popular color is yellow which is made by
                          adding silver and some copper. The metals are melted
                          together to form an alloy of the desired color and
                          karat. It is very important that all the ingredients
                          are pure and that the amounts of each are weighed very
                          accurately to prevent porosity, which weakens the
                          alloy.
                        </p>
                      </div>
                      <div className="hiraola-read-more_area">
                        <a
                          href="blog-details-left-sidebar.html"
                          className="hiraola-read_more"
                        >
                          Read More
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="blog-item">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="blog-img img-hover_effect">
                      <a href="blog-details-left-sidebar.html">
                        <img
                          src="/assets/images/blog/medium-size/1.jpg"
                          alt="Hiraola's Blog Image"
                        />
                      </a>
                      <div className="blog-meta-2">
                        <div className="blog-time_schedule">
                          <span className="day">25</span>
                          <span className="month">April</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="blog-content">
                      <div className="blog-heading">
                        <h5>
                          <a href="blog-details-left-sidebar.html">
                            Gt wisi enim ad minim veniam.
                          </a>
                        </h5>
                      </div>
                      <div className="blog-short_desc">
                        <p>
                          The most popular color is yellow which is made by
                          adding silver and some copper. The metals are melted
                          together to form an alloy of the desired color and
                          karat. It is very important that all the ingredients
                          are pure and that the amounts of each are weighed very
                          accurately to prevent porosity, which weakens the
                          alloy.
                        </p>
                      </div>
                      <div className="hiraola-read-more_area">
                        <a
                          href="blog-details-left-sidebar.html"
                          className="hiraola-read_more"
                        >
                          Read More
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="blog-item">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="blog-img img-hover_effect">
                      <a href="blog-details-left-sidebar.html">
                        <img
                          src="/assets/images/blog/medium-size/2.jpg"
                          alt="Hiraola's Blog Image"
                        />
                      </a>
                      <div className="blog-meta-2">
                        <div className="blog-time_schedule">
                          <span className="day">25</span>
                          <span className="month">April</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="blog-content">
                      <div className="blog-heading">
                        <h5>
                          <a href="blog-details-left-sidebar.html">
                            Ht wisi enim ad minim veniam..
                          </a>
                        </h5>
                      </div>
                      <div className="blog-short_desc">
                        <p>
                          The most popular color is yellow which is made by
                          adding silver and some copper. The metals are melted
                          together to form an alloy of the desired color and
                          karat. It is very important that all the ingredients
                          are pure and that the amounts of each are weighed very
                          accurately to prevent porosity, which weakens the
                          alloy.
                        </p>
                      </div>
                      <div className="hiraola-read-more_area">
                        <a
                          href="blog-details-left-sidebar.html"
                          className="hiraola-read_more"
                        >
                          Read More
                        </a>
                      </div>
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
                        <p>Show</p>
                        <select className="myniceselect nice-select">
                          <option value={5}>5</option>
                          <option value={10}>10</option>
                          <option value={15}>15</option>
                          <option value={20}>20</option>
                          <option value={25}>25</option>
                        </select>
                        <span>Per Page</span>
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
  {/* Hiraola's Blog List Right Sidebar Area End Here */}
</>

  );
}