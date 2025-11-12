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

  useEffect(() => {
    return () => {
      if (thankYouTimeoutRef.current) {
        clearTimeout(thankYouTimeoutRef.current);
      }
    };
  }, []);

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
      <div className="absolute content-stretch flex flex-col gap-[40px] md:gap-[60px] xl:gap-[90px] items-center left-1/2 top-[30px] md:top-[40px]  translate-x-[-50%] w-[90%] max-w-[777px] px-4">
        {/* Logo and Hero Section */}
        {/* md:gap-[40px] xl:gap-[50px] */}

        <motion.div
          className="content-stretch flex flex-col gap-[30px] items-center relative shrink-0 w-full"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}>
          {/* Logo */}
          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
            <img
              src={`${gifLogo}?seed=${gifSeed}`}
              alt="Logo"
              className="max-w-none object-contain w-25"
              onMouseEnter={handleGifReplay}
            />
          </div>

          {/* Hero Text */}
          <motion.div
            className="content-stretch flex flex-col gap-[20px] md:gap-[25px] xl:gap-[30.849px] items-center not-italic relative shrink-0 text-black text-center w-full"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}>
            <div className="flex flex-col font-semibold justify-center leading-[1.15] min-w-full relative shrink-0 text-[32px] md:text-[56px] xl:text-[82.265px] w-[min-content]">
              <p className="mb-0">The banking app</p>
              <p>that pays you!</p>
            </div>
            <p className="font-normal leading-[1.5] relative shrink-0 text-[16px] md:text-[22px] xl:text-[28.914px] w-full max-w-3xl px-4">
              Enabling everyday individuals access real onchain wealth and
              opportunities using their local currency.
            </p>
          </motion.div>

          {/* Email Input */}

          {actions === "join-waitlist" && (
            <motion.button
              onClick={() => setActions("get-onboard")}
              className="bg-black box-border content-stretch flex gap-[10px] items-center justify-center px-[20px] md:px-[30px] py-[12px] md:py-[18px] relative rounded-full cursor-pointer hover:bg-gray-900 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}>
              <p className="font-normal leading-[normal] flex items-center gap-2 relative shrink-0 text-[18px] md:text-[24px] xl:text-[30px] text-nowrap text-white whitespace-pre">
                Get onboard <IconChevronRight />
              </p>
            </motion.button>
          )}

          {actions === "get-onboard" && (
            <motion.div
              className="bg-white box-border content-stretch flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 md:gap-0 p-2 md:pl-[29.86px] md:pr-[7.465px] md:py-[7.465px] relative rounded-[15px] shrink-0 w-full max-w-[750px]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}>
              <div
                aria-hidden="true"
                className="absolute border border-black border-solid inset-[-1px] pointer-events-none rounded-[16px]"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="font-normal leading-[normal] relative shrink-0 text-[18px] md:text-[24px] xl:text-[30px] text-black text-nowrap whitespace-pre bg-transparent border-none outline-none placeholder:text-black flex-1 px-3 md:px-0"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSubmit();
                  }
                }}
              />
              <motion.button
                onClick={handleSubmit}
                className="bg-black box-border content-stretch flex gap-[10px] items-center justify-center px-[20px] md:px-[30px] py-[12px] md:py-[18px] relative rounded-[15px] cursor-pointer hover:bg-gray-900 transition-colors"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}>
                <p className="font-normal leading-[normal] relative shrink-0 text-[18px] md:text-[24px] xl:text-[30px] text-nowrap text-white whitespace-pre">
                  {isSubmitting ? "Submitting..." : "Join waitlist"}
                </p>
              </motion.button>
            </motion.div>
          )}

          {actions === "thank-you" && (
            <motion.div
              className="bg-black box-border content-stretch flex gap-[10px] items-center justify-center px-[20px] md:px-[30px] py-[12px] md:py-[18px] relative rounded-2xl hover:bg-gray-900 transition-colors shadow-lg"
              whileHover={{ scale: 1.02 }}>
              <p className="font-normal leading-[normal] flex items-center gap-2 relative shrink-0 text-[18px] md:text-[24px] xl:text-[30px] text-nowrap text-white whitespace-pre-wrap w-full text-center">
                Thank you! Your submission has been received! 🎉
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Phone and Stats Section */}
      <motion.div
        className="leading-[0] place-items-start absolute bottom-0 shrink-0 w-full"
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
            className="absolute bottom-14 bg-white box-border content-stretch flex flex-cols md:flex-row gap-[20px] md:gap-[30px] xl:gap-[50.916px] items-center mt-[300px]s md:mt-[420px]s xl:mt-[500px]s xl:mt-[600px]s mx-auto px-[25px] md:px-[35px] xl:px-[50px] py-[20px] md:py-[25px] xl:py-[30px]  rounded-[20px] md:rounded-[25px] xl:rounded-[30px] scale-[0.7] md:scale-[0.85] xl:scale-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            whileHover={{ y: -5 }}>
            <div
              aria-hidden="true"
              className="absolute border-2 border-black border-solid inset-[-2px] pointer-events-none rounded-[22px] md:rounded-[27px] xl:rounded-[32px] shadow-[10px_10px_0px_0px_#000000]"
            />

            {/* Interest rate */}
            <div className="content-stretch flex flex-col gap-[5.092px] items-start md:items-center justify-center relative shrink-0">
              <div className="flex flex-col font-normal justify-center leading-[0] relative shrink-0 text-[24px] md:text-[27px] xl:text-[30.55px] text-black text-nowrap">
                <p className="leading-[normal] whitespace-pre">
                  10% interest rate
                </p>
              </div>
              <div className="content-stretch flex gap-[8.164px] items-center justify-center relative shrink-0">
                <div className="flex flex-col font-normal justify-center leading-[0] relative shrink-0 text-[#6c6c6c] text-[20px] md:text-[22px] xl:text-[25.458px] text-nowrap">
                  <p className="leading-[normal] whitespace-pre">
                    Real world opportunities
                  </p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="bg-[rgba(0,0,0,0.15)] h-[66.191px] w-[1.527px] shrink-0" />

            {/* Countries */}
            <div className="content-stretch flex flex-col font-normal gap-[10.886px] items-start md:items-end justify-center leading-[0] relative shrink-0 text-nowrap">
              <div className="flex flex-col justify-center relative shrink-0 text-[24px] md:text-[27px] xl:text-[30.55px] text-black">
                <p className="leading-[normal] text-nowrap whitespace-pre">
                  100+ countries
                </p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[#6c6c6c] text-[20px] md:text-[22px] xl:text-[25.458px]">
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
