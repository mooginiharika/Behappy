import React from 'react';

const GoogleIcon = () => <svg viewBox="0 0 24 24" className="w-6 h-6 mr-3"><path fill="#4285F4" d="M21.35 11.1h-9.35v2.8h5.3c-.23 1.63-1.6 2.8-3.4 2.8-2.03 0-3.68-1.65-3.68-3.68s1.65-3.68 3.68-3.68c.95 0 1.68.33 2.25.86l2.1-2.1c-1.28-1.2-2.98-1.91-4.85-1.91-3.96 0-7.2 3.24-7.2 7.2s3.24 7.2 7.2 7.2c3.8 0 6.95-2.85 6.95-6.95 0-.5-.05-1-.15-1.4z"/></svg>;
const FacebookIcon = () => <svg viewBox="0 0 24 24" className="w-6 h-6 mr-3"><path fill="#1877F2" d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-1.5c-1 0-1.5.5-1.5 1.5V12h3l-.5 3h-2.5v6.8c4.56-.93 8-4.96 8-9.8z"/></svg>;
const PhoneIcon = () => <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>;

interface LoginProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-emerald-100 p-4">
      <div className="w-full max-w-md text-center">
        <h1 className="text-5xl font-bold text-slate-800 mb-2">Aura</h1>
        <p className="text-slate-600 text-lg mb-10">Your Mental Wellness Companion</p>
        
        <div className="bg-white p-8 rounded-2xl shadow-xl space-y-4">
          <h2 className="text-2xl font-semibold text-slate-700 mb-4">Join Our Community</h2>
          <button onClick={onLogin} className="w-full flex items-center justify-center bg-white border border-slate-300 text-slate-700 font-semibold py-3 px-4 rounded-lg hover:bg-slate-100 transition-colors">
            <GoogleIcon />
            Continue with Google
          </button>
          <button onClick={onLogin} className="w-full flex items-center justify-center bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors">
            <FacebookIcon />
            Continue with Facebook
          </button>
          <button onClick={onLogin} className="w-full flex items-center justify-center bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors">
            <PhoneIcon />
            Continue with Mobile Number
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;