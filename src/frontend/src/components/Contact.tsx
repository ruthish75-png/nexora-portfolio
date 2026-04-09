import {
  CheckCircle,
  Instagram,
  Linkedin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useState } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = (): FormErrors => {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = "Full name is required";
    if (!form.email.trim()) errs.email = "Email address is required";
    else if (!validateEmail(form.email))
      errs.email = "Please enter a valid email address";
    if (!form.message.trim()) errs.message = "Message is required";
    else if (form.message.trim().length < 10)
      errs.message = "Message must be at least 10 characters";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    const { name, email, message } = form;
    setTimeout(() => {
      const waText = `Hi NEXORA! 👋%0A%0AName: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0A%0AMessage: ${encodeURIComponent(message)}`;
      window.open(`https://wa.me/918531079952?text=${waText}`, "_blank");
      setSubmitting(false);
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    }, 1200);
  };

  const handleChange =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const inputStyle = {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#ffffff",
    borderRadius: "10px",
    padding: "0.75rem 1rem",
    width: "100%",
    fontSize: "0.875rem",
    fontFamily: "var(--font-body)",
    outline: "none",
    transition: "all 0.3s ease",
  };

  const inputErrorStyle = {
    ...inputStyle,
    border: "1px solid rgba(239,68,68,0.6)",
  };

  return (
    <section
      id="contact"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 px-4"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #080700 50%, #000000 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div
          className={`text-center mb-16 section-animate ${isVisible ? "animate-in" : ""}`}
        >
          <h2
            className="font-display font-black text-4xl md:text-5xl section-title-underline"
            style={{ color: "#ffffff" }}
          >
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p
            className="mt-6 text-base font-body max-w-xl mx-auto"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Ready to take your business online? Let's talk.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left — Contact info */}
          <div className={`section-animate ${isVisible ? "animate-in" : ""}`}>
            <h3
              className="font-display font-bold text-2xl mb-3"
              style={{ color: "#ffffff" }}
            >
              Let's Build Something Amazing
            </h3>
            <p
              className="text-sm leading-relaxed mb-8 font-body"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              Ready to take your business online? Let's talk about how I can
              create the perfect website for you. Fast, affordable, and built to
              convert.
            </p>

            {/* Contact links */}
            <div className="space-y-5">
              {/* Phone */}
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "rgba(255,215,0,0.08)",
                    border: "1px solid rgba(255,215,0,0.2)",
                  }}
                >
                  <Phone size={16} style={{ color: "#FFD700" }} />
                </div>
                <div>
                  <p
                    className="text-xs font-body"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                  >
                    Phone
                  </p>
                  <a
                    href="tel:+918531079952"
                    className="text-sm font-display font-semibold transition-smooth"
                    style={{ color: "rgba(255,255,255,0.85)" }}
                    data-ocid="contact-phone"
                  >
                    +91 85310 79952
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-center gap-4">
                <a
                  href="https://wa.me/918531079952"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm px-5 py-2.5 inline-flex items-center gap-2"
                  data-ocid="contact-whatsapp"
                >
                  <MessageCircle size={16} />
                  Chat on WhatsApp
                </a>
              </div>

              {/* Instagram */}
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "rgba(255,215,0,0.08)",
                    border: "1px solid rgba(255,215,0,0.2)",
                  }}
                >
                  <Instagram size={16} style={{ color: "#FFD700" }} />
                </div>
                <div>
                  <p
                    className="text-xs font-body"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                  >
                    Instagram
                  </p>
                  <a
                    href="https://instagram.com/_nexora____"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-display font-semibold transition-smooth"
                    style={{ color: "rgba(255,255,255,0.85)" }}
                    data-ocid="contact-instagram"
                  >
                    @_nexora____
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "rgba(255,215,0,0.08)",
                    border: "1px solid rgba(255,215,0,0.2)",
                  }}
                >
                  <Linkedin size={16} style={{ color: "#FFD700" }} />
                </div>
                <div>
                  <p
                    className="text-xs font-body"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                  >
                    LinkedIn
                  </p>
                  <a
                    href="https://www.linkedin.com/in/ruthish"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-display font-semibold transition-smooth"
                    style={{ color: "rgba(255,255,255,0.85)" }}
                    data-ocid="contact-linkedin"
                  >
                    Ruthish
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Contact form */}
          <div
            className={`section-animate ${isVisible ? "animate-in" : ""}`}
            style={{ transitionDelay: "0.2s" }}
          >
            <div
              className="glass-card p-8"
              style={{ border: "1px solid rgba(255,215,0,0.1)" }}
            >
              {submitted ? (
                <div className="text-center py-8" data-ocid="contact-success">
                  <div className="flex justify-center mb-4">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{
                        background: "rgba(255,215,0,0.1)",
                        border: "1px solid rgba(255,215,0,0.3)",
                      }}
                    >
                      <CheckCircle size={32} style={{ color: "#FFD700" }} />
                    </div>
                  </div>
                  <h3
                    className="font-display font-bold text-xl mb-2"
                    style={{ color: "#ffffff" }}
                  >
                    Message Sent!
                  </h3>
                  <p
                    className="text-sm font-body"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                  >
                    I'll get back to you within 24 hours. 🎉
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 btn-secondary text-sm px-5 py-2"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Name */}
                  <div className="mb-5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-display font-semibold mb-2 tracking-wide"
                      style={{ color: "rgba(255,255,255,0.6)" }}
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={handleChange("name")}
                      placeholder="Your full name"
                      style={errors.name ? inputErrorStyle : inputStyle}
                      data-ocid="contact-input-name"
                      onFocus={(e) => {
                        if (!errors.name) {
                          (e.target as HTMLInputElement).style.borderColor =
                            "rgba(255,215,0,0.4)";
                        }
                      }}
                      onBlur={(e) => {
                        if (!errors.name) {
                          (e.target as HTMLInputElement).style.borderColor =
                            "rgba(255,255,255,0.1)";
                        }
                      }}
                    />
                    {errors.name && (
                      <p
                        className="mt-1.5 text-xs"
                        style={{ color: "#ef4444" }}
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="mb-5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-display font-semibold mb-2 tracking-wide"
                      style={{ color: "rgba(255,255,255,0.6)" }}
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={handleChange("email")}
                      placeholder="your@email.com"
                      style={errors.email ? inputErrorStyle : inputStyle}
                      data-ocid="contact-input-email"
                      onFocus={(e) => {
                        if (!errors.email) {
                          (e.target as HTMLInputElement).style.borderColor =
                            "rgba(255,215,0,0.4)";
                        }
                      }}
                      onBlur={(e) => {
                        if (!errors.email) {
                          (e.target as HTMLInputElement).style.borderColor =
                            "rgba(255,255,255,0.1)";
                        }
                      }}
                    />
                    {errors.email && (
                      <p
                        className="mt-1.5 text-xs"
                        style={{ color: "#ef4444" }}
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-display font-semibold mb-2 tracking-wide"
                      style={{ color: "rgba(255,255,255,0.6)" }}
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      value={form.message}
                      onChange={handleChange("message")}
                      placeholder="Tell me about your project..."
                      rows={5}
                      style={{
                        ...(errors.message ? inputErrorStyle : inputStyle),
                        resize: "vertical",
                        minHeight: "120px",
                      }}
                      data-ocid="contact-input-message"
                      onFocus={(e) => {
                        if (!errors.message) {
                          (e.target as HTMLTextAreaElement).style.borderColor =
                            "rgba(255,215,0,0.4)";
                        }
                      }}
                      onBlur={(e) => {
                        if (!errors.message) {
                          (e.target as HTMLTextAreaElement).style.borderColor =
                            "rgba(255,255,255,0.1)";
                        }
                      }}
                    />
                    {errors.message && (
                      <p
                        className="mt-1.5 text-xs"
                        style={{ color: "#ef4444" }}
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full justify-center text-base"
                    disabled={submitting}
                    data-ocid="contact-submit"
                    style={{
                      opacity: submitting ? 0.7 : 1,
                      cursor: submitting ? "wait" : "pointer",
                    }}
                  >
                    <Send size={16} />
                    {submitting ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
