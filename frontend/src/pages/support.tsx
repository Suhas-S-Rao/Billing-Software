import { useState } from "react";
import TextAreaInput from "../components/inputs/textAreaInput";
import TextInput from "../components/inputs/textInput";
import SectionHeader from "../components/sectionHeader";
import { classes } from "../constants";
import { faqs, helpGuides } from "../constants";
import type { HelpGuides } from "../types";

const softwareDetails: Record<string, string> = {
    "Application": "Deyaka",
    "Version": "1.0.0",
    "Last Updated": "March 2026",
    "Operating System": "Windows",
    "System Version": "Windows 11",
    "Architecture": "64-bit",
    "Device": "Desktop",
    "Language": "English",
    "Developer": "Suhas S Rao"
};

const Support = () => {
    const [open, setOpen] = useState<number | null>(null);
    const [selectedGuide, setSelectedGuide] = useState<HelpGuides | null>(helpGuides[0]);
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const handleChange = (name: string, value: string) => {
        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        setForm({
            name: "",
            email: "",
            subject: "",
            message: ""
        });
    };

    return (
        <div className="grid grid-cols-2 gap-6">

            {/* Help Guides */}
            <div className="bg-white border rounded-lg">
                <SectionHeader header="Help Guides" />

                <div className="grid grid-cols-1 gap-4 p-6">
                    {helpGuides.map(guide => {
                        const isActive = selectedGuide?.id === guide.id;
                        return (
                            <div
                                key={guide.id}
                                onClick={() => setSelectedGuide(isActive ? null : guide)}
                                className={`border rounded-lg p-4 cursor-pointer transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-md ${isActive ? "border-emerald-400 bg-emerald-50 shadow-sm" : "hover:bg-gray-50"}`}
                            >
                                <div className="flex items-center justify-between">
                                    <h3 className="font-semibold text-black">{guide.title}</h3>
                                    <i className={`ri-arrow-down-s-line text-lg transition-transform duration-300 ${isActive ? "rotate-180" : ""}`}></i>
                                </div>
                                <p className="text-sm text-gray-600 mt-1">{guide.description}</p>
                                <div
                                    className={`grid transition-all duration-500 ease-in-out ${isActive ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"}`}>
                                    <div className="overflow-hidden">
                                        <div className="pt-4 border-t space-y-3">
                                            {guide.steps.map((step, i) => (
                                                <div
                                                    key={i}
                                                    className="flex gap-3 p-3 rounded-md bg-white border shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.02]"
                                                    style={{
                                                        animationDelay: `${i * 60}ms`
                                                    }}
                                                >
                                                    <div className="flex items-center justify-center w-7 h-7 rounded-full bg-emerald-500 text-white text-xs font-semibold shrink-0">{i + 1}</div>
                                                    <div>
                                                        <h4 className="text-sm font-medium text-gray-800">{step.title}</h4>
                                                        <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* FAQ */}
            <div className="bg-white border rounded-lg">
                <SectionHeader header="Frequently Asked Questions" />

                <div className="space-y-2 p-6">
                    {faqs.map((faq, i) => {
                        const isOpen = open === i;

                        return (
                            <div key={i} className="border rounded-md overflow-hidden">

                                <button
                                    onClick={() => setOpen(isOpen ? null : i)}
                                    className={`w-full flex justify-between items-center p-3 text-left cursor-pointer ${isOpen ? "bg-emerald-200" : "bg-emerald-50"
                                        }`}
                                >
                                    <span className="font-medium">{faq.question}</span>

                                    <i
                                        className={`ri-arrow-down-s-line transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                                            }`}
                                    ></i>
                                </button>

                                <div
                                    className={`overflow-hidden text-sm text-gray-600 transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 opacity-100 p-4" : "max-h-0 opacity-0"
                                        }`}
                                >
                                    {faq.answer}
                                </div>

                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Contact Support */}
            <div className="bg-white border rounded-lg">
                <SectionHeader header="Contact Support" />

                <form onSubmit={handleSubmit} className="grid gap-4 p-6">

                    <TextInput
                        type="text"
                        label="Name"
                        required
                        placeholder="Enter your name here"
                        value={form.name}
                        onChange={(value) => handleChange("name", value)}
                    />

                    <TextInput
                        type="email"
                        label="Email"
                        required
                        placeholder="Enter your email here"
                        value={form.email}
                        onChange={(value) => handleChange("email", value)}
                    />

                    <TextInput
                        type="text"
                        label="Subject"
                        required
                        placeholder="Enter the subject here"
                        value={form.subject}
                        onChange={(value) => handleChange("subject", value)}
                    />

                    <TextAreaInput
                        label="Message"
                        required
                        placeholder="Enter the message here"
                        value={form.message}
                        onChange={(value) => handleChange("message", value)}
                    />

                    <div>
                        <button
                            type="submit"
                            className={classes.primaryButton}
                        >
                            Send Message
                        </button>
                    </div>

                </form>
            </div>

            {/* Software Details */}
            <div className="bg-white border rounded-lg">
                <SectionHeader header="Software Details" />

                <div className="grid gap-3 text-sm text-gray-600 p-6">
                    {Object.entries(softwareDetails).map(([key, value]) => (
                        <div key={key}>
                            <span className="font-medium text-gray-800">{key}:</span> {value}
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default Support;