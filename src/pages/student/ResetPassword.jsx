
import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { toast } from 'react-toastify';

const ResetPassword = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState(location.state?.email || '');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
        const { data } = await api.post('/auth/reset-password', { email, otp, newPassword });
        
        if (data.success) {
            toast.success(data.message);
            navigate('/login');
        } else {
            toast.error(data.message);
        }

    } catch (error) {
        toast.error(error.response?.data?.message || 'Something went wrong');
    } finally {
        setLoading(false);
    }
  }

  return (
    <div className='flex items-center justify-center min-h-screen px-5 bg-gradient-to-br from-blue-50 to-purple-50'>
        <div className='bg-white p-8 rounded-lg shadow-lg w-full max-w-md'>
            <h1 className='text-2xl font-bold mb-4 text-center'>Reset Password</h1>
            <p className='text-gray-600 mb-6 text-center text-sm'>Enter the OTP sent to your email and set a new password.</p>
            
            <form onSubmit={handleSubmit} className='space-y-4'>
                <div>
                     <label className='block text-sm font-medium mb-1'>Email Address</label>
                     <input 
                         type="email" 
                         value={email}
                         onChange={e => setEmail(e.target.value)}
                         required
                         className='w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                         placeholder='example@email.com'
                         readOnly={!!location.state?.email} // Read only if passed from previous page
                     />
                 </div>

                <div>
                    <label className='block text-sm font-medium mb-1'>OTP Code</label>
                    <input 
                        type="text" 
                        value={otp}
                        onChange={e => setOtp(e.target.value)}
                        required
                        className='w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                        placeholder='Enter 6-digit OTP'
                    />
                </div>

                <div>
                    <label className='block text-sm font-medium mb-1'>New Password</label>
                    <input 
                        type="password" 
                        value={newPassword}
                        onChange={e => setNewPassword(e.target.value)}
                        required
                        className='w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                        placeholder='Enter new password'
                    />
                </div>

                <button 
                    type='submit' 
                    disabled={loading}
                    className='w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition disabled:bg-blue-400'
                >
                    {loading ? 'Resetting Password...' : 'Reset Password'}
                </button>
            </form>
        </div>
    </div>
  )
}

export default ResetPassword
