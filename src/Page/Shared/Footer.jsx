const footer = {
  appName: "Task Manager",
  description: "Organize your tasks, boost productivity, and stay on track.",
  email: "support@taskmanager.com",
  copyrightText: "© 2026 Task Manager. All rights reserved.",
};

const socialLinks = [
  {
    label: "GitHub",
    url: "#",
    color: "hover:text-white",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2.2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.2-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1.9 1.9 2.5 2.4.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.4 1.2-3.3-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 016 0C15.7 4.9 16.7 5.2 16.7 5.2c.6 1.6.2 2.8.1 3.1.7.9 1.2 2 1.2 3.3 0 4.5-2.7 5.5-5.3 5.8.4.3.7.9.7 1.8v2.7c0 .3.2.7.8.6A10.5 10.5 0 0023.5 12C23.5 5.7 18.3.5 12 .5z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    url: "#",
    color: "hover:text-blue-400",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M4.98 3.5C4.98 4.88 3.86 6 2.48 6S0 4.88 0 3.5 1.12 1 2.48 1 4.98 2.12 4.98 3.5zM0 8h4.96v16H0V8zm7.5 0H12v2.2h.07c.63-1.2 2.18-2.5 4.49-2.5 4.8 0 5.68 3.16 5.68 7.26V24H17.3v-7.9c0-1.88-.03-4.3-2.62-4.3-2.62 0-3.02 2.04-3.02 4.15V24H7.5V8z" />
      </svg>
    ),
  },
  {
    label: "Twitter",
    url: "#",
    color: "hover:text-sky-400",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 4.56c-.88.39-1.83.65-2.83.77 1.02-.61 1.8-1.58 2.17-2.73-.95.56-2 .97-3.12 1.19-.9-.96-2.18-1.56-3.59-1.56-3.18 0-5.52 2.97-4.8 6.05-4.09-.2-7.72-2.16-10.15-5.14-1.29 2.21-.67 5.11 1.52 6.57-.8-.03-1.56-.24-2.23-.62-.05 2.28 1.58 4.41 3.95 4.89-.69.19-1.45.23-2.22.08.63 1.96 2.44 3.38 4.6 3.42C4.78 19.41 2.18 20.16 0 19.77c2.18 1.4 4.76 2.21 7.55 2.21 9.14 0 14.31-7.72 13.99-14.64.96-.69 1.8-1.56 2.46-2.54z" />
      </svg>
    ),
  },
];

function Footer() {
  return (
    <footer className="bg-indigo-900 text-white py-10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">

        {/* App Info */}
        <div>
          <h4 className="text-lg font-semibold mb-2">{footer.appName}</h4>
          <p className="text-sm">{footer.description}</p>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold mb-2">Contact</h4>
          <p className="text-sm">Email: {footer.email}</p>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-xl font-semibold text-indigo-300 mb-3">
            Connect
          </h4>

          <div className="flex gap-4">
            {socialLinks.map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className={`w-12 h-12 bg-slate-800/50 ${link.color} rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg`}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-8 text-center text-sm text-gray-300">
        {footer.copyrightText}
      </div>
    </footer>
  );
}

export default Footer;