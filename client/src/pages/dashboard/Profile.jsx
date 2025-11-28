import React, { useState, useEffect } from 'react';
import { FormRow } from '../../components';
import { toast } from 'react-toastify';
import customFetch from '../../utils/customFetch';

const Profile = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState({
    name: '',
    email: '',
    lastName: '',
    location: '',
  });

  useEffect(() => {
    // Fetch user data if not in local storage or context
    // For now, I'll just use what's in local storage if available, or fetch
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    
    try {
      const res = await customFetch.put('/user/update-user', data);
      toast.success('User Updated Successfully');
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Something went wrong');
    }
    setIsLoading(false);
  };

  return (
    <section>
      <form className='form' onSubmit={handleSubmit}>
        <h4 className='form-title'>profile</h4>
        <div className='form-center'>
          <FormRow type='text' name='name' value={user.name || ''} handleChange={(e) => setUser({...user, name: e.target.value})} />
          <FormRow type='text' name='lastName' labelText='last name' value={user.lastName || ''} handleChange={(e) => setUser({...user, lastName: e.target.value})} />
          <FormRow type='email' name='email' value={user.email || ''} handleChange={(e) => setUser({...user, email: e.target.value})} />
          <FormRow type='text' name='location' value={user.location || ''} handleChange={(e) => setUser({...user, location: e.target.value})} />
          <button className='btn btn-block form-btn' type='submit' disabled={isLoading}>
            {isLoading ? 'Please Wait...' : 'save changes'}
          </button>
        </div>
      </form>
    </section>
  );
};

export default Profile;
