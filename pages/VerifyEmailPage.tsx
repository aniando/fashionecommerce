import React from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';

const VerifyEmailPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { users, verifyEmail } = useAuth();
  const email = location.state?.email;

  if (!email) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-lg text-center">
                <h2 className="text-2xl font-bold mb-4">Something went wrong</h2>
                <p>We couldn't find the email to verify. Please try signing up again.</p>
                <Link to="/signup"><Button className="mt-6">Back to Sign Up</Button></Link>
            </div>
        </div>
    )
  }

  // This is a simulation for the demo. In a real app, the user would click a link in their email.
  const handleSimulateVerification = () => {
      const userToVerify = users.find(u => u.email === email);
      if (userToVerify) {
          verifyEmail(userToVerify.id);
          alert('Email verified successfully!');
          navigate('/login');
      } else {
          alert('Could not find user to verify.');
      }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-lg text-center">
        <h1 className="text-3xl font-extrabold text-primary mb-4">Verify Your Email</h1>
        <p className="text-gray-700 mb-6">
          A verification link has been sent to <strong>{email}</strong>. Please check your inbox and click the link to activate your account.
        </p>

        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-md mb-6" role="alert">
            <p className="font-bold">Demonstration Only</p>
            <p>In a real application, you would check your email. For this demo, click the button below to simulate email verification.</p>
        </div>
        
        <Button onClick={handleSimulateVerification} className="w-full">
            Simulate Email Verification
        </Button>

        <p className="mt-6 text-sm text-gray-500">
            Didn't receive an email? Check your spam folder or <button className="text-primary hover:underline">resend the link</button>.
        </p>
      </div>
    </div>
  );
};

export default VerifyEmailPage;
