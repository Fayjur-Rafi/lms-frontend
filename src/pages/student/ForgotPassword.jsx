
import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { toast } from 'react-toastify';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
        const { data } = await api.post('/auth/send-reset-otp', { email });
        
        if (data.success) {
            toast.success(data.message);
            // Navigate to Reset Password page, passing email state
            navigate('/reset-password', { state: { email } });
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
            <h1 className='text-2xl font-bold mb-4 text-center'>Forgot Password</h1>
            <p className='text-gray-600 mb-6 text-center text-sm'>Enter your registered email address. We will send you an OTP to reset your password.</p>
            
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
                    />
                </div>

                <button 
                    type='submit' 
                    disabled={loading}
                    className='w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition disabled:bg-blue-400'
                >
                    {loading ? 'Sending OTP...' : 'Send OTP'}
                </button>
            </form>
        </div>
    </div>
  )
}

export default ForgotPassword
