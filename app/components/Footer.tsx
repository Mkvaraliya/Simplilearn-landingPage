"use client";

import React, { useState, useTransition } from "react";
import Image from "next/image";
import { submitRSVP } from "@/app/actions/rsvp";

const Footer = () => {
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  function handleSubmit(formData: FormData) {
    setError(false);

    startTransition(async () => {
      try {
        await submitRSVP(formData);
        setSubmitted(true);
      } catch (err) {
        console.error(err);
        setError(true);
      }
    });
  }

  return (
    <section
      className="relative w-full bg-cover bg-no-repeat"
      style={{ backgroundImage: "url('/images/footer-bg.png')" }}
    >
      <div className="max-w-360 mx-auto px-6 sm:px-10 lg:px-30 py-12 lg:py-16 flex flex-col">
        <div className="flex flex-col items-start gap-6 lg:gap-8">
          <p className="text-white font-bold text-[1.5rem] sm:text-[1.75rem] lg:text-[1.875rem] leading-none">
            Space is limited.
          </p>

          <form
            action={handleSubmit}
            className="flex flex-col sm:flex-row w-full gap-4 sm:gap-0 items-start"
          >
            <div className="flex items-center bg-white/90 rounded-xl sm:rounded-l-xl sm:rounded-r-none px-4 sm:px-6 h-14 sm:h-16 w-full sm:max-w-130">
              <Image
                src="/images/mail.png"
                alt="mail"
                width={22}
                height={22}
                className="mr-3"
              />
              <input
                type="email"
                name="email"
                required
                disabled={isPending || submitted}
                placeholder="Enter email to confirm attendance"
                className="w-full bg-transparent outline-none text-[#000000B2] text-[1rem]"
              />
            </div>

            <button
              type="submit"
              disabled={isPending || submitted}
              className="bg-[#F5AB40] text-white cursor-pointer font-bold text-[1.25rem] sm:text-[1.5rem] px-8 h-14 sm:h-16 rounded-xl sm:rounded-l-none sm:rounded-r-xl shrink-0"
            >
              {isPending
                ? "Submitting..."
                : submitted
                  ? "Submitted ✓"
                  : "RSVP Now"}
            </button>
          </form>

          {error && (
            <p className="text-red-300 text-sm">
              Something went wrong. Please try again.
            </p>
          )}
        </div>

        <div className="mt-20 lg:mt-40 flex flex-col sm:flex-row items-start sm:items-center gap-6 justify-between">
          <Image
            src="/images/logo.png"
            alt="Simplilearn"
            width={240}
            height={74}
          />

          <p className="text-white text-[0.875rem] sm:text-[1rem] lg:text-[1.25rem]">
            © 2009–2025 – Simplilearn Solutions. All Rights Reserved.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Footer;
