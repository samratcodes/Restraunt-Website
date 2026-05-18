export default function Footer() {
  return (
    <footer className="mt-24 bg-[#1a1208] text-amber-50">
      <div className="container mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <span className="grid place-items-center w-10 h-10 rounded-2xl bg-gradient-to-br from-brand to-gold text-white shadow">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <path d="M3 11h18l-1.5 9h-15z" />
                <path d="M7 11V6a5 5 0 0 1 10 0v5" />
              </svg>
            </span>
            <span className="font-display text-2xl font-bold">
              Bites<span className="text-brand">.</span>
            </span>
          </div>
          <p className="text-amber-100/70 max-w-md">
            Honest food, lovingly made. We source the freshest ingredients and
            craft each dish with care — from our kitchen to your table.
          </p>
        </div>

        <div>
          <h4 className="text-amber-50 font-semibold mb-4">Visit</h4>
          <ul className="space-y-2 text-amber-100/70 text-sm">
            <li>123 Saffron Street</li>
            <li>Downtown · Open 11am - 11pm</li>
            <li>hello@bites.eat</li>
            <li>+1 (555) 123-4567</li>
          </ul>
        </div>

        <div>
          <h4 className="text-amber-50 font-semibold mb-4">Follow</h4>
          <ul className="space-y-2 text-amber-100/70 text-sm">
            <li><a href="#" className="hover:text-brand transition">Instagram</a></li>
            <li><a href="#" className="hover:text-brand transition">Facebook</a></li>
            <li><a href="#" className="hover:text-brand transition">TikTok</a></li>
            <li><a href="#" className="hover:text-brand transition">Newsletter</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-amber-50/10">
        <div className="container mx-auto px-4 py-5 text-xs text-amber-100/50 flex flex-col md:flex-row gap-2 justify-between">
          <span>© {new Date().getFullYear()} Bites Restaurant. All rights reserved.</span>
          <span>Images courtesy of Pexels.</span>
        </div>
      </div>
    </footer>
  );
}
