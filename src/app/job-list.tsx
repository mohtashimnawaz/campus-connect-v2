import React, { useState, useEffect } from 'react';

export default function JobList() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [appliedJobId, setAppliedJobId] = useState<number | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await fetch('/api/jobs');
      const data = await response.json();
      setJobs(data.jobs || []);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  };

  const handleApply = (jobId: number) => {
    setAppliedJobId(jobId);
    setMessage('Application submitted! (Mock)');
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-6">Available Jobs</h2>
      <div className="space-y-6">
        {jobs.map(job => (
          <div key={job.id} className="border p-4 rounded">
            <h3 className="text-xl font-semibold">{job.title}</h3>
            <p className="mt-2">{job.description}</p>
            <p className="mt-2 font-bold">Pay: ₹{job.pay}</p>
            <p className="mt-1 text-gray-600">Vendor: {job.vendor}</p>
            <button
              className="mt-4 bg-blue-600 text-white py-2 px-4 rounded"
              onClick={() => handleApply(job.id)}
              disabled={appliedJobId === job.id}
            >
              {appliedJobId === job.id ? 'Applied' : 'Apply'}
            </button>
          </div>
        ))}
      </div>
      {message && <p className="mt-6 text-green-600">{message}</p>}
    </div>
  );
}
