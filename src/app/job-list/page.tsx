import Link from 'next/link';
import CustomCursor from '../components/CustomCursor';
import '../styles/animations.css';

export default function JobList() {
  // Mock job data - in real app this would come from API
  const jobs = [
    {
      id: 1,
      title: "Social Media Content Creator",
      company: "TechStart Café",
      location: "Mumbai",
      type: "Part-time",
      salary: "₹15,000/month",
      description: "Create engaging social media content for our café chain",
      skills: ["Content Creation", "Photography", "Social Media"],
    },
    {
      id: 2,
      title: "Food Delivery Partner",
      company: "QuickBites",
      location: "Delhi",
      type: "Flexible",
      salary: "₹400/day",
      description: "Deliver food orders to customers in your area",
      skills: ["Bike License", "Local Knowledge", "Customer Service"],
    },
    {
      id: 3,
      title: "Online Tutor",
      company: "EduConnect",
      location: "Remote",
      type: "Part-time",
      salary: "₹500/hour",
      description: "Teach students online in various subjects",
      skills: ["Teaching", "Communication", "Subject Expertise"],
    },
  ];

  return (
    <>
      <CustomCursor />
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-slate-900 to-black text-white overflow-hidden relative pt-20">
        
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-emerald-900/10"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(139,92,246,0.15),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(16,185,129,0.1),transparent_50%)]"></div>
        </div>
        
        <div className="container mx-auto px-6 py-12 relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6 gradient-text">Available Jobs 💼</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discover part-time opportunities perfect for students. Build your skills, earn crypto, and grow your career.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {jobs.map((job) => (
              <div 
                key={job.id}
                className="bg-gradient-to-br from-slate-900/60 to-gray-900/60 p-8 rounded-3xl backdrop-blur-md border border-purple-500/20 shadow-2xl shadow-purple-500/10 hover:border-emerald-500/30 hover:shadow-emerald-500/20 transition-all duration-500 transform hover:scale-105"
              >
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2 text-white">{job.title}</h3>
                  <p className="text-emerald-400 font-semibold mb-2">{job.company}</p>
                  <div className="flex justify-between items-center text-sm text-gray-400">
                    <span>📍 {job.location}</span>
                    <span className="bg-purple-500/20 px-3 py-1 rounded-full">{job.type}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-gray-300 mb-4">{job.description}</p>
                  <div className="text-2xl font-bold text-emerald-400 mb-4">💰 {job.salary}</div>
                </div>

                <div className="mb-6">
                  <p className="text-sm text-gray-400 mb-2">Required Skills:</p>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-slate-800/50 border border-purple-500/30 rounded-full text-xs text-purple-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="btn-3d w-full bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 text-white py-3 rounded-2xl font-semibold hover:from-emerald-700 hover:via-green-700 hover:to-emerald-800 transition-all duration-500 shadow-xl shadow-emerald-500/20">
                  Apply Now 🚀
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link href="/auth">
              <button className="btn-3d bg-gradient-to-r from-purple-600 via-violet-600 to-purple-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:from-purple-700 hover:via-violet-700 hover:to-purple-800 transition-all duration-500 shadow-2xl shadow-purple-500/20">
                Join Campus Connect 🎓
              </button>
            </Link>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-32 left-20 floating">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 via-violet-600 to-purple-700 rounded-2xl opacity-50 transform rotate-12 shadow-2xl shadow-purple-500/30"></div>
        </div>
        <div className="absolute bottom-20 right-20 floating">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 via-green-600 to-emerald-700 rounded-full opacity-40 shadow-2xl shadow-emerald-500/20"></div>
        </div>
        <div className="absolute top-1/2 right-10 floating" style={{animationDelay: '1s'}}>
          <div className="w-8 h-8 bg-gradient-to-br from-gray-500 to-slate-600 rounded-lg opacity-30 transform -rotate-12 shadow-xl shadow-gray-500/20"></div>
        </div>
      </div>
    </>
  );
}
