import React, { useEffect, useState } from 'react';
import Job from './Job';
import customFetch from '../utils/customFetch';

const JobsContainer = () => {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchJobs = async () => {
    setIsLoading(true);
    try {
      // Assuming GET /jobs returns { jobs: [], totalJobs: 0, numOfPages: 0 }
      // The backend route is /api/v1/job/get-job
      const { data } = await customFetch.get('/job/get-job');
      setJobs(data.jobs);
    } catch (error) {
      console.log(error);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  if (isLoading) {
    return (
      <div className='loading center'></div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className='wrapper'>
        <h2>No jobs to display...</h2>
      </div>
    );
  }

  return (
    <div className='jobs-container'>
      <h5>
        {jobs.length} job{jobs.length > 1 && 's'} found
      </h5>
      <div className='jobs'>
        {jobs.map((job) => {
          return <Job key={job._id} {...job} />;
        })}
      </div>
    </div>
  );
};

export default JobsContainer;
