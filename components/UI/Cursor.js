// Moved by public/site.js. Grows into an arrow over project images.
export default function Cursor() {
  return (
    <div
      aria-hidden="true"
      className="cursor pointer-events-none fixed left-0 top-0 z-[999] hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-secondary-600 sm:flex"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="scale-50 opacity-0" width="24" height="24" viewBox="0 0 24 24">
        <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 19L19 6m0 0v12.48M19 6H6.52" />
      </svg>
    </div>
  );
}
