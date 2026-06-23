import { useState } from "react";

type LoginErrors = {
  email?: string;
  password?: string;
};

type RegisterErrors = {
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
};

export const LoginRegister = () => {
  const [loginErrors, setLoginErrors] = useState<LoginErrors>({});
  const [registerErrors, setRegisterErrors] = useState<RegisterErrors>({});
  const [message, setMessage] = useState("");

  const emailIsValid = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("login_email") || "").trim();
    const password = String(formData.get("login_password") || "").trim();

    const nextErrors: LoginErrors = {};

    if (!emailIsValid(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    setLoginErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setMessage("Login information is valid.");
      event.currentTarget.reset();
    } else {
      setMessage("");
    }
  };

  const handleRegister = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get("first_name") || "").trim();
    const lastName = String(formData.get("last_name") || "").trim();
    const email = String(formData.get("register_email") || "").trim();
    const password = String(formData.get("register_password") || "").trim();
    const confirmPassword = String(formData.get("confirm_password") || "").trim();

    const nextErrors: RegisterErrors = {};

    if (firstName.length < 2) {
      nextErrors.firstName = "First name must be at least 2 characters.";
    }

    if (lastName.length < 2) {
      nextErrors.lastName = "Last name must be at least 2 characters.";
    }

    if (!emailIsValid(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    if (confirmPassword !== password) {
      nextErrors.confirmPassword = "Confirm password does not match.";
    }

    setRegisterErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setMessage("Register information is valid.");
      event.currentTarget.reset();
    } else {
      setMessage("");
    }
  };

  return (
    <>
      <div className="breadcrumb-area">
        <div className="container">
          <div className="breadcrumb-content">
            <h2>Other</h2>
            <ul>
              <li>
                <a href="index.html">Home</a>
              </li>
              <li className="active">Login &amp; Register</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="hiraola-login-register_area">
        <div className="container">
          {message && <p className="form-success mb-4">{message}</p>}

          <div className="row">
            <div className="col-sm-12 col-md-12 col-xs-12 col-lg-6">
              <form onSubmit={handleLogin} noValidate>
                <div className="login-form">
                  <h4 className="login-title">Login</h4>

                  <div className="row">
                    <div className="col-md-12 col-12">
                      <label>Email Address*</label>
                      <input
                        type="email"
                        name="login_email"
                        placeholder="Email Address"
                      />
                      {loginErrors.email && (
                        <p className="form-error">{loginErrors.email}</p>
                      )}
                    </div>

                    <div className="col-12 mb--20">
                      <label>Password</label>
                      <input
                        type="password"
                        name="login_password"
                        placeholder="Password"
                      />
                      {loginErrors.password && (
                        <p className="form-error">{loginErrors.password}</p>
                      )}
                    </div>

                    <div className="col-md-8">
                      <div className="check-box">
                        <input type="checkbox" id="remember_me" />
                        <label htmlFor="remember_me">Remember me</label>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="forgotton-password_info">
                        <a href="#">Forgotten password?</a>
                      </div>
                    </div>

                    <div className="col-md-12">
                      <button type="submit" className="hiraola-login_btn">
                        Login
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>

            <div className="col-sm-12 col-md-12 col-lg-6 col-xs-12">
              <form onSubmit={handleRegister} noValidate>
                <div className="login-form">
                  <h4 className="login-title">Register</h4>

                  <div className="row">
                    <div className="col-md-6 col-12 mb--20">
                      <label>First Name</label>
                      <input
                        type="text"
                        name="first_name"
                        placeholder="First Name"
                      />
                      {registerErrors.firstName && (
                        <p className="form-error">{registerErrors.firstName}</p>
                      )}
                    </div>

                    <div className="col-md-6 col-12 mb--20">
                      <label>Last Name</label>
                      <input
                        type="text"
                        name="last_name"
                        placeholder="Last Name"
                      />
                      {registerErrors.lastName && (
                        <p className="form-error">{registerErrors.lastName}</p>
                      )}
                    </div>

                    <div className="col-md-12">
                      <label>Email Address*</label>
                      <input
                        type="email"
                        name="register_email"
                        placeholder="Email Address"
                      />
                      {registerErrors.email && (
                        <p className="form-error">{registerErrors.email}</p>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label>Password</label>
                      <input
                        type="password"
                        name="register_password"
                        placeholder="Password"
                      />
                      {registerErrors.password && (
                        <p className="form-error">{registerErrors.password}</p>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label>Confirm Password</label>
                      <input
                        type="password"
                        name="confirm_password"
                        placeholder="Confirm Password"
                      />
                      {registerErrors.confirmPassword && (
                        <p className="form-error">
                          {registerErrors.confirmPassword}
                        </p>
                      )}
                    </div>

                    <div className="col-12">
                      <button type="submit" className="hiraola-register_btn">
                        Register
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
