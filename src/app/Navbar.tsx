import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="w-full bg-gray-100 py-4 px-6 flex justify-between items-center shadow">
      <div className="font-bold text-xl text-blue-700">Campus Connect</div>
      <div className="space-x-4">
        <Link href="/auth">
          <span className="hover:underline cursor-pointer">Student</span>
        </Link>
        <Link href="/vendor">
          <span className="hover:underline cursor-pointer">Vendor</span>
        </Link>
        <Link href="/job-list">
          <span className="hover:underline cursor-pointer">Jobs</span>
        </Link>
      </div>
    </nav>
  );
}
