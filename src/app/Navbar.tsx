import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-slate-900/90 backdrop-blur-md py-4 px-6 flex justify-between items-center z-50 border-b border-purple-500/20">
      <div className="font-bold text-xl gradient-text">Campus Connect</div>
      <div className="space-x-6">
        <Link href="/auth">
          <span className="text-gray-300 hover:text-purple-400 transition-colors duration-300 cursor-pointer font-medium">Student</span>
        </Link>
        <Link href="/vendor">
          <span className="text-gray-300 hover:text-emerald-400 transition-colors duration-300 cursor-pointer font-medium">Vendor</span>
        </Link>
        <Link href="/job-list">
          <span className="text-gray-300 hover:text-purple-400 transition-colors duration-300 cursor-pointer font-medium">Jobs</span>
        </Link>
      </div>
    </nav>
  );
}
