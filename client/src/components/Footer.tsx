export default function Footer() {
  return (
    <footer className="border-t border-neutral-800/50 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full border-2 border-amber-500 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-amber-500" />
            </div>
            <span className="font-display text-sm text-neutral-400">
              Lens<span className="text-amber-500">Studios</span>
            </span>
          </div>

          <p className="text-neutral-600 text-sm">
            &copy; {new Date().getFullYear()} Lens Studios. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a href="#" className="text-neutral-600 hover:text-amber-500 text-sm transition-colors">
              Privacy
            </a>
            <a href="#" className="text-neutral-600 hover:text-amber-500 text-sm transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
