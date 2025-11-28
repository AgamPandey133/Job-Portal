import React, { useEffect, useState } from 'react';
import customFetch from '../../utils/customFetch';
import { StatsContainer } from '../../components';

const Stats = () => {
  const [stats, setStats] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  const fetchStats = async () => {
    try {
      // Mocking stats for now as backend might not have this endpoint ready or documented
      // Ideally: const { data } = await customFetch.get('/job/stats');
      // setStats(data.defaultStats);
      
      // Fetching all jobs to calculate stats manually for now
      const { data } = await customFetch.get('/job/get-job');
      const jobs = data.jobs;
      const newStats = {
        pending: jobs.filter(job => job.status === 'pending').length,
        interview: jobs.filter(job => job.status === 'interview').length,
        declined: jobs.filter(job => job.status === 'reject').length, // Backend uses 'reject'
      };
      setStats(newStats);
      
    } catch (error) {
      console.log(error);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (isLoading) {
    return <div className='loading center'></div>;
  }

  return (
    <>
      <StatsContainer stats={stats} />
    </>
  );
};

export default Stats;
