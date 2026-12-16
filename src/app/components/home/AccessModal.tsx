"use client";

import { useRef, useState } from "react";
import NextLink from "next/link";
import * as yup from "yup";
import Turnstile from "react-turnstile";
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";

import { BOOK_PRICE } from "./BookOrderModal";

export type Product = "WORKSHEET" | "WEBAPP";
// free = worksheets unlocked by a paid Web App / Book (eligibility check only)
// paid = the student buys the product directly (Razorpay)
export type AccessMode = "free" | "paid";
type Step = "email" | "register" | "unpaid" | "expired" | "paid" | "success";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, cb: (response: unknown) => void) => void;
    };
  }
}

// Display only. The server decides the real amount and validity.
// WORKSHEET (free mode) is unlocked by a paid DD Web App or 2212 Book.
const PRODUCT_INFO: Record<
  Product,
  { label: string; price: string; period: string }
> = {
  WORKSHEET: { label: "DD Worksheets", price: "Free", period: "1 year" },
  WEBAPP: { label: "DD Web App", price: "₹333", period: "1 month" },
};

// Display only: the ₹11 / year DD Worksheets plan bought directly
const PAID_WORKSHEET_INFO = {
  label: "DD Worksheets",
  price: "₹11",
  period: "1 year",
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
const isRepeatedDigits = (v: string) => /^(\d)\1{9}$/.test(v);
const isSequential = (v: string) =>
  "01234567890123456789".includes(v) || "98765432109876543210".includes(v);

const formatDate = (iso: string) =>
  iso
    ? new Date(iso).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Kolkata",
      })
    : "";

const registerSchema = yup.object({
  name: yup
    .string()
    .required("Full name is required")
    .matches(/^[A-Za-z ]+$/, "Only alphabets are allowed")
    .min(3, "Name must be at least 3 characters"),
  mobile: yup
    .string()
    .required("Mobile number is required")
    .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit phone number")
    .test(
      "repeat",
      "Mobile number cannot be all the same digit",
      (v) => !v || !isRepeatedDigits(v),
    )
    .test(
      "seq",
      "Mobile number cannot be a sequential number",
      (v) => !v || !isSequential(v),
    ),
});

const emailSchema = yup
  .string()
  .required("Email address is required")
  .max(120, "Email is too long")
  .matches(emailRegex, "Enter a valid email address");

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    "& fieldset": { borderColor: "#E5E7EB" },
    "&:hover fieldset": { borderColor: "#16A34A" },
    "&.Mui-focused fieldset": { borderWidth: 2, borderColor: "#16A34A" },
  },
};

const primaryBtnSx = {
  height: 50,
  borderRadius: "12px",
  backgroundColor: "#16A34A",
  textTransform: "none",
  fontWeight: 700,
  "&:hover": { backgroundColor: "#15803D" },
};

const outlinedBtnSx = {
  ...primaryBtnSx,
  backgroundColor: "transparent",
  color: "#16A34A",
  borderColor: "#16A34A",
  "&:hover": { backgroundColor: "#F1FFF5", borderColor: "#15803D" },
};

// Shown under the Pay / Renew buttons
const PolicyNote = () => (
  <Typography sx={{ color: "#6B7280", fontSize: 12.5, textAlign: "center" }}>
    By paying, you agree to our Terms &amp; Conditions and Refund Policy.
  </Typography>
);

const loadRazorpay = () =>
  new Promise<boolean>((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

type Props = {
  product: Product;
  mode?: AccessMode; // only matters for WORKSHEET; defaults to "free"
  onClose: () => void;
};

export default function AccessModal({ product, mode = "free", onClose }: Props) {
  // The web app is used through Practice Now (Google sign-in).
  const isWebApp = product === "WEBAPP";
  // DD Worksheets bought directly for ₹11 / year (not unlocked by Web App / Book)
  const isPaidWorksheet = product === "WORKSHEET" && mode === "paid";
  // Both of these end in a Razorpay payment; only the free worksheet does not
  const needsPayment = isWebApp || isPaidWorksheet;

  const info = isPaidWorksheet ? PAID_WORKSHEET_INFO : PRODUCT_INFO[product];

  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState({ email: "", name: "", mobile: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState("");
  const [turnstileKey, setTurnstileKey] = useState(0);
  const [validUntil, setValidUntil] = useState(""); // end date of the latest paid plan
  const [isRenewal, setIsRenewal] = useState(false);
  const [downloadPass, setDownloadPass] = useState(""); // short-lived pass for the PDFs
  const formStartedAt = useRef(Date.now());

  // Turnstile tokens are single-use: clear and remount the widget for a fresh one
  const resetTurnstile = () => {
    setToken("");
    setTurnstileKey((k) => k + 1);
  };

  // Close the window, then scroll to the Web App or Book banner on the page
  const scrollToSection = (id: string) => {
    onClose();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  const normalizedEmail = email.trim().toLowerCase();

  const handleEmailChange = (value: string) => {
    setEmail(value);
    try {
      emailSchema.validateSync(value.trim());
      setErrors((p) => ({ ...p, email: "" }));
    } catch (err) {
      if (err instanceof yup.ValidationError) {
        setErrors((p) => ({ ...p, email: err.message }));
      }
    }
  };

  const validateRegisterField = (
    field: "name" | "mobile",
    values: { name: string; mobile: string },
  ) => {
    try {
      registerSchema.validateSyncAt(field, values);
      setErrors((p) => ({ ...p, [field]: "" }));
    } catch (err) {
      if (err instanceof yup.ValidationError) {
        setErrors((p) => ({ ...p, [field]: err.message }));
      }
    }
  };

  const handleNameChange = (value: string) => {
    setName(value);
    validateRegisterField("name", { name: value.trim(), mobile });
  };

  const handleMobileChange = (value: string) => {
    const next = value.replace(/\D/g, "").slice(0, 10);
    setMobile(next);
    validateRegisterField("mobile", { name: name.trim(), mobile: next });
  };

  const handleCheck = async () => {
    setMessage("");

    try {
      emailSchema.validateSync(normalizedEmail);
      setErrors((p) => ({ ...p, email: "" }));
    } catch (err) {
      if (err instanceof yup.ValidationError) {
        setErrors((p) => ({ ...p, email: err.message }));
      }
      return;
    }

    if (!token) {
      setMessage("Please complete the verification.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/access/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: normalizedEmail,
          product,
          mode, // server: "paid" WORKSHEET checks the direct WORKSHEET payment
          turnstileToken: token,
        }),
      });
      const result = await res.json();

      if (!res.ok || !result.success) {
        setMessage(result.message || "Something went wrong. Please try again.");
        resetTurnstile();
        return;
      }

      setToken("");
      setValidUntil(typeof result.validUntil === "string" ? result.validUntil : "");
      setDownloadPass(
        typeof result.downloadPass === "string" ? result.downloadPass : "",
      );

      if (result.status === "NOT_REGISTERED") {
        formStartedAt.current = Date.now();
        setStep("register");
      } else if (result.status === "PAID") {
        setStep("paid");
      } else if (result.status === "PLAN_EXPIRED") {
        setStep("expired");
      } else {
        setStep("unpaid");
      }
    } catch {
      setMessage("Something went wrong. Please try again.");
      resetTurnstile();
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    setMessage("");

    try {
      await registerSchema.validate(
        { name: name.trim(), mobile },
        { abortEarly: false },
      );
      setErrors((p) => ({ ...p, name: "", mobile: "" }));
    } catch (err) {
      if (err instanceof yup.ValidationError) {
        const next = { email: "", name: "", mobile: "" };
        err.inner.forEach((e) => {
          if (e.path === "name" || e.path === "mobile")
            next[e.path] = e.message;
        });
        setErrors(next);
      }
      return;
    }

    if (!token) {
      setMessage("Please complete the verification.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: normalizedEmail,
          mobile,
          website,
          formStartedAt: formStartedAt.current,
          turnstileToken: token,
        }),
      });
      const result = await res.json();

      if (!res.ok) {
        setMessage(result.message || "Registration failed. Please try again.");
        resetTurnstile();
        return;
      }

      setToken("");
      setStep("unpaid");
    } catch {
      setMessage("Something went wrong. Please try again.");
      resetTurnstile();
    } finally {
      setLoading(false);
    }
  };

  // Paid products: DD Web App and the paid DD Worksheets (the server rejects
  // anything else and decides the real amount)
  const handlePay = async () => {
    setMessage("");
    setLoading(true);

    // A student on the "expired" screen is renewing, not paying for the first time
    const renewing = step === "expired";

    try {
      const loaded = await loadRazorpay();
      if (!loaded || !window.Razorpay) {
        setMessage(
          "Could not load the payment window. Check your connection and try again.",
        );
        setLoading(false);
        return;
      }

      const res = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalizedEmail, product }),
      });
      const order = await res.json();

      if (!res.ok || !order.success) {
        if (res.status === 409) {
          // Already has an active plan. No pass here: the paid screen offers
          // Practice Now (web app) or a button to fetch the downloads (worksheets).
          setDownloadPass("");
          setStep("paid");
        } else {
          setMessage(
            order.message || "Could not start the payment. Please try again.",
          );
        }
        setLoading(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "2212",
        description: `${info.label} (${info.period})`,
        order_id: order.orderId,
        prefill: { email: normalizedEmail },
        theme: { color: "#16A34A" },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verifyRes = await fetch("/api/payments/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            });
            const verifyResult = await verifyRes.json();

            if (verifyRes.ok && verifyResult.success) {
              setIsRenewal(renewing);
              setDownloadPass(
                typeof verifyResult.downloadPass === "string"
                  ? verifyResult.downloadPass
                  : "",
              );
              setStep("success");
            } else {
              setMessage(
                "We received your payment but could not confirm it yet. It will be updated shortly. If not, please contact our team.",
              );
            }
          } catch {
            setMessage(
              "We received your payment but could not confirm it yet. It will be updated shortly. If not, please contact our team.",
            );
          } finally {
            setLoading(false);
          }
        },
        modal: {
          ondismiss: () => setLoading(false),
        },
      });

      rzp.on("payment.failed", () => {
        setMessage("Payment failed. You can try again.");
        setLoading(false);
      });

      // loading stays true while the Razorpay window is open
      rzp.open();
    } catch {
      setMessage("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  const turnstile = (
    <Turnstile
      key={`${step}-${turnstileKey}`}
      sitekey={process.env.NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY || ""}
      onVerify={(t) => setToken(t)}
      onExpire={() => setToken("")}
      onError={() => setToken("")}
    />
  );

  // What the student can do once the plan is active
  const useText = isWebApp
    ? `Open the web app with Practice Now and sign in with Google using ${normalizedEmail}. Your worksheet downloads are also free for 1 year from your payment date.`
    : "Your worksheets are ready to download below.";

  const activeText = `${validUntil ? `Active until ${formatDate(validUntil)}. ` : ""}${useText}`;

  const successText = `${
    isRenewal
      ? `Your ${info.label} plan is renewed for another ${info.period}.`
      : `Your payment is confirmed and your ${info.period} access has started.`
  } ${useText}`;

  const downloadButtons = downloadPass ? (
    <Stack spacing={1.25}>
      <Button
        component="a"
        href={`/api/downloads/questions?pass=${encodeURIComponent(downloadPass)}`}
        target="_blank"
        rel="noopener noreferrer"
        fullWidth
        variant={isWebApp ? "outlined" : "contained"}
        startIcon={<FileDownloadOutlinedIcon />}
        sx={isWebApp ? outlinedBtnSx : primaryBtnSx}
      >
        Download Questions (PDF)
      </Button>
      <Button
        component="a"
        href={`/api/downloads/answers?pass=${encodeURIComponent(downloadPass)}`}
        target="_blank"
        rel="noopener noreferrer"
        fullWidth
        variant="outlined"
        startIcon={<FileDownloadOutlinedIcon />}
        sx={outlinedBtnSx}
      >
        Download Answers (PDF)
      </Button>
    </Stack>
  ) : null;

  // Shown on the "paid" and "success" screens
  const accessActions = isWebApp ? (
    <Stack spacing={1.25}>
      <Button
        component={NextLink}
        href="/practice"
        fullWidth
        variant="contained"
        startIcon={<PlayArrowRoundedIcon />}
        sx={primaryBtnSx}
      >
        Practice Now
      </Button>
      {/* A pass only comes right after a payment, so this shows on "success" */}
      {downloadButtons}
    </Stack>
  ) : (
    (downloadButtons ?? (
      <Button
        fullWidth
        variant="outlined"
        onClick={() => {
          setMessage("");
          resetTurnstile();
          setStep("email");
        }}
        sx={outlinedBtnSx}
      >
        Get my worksheet downloads
      </Button>
    ))
  );

  // Free worksheet mode only: downloads are locked, tell the student how to
  // unlock them. Used for both "never paid" and "window ended".
  const worksheetLocked = (
    <>
      <Stack spacing={1} sx={{ alignItems: "center", textAlign: "center" }}>
        {step === "expired" ? (
          <EventBusyIcon sx={{ color: "#E8A800", fontSize: 48 }} />
        ) : (
          <LockOutlinedIcon sx={{ color: "#16A34A", fontSize: 48 }} />
        )}
        <Typography sx={{ fontWeight: 700 }}>
          {step === "expired"
            ? "Your worksheet access has ended"
            : "Worksheets are free with the Web App or the Book"}
        </Typography>
        <Typography sx={{ color: "#5B6470" }}>
          {step === "expired"
            ? `${validUntil ? `Your access ended on ${formatDate(validUntil)}. ` : ""}Buy the DD Web App or the DD NoteBook again to get another year of worksheet downloads.`
            : `Buy the DD Web App or the DD NoteBook to get 1 year of free worksheet downloads. We could not find a purchase for ${normalizedEmail}. Please use the same email you paid with.`}
        </Typography>
      </Stack>
      <Stack spacing={1.25}>
        <Button
          fullWidth
          variant="contained"
          onClick={() => scrollToSection("banner-webapp")}
          sx={primaryBtnSx}
        >
          Get DD Web App ({PRODUCT_INFO.WEBAPP.price} / month)
        </Button>
        <Button
          fullWidth
          variant="outlined"
          onClick={() => scrollToSection("book")}
          sx={outlinedBtnSx}
        >
          Order the DD NoteBook ({BOOK_PRICE})
        </Button>
      </Stack>
    </>
  );

  // ---- NEW: item, price and eligibility box, shown on every step ----
  const eligibility = isWebApp
    ? "Open to everyone. Register once with your email, then pay."
    : isPaidWorksheet
      ? "For Drill Daily coaching aspirants, Class X & XI."
      : "Free only for DD Web App subscribers or DD NoteBook buyers.";

  const summary = (
    <Stack
      spacing={0.25}
      sx={{
        bgcolor: "#F1FFF5",
        border: "1px solid #BFE8CC",
        borderRadius: "12px",
        p: 1.5,
      }}
    >
      <Typography sx={{ color: "#12953c", fontWeight: 800, fontSize: 22 }}>
        {info.price}
        <Typography
          component="span"
          sx={{ color: "#6B7280", fontSize: 14, ml: 0.75 }}
        >
          / {info.period}
        </Typography>
      </Typography>
      <Typography sx={{ color: "#5B6470", fontSize: 13.5 }}>
        {eligibility}
      </Typography>
    </Stack>
  );

  return (
    <Dialog
      open
      onClose={loading ? undefined : onClose}
      fullWidth
      maxWidth="xs"
      aria-labelledby="access-dialog-title"
      slotProps={{ paper: { sx: { borderRadius: "20px" } } }}
    >
      <DialogTitle id="access-dialog-title" sx={{ fontWeight: 800, pr: 6 }}>
        {info.label}
        <IconButton
          aria-label="Close"
          onClick={onClose}
          disabled={loading}
          sx={{ position: "absolute", right: 12, top: 12 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Stack spacing={2.5} sx={{ pt: 1 }}>
          {step === "email" && summary}

          {message && (
            <Alert
              severity={
                (step === "unpaid" || step === "expired") &&
                message.startsWith("We received")
                  ? "warning"
                  : "error"
              }
            >
              {message}
            </Alert>
          )}

          {/* STEP 1: email */}
          {step === "email" && (
            <>
              <Typography sx={{ color: "#5B6470" }}>
                {isWebApp
                  ? "Enter your email to continue. Use the same email you sign in with on Google."
                  : isPaidWorksheet
                    ? "Enter your email to continue. Use the same email each time you buy or download."
                    : "Enter the email you used to buy the DD Web App or the DD NoteBook."}
              </Typography>
              <TextField
                fullWidth
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => handleEmailChange(e.target.value)}
                error={!!errors.email}
                helperText={errors.email}
                sx={fieldSx}
              />
              {turnstile}
              <Button
                fullWidth
                variant="contained"
                onClick={handleCheck}
                disabled={loading}
                sx={primaryBtnSx}
              >
                {loading ? (
                  <CircularProgress size={22} color="inherit" />
                ) : (
                  "Continue"
                )}
              </Button>
            </>
          )}

          {/* STEP 2a: not registered */}
          {step === "register" && (
            <>
              <Typography sx={{ color: "#5B6470" }}>
                You&apos;re not registered yet. Registration is free and takes a
                minute. Enter your details to continue to {info.label} (
                {info.price}).
              </Typography>
              <TextField
                fullWidth
                value={normalizedEmail}
                disabled
                sx={fieldSx}
              />
              <TextField
                fullWidth
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                error={!!errors.name}
                helperText={errors.name}
                sx={fieldSx}
              />
              <TextField
                fullWidth
                placeholder="Enter your mobile number"
                value={mobile}
                onChange={(e) => handleMobileChange(e.target.value)}
                error={!!errors.mobile}
                helperText={errors.mobile}
                slotProps={{
                  htmlInput: { maxLength: 10, inputMode: "numeric" },
                }}
                sx={fieldSx}
              />
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "-9999px",
                  width: 1,
                  height: 1,
                  opacity: 0,
                }}
              />
              {turnstile}
              <Button
                fullWidth
                variant="contained"
                onClick={handleRegister}
                disabled={loading}
                sx={primaryBtnSx}
              >
                {loading ? (
                  <CircularProgress size={22} color="inherit" />
                ) : (
                  "Register & Continue"
                )}
              </Button>
              <Button
                onClick={() => {
                  setMessage("");
                  resetTurnstile();
                  setStep("email");
                }}
                disabled={loading}
                sx={{ textTransform: "none", color: "#5B6470" }}
              >
                Use a different email
              </Button>
            </>
          )}

          {/* STEP 2b: registered, has never paid */}
          {step === "unpaid" &&
            (needsPayment ? (
              <>
                <Stack
                  spacing={1}
                  sx={{ alignItems: "center", textAlign: "center" }}
                >
                  <CheckCircleIcon sx={{ color: "#16A34A", fontSize: 48 }} />
                  <Typography sx={{ fontWeight: 700 }}>
                    You&apos;re registered
                  </Typography>
                  <Typography sx={{ color: "#5B6470" }}>
                    {isWebApp
                      ? `Pay ${info.price} for ${info.period} of access to ${info.label}. Worksheet downloads are free for 1 year with it.`
                      : `Pay ${info.price} for ${info.period} of unlimited ${info.label} downloads.`}
                  </Typography>
                </Stack>
                <Button
                  fullWidth
                  variant="contained"
                  onClick={handlePay}
                  disabled={loading}
                  sx={primaryBtnSx}
                >
                  {loading ? (
                    <CircularProgress size={22} color="inherit" />
                  ) : (
                    `Proceed to Pay ${info.price}`
                  )}
                </Button>
                <PolicyNote />
              </>
            ) : (
              worksheetLocked
            ))}

          {/* STEP 2c: has paid before, but the plan has ended */}
          {step === "expired" &&
            (needsPayment ? (
              <>
                <Stack
                  spacing={1}
                  sx={{ alignItems: "center", textAlign: "center" }}
                >
                  <EventBusyIcon sx={{ color: "#E8A800", fontSize: 48 }} />
                  <Typography sx={{ fontWeight: 700 }}>
                    Your plan has expired
                  </Typography>
                  <Typography sx={{ color: "#5B6470" }}>
                    {validUntil
                      ? `Your ${info.period} access ended on ${formatDate(validUntil)}. `
                      : ""}
                    Renew for {info.price} to continue with {info.label}.
                  </Typography>
                </Stack>
                <Button
                  fullWidth
                  variant="contained"
                  onClick={handlePay}
                  disabled={loading}
                  sx={primaryBtnSx}
                >
                  {loading ? (
                    <CircularProgress size={22} color="inherit" />
                  ) : (
                    `Renew for ${info.price}`
                  )}
                </Button>
                <PolicyNote />
              </>
            ) : (
              worksheetLocked
            ))}

          {/* STEP 2d: plan is active */}
          {step === "paid" && (
            <>
              <Stack
                spacing={1}
                sx={{ alignItems: "center", textAlign: "center" }}
              >
                <CheckCircleIcon sx={{ color: "#16A34A", fontSize: 48 }} />
                <Typography sx={{ fontWeight: 700 }}>
                  {isWebApp ? "Your plan is active" : "Worksheet downloads unlocked"}
                </Typography>
                <Typography sx={{ color: "#5B6470" }}>{activeText}</Typography>
              </Stack>
              {accessActions}
            </>
          )}

          {/* STEP 3: payment just completed (DD Web App or paid DD Worksheets) */}
          {step === "success" && (
            <>
              <Stack
                spacing={1}
                sx={{ alignItems: "center", textAlign: "center" }}
              >
                <CheckCircleIcon sx={{ color: "#16A34A", fontSize: 56 }} />
                <Typography sx={{ fontWeight: 700 }}>
                  {isRenewal ? "Plan renewed" : "Payment successful"}
                </Typography>
                <Typography sx={{ color: "#5B6470" }}>{successText}</Typography>
              </Stack>
              {accessActions}
            </>
          )}
        </Stack>
      </DialogContent>
    </Dialog>
  );
}