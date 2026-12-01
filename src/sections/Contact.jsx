
import emailjs from "@emailjs/browser";import { useState } from "react";
import Icon from "../components/Icon";
import SectionHeading from "../components/SectionHeading";

const contactLinks = [
  {
    label: "Email",
    icon: "mail",
    text: "sanika26m@gmail.com",
    href: "mailto:sanika26m@gmail.com",
  },
  {
    label: "LinkedIn",
    icon: "linkedin",
    text: "linkedin.com/in/sanika-meshram-7515b2267",
    href: "https://www.linkedin.com/in/sanika-meshram-7515b2267",
  },
  {
    label: "GitHub",
    icon: "github",
    text: "github.com/Sanika-Meshram",
    href: "https://github.com/Sanika-Meshram",
  },
];

const inputClass =
  "w-full rounded-xl border border-line bg-mist/60 px-4 py-3 text-ink outline-none transition placeholder:text-muted/70 focus:border-iris focus:bg-white focus:ring-4 focus:ring-iris/15";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  setIsSending(true);
  setStatus("");

  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    setStatus("Message sent successfully!");
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  } catch (error) {
    console.error("Email sending failed:", error);
    setStatus("Unable to send your message. Please try again.");
  } finally {
    setIsSending(false);
  }
};
  return (
    <section id="contact" className="section on-dark bg-ink">
      <div className="section-container">
        <SectionHeading title="Let's connect" dark>
          Have a question, opportunity, or collaboration in mind? Feel free to
          get in touch.
        </SectionHeading>

        <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
          {/* Contact information */}
          <div className="min-w-0 lg:col-span-2">

            <ul className="flex flex-col gap-3">
              {contactLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors duration-200 hover:border-gold/50 hover:bg-white/10"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-gold">
                      <Icon name={item.icon} className="size-5" />
                    </span>

                    <span className="min-w-0">
                      <span className="block text-xs text-white/60">
                        {item.label}
                      </span>
                      <span className="block truncate text-sm font-medium text-white">
                        {item.text}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact form */}
          <div className="min-w-0 rounded-3xl bg-white p-6 md:p-9 lg:col-span-3">
            <h3 className="mb-6 text-2xl font-bold">Send me a message</h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-semibold text-ink-2">
                    Your name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-ink-2">
                    Your email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-ink-2">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold text-ink-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  rows="5"
                  required
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-iris px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-iris-deep"
              >
                <Icon name="send" className="size-5" />
                 {isSending ? "Sending..." : "Send message"}
              </button>
              {status && (
              <p className="text-sm font-medium text-iris" role="status">
                {status}
              </p>
            )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
