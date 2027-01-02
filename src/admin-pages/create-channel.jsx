
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  ImagePlus,
  Building2,
  School,
  UserRound,
  BookOpen,
  Upload,
  X,
  LoaderCircle,
  AlertCircle,
  Camera,
} from "lucide-react";

import {mainAPI} from "../api"; // Ensure this points to your API configuration file.
const DRAFT_KEY = "assesspeak-channel-draft";
const API_URL =  `${mainAPI}/api/channels/create`; // Replace with your actual backend endpoint.
// Replace API_URL with your actual backend endpoint.

const initialForm = {
  channelName: "",
  description: "",
  type: "personal",
  lastname: "",
  passport: null,
  logo: null,
  coverImage: null,
};

const steps = [
  { title: "Basic Information", subtitle: "Tell us about your channel" },
  { title: "Channel Branding", subtitle: "Give your channel an identity" },
  { title: "Review & Create", subtitle: "Confirm your channel details" },
];

const channelTypes = [
  {
    value: "personal",
    title: "Personal",
    description: "For individual educators and content creators.",
    icon: UserRound,
  },
  {
    value: "private",
    title: "Private",
    description: "For private educational communities.",
    icon: BookOpen,
  },
  {
    value: "school",
    title: "School",
    description: "For schools and educational institutions.",
    icon: School,
  },
  {
    value: "tutorial centre",
    title: "Tutorial Centre",
    description: "For tutorial centres and coaching organisations.",
    icon: Building2,
  },
];

export default function CreateChannel() {
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [previews, setPreviews] = useState({});

  // Restore saved draft
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);

        setForm((prev) => ({
          ...prev,
          ...parsed.form,
          passport: null,
          logo: null,
          coverImage: null,
        }));

        setStep(Math.min(parsed.step || 0, 2));
      }
    } catch (err) {
      console.error("Unable to restore channel draft:", err);
    }
  }, []);

  // Save form progress
  useEffect(() => {
    const { passport, logo, coverImage, ...textFields } = form;

    localStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({
        form: textFields,
        step,
      })
    );
  }, [form, step]);

  // Generate image previews
  useEffect(() => {
    const urls = {};

    ["passport", "logo", "coverImage"].forEach((field) => {
      if (form[field]) {
        urls[field] = URL.createObjectURL(form[field]);
      }
    });

    setPreviews(urls);

    return () => {
      Object.values(urls).forEach((url) => URL.revokeObjectURL(url));
    };
  }, [form.passport, form.logo, form.coverImage]);

  const updateField = (name, value) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  const handleImage = (name, file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Each image must be 2MB or smaller.");
      return;
    }

    updateField(name, file);
  };

  const validateStep = () => {
    if (step === 0) {
      if (!form.channelName.trim()) {
        setError("Please enter your channel name.");
        return false;
      }

      if (form.channelName.trim().length < 2) {
        setError("Channel name must contain at least 2 characters.");
        return false;
      }

      if (!form.type) {
        setError("Please select a channel type.");
        return false;
      }
    }

    setError("");
    return true;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep((prev) => Math.min(prev + 1, 2));
    }
  };

  const previousStep = () => {
    setError("");
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("assesspeak-user-token");

    if (!token) {
      setError("Your session has expired. Please log in again.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = new FormData();

      data.append("channelName", form.channelName.trim());
      data.append("description", form.description.trim());
      data.append("type", form.type);
      data.append("lastname", form.lastname.trim());

      if (form.passport) data.append("passport", form.passport);
      if (form.logo) data.append("logo", form.logo);
      if (form.coverImage) data.append("coverImage", form.coverImage);

      // Replace with your actual backend endpoint.
      const response = await axios.post(API_URL, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.data.success) {
        localStorage.removeItem(DRAFT_KEY);
        setSuccess(true);
      } else {
        setError(response.data.message || "Unable to create channel.");
      }
    } catch (err) {
      console.error("Channel creation error:", err);

      setError(
        err.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const selectedType = channelTypes.find(
    (item) => item.value === form.type
  );

  const ImageUpload = ({ name, title, description }) => (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-gray-700">
        {title}
      </label>

      <label className="relative flex min-h-36 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 transition hover:border-blue-400 hover:bg-blue-50/40">
        {previews[name] ? (
          <>
            <img
              src={previews[name]}
              alt={title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute bottom-2 rounded-lg bg-black/60 px-3 py-1 text-xs text-white">
              Change image
            </span>
          </>
        ) : (
          <>
            <ImagePlus size={25} className="mb-2 text-gray-400" />
            <span className="text-sm font-medium text-gray-600">
              Upload {title.toLowerCase()}
            </span>
            <span className="mt-1 text-xs text-gray-400">
              {description}
            </span>
          </>
        )}

        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleImage(name, e.target.files?.[0])}
        />
      </label>

      {form[name] && (
        <button
          type="button"
          onClick={() => updateField(name, null)}
          className="text-xs font-medium text-red-500 hover:text-red-700"
        >
          Remove image
        </button>
      )}
    </div>
  );

  if (success) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm"
        >
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
            <CheckCircle2 size={35} />
          </div>

          <h2 className="text-2xl font-bold text-gray-900">
            Channel Created!
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            <strong>{form.channelName}</strong> has been created successfully.
            You can now proceed to manage your channel.
          </p>

          <button
            onClick={() => navigate("/channels")}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Go to My Channels <ArrowRight size={18} />
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-3xl">

        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="mb-5 flex items-center gap-2 text-sm text-gray-500 transition hover:text-blue-600"
          >
            <ArrowLeft size={17} /> Back
          </button>

          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                AssessPeak Channels
              </span>

              <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                Create New Channel
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Set up your educational space and bring your learning community together.
              </p>
            </div>

            <div className="hidden rounded-xl bg-blue-50 p-3 text-blue-600 sm:block">
              <Building2 size={27} />
            </div>
          </div>
        </div>

        {/* Step indicator */}
        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between">
            {steps.map((item, index) => (
              <div
                key={item.title}
                className={`flex items-center gap-2 text-xs font-semibold sm:text-sm ${
                  index <= step ? "text-blue-600" : "text-gray-400"
                }`}
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full ${
                    index < step
                      ? "bg-blue-600 text-white"
                      : index === step
                      ? "border-2 border-blue-600 bg-white text-blue-600"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {index < step ? <Check size={15} /> : index + 1}
                </span>

                <span className="hidden sm:inline">{item.title}</span>
              </div>
            ))}
          </div>

          <div className="h-1.5 overflow-hidden rounded-full bg-gray-200">
            <motion.div
              className="h-full rounded-full bg-blue-600"
              animate={{ width: `${((step + 1) / 3) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Form card */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-5 py-5 sm:px-8">
            <h2 className="font-bold text-gray-900">
              {steps[step].title}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {steps[step].subtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="min-h-[350px] px-5 py-7 sm:px-8">
              {error && (
                <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600">
                  <AlertCircle size={19} className="mt-0.5 shrink-0" />
                  {error}
                </div>
              )}

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* STEP 1 */}
                  {step === 0 && (
                    <div className="space-y-6">
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                          Channel Name <span className="text-red-500">*</span>
                        </label>

                        <input
                          type="text"
                          value={form.channelName}
                          onChange={(e) =>
                            updateField("channelName", e.target.value)
                          }
                          placeholder="e.g. Excellence Tutorial Centre"
                          maxLength={80}
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                          Description
                        </label>

                        <textarea
                          rows={4}
                          value={form.description}
                          onChange={(e) =>
                            updateField("description", e.target.value)
                          }
                          placeholder="Tell people what your channel is about..."
                          maxLength={500}
                          className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />

                        <p className="mt-1 text-right text-xs text-gray-400">
                          {form.description.length}/500
                        </p>
                      </div>

                      <div>
                        <label className="mb-3 block text-sm font-semibold text-gray-700">
                          Channel Type <span className="text-red-500">*</span>
                        </label>

                        <div className="grid gap-3 sm:grid-cols-2">
                          {channelTypes.map((type) => {
                            const Icon = type.icon;
                            const active = form.type === type.value;

                            return (
                              <button
                                type="button"
                                key={type.value}
                                onClick={() => updateField("type", type.value)}
                                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                                  active
                                    ? "border-blue-500 bg-blue-50 ring-1 ring-blue-500"
                                    : "border-gray-200 hover:border-blue-300"
                                }`}
                              >
                                <div className={`rounded-lg p-2 ${
                                  active
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-100 text-gray-500"
                                }`}>
                                  <Icon size={20} />
                                </div>

                                <div className="flex-1">
                                  <p className="text-sm font-bold text-gray-800">
                                    {type.title}
                                  </p>
                                  <p className="mt-1 text-xs leading-5 text-gray-500">
                                    {type.description}
                                  </p>
                                </div>

                                {active && (
                                  <CheckCircle2
                                    size={17}
                                    className="shrink-0 text-blue-600"
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 2 */}
                  {step === 1 && (
                    <div className="space-y-6">
                      <div className="rounded-xl bg-blue-50 p-4">
                        <div className="flex gap-3">
                          <Camera className="shrink-0 text-blue-600" size={21} />
                          <div>
                            <p className="text-sm font-semibold text-blue-900">
                              Make your channel recognisable
                            </p>
                            <p className="mt-1 text-xs leading-5 text-blue-700">
                              These images are optional. You can add or update them later.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <ImageUpload
                          name="logo"
                          title="Channel Logo"
                          description="Square image recommended"
                        />

                        <ImageUpload
                          name="passport"
                          title="Owner Passport"
                          description="Your profile photograph"
                        />
                      </div>

                      <ImageUpload
                        name="coverImage"
                        title="Cover Image"
                        description="Wide landscape image recommended"
                      />

                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                          Owner's Last Name
                        </label>
                        <input
                          type="text"
                          value={form.lastname}
                          onChange={(e) =>
                            updateField("lastname", e.target.value)
                          }
                          placeholder="Enter your last name"
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                        <p className="mt-1 text-xs text-gray-400">
                          Optional. Your account details will be used for other owner information.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* STEP 3 */}
                  {step === 2 && (
                    <div className="space-y-5">
                      <div className="overflow-hidden rounded-xl border border-gray-200">
                        <div className="relative h-32 bg-gradient-to-r from-blue-700 to-indigo-500">
                          {previews.coverImage && (
                            <img
                              src={previews.coverImage}
                              alt="Channel cover"
                              className="h-full w-full object-cover"
                            />
                          )}

                          <div className="absolute -bottom-8 left-5 flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border-4 border-white bg-blue-100 text-blue-600 shadow-sm">
                            {previews.logo ? (
                              <img
                                src={previews.logo}
                                alt="Channel logo"
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <Building2 size={30} />
                            )}
                          </div>
                        </div>

                        <div className="px-5 pb-5 pt-11">
                          <h3 className="text-lg font-bold text-gray-900">
                            {form.channelName}
                          </h3>
                          <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-blue-600">
                            {selectedType?.title}
                          </p>
                          <p className="mt-3 text-sm leading-6 text-gray-500">
                            {form.description || "No channel description added."}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-xl border border-gray-200 p-4">
                        <h3 className="mb-4 text-sm font-bold text-gray-800">
                          Channel Information
                        </h3>

                        {[
                          ["Channel Name", form.channelName],
                          ["Channel Type", selectedType?.title],
                          ["Owner Last Name", form.lastname || "Not provided"],
                          ["Logo", form.logo ? "Uploaded" : "Not uploaded"],
                          ["Passport", form.passport ? "Uploaded" : "Not uploaded"],
                          ["Cover Image", form.coverImage ? "Uploaded" : "Not uploaded"],
                        ].map(([label, value]) => (
                          <div
                            key={label}
                            className="flex justify-between gap-4 border-b border-gray-100 py-3 last:border-0"
                          >
                            <span className="text-xs text-gray-500">{label}</span>
                            <span className="text-right text-xs font-semibold text-gray-800">
                              {value}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-xl bg-amber-50 p-4 text-xs leading-5 text-amber-800">
                        <strong>Note:</strong> Your channel will be created with its default verification status. You can manage its question banks and other settings after creation.
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer buttons */}
            <div className="flex items-center justify-between gap-3 border-t border-gray-100 bg-gray-50 px-5 py-4 sm:px-8">
              <button
                type="button"
                onClick={previousStep}
                disabled={step === 0 || loading}
                className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft size={17} /> Back
              </button>

              {step < 2 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Continue <ArrowRight size={17} />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={17} />
                      Create Channel
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>

        <p className="mt-5 text-center text-xs text-gray-400">
          Your channel setup progress is automatically saved on this device.
        </p>
      </div>
    </div>
  );
}