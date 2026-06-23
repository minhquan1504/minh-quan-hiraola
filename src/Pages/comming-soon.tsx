export const CommingSoon = () => {
  return (
 <div className="main-wrapper">
  {/* Slider Start */}
  <div
    className="comming-soon-area bg-img height-100vh d-flex align-items-center overlay rel-area"
    style={{ backgroundImage: "url(assets/images/coming-soon/bg-1.jpg)" }}
  >
    <span className="effect-body ice_effect" />
    <div className="container">
      <div className="row">
        <div className="col-lg-10 mx-auto">
          <div className="comming-soon-wrap text-center">
            <div className="comming-soon-top">
              <div className="logo">
                <a href="index.html">
                  <img src="/assets/images/menu/logo/3.png" alt="" />
                </a>
              </div>
              <h3>We are coming very soon...</h3>
              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text
              </p>
            </div>
            <div className="DateCountdown" data-date="2022-12-25 00:00:00" />
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-xl-6 col-lg-8 col-md-10 mx-auto">
          <div className="subscribe-area mt-110 text-center">
            <h4>Subscribe for our next update</h4>
            <div id="mc_embed_signup" className="subscribe-form">
              <form
                action="http://devitems.us11.list-manage.com/subscribe/post?u=6bbb9b6f5827bd842d9640c82&id=05d85f18ef"
                method="post"
                id="mc-embedded-subscribe-form"
                name="mc-embedded-subscribe-form"
                className="validate"
                target="_blank"
                noValidate
              >
                <div id="mc_embed_signup_scroll" className="mc-form">
                  <input
                    type="email"
                    defaultValue=""
                    name="EMAIL"
                    className="email"
                    placeholder="Enter your e-mial"
                    required
                  />
                  {/* real people should not fill this in and expect good things - do not remove this or risk form bot signups*/}
                  <div className="mc-news" aria-hidden="true">
                    <input
                      type="text"
                      name="b_6bbb9b6f5827bd842d9640c82_05d85f18ef"
                      tabIndex={-1}
                      defaultValue=""
                    />
                  </div>
                  <div className="clear">
                    <input
                      type="submit"
                      defaultValue="Subscribe"
                      name="subscribe"
                      id="mc-embedded-subscribe"
                      className="button"
                    />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
   
  );
}