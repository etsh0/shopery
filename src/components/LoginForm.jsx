import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  function handleLogin() {}

  return (
    <>
      <div className="h-screen flex items-center justify-center">
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          className="bg-white px-6 pt-6 pb-8 w-130 flex flex-col items-center gap-5 rounded-lg shadow-2xl"
        >
          <h2 className="text-[32px] font-semibold font-poppins text-silver-900 capitalize">
            sign in
          </h2>
          <div className="w-full">
            <div className="w-full">
              <input
                type="email"
                placeholder="Email"
                className="mb-3 w-full py-4 px-3.5 bg-white border border-silver-100 rounded-md"
              />
            </div>
            <div className="w-full relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="mb-4 w-full py-4 px-3.5 bg-white border border-silver-100 rounded-md"
              />
              <div
                onClick={() => {
                  setShowPassword(!showPassword);
                }}
              >
                {showPassword ? (
                  <FaEyeSlash size={20} className="absolute top-5 right-4" />
                ) : (
                  <FaEye size={20} className="absolute top-5 right-4" />
                )}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-silver-600 font-poppins font-normal text-[14px]">
                <input
                  type="checkbox"
                  className="w-5 h-5 rounded-[3px] border border-silver-200"
                />
                <span className="capitalize">remember me</span>
              </div>
              <div>
                <a
                  href=""
                  className="text-silver-600 font-poppins font-normal text-[14px] capitalize"
                >
                  forget password
                </a>
              </div>
            </div>
          </div>
          <button
            onClick={() => {
              handleLogin();
            }}
            type="submit"
            className="w-full py-3.5 px-8 bg-primary text-white rounded-full font-poppins font-semibold text-[14px] capitalize"
          >
            login
          </button>
          <div>
            <p className="text-silver-600 font-poppins font-normal text-[14px]">
              Don’t have account?
              <Link
                to={"/register"}
                className="text-silver-900 font-poppins font-medium text-[14px] capitalize"
              >
                {" "}
                register{" "}
              </Link>
            </p>
          </div>
        </form>
      </div>
    </>
  );
}
