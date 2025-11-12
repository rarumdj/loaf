import { IconBrandX, IconChevronRight } from "@tabler/icons-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import imgImage155 from "./assets/loaf-bg.png";
import gifLogo from "./assets/logo.gif";
import imgIPhone13Mini2 from "./assets/mobile.png";

const WAITLIST_ENDPOINT = import.meta.env.VITE_WAITLIST_ENDPOINT;
const WAITLIST_ID = import.meta.env.VITE_WAITLIST_ID;
const REFERRAL_LINK = import.meta.env.VITE_REFERRAL_LINK;

export default function App() {
  const [email, setEmail] = useState("");
  const [actions, setActions] = useState<
    "join-waitlist" | "get-onboard" | "thank-you"
  >("join-waitlist");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const thankYouTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [viewportScale, setViewportScale] = useState(1);

  useEffect(() => {
    return () => {
      if (thankYouTimeoutRef.current) {
        clearTimeout(thankYouTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const updateScale = () => {
      if (typeof window === "undefined") {
        return;
      }

      const width = window.innerWidth;

      if (width < 768) {
        setViewportScale(1);
        return;
      }

      const normalized = Math.min(1, Math.max(0.82, width / 1440));
      setViewportScale(Number(normalized.toFixed(3)));
    };

    updateScale();
    window.addEventListener("resize", updateScale);

    return () => {
      window.removeEventListener("resize", updateScale);
    };
  }, []);

  const statsScale =
    viewportScale < 1 ? Math.max(0.85, viewportScale + 0.05) : 1;

  const [gifSeed, setGifSeed] = useState(0);

  const handleGifReplay = () => {
    setGifSeed((prev) => prev + 1);
  };

  const handleSubmit = async () => {
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(WAITLIST_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          waitlist_id: WAITLIST_ID,
          referral_link: REFERRAL_LINK,
        }),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        const errorMessage =
          errorBody?.message ||
          errorBody?.error_string ||
          errorBody?.errors?.[0] ||
          "Something went wrong. Please try again.";
        toast.error(errorMessage);
        return;
      }

      setEmail("");
      setActions("thank-you");

      if (thankYouTimeoutRef.current) {
        clearTimeout(thankYouTimeoutRef.current);
      }
      thankYouTimeoutRef.current = setTimeout(() => {
        setActions("join-waitlist");
      }, 7000);
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#fcfaf8] h-screen relative size-full overflow-hidden">
      {/* Background image */}
      <div className="max-w-full absolute bottom-0">
        <img
          alt=""
          className="max-w-none object-contain pointer-events-none size-full"
          src={imgImage155}
        />
      </div>

      {/* Follow us on X - Desktop only */}
      <motion.a
        href="https://x.com/UseBreadAfrica"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-[50px] xl:right-[100px] top-[40px] cursor-pointer hover:opacity-80 transition-opacity"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}>
        <div className="flex items-center gap-4">
          <div className="font-normal hidden xl:block text-xl xl:text-3xl text-black text-center text-nowrap">
            <p className="leading-[1.2] whitespace-pre">Follow us on</p>
          </div>
          <div className="relative w-5 h-5">
            <IconBrandX stroke={2} />
          </div>
        </div>
      </motion.a>

      {/* Main content */}
      <div className="absolute left-1/2 top-[clamp(24px,4vw,60px)] translate-x-[-50%] w-full px-4">
        <div
          style={{
            transform: `scale(${viewportScale})`,
            transformOrigin: "top center",
          }}
          className="content-stretch mx-auto flex w-full max-w-[777px] flex-col items-center gap-[clamp(32px,5.5vw,90px)]">
          {/* Logo and Hero Section */}
          {/* md:gap-[40px] xl:gap-[50px] */}

          <motion.div
            className="content-stretch flex w-full flex-col items-center gap-[clamp(24px,4.5vw,40px)]"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}>
            {/* Logo */}
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-0 place-items-start relative shrink-0">
              <img
                src={`${gifLogo}?seed=${gifSeed}`}
                alt="Logo"
                className="max-w-none object-contain w-25"
                onMouseEnter={handleGifReplay}
              />
            </div>

            {/* Hero Text */}
            <motion.div
              className="content-stretch flex w-full flex-col items-center gap-[clamp(18px,3.5vw,24px)] text-center text-black"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}>
              <div className="flex min-w-full flex-col justify-center text-balance font-semibold leading-[1.15] text-[clamp(32px,8vw,72px)]">
                <p className="mb-0">The banking app</p>
                <p>that pays you!</p>
              </div>
              <p className="w-full max-w-3xl px-4 font-normal text-[clamp(16px,2.6vw,24px)] leading-normal">
                Enabling everyday individuals access real onchain wealth and
                opportunities using their local currency.
              </p>
            </motion.div>

            {/* Email Input */}

            {actions === "join-waitlist" && (
              <motion.button
                onClick={() => setActions("get-onboard")}
                className="content-stretch flex items-center justify-center gap-[10px] rounded-full bg-black px-[clamp(20px,4vw,36px)] py-[clamp(12px,2.3vw,20px)] transition-colors duration-200 hover:bg-gray-900"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}>
                <p className="flex items-center gap-2 text-[clamp(18px,2.3vw,30px)] font-normal leading-none text-white">
                  Get onboard <IconChevronRight />
                </p>
              </motion.button>
            )}

            {actions === "get-onboard" && (
              <motion.div
                className="content-stretch relative flex w-full max-w-[750px] flex-col items-stretch justify-between gap-3 rounded-[15px] bg-white p-2 md:flex-row md:items-center md:gap-0 md:py-[clamp(7px,1.4vw,12px)] md:pl-[clamp(22px,3vw,30px)] md:pr-[clamp(6px,1.5vw,12px)]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}>
                <div
                  aria-hidden="true"
                  className="absolute -inset-px rounded-[16px] border border-black border-solid pointer-events-none"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-1 bg-transparent px-3 font-normal text-[clamp(18px,2.3vw,30px)] text-black outline-none placeholder:text-black md:px-0"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSubmit();
                    }
                  }}
                />
                <motion.button
                  onClick={handleSubmit}
                  className="content-stretch flex items-center justify-center gap-[10px] rounded-[15px] bg-black px-[clamp(20px,4vw,36px)] py-[clamp(12px,2.3vw,20px)] transition-colors duration-200 hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-80"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}>
                  <p className="text-[clamp(18px,2.3vw,30px)] font-normal leading-none text-white">
                    {isSubmitting ? "Submitting..." : "Join waitlist"}
                  </p>
                </motion.button>
              </motion.div>
            )}

            {actions === "thank-you" && (
              <motion.div
                className="content-stretch flex items-center justify-center gap-[10px] rounded-2xl bg-black px-[clamp(20px,4vw,36px)] py-[clamp(12px,2.3vw,20px)] text-center text-white shadow-lg transition-colors duration-200 hover:bg-gray-900"
                whileHover={{ scale: 1.02 }}>
                <p className="flex w-full items-center justify-center gap-2 text-[clamp(18px,2.3vw,30px)] font-normal leading-snug">
                  Thank you! Your submission has been received! 🎉
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Phone and Stats Section */}
      <motion.div
        className="leading-0 place-items-start absolute bottom-0 shrink-0 w-full"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}>
        <div className="relative w-full flex flex-col items-center justify-center">
          {/* iPhone Mockup */}
          <div className="mx-auto bottom-0 inset-0 relative">
            <img
              src={imgIPhone13Mini2}
              className="size-full  max-w-sm"
              alt="iPhone 13 Mini"
            />
          </div>

          {/* Stats Box */}

          <motion.div
            className="absolute bottom-14 mx-auto flex items-center gap-[clamp(20px,4vw,50px)] rounded-[clamp(20px,2.2vw,30px)] bg-white px-[clamp(20px,5vw,50px)] py-[clamp(18px,3vw,30px)] shadow-[10px_10px_0px_0px_#000000]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            whileHover={{ y: -5 }}
            style={{
              transform: `scale(${statsScale})`,
              transformOrigin: "center",
            }}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[-2px] rounded-[clamp(22px,2.4vw,32px)] border-2 border-black"
            />

            {/* Interest rate */}
            <div className="content-stretch relative flex shrink-0 flex-col items-start justify-center gap-[clamp(4px,1vw,8px)] text-nowrap md:items-center">
              <div className="flex flex-col justify-center text-[clamp(22px,2.4vw,28px)] text-black">
                <p className="leading-[normal] whitespace-pre">
                  10% interest rate
                </p>
              </div>
              <div className="content-stretch relative flex shrink-0 items-center justify-center gap-[clamp(6px,1.2vw,12px)]">
                <div className="flex flex-col justify-center text-[clamp(18px,2vw,24px)] text-[#6c6c6c]">
                  <p className="leading-[normal] whitespace-pre">
                    Real world opportunities
                  </p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="bg-[rgba(0,0,0,0.15)] h-[66.191px] w-[1.527px] shrink-0" />

            {/* Countries */}
            <div className="content-stretch relative flex shrink-0 flex-col items-start justify-center gap-[clamp(8px,1.4vw,8px)] text-nowrap md:items-end">
              <div className="flex flex-col justify-center text-[clamp(22px,2.4vw,28px)] text-black">
                <p className="leading-[normal] text-nowrap whitespace-pre">
                  100+ countries
                </p>
              </div>
              <div className="flex flex-col justify-center text-[clamp(18px,2vw,24px)] text-[#6c6c6c]">
                <p className="leading-[normal] text-nowrap whitespace-pre">
                  Send money globally
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
