"use client";

import React, { useState, useTransition } from "react";
import Image from "next/image";
import { submitRSVP } from "@/app/actions/rsvp";

const RsvpInlineForm = () => {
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
    <form
      action={handleSubmit}
      className="
        mt-16 lg:mt-24
        flex flex-col sm:flex-row
        gap-4 sm:gap-0
        items-start
      "
    >
      <div
        className="
          flex items-center
          border border-gray-300
          rounded-xl sm:rounded-l-xl sm:rounded-r-none
          px-4 sm:px-6
          h-14 sm:h-16
          w-full sm:max-w-130
        "
      >
        <Image
          src="/images/mail.png"
          alt="mail"
          width={22}
          height={22}
          className="mr-3 opacity-60"
        />
        <input
          type="email"
          name="email"
          required
          disabled={isPending || submitted}
          placeholder="Enter email to confirm attendance"
          className="
            w-full
            outline-none
            text-gray-700
            text-[0.95rem] sm:text-[1rem]
          "
        />
      </div>

      <button
        type="submit"
        disabled={isPending || submitted}
        className="
          bg-[#F5AB40]
          text-white
          font-bold
          cursor-pointer
          text-[1.125rem] sm:text-[1.25rem]
          px-8 sm:px-12
          h-14 sm:h-16
          rounded-xl sm:rounded-l-none sm:rounded-r-xl
          w-auto
          shrink-0
        "
      >
        {isPending
          ? "Submitting..."
          : submitted
          ? "Submitted ✓"
          : "RSVP Now"}
      </button>

      {error && (
        <p className="text-red-600 text-sm mt-2 sm:mt-0">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
};

export default RsvpInlineForm;
