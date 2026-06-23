export const Error404 = () => {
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
          <li className="active">Error 404</li>
        </ul>
      </div>
    </div>
  </div>
  {/* Hiraola's Breadcrumb Area End Here */}
  {/* Begin Hiraola's Error 404 Page Area */}
  <div className="error404-area">
    <div className="container">
      <div className="row">
        <div className="col-lg-8 mx-auto text-center">
          <div className="search-error-wrapper">
            <h1>404</h1>
            <h2>PAGE NOT BE FOUND</h2>
            <p className="short_desc">
              Sorry but the page you are looking for does not exist, have been
              removed, name changed or is temporarily unavailable.
            </p>
            <form action="javascript:void(0)" className="error-form">
              <div className="inner-error_form">
                <input
                  type="text"
                  placeholder="Search..."
                  className="error-input-text"
                />
                <button type="submit" className="error-search_btn">
                  <i className="fa fa-search" />
                </button>
              </div>
            </form>
            <div className="hiraola-btn-ps_center" />
            <a href="index.html" className="hiraola-error_btn">
              Back To Home Page
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Hiraola's Error 404 Page End Here */}
</>

  );
}