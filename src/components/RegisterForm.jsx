import { ErrorMessage, Field, Form, Formik } from "formik";
import * as YUP from "yup";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function handleRegister() {}

  // Handle With Formik
  // function handleRegister(values) {
  //     // Api register in strapi: http://localhost:1337/api/auth/local/register
  //     if (values.password === values.confirmPassword) {
  //         let registerData = {
  //             email: values.email,
  //             username: values.username,
  //             password: values.password
  //         }
  //         axios.post('http://localhost:1337/api/auth/local/register', registerData).then((res) => {
  //             // console.log(res)
  //             toast.success('Successfully Registered!');
  //             navigate('/login');
  //         }).catch((err) => {
  //             // console.log(err.response.data.error.message)
  //             toast.error(`${err.response.data.error.message}`);
  //         })
  //     } else {
  //         toast.error(`Password and confirm password not matching!`);
  //     }
  // }

  // Formik YUp Schema
  // let registerFormSchema = YUP.object({
  //     email: YUP.string().email('Invalid email form').required('Email is required'),
  //     username: YUP.string().required('Username is required'),
  //     password: YUP.string().required('Password is required'),
  //     confirmPassword: YUP.string().required('Confirm password is required')
  // })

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
            create account
          </h2>
          <div className="w-full">
            <div className="w-full">
              <input
                type="email"
                placeholder="Email"
                className="mb-3 w-full py-4 px-3.5 bg-white border border-silver-100 rounded-md"
              />
            </div>
            <div className="w-full">
              <input
                type="text"
                placeholder="User Name"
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
            <div className="w-full relative">
              <input
                type="password"
                placeholder="Confirm Password"
                className="mb-4 w-full py-4 px-3.5 bg-white border border-silver-100 rounded-md"
              />
              <div
                onClick={() => {
                  setShowConfirmPassword(!showConfirmPassword);
                }}
              >
                {showConfirmPassword ? (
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
                <span className="capitalize">
                  Accept all terms & Conditions
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={() => {
              handleRegister();
            }}
            type="submit"
            className="w-full py-3.5 px-8 bg-primary text-white rounded-full font-poppins font-semibold text-[14px] capitalize"
          >
            create account
          </button>
          <div>
            <p className="text-silver-600 font-poppins font-normal text-[14px]">
              Already have account
              <Link
                to={"/login"}
                className="text-silver-900 font-poppins font-medium text-[14px] capitalize"
              >
                {" "}
                login{" "}
              </Link>
            </p>
          </div>
        </form>

        {/* <Formik initialValues={{ email: '', username: '', password: '', confirmPassword: '' }} onSubmit={(values) => { handleRegister(values) }} validationSchema={registerFormSchema}>
                    <Form className="bg-white px-6 pt-6 pb-8 w-130 flex flex-col items-center gap-5 rounded-lg shadow-2xl">
                        <h2 className="text-[32px] font-semibold font-poppins text-silver-900 capitalize">create account</h2>
                        <div className="w-full">
                            <div className="w-full">
                                <Field name={"email"} type="email" placeholder="Email" className="mb-3 w-full py-4 px-3.5 bg-white border border-silver-100 rounded-md" />
                                <ErrorMessage className="text-red-600" component="div" name="email" />
                            </div>
                            <div className="w-full">
                                <Field name={"username"} type="text" placeholder="User Name" className="mb-3 w-full py-4 px-3.5 bg-white border border-silver-100 rounded-md" />
                                <ErrorMessage className="text-red-600" component="div" name="username" />
                            </div>
                            <div className="w-full relative">
                                <Field name={"password"} type={showPassword ? 'text' : 'password'} placeholder="Password" className="mb-4 w-full py-4 px-3.5 bg-white border border-silver-100 rounded-md" />
                                <ErrorMessage className="text-red-600" component="div" name="password" />
                                <div onClick={() => { setShowPassword(!showPassword) }}>
                                    {
                                        showPassword ? (<FaEyeSlash size={20} className="absolute top-5 right-4" />) : (<FaEye size={20} className="absolute top-5 right-4" />)
                                    }
                                </div>
                            </div>
                            <div className="w-full relative">
                                <Field name={"confirmPassword"} type={showConfirmPassword ? 'text' : 'password'} placeholder="Confirm Password" className="mb-4 w-full py-4 px-3.5 bg-white border border-silver-100 rounded-md" />
                                <ErrorMessage className="text-red-600" component="div" name="confirmPassword" />
                                <div onClick={() => { setShowConfirmPassword(!showConfirmPassword) }}>
                                    {
                                        showConfirmPassword ? (<FaEyeSlash size={20} className="absolute top-5 right-4" />) : (<FaEye size={20} className="absolute top-5 right-4" />)
                                    }
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1.5 text-silver-600 font-poppins font-normal text-[14px]">
                                    <input type="checkbox" className="w-5 h-5 rounded-[3px] border border-silver-200" />
                                    <span className="capitalize">Accept all terms & Conditions</span>
                                </div>
                            </div>
                        </div>
                        <button type="submit" className="w-full py-3.5 px-8 bg-primary text-white rounded-full font-poppins font-semibold text-[14px] capitalize">create account</button>
                        <div>
                            <p className="text-silver-600 font-poppins font-normal text-[14px]">Already have account
                                <a className="text-silver-900 font-poppins font-medium text-[14px] capitalize"> login </a>
                            </p>
                        </div>
                    </Form>
                </Formik> */}
      </div>
    </>
  );
}
