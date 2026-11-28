import {
  FaArrowRight,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";
import ContactForm from "../components/contact/ContactForm";

const socialLinks = [
  {
    name: "LinkedIn Profile",
    subtitle: "Connect for full-stack roles & collaborations",
    href: "https://linkedin.com",
    Icon: FaLinkedin,
  },
  {
    name: "GitHub Profile",
    subtitle: "Explore my frontend & backend repositories",
    href: "https://github.com",
    Icon: FaGithub,
  },
  {
    name: "Instagram Profile",
    subtitle: "Follow updates and developer journey",
    href: "https://instagram.com",
    Icon: FaInstagram,
  },
  {
    name: "Facebook Profile",
    subtitle: "Connect directly on social",
    href: "https://facebook.com",
    Icon: FaFacebook,
  },
];

const Contact = () => {
  return (
    <section
      id="contact"
      className="border-t border-white/10 bg-[#0d1322]/70 px-6 py-24 text-slate-100"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="mx-auto flex max-w-2xl flex-col gap-3 text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Let&apos;s Work Together
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Get In <span className="text-cyan-400">Touch</span>
          </h2>
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            Available for full-stack freelance projects and developer roles.
            Send a message or connect via any platform below.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
          <ContactForm />

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold text-amber-300 sm:text-2xl">
              Connect with me
            </h3>
            {socialLinks.map(({ name, subtitle, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#111827]/90 p-4 transition duration-200 hover:border-cyan-400/50 hover:bg-[#151e31]"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#090d16] text-cyan-400 transition group-hover:border-cyan-400/40">
                    <Icon className="text-xl" />
                  </span>
                  <div>
                    <p className="font-semibold text-white transition group-hover:text-cyan-300">
                      {name}
                    </p>
                    <p className="text-xs text-slate-400 sm:text-sm">
                      {subtitle}
                    </p>
                  </div>
                </div>
                <FaArrowRight className="text-xs text-slate-500 transition group-hover:translate-x-1 group-hover:text-cyan-400" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
