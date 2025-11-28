import React, { useState } from 'react';
import { FormRow } from '../../components';
import { toast } from 'react-toastify';
import customFetch from '../../utils/customFetch';
import { useNavigate } from 'react-router-dom';

const AddJob = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    
    try {
      await customFetch.post('/job/create-job', data);
      toast.success('Job Created Successfully');
      navigate('/all-jobs');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Something went wrong');
    }
    setIsLoading(false);
  };

  return (
    <section className='job-form'>
      <form className='form' onSubmit={handleSubmit}>
        <h4 className='form-title'>add job</h4>
        <div className='form-center'>
          <FormRow type='text' name='position' />
          <FormRow type='text' name='company' />
          <FormRow
            type='text'
            labelText='job location'
            name='workLocation'
            defaultValue='Mumbai'
          />
          <div className='form-row'>
            <label htmlFor='status' className='form-label'>
              status
            </label>
            <select
              name='status'
              id='status'
              className='form-select'
              defaultValue='pending'
            >
              <option value='pending'>pending</option>
              <option value='interview'>interview</option>
              <option value='declined'>declined</option>
            </select>
          </div>
          <div className='form-row'>
            <label htmlFor='workType' className='form-label'>
              job type
            </label>
            <select
              name='workType'
              id='workType'
              className='form-select'
              defaultValue='full-time'
            >
              <option value='full-time'>full-time</option>
              <option value='part-time'>part-time</option>
              <option value='internship'>internship</option>
              <option value='contract'>contract</option>
            </select>
          </div>
          <div className='btn-container'>
            <button
              type='button'
              className='btn btn-block clear-btn'
              onClick={() => console.log('clear values')}
            >
              clear
            </button>
            <button
              type='submit'
              className='btn btn-block submit-btn'
              disabled={isLoading}
            >
              {isLoading ? 'submitting...' : 'submit'}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
};

export default AddJob;
