import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { submitContactInquiry } from "../utils/contactApi";

const formSchema = z.object({
  subject: z.string().trim().min(3, "Please enter a subject or IT challenge"),
  name: z.string().trim().min(2, "Name is required"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => !val || /^[+\d\s().-]{7,25}$/.test(val),
      "Please enter a valid phone number"
    ),
  company: z.string().trim().optional(),
  nda: z.boolean().optional(),
  message: z.string().trim().min(10, "Please provide at least 10 characters"),
  website: z.string().optional(),
});

const ContactFormSection = () => {
  const [submitStatus, setSubmitStatus] = useState(null);
  const formStartedAtRef = useRef(Date.now());

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      subject: "",
      name: "",
      email: "",
      phone: "",
      company: "",
      nda: false,
      message: "",
      website: "",
    },
  });

  const onSubmit = async (data) => {
    setSubmitStatus(null);
    try {
      const result = await submitContactInquiry({
        ...data,
        formStartedAt: formStartedAtRef.current,
      });
      setSubmitStatus({
        type: "success",
        message: result.message,
      });
      reset();
      formStartedAtRef.current = Date.now();
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: error.message,
      });
    }
  };

  return (
    <div className="bg-gradient-to-b from-[#0b0d13] via-[#111827] to-[#0b0d13] border-t-2 border-l-2 border-gray-600 flex justify-center items-center p-10 md:p-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-3xl p-8 md:p-12"
      >
        <div className="flex flex-col items-center justify-center gap-3 mb-6 text-center">
          <div className="w-12 h-[2px] bg-[#0f1a75]" />
          <h2 className="text-3xl sm:text-4xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#0f1a75] to-[#FFF]">
            Let’s Build Something Remarkable
          </h2>
          <p className="text-white font-semibold">Partner with Apexion</p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-6 text-white relative"
        >
          {/* Honeypot field for spam bots */}
          <div
            className="absolute -left-[9999px] opacity-0 pointer-events-none"
            aria-hidden="true"
          >
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("website")}
            />
          </div>

          <div>
            <input
              {...register("subject")}
              type="text"
              placeholder="Subject / Describe your IT challenge or goal*"
              className="w-full px-4 py-3 border border-gray-800 bg-transparent focus:ring-1 focus:ring-[#0f1a75] outline-none"
            />
            {errors.subject && (
              <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <input
                {...register("name")}
                type="text"
                placeholder="Your Name*"
                className="w-full px-4 py-3 border border-gray-800 bg-transparent focus:ring-1 focus:ring-[#0f1a75] outline-none"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <input
                {...register("email")}
                type="email"
                placeholder="Corporate Email*"
                className="w-full px-4 py-3 border border-gray-800 bg-transparent focus:ring-1 focus:ring-[#0f1a75] outline-none"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <input
                {...register("phone")}
                type="text"
                placeholder="Phone Number"
                className="w-full px-4 py-3 border border-gray-800 bg-transparent focus:ring-1 focus:ring-[#0f1a75] outline-none"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
              )}
            </div>

            <div>
              <input
                {...register("company")}
                type="text"
                placeholder="Company"
                className="w-full px-4 py-3 border border-gray-800 bg-transparent focus:ring-1 focus:ring-[#0f1a75] outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              {...register("nda")}
              className="accent-[#0f1a75]"
            />
            <span>Secure data with NDA first</span>
          </div>

          <div>
            <textarea
              {...register("message")}
              placeholder="Project Details / Message*"
              rows="5"
              className="w-full px-4 py-3 border border-gray-800 bg-transparent focus:ring-1 focus:ring-[#0f1a75] outline-none resize-none"
            ></textarea>
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
            )}
          </div>

          {submitStatus && (
            <div
              role="status"
              aria-live="polite"
              className={`flex items-start gap-3 p-4 rounded-xl border text-sm ${
                submitStatus.type === "success"
                  ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-200"
                  : "bg-red-500/10 border-red-500/40 text-red-200"
              }`}
            >
              {submitStatus.type === "success" ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              )}
              <span>{submitStatus.message}</span>
            </div>
          )}

          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
            whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
            className="w-full bg-gradient-to-l from-[#0f1a75] to-[#0c1155] text-white py-3 rounded-full font-semibold text-sm transition-all duration-300 shadow-md disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Sending Message...</span>
              </>
            ) : (
              "Send Message"
            )}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default ContactFormSection;
