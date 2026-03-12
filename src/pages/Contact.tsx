import React, { useState, useRef } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { contactInfo } from "../data/content";
import { SectionHeading } from "../components/ui/SectionHeading";
import { AnimatedSection } from "../components/ui/AnimatedSection";
import { Button } from "../components/ui/Button";
import { Input, TextArea, Select } from "../components/ui/Input";
import type { ContactFormData } from "../types";

import emailjs from "@emailjs/browser";
import { emailjsConfig } from "@/data/emailconfig";

const serviceOptions = [
  { value: "", label: "Select a service" },
  { value: "brand-strategy", label: "Brand Strategy" },
  { value: "web-development", label: "Web Development" },
  { value: "ui-ux-design", label: "UI/UX Design" },
  { value: "digital-marketing", label: "Digital Marketing" },
  { value: "mobile-apps", label: "Mobile Applications" },
  { value: "consulting", label: "Digital Consulting" },
];

const budgetOptions = [
  { value: "", label: "Select budget range" },
  { value: "5k-10k", label: "$5,000 - $10,000" },
  { value: "10k-25k", label: "$10,000 - $25,000" },
  { value: "25k-50k", label: "$25,000 - $50,000" },
  { value: "50k-100k", label: "$50,000 - $100,000" },
  { value: "100k+", label: "$100,000+" },
];

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const lastSentAtRef = useRef<number>(0);

  const validateForm = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;
    if (status === "loading") return;

    const now = Date.now();
    if (now - lastSentAtRef.current < 4000) return;
    lastSentAtRef.current = now;

    setStatus("loading");

    try {
      const templateParams = {
        name: formData.name,
        time: new Date().toLocaleString(),
        message: `
Email: ${formData.email}

Phone: ${formData.phone || "Not provided"}
Company: ${formData.company || "Not provided"}
Service: ${formData.service || "Not selected"}
Budget: ${formData.budget || "Not selected"}

Message:
${formData.message}
        `,
        from_name: formData.name,
        from_email: formData.email,
        reply_to: formData.email,
        to_email: "dhruvintejani21@gmail.com",
      };

      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        templateParams,
        emailjsConfig.publicKey,
      );

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        service: "",
        budget: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedSection animation="fade-up">
              <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-blue-300 text-sm font-medium mb-6">
                Contact Us
              </span>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Let's start a{" "}
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  conversation
                </span>
              </h1>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <p className="text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
                Have a project in mind? We'd love to hear from you. Send us a
                message and we'll get back to you within 24 hours.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <AnimatedSection animation="slide-left">
                <div className="bg-white rounded-3xl p-8 lg:p-10 border border-slate-100 card-shadow">
                  {status === "success" ? (
                    <div className="text-center py-12">
                      <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
                        <CheckCircle className="w-10 h-10 text-green-600" />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-3">
                        Message Sent Successfully!
                      </h3>
                      <p className="text-slate-600 mb-6">
                        Thank you for reaching out. We'll get back to you within
                        24 hours.
                      </p>
                      <Button
                        onClick={() => {
                          setStatus("idle");
                          setFormData({
                            name: "",
                            email: "",
                            company: "",
                            phone: "",
                            service: "",
                            budget: "",
                            message: "",
                          });
                        }}
                        variant="outline"
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <>
                      <h2 className="text-2xl font-bold text-slate-900 mb-2">
                        Send us a message
                      </h2>
                      <p className="text-slate-600 mb-8">
                        Fill out the form below and we'll get back to you
                        shortly.
                      </p>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <Input
                            label="Full Name"
                            name="name"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                            error={errors.name}
                            required
                          />
                          <Input
                            label="Email Address"
                            name="email"
                            type="email"
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            error={errors.email}
                            required
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <Input
                            label="Company"
                            name="company"
                            placeholder="Your Company"
                            value={formData.company}
                            onChange={handleChange}
                          />
                          <Input
                            label="Phone Number"
                            name="phone"
                            type="tel"
                            placeholder="+1 (555) 000-0000"
                            value={formData.phone}
                            onChange={handleChange}
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <Select
                            label="Service Interested In"
                            name="service"
                            options={serviceOptions}
                            value={formData.service}
                            onChange={handleChange}
                          />
                          <Select
                            label="Budget Range"
                            name="budget"
                            options={budgetOptions}
                            value={formData.budget}
                            onChange={handleChange}
                          />
                        </div>

                        <TextArea
                          label="Project Details"
                          name="message"
                          placeholder="Tell us about your project, goals, and timeline..."
                          value={formData.message}
                          onChange={handleChange}
                          error={errors.message}
                          rows={6}
                          required
                        />

                        <Button
                          type="submit"
                          variant="primary"
                          size="lg"
                          className="w-full"
                          isLoading={status === "loading"}
                        >
                          <Send className="w-5 h-5" />
                          Send Message
                        </Button>
                      </form>
                    </>
                  )}
                </div>
              </AnimatedSection>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2">
              <AnimatedSection animation="slide-right">
                <div className="space-y-8">
                  {/* Contact Details */}
                  <div className="bg-slate-50 rounded-2xl p-6 lg:p-8">
                    <h3 className="text-xl font-bold text-slate-900 mb-6">
                      Contact Information
                    </h3>
                    <div className="space-y-6">
                      <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                          <MapPin className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900 mb-1">
                            Address
                          </h4>
                          <p className="text-slate-600 whitespace-pre-line">
                            {contactInfo.address}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                          <Phone className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900 mb-1">
                            Phone
                          </h4>
                          <a
                            href={`tel:${contactInfo.phone}`}
                            className="text-slate-600 hover:text-blue-600 transition-colors"
                          >
                            {contactInfo.phone}
                          </a>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                          <Mail className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900 mb-1">
                            Email
                          </h4>
                          <a
                            href={`mailto:${contactInfo.email}`}
                            className="text-slate-600 hover:text-blue-600 transition-colors"
                          >
                            {contactInfo.email}
                          </a>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                          <Clock className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900 mb-1">
                            Business Hours
                          </h4>
                          <p className="text-slate-600">
                            {contactInfo.hours.weekdays}
                          </p>
                          <p className="text-slate-500 text-sm">
                            {contactInfo.hours.weekend}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Map Placeholder */}
                  <div className="bg-slate-200 rounded-2xl h-64 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                      <div className="text-center">
                        <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                        <p className="text-slate-600 font-medium">
                          surat, India
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quick Links */}
                  <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 lg:p-8 text-white">
                    <h3 className="text-xl font-bold mb-4">Prefer to talk?</h3>
                    <p className="text-blue-100 mb-6">
                      Schedule a free 30-minute consultation call with our team.
                    </p>
                    <Button
                      href="tel:+15551234567"
                      variant="secondary"
                      className="w-full bg-white text-blue-700 hover:bg-blue-50"
                    >
                      <Phone className="w-5 h-5" />
                      Schedule a Call
                    </Button>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ or Additional CTA */}
      <section className="py-24 lg:py-32 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading
            label="FAQ"
            title="Common *questions* answered"
            description="Find quick answers to frequently asked questions about our services."
          />

          <div className="max-w-3xl mx-auto">
            <AnimatedSection animation="fade-up">
              <div className="space-y-4">
                {[
                  {
                    q: "How long does a typical project take?",
                    a: "Project timelines vary based on scope and complexity. A simple website might take 4-6 weeks, while larger applications can take 3-6 months.",
                  },
                  {
                    q: "What is your pricing structure?",
                    a: "We offer project-based pricing tailored to your specific needs. After our initial consultation, we'll provide a detailed proposal with transparent pricing.",
                  },
                  {
                    q: "Do you offer ongoing support?",
                    a: "Yes! We offer various maintenance and support packages to keep your digital products running smoothly after launch.",
                  },
                  {
                    q: "Can you work with existing designs or code?",
                    a: "Absolutely. We can work with your existing assets, improve upon them, or start from scratch—whatever best serves your goals.",
                  },
                ].map((faq, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-6 border border-slate-100 card-shadow"
                  >
                    <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-start gap-3">
                      <ArrowRight className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                      {faq.q}
                    </h3>
                    <p className="text-slate-600 ml-8">{faq.a}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
};
