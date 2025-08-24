import Link from 'next/link';

export default function VendorHome() {
  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded shadow text-center">
      <h1 className="text-3xl font-bold mb-6">Vendor Portal</h1>
      <div className="space-y-4">
        <Link href="/vendor/register">
          <button className="w-full bg-green-600 text-white py-2 rounded">Register as Vendor</button>
        </Link>
        <Link href="/vendor/login">
          <button className="w-full bg-blue-600 text-white py-2 rounded">Vendor Login</button>
        </Link>
      </div>
    </div>
  );
}
