import { Link } from "react-router-dom";
import {
  LuArrowLeft,
  LuArrowRight,
  LuCircleCheck,
  LuMail,
} from "react-icons/lu";

export default function OtpForm() {
  return (
    <main className="min-h-[calc(100vh-4.5rem)] w-full bg-white text-silver-900 font-poppins flex flex-col items-center justify-center px-4 py-10 selection:bg-primary/20 selection:text-silver-900">
      <div className="w-full max-w-[460px] flex flex-col items-center">
        {/* Heading & Subtitle */}
        <h1 className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] text-silver-900 text-center leading-tight">
          Enter verification code
        </h1>
        <p className="mt-2 text-[14px] leading-relaxed text-silver-600 text-center max-w-[360px]">
          We sent a 4-digit confirmation code to your email. Enter it below to
          verify your identity.
        </p>

        {/* Verification Card */}
        <form className="mt-7 w-full rounded-lg bg-white border border-silver-100 px-6 pt-6 pb-8 sm:px-8 sm:pt-7 sm:pb-8 shadow-[0_12px_36px_-12px_rgba(26,26,26,0.12)]">
          {/* Email Row */}
          <div className="flex items-center justify-between gap-3 rounded-md bg-silver-50 border border-silver-100 px-4 py-3">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <LuMail
                className="w-4 h-4 text-primary-hard shrink-0"
                aria-hidden="true"
              />
              <span className="text-[13px] text-silver-800 truncate">
                alex@example.com
              </span>
            </div>

            <button
              type="button"
              className="text-[13px] font-medium text-primary-hard hover:text-primary transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              Change
            </button>
          </div>

          {/* 4-Digit Security Code */}
          <div className="mt-7">
            <label
              htmlFor="otp-code"
              className="block text-center text-[12px] font-medium text-silver-600 mb-3.5"
            >
              4-digit security code
            </label>

            <input
              id="otp-code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={4}
              placeholder="0000"
              aria-label="4-digit security code"
              className="h-14 w-full rounded-md bg-white border border-silver-200 hover:border-silver-400 focus:border-primary focus:bg-success-50/30 focus:ring-2 focus:ring-primary/25 px-4 pl-[calc(1rem+0.5em)] text-center text-[22px] font-semibold tracking-[0.5em] text-silver-900 placeholder:text-silver-300 tabular-nums caret-primary outline-none transition-all duration-150"
            />
          </div>

          {/* Resend Row */}
          <div className="mt-6 rounded-md bg-silver-50 border border-silver-100 px-4 py-3 text-center text-[13px] text-silver-600">
            <p>
              Didn&apos;t get a code?{" "}
              <button
                type="button"
                className="font-semibold text-primary-hard hover:text-primary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                Resend code
              </button>
            </p>
          </div>

          {/* Primary Submit Button */}
          <button
            type="submit"
            className="mt-5 w-full flex items-center justify-center gap-2.5 rounded-full bg-primary px-8 py-3.5 text-[14px] font-semibold text-white transition-all duration-150 cursor-pointer hover:bg-primary-hard active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <LuCircleCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Verify &amp; Continue</span>
            <LuArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          {/* Back Link */}
          <div className="mt-6 flex justify-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-silver-600 hover:text-silver-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1 py-0.5"
            >
              <LuArrowLeft
                className="w-3.5 h-3.5 shrink-0"
                aria-hidden="true"
              />
              <span>Back to Login</span>
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
