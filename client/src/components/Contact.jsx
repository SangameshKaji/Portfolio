import { useState, useRef } from "react";

function Contact() {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(formRef.current);

    try {
      const response = await fetch("https://formspree.io/f/mzdaqabo", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setIsSuccess(true);
        formRef.current.reset();
      }
    } catch (error) {
      console.error("Form submission error:", error);
    }

    setIsSubmitting(false);
  };

  return (
    <section
      id="contact"
      className="bg-[#0E0E0E] text-white px-24 py-32"
    >
      <div className="grid grid-cols-2 gap-20">

        {/* Left Content */}
        <div>
          <p className="text-gold tracking-[3px] text-xs uppercase mb-6">
            Get In Touch
          </p>

          <h2 className="text-6xl leading-tight mb-8">
            Let’s Build{" "}
            <span className="text-gold italic">
              Something
            </span>{" "}
            Together
          </h2>

          <p className="text-gray-400 leading-relaxed mb-10">
            Have a project in mind? I’m open to freelance
            opportunities, collaborations, and full-time
            positions. Let’s create something remarkable.
          </p>

          <div className="space-y-4 text-gray-400">
            <p>📧 sangameshkaji10@gmail.com</p>
            <p>📞 +91 8970561134</p>
            <p>🔗 linkedin.com/in/sangameshkaji</p>
            <p>💻 github.com/sangameshkaji</p>
            <p>🧩 leetcode.com/u/SangameshKaji/</p>
          </div>
        </div>

        {/* Right Form */}
        <div>
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-8"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full bg-transparent border-b border-gray-600 focus:border-gold outline-none py-3"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              className="w-full bg-transparent border-b border-gray-600 focus:border-gold outline-none py-3"
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className="w-full bg-transparent border-b border-gray-600 focus:border-gold outline-none py-3"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="4"
              required
              className="w-full bg-transparent border-b border-gray-600 focus:border-gold outline-none py-3"
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 border border-gold text-gold px-8 py-3 hover:bg-gold hover:text-black transition"
            >
              {isSubmitting ? "Sending..." : "SEND MESSAGE →"}
            </button>

            {isSuccess && (
              <p className="text-green-400 mt-4">
                ✅ Your message has been sent successfully.
              </p>
            )}
          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;