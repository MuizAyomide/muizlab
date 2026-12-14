
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { toast } from "react-toastify";

import { validateContactForm } from "../utils/validation";
import { submitContactForm } from "../services/contactService";
import { openWhatsApp } from "../services/whatsappService";

import { sendEnquiryNotification } from "../services/emailService";

const initialValues = {
  name: "",
  email: "",
  service: "",
  budget: "",
  message: "",
};

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setValues((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      toast.error("Please check the highlighted fields.");
      return;
    }

    setLoading(true);

    try {
      await submitContactForm(values);

      toast.success("Your project enquiry has been received.");

      setValues(initialValues);
      setErrors({});
    } catch (error) {
      console.error("Contact submission error:", error);
      toast.error(
        "Unable to send your enquiry. Please try again."
      );
    } finally {
      setLoading(false);
    }

    setLoading(true);

try {
  // First: save the enquiry to Firestore
  await submitContactForm(values);

  // Second: send an email notification
  try {
    await sendEnquiryNotification(values);

    toast.success(
      "Your enquiry has been sent successfully!"
    );
  } catch (emailError) {
    console.error("Email notification failed:", emailError);

    toast.warning(
      "Your enquiry was saved, but email notification failed. We'll still receive your enquiry."
    );
  }

  // Clear the form because Firestore has saved the enquiry
  setValues({
    name: "",
    email: "",
    service: "",
    budget: "",
    message: "",
  });

  setErrors({});

} catch (error) {
  console.error("Contact submission failed:", error);

  toast.error(
    "We couldn't save your enquiry. Please try again."
  );

} finally {
  setLoading(false);
}
  };

  const handleWhatsApp = () => {
    try {
      openWhatsApp(
        "Hello MuizLab, I'm interested in discussing a web development project."
      );
    } catch {
      toast.error("WhatsApp contact is not configured yet.");
    }
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container-width">
        <div className="mb-14 max-w-2xl">
          <p className="eyebrow mb-4">// START A CONVERSATION</p>

          <h2 className="text-3xl font-bold sm:text-5xl">
            Have a project in mind?
            <span className="text-[#3B82F6]"> Let's talk.</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-muted">
            Tell me what you're building, what problem you're
            trying to solve and where you need help. I'll get
            back to you about the next steps.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <div className="surface rounded-xl p-6">
              <h3 className="text-lg font-bold">
                Prefer a direct conversation?
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                Reach out directly through WhatsApp or email.
              </p>

              <button
                onClick={handleWhatsApp}
                className="mt-6 flex w-full items-center justify-between rounded-lg border border-[var(--border)] p-4 text-left transition-colors hover:border-[#10B981]"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle
                    size={20}
                    className="text-[#10B981]"
                  />
                  <div>
                    <p className="text-sm font-semibold">WhatsApp</p>
                    <p className="mt-1 text-xs text-muted">
                      Discuss your project directly
                    </p>
                  </div>
                </div>
                <ArrowUpRight size={17} />
              </button>

              <a
                href="mailto:YOUR_EMAIL@example.com"
                className="mt-3 flex items-center gap-3 rounded-lg border border-[var(--border)] p-4 hover:border-[var(--accent)]"
              >
                <Mail size={20} className="text-[#3B82F6]" />
                <div>
                  <p className="text-sm font-semibold">Email</p>
                  <p className="mt-1 text-xs text-muted">
                    Send a direct message
                  </p>
                </div>
              </a>
            </div>

            <div className="mt-6 border-l-2 border-[#10B981] pl-4">
              <p className="text-sm font-semibold">
                Currently accepting enquiries
              </p>
              <p className="mt-1 text-xs leading-6 text-muted">
                Share your project details and I'll respond
                with the appropriate next steps.
              </p>
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="surface rounded-xl p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-semibold">
                  Your name *
                </label>
                <input
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="form-field"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">
                  Email address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="form-field"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-xs font-semibold">
                What do you need? *
              </label>

              <select
                name="service"
                value={values.service}
                onChange={handleChange}
                className="form-field"
              >
                <option value="">Select a service</option>
                <option value="MVP Development">
                  MVP Development
                </option>
                <option value="Custom Web Application">
                  Custom Web Application
                </option>
                <option value="Workflow Automation">
                  Workflow Automation
                </option>
                <option value="UI/UX Engineering">
                  UI/UX Engineering
                </option>
                <option value="Other">Something else</option>
              </select>

              {errors.service && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.service}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-xs font-semibold">
                Estimated budget
              </label>

              <select
                name="budget"
                value={values.budget}
                onChange={handleChange}
                className="form-field"
              >
                <option value="">Prefer not to say</option>
                <option value="Under $500">Under $500</option>
                <option value="$500 - $1,500">$500 - $1,500</option>
                <option value="$1,500 - $5,000">
                  $1,500 - $5,000
                </option>
                <option value="$5,000+">$5,000+</option>
                <option value="To be discussed">
                  To be discussed
                </option>
              </select>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-xs font-semibold">
                Tell me about your project *
              </label>

              <textarea
                name="message"
                value={values.message}
                onChange={handleChange}
                rows={5}
                placeholder="What are you looking to build? What problem should it solve?"
                className="form-field resize-y"
              />

              {errors.message && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="primary-button mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Sending enquiry..." : "Send Project Enquiry"}
              {!loading && <ArrowUpRight size={17} />}
            </button>

            <p className="mt-4 text-center text-[11px] text-muted">
              Your information will only be used to respond
              to your project enquiry.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
