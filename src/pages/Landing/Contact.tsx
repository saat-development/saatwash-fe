import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useLocation } from "react-router-dom";
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    Send,
    Share2,
    Globe2,
    Settings,
} from "lucide-react";

const contactInfo = [
    {
        icon: Phone,
        title: "Phone",
        value: "+855 962 343 888",
        description: "Available 9 hours a day",
    },
    {
        icon: Mail,
        title: "Email",
        value: "support@saatwash.com",
        description: "Response within 4 hours",
    },
    {
        icon: MapPin,
        title: "Head Office Address",
        value: "Kork Klang, Sen Sok",
        description: "Phnom Penh, Cambodia",
    }
];

const serviceHours = [
    {
        day: "Monday - Friday",
        time: "8:00 AM - 5:00 PM",
    },
    {
        day: "Saturday",
        time: "8:00 AM - 5:00 PM",
    },
];

export default function Contact() {
    const location = useLocation();
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("Technical Support");
    const [message, setMessage] = useState("");
    const [statusMessage, setStatusMessage] = useState("");

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const nextSubject = params.get("subject");
        const nextMessage = params.get("message");

        setSubject(nextSubject ?? "Technical Support");
        setMessage(nextMessage ?? "");
    }, [location.search]);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const subjectEncoded = encodeURIComponent(subject);
        const bodyEncoded = encodeURIComponent(
            `Name: ${fullName}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        );
        const mailtoUrl = `mailto:support@saatwash.com?subject=${subjectEncoded}&body=${bodyEncoded}`;

        setStatusMessage("Opening your email client so you can send this message.");
        window.location.href = mailtoUrl;
    };

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setStatusMessage("Page link copied to clipboard.");
        } catch {
            setStatusMessage("Unable to copy the page link. Please try again.");
        }
    };

    const handleGoHome = () => {
        window.location.href = "/";
    };

    const handleEmailSupport = () => {
        window.location.href = "mailto:support@saatwash.com?subject=Support%20Request";
    };

    return (
        <div className="bg-slate-50 text-slate-900">
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-14">
                        <p className="text-sm uppercase tracking-[0.35em] text-blue-600 font-semibold">
                            Contact With Precision
                        </p>

                        <h1 className="mt-3 text-5xl md:text-6xl font-bold text-gray-900">
                            Get in Touch
                        </h1>

                        <p className="mt-2 max-w-5xl mx-auto text-lg sm:text-xl lg:text-2xl text-gray-600 leading-8 lg:leading-10">
                            Have a question or need assistance? Our team is here to help with product inquiries,
                            technical support, and general questions. Contact us today, and we'll respond as quickly as possible.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">

                        <div className="space-y-5">
                            {contactInfo.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div key={item.title} className="bg-white rounded-xl border p-6">
                                        <div className="flex gap-4">
                                            <div className="h-11 w-11 rounded-full bg-blue-100 flex items-center justify-center">
                                                <Icon className="w-5 h-5 text-blue-600" />
                                            </div>

                                            <div>
                                                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                                                <p className="text-gray-700 text-sm mt-1">{item.value}</p>
                                                <p className="text-blue-600 text-xs mt-1">{item.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}

                            <div className="bg-blue-50 rounded-xl border p-6">
                                <div className="flex items-center gap-2 mb-5">
                                    <Clock className="w-5 h-5 text-blue-600" />

                                    <h3 className="font-semibold">
                                        Service Hours
                                    </h3>
                                </div>

                                <div className="space-y-3">
                                    {serviceHours.map((item) => (
                                        <div key={item.day} className="flex justify-between text-sm">
                                            <span className="text-gray-600">
                                                {item.day}
                                            </span>
                                            <span className="font-medium">
                                                {item.time}
                                            </span>
                                        </div>   
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="lg:col-span-2 bg-white rounded-xl border p-8 shadow-sm">
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid md:grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="contact-full-name" className="block mb-2 text-sm font-medium text-slate-700">
                                            Full Name
                                        </label>

                                        <input
                                            id="contact-full-name"
                                            name="fullName"
                                            type="text"
                                            required
                                            value={fullName}
                                            onChange={(event) => setFullName(event.target.value)}
                                            placeholder="John Doe"
                                            className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="contact-email" className="block mb-2 text-sm font-medium text-slate-700">
                                            Email Address
                                        </label>
                                        <input
                                            id="contact-email"
                                            name="email"
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(event) => setEmail(event.target.value)}
                                            placeholder="john@example.com"
                                            className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="contact-subject" className="block mb-2 text-sm font-medium text-slate-700">
                                        Subject
                                    </label>
                                    <select
                                        id="contact-subject"
                                        name="subject"
                                        value={subject}
                                        onChange={(event) => setSubject(event.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                    >
                                         <option value="Technical Support">Technical Support</option>
                                         <option value="Product Inquiry">Product Inquiry</option>
                                         <option value="Order Inquiry">Order Inquiry</option>
                                         <option value="Sales">Sales</option>
                                         <option value="Partnership">Partnership</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="contact-message" className="block mb-2 text-sm font-medium text-slate-700">
                                        Message
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        required
                                        rows={6}
                                        value={message}
                                        onChange={(event) => setMessage(event.target.value)}
                                        placeholder="How can our hygiene specialists assist you today?"
                                        className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none resize-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="mx-auto flex w-full max-w-[320px] items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-700"
                                >
                                    <Send className="h-4 w-4" />
                                    Send Message
                                </button>
                                {statusMessage ? (
                                    <p className="text-center text-sm text-blue-700" aria-live="polite">
                                        {statusMessage}
                                    </p>
                                ) : null}
                            </form>
                        </div>
                    </div>
                </div>
            </section>
            <section className="pb-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-14 items-center">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
                               We're Here to Help
                            </h2>
                            <p className="mt-6 text-lg text-gray-600 leading-8">
                                Whether you have questions about our products, need technical
                                support, or want to learn more about SaatWash, our team is here
                                to assist you. We are committed to providing friendly,
                                reliable, and timely support to ensure you have the best
                                experience with our services.
                             </p>

                            <div className="flex gap-3 mt-8">
                                <button
                                    type="button"
                                    onClick={handleCopyLink}
                                    aria-label="Copy contact page link"
                                    className="w-11 h-11 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition"
                                >
                                    <Share2 size={18} />
                                </button>
                                <button
                                    type="button"
                                    onClick={handleGoHome}
                                    aria-label="Visit homepage"
                                    className="w-11 h-11 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition"
                                >
                                    <Globe2 size={18} />
                                </button>
                                <button
                                    type="button"
                                    onClick={handleEmailSupport}
                                    aria-label="Email support"
                                    className="w-11 h-11 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition"
                                >
                                    <Settings size={18} />
                                </button>
                            </div>

                            
                        </div>

                        <div className="flex justify-center lg:justify-end">
                            <img
                                src="/images/support.png"
                                alt="Support agent wearing a headset"
                                className="rounded-2xl w-full max-w-md h-auto object-cover shadow-lg" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}