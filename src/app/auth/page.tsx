import Link from 'next/link';

export default function AuthHome() {
  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded shadow text-center">
      <h1 className="text-3xl font-bold mb-6">Welcome to Campus Connect</h1>
      <div className="space-y-4">
        <Link href="/auth/register">
          <button className="w-full bg-green-600 text-white py-2 rounded">Register as Student</button>
        </Link>
        <Link href="/auth/login">
          <button className="w-full bg-blue-600 text-white py-2 rounded">Student Login</button>
        </Link>
      </div>
    </div>
  );
}
