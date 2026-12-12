import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import {
  LuArrowLeft,
  LuArrowRight,
  LuCircleCheck,
  LuMail,
  LuShieldCheck,
} from "react-icons/lu";

const OTP_LENGTH = 4;
const INITIAL_RESEND_SECONDS = 36;
const RESEND_COOLDOWN_SECONDS = 60;

export default function OtpForm() {
  const location = useLocation();
  const initialEmail = location.state?.email || "alex@example.com";

  const [email, setEmail] = useState(initialEmail);
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [emailDraft, setEmailDraft] = useState(initialEmail);

  const [otp, setOtp] = useState(() => Array(OTP_LENGTH).fill(""));
  const digits = Array.from({ length: OTP_LENGTH }, (_, i) => otp[i] || "");
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_RESEND_SECONDS);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState("");

  const inputRefs = useRef([]);
  const emailInputRef = useRef(null);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (isEditingEmail) {
      emailInputRef.current?.focus();
      emailInputRef.current?.select();
    }
  }, [isEditingEmail]);

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft]);

  const formatTimer = (totalSeconds) => {
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  const handleDigitChange = (index, rawValue) => {
    const digitsOnly = rawValue.replace(/\D/g, "");
    if (!digitsOnly) {
      const next = [...digits];
      next[index] = "";
      setOtp(next);
      setError("");
      return;
    }

    const next = [...digits];
    if (digitsOnly.length > 1) {
      digitsOnly
        .slice(0, OTP_LENGTH - index)
        .split("")
        .forEach((char, offset) => {
          next[index + offset] = char;
        });
      setOtp(next);
      setError("");
      const focusIndex = Math.min(index + digitsOnly.length, OTP_LENGTH - 1);
      inputRefs.current[focusIndex]?.focus();
      return;
    }

    next[index] = digitsOnly;
    setOtp(next);
    setError("");

    if (index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      if (digits[index]) {
        const next = [...digits];
        next[index] = "";
        setOtp(next);
        setError("");
      } else if (index > 0) {
        const next = [...digits];
        next[index - 1] = "";
        setOtp(next);
        setError("");
        inputRefs.current[index - 1]?.focus();
      }
      e.preventDefault();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
      e.preventDefault();
    } else if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
      e.preventDefault();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);
    if (!pasted) return;

    const next = Array(OTP_LENGTH).fill("");
    pasted.split("").forEach((char, i) => {
      next[i] = char;
    });
    setOtp(next);
    setError("");

    const focusIndex = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleEmailSave = () => {
    const trimmed = emailDraft.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setEmail(trimmed);
    setIsEditingEmail(false);
    setOtp(Array(OTP_LENGTH).fill(""));
    setSecondsLeft(RESEND_COOLDOWN_SECONDS);
    setError("");
    toast.success(`Verification code sent to ${trimmed}`);
    setTimeout(() => inputRefs.current[0]?.focus(), 0);
  };

  const handleResend = () => {
    if (secondsLeft > 0) return;
    setOtp(Array(OTP_LENGTH).fill(""));
    setSecondsLeft(RESEND_COOLDOWN_SECONDS);
    setError("");
    toast.success(`New code sent to ${email}`);
    inputRefs.current[0]?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = digits.join("");

    if (code.length < OTP_LENGTH) {
      setError(`Please enter all ${OTP_LENGTH} digits of your security code.`);
      const firstEmpty = digits.findIndex((digit) => !digit);
      if (firstEmpty !== -1) {
        inputRefs.current[firstEmpty]?.focus();
      }
      return;
    }

    setError("");
    setIsVerifying(true);

    setTimeout(() => {
      setIsVerifying(false);
      toast.success("Identity verified successfully!");
    }, 600);
  };

  return (
    <main className="min-h-screen w-full bg-white text-silver-900 font-poppins flex flex-col items-center justify-center px-4 py-12 selection:bg-primary/20 selection:text-silver-900">
      <div className="w-full max-w-[460px] flex flex-col items-center">
        {/* Identity Verification Badge */}
        <div className="inline-flex items-center gap-1.5 rounded-full bg-success-50 border border-success-100 px-3.5 py-1.5 text-[12px] font-medium text-primary-hard mb-4">
          <LuShieldCheck
            className="w-3.5 h-3.5 text-primary shrink-0"
            aria-hidden="true"
          />
          <span>Identity Verification</span>
        </div>

        {/* Heading & Subtitle */}
        <h1 className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] text-silver-900 text-center leading-tight">
          Enter verification code
        </h1>
        <p className="mt-2 text-[14px] leading-relaxed text-silver-600 text-center max-w-[360px]">
          We sent a 4-digit confirmation code to your email. Enter it below to
          verify your identity.
        </p>

        {/* Verification Card */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-7 w-full rounded-lg bg-white border border-silver-100 px-6 pt-6 pb-8 sm:px-8 sm:pt-7 sm:pb-8 shadow-2xl"
        >
          {/* Email Row */}
          <div className="flex items-center justify-between gap-3 rounded-md bg-silver-50 border border-silver-100 px-4 py-3">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <LuMail
                className="w-4 h-4 text-primary shrink-0"
                aria-hidden="true"
              />
              {isEditingEmail ? (
                <input
                  ref={emailInputRef}
                  type="email"
                  value={emailDraft}
                  onChange={(e) => setEmailDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleEmailSave();
                    } else if (e.key === "Escape") {
                      setEmailDraft(email);
                      setIsEditingEmail(false);
                    }
                  }}
                  aria-label="Email address"
                  className="w-full bg-transparent text-[13px] text-silver-900 outline-none border-b border-primary pb-0.5"
                />
              ) : (
                <span className="text-[13px] text-silver-800 truncate">
                  {email}
                </span>
              )}
            </div>

            {isEditingEmail ? (
              <button
                type="button"
                onClick={handleEmailSave}
                className="text-[13px] font-medium text-primary hover:text-primary-hard transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                Save
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setEmailDraft(email);
                  setIsEditingEmail(true);
                }}
                className="text-[13px] font-medium text-primary hover:text-primary-hard transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                Change
              </button>
            )}
          </div>

          {/* 4-Digit Security Code */}
          <div className="mt-7">
            <label
              htmlFor="otp-digit-0"
              className="block text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-silver-600 mb-3.5"
            >
              4-Digit Security Code
            </label>

            <div
              className="grid grid-cols-4 gap-3.5 max-w-[300px] mx-auto"
              onPaste={handlePaste}
            >
              {digits.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-digit-${index}`}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  maxLength={OTP_LENGTH}
                  value={digit}
                  aria-label={`Digit ${index + 1} of ${OTP_LENGTH}`}
                  onChange={(e) => handleDigitChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onFocus={(e) => e.target.select()}
                  className={`h-14 sm:h-15 w-full rounded-md bg-white border text-center text-[22px] font-semibold text-silver-900 tabular-nums caret-primary outline-none transition-all duration-150 ${
                    error
                      ? "border-danger focus:border-danger focus:ring-2 focus:ring-danger/20"
                      : digit
                        ? "border-primary bg-success-50/40 focus:border-primary focus:ring-2 focus:ring-primary/25"
                        : "border-silver-200 hover:border-silver-400 focus:border-primary focus:bg-success-50/30 focus:ring-2 focus:ring-primary/25"
                  }`}
                />
              ))}
            </div>

            {error && (
              <p
                role="alert"
                className="mt-2.5 text-center text-[12px] text-danger"
              >
                {error}
              </p>
            )}
          </div>

          {/* Resend Timer Box */}
          <div className="mt-6 rounded-md bg-silver-50 border border-silver-100 px-4 py-3 text-center text-[13px] text-silver-600">
            {secondsLeft > 0 ? (
              <p>
                Didn&apos;t get a code? Resend in{" "}
                <span className="font-semibold text-silver-900 tabular-nums">
                  {formatTimer(secondsLeft)}
                </span>
              </p>
            ) : (
              <p>
                Didn&apos;t get a code?{" "}
                <button
                  type="button"
                  onClick={handleResend}
                  className="font-semibold text-primary hover:text-primary-hard transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  Resend code
                </button>
              </p>
            )}
          </div>

          {/* Primary Submit Button */}
          <button
            type="submit"
            disabled={isVerifying}
            className="mt-5 w-full flex items-center justify-center gap-2.5 rounded-full bg-primary px-8 py-3.5 text-[14px] font-semibold text-white transition-all duration-150 cursor-pointer hover:bg-primary-hard active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            <LuCircleCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isVerifying ? "Verifying..." : "Verify & Continue"}</span>
            <LuArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          {/* Back Link */}
          <div className="mt-6 flex justify-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-silver-600 hover:text-silver-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1 py-0.5"
            >
              <LuArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Back to Request Code</span>
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
