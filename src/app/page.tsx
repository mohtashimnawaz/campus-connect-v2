import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-blue-700 mb-6">
            Campus Connect
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Connecting Indian students with part-time jobs in their local community
          </p>
          <p className="text-lg text-gray-500 mb-12">
            Earn money while studying • Traditional payments • Future crypto upgrade available
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold mb-4 text-blue-600">For Students</h3>
              <p className="text-gray-600 mb-6">
                Find flexible part-time jobs around your campus. Work with local vendors and earn money instantly.
              </p>
              <Link href="/auth">
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
                  Get Started as Student
                </button>
              </Link>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold mb-4 text-green-600">For Vendors</h3>
              <p className="text-gray-600 mb-6">
                Post jobs for reliable student workers. Pay in familiar INR and access motivated local talent.
              </p>
              <Link href="/vendor">
                <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700">
                  Post Jobs as Vendor
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
