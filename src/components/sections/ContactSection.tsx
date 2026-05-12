import React, { useState } from "react";
import { CONTACT, SERVICES, BUSINESS_HOURS } from "@/data/portfolioData";
import { Send, Phone, Mail, MapPin, Clock, MessageCircle, CheckCircle } from "lucide-react";

interface FormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  urgency: string;
  contactMethod: string;
  message: string;
}

const INITIAL_FORM: FormData = {
  name: "",
  phone: "",
  email: "",
  service: "",
  urgency: "normal",
  contactMethod: "whatsapp",
  message: "",
};

const ContactSection: React.FC = () => {
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const validate = (): boolean => {
    const errs: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.phone.trim()) errs.phone = "Phone number is required";
    if (!form.service) errs.service = "Please select a service";
    if (!form.message.trim()) errs.message = "Please describe your issue";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSending(true);

    // Build WhatsApp message
    const urgencyLabel = form.urgency === "emergency" ? "EMERGENCY" : form.urgency === "urgent" ? "URGENT" : "Normal";
    const msg = encodeURIComponent(
      `Hello Geoffrey,\n\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email || "N/A"}\nService: ${form.service}\nUrgency: ${urgencyLabel}\n\nMessage:\n${form.message}`
    );

    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
      window.open(`https://wa.me/${CONTACT.whatsapp}?text=${msg}`, "_blank");
    }, 1000);
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setSubmitted(false);
    setErrors({});
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-900 mb-5">
            Request a Service
          </h2>
          <p className="text-gray-500 text-lg">
            Fill out the form below and I'll get back to you as soon as possible. For emergencies, call directly!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="space-y-5">
            <a
              href={`tel:${CONTACT.phone}`}
              className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-shadow border border-gray-100 group"
            >
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-blue-900 text-sm">Phone</h4>
                <p className="text-gray-500 text-sm">{CONTACT.phone}</p>
              </div>
            </a>

            <a
              href={`mailto:${CONTACT.email}`}
              className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-shadow border border-gray-100 group"
            >
              <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-blue-900 text-sm">Email</h4>
                <p className="text-gray-500 text-sm">{CONTACT.email}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-md border border-gray-100">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-blue-900 text-sm">Location</h4>
                <p className="text-gray-500 text-sm">{CONTACT.location}</p>
              </div>
            </div>

            <a
              href={`https://wa.me/${CONTACT.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-shadow border border-gray-100 group"
            >
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-blue-900 text-sm">WhatsApp</h4>
                <p className="text-gray-500 text-sm">Chat on WhatsApp</p>
              </div>
            </a>

            {/* Business Hours */}
            <div className="bg-white rounded-2xl p-5 shadow-md border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center text-white">
                  <Clock className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-blue-900">Business Hours</h4>
              </div>
              <div className="space-y-2">
                {BUSINESS_HOURS.map((bh) => (
                  <div key={bh.day} className="flex justify-between text-sm">
                    <span className="text-gray-600">{bh.day}</span>
                    <span className="font-semibold text-blue-900">{bh.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="bg-white rounded-2xl p-12 shadow-lg border border-gray-100 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-3">Message Sent!</h3>
                <p className="text-gray-500 mb-6">
                  Thank you for reaching out. I'll get back to you shortly. If it's urgent, please call directly.
                </p>
                <button
                  onClick={resetForm}
                  className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-xl font-semibold transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-blue-900 mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={`w-full px-4 py-3 rounded-xl border-2 transition-colors outline-none text-sm ${
                        errors.name ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-teal-400 bg-gray-50 focus:bg-white"
                      }`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-blue-900 mb-1.5">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+254 7XX XXX XXX"
                      className={`w-full px-4 py-3 rounded-xl border-2 transition-colors outline-none text-sm ${
                        errors.phone ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-teal-400 bg-gray-50 focus:bg-white"
                      }`}
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-blue-900 mb-1.5">Email (Optional)</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-400 bg-gray-50 focus:bg-white transition-colors outline-none text-sm"
                  />
                </div>

                <div className="grid sm:grid-cols-3 gap-5">
                  {/* Service */}
                  <div>
                    <label className="block text-sm font-semibold text-blue-900 mb-1.5">Service Type *</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border-2 transition-colors outline-none text-sm ${
                        errors.service ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-teal-400 bg-gray-50 focus:bg-white"
                      }`}
                    >
                      <option value="">Select service</option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                    </select>
                    {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service}</p>}
                  </div>

                  {/* Urgency */}
                  <div>
                    <label className="block text-sm font-semibold text-blue-900 mb-1.5">Urgency Level</label>
                    <select
                      name="urgency"
                      value={form.urgency}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-400 bg-gray-50 focus:bg-white transition-colors outline-none text-sm"
                    >
                      <option value="normal">Normal</option>
                      <option value="urgent">Urgent (Today)</option>
                      <option value="emergency">Emergency (ASAP)</option>
                    </select>
                  </div>

                  {/* Preferred Contact */}
                  <div>
                    <label className="block text-sm font-semibold text-blue-900 mb-1.5">Preferred Contact</label>
                    <select
                      name="contactMethod"
                      value={form.contactMethod}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-400 bg-gray-50 focus:bg-white transition-colors outline-none text-sm"
                    >
                      <option value="whatsapp">WhatsApp</option>
                      <option value="call">Phone Call</option>
                      <option value="email">Email</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-blue-900 mb-1.5">Describe Your Issue *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Please describe your plumbing issue or the service you need..."
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-colors outline-none text-sm resize-none ${
                      errors.message ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-teal-400 bg-gray-50 focus:bg-white"
                    }`}
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full flex items-center justify-center gap-3 bg-blue-900 hover:bg-blue-800 disabled:bg-blue-400 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-blue-900/25"
                >
                  {sending ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                  {sending ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
