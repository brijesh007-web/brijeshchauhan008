import React, { useState } from 'react';
import { X, ShieldCheck, Lock, User, AlertCircle, CheckCircle2 } from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessLogin: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onSuccessLogin,
}) => {
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (adminId.trim() === 'brijeshchauhan008' && password.trim() === 'brijesh008') {
      setSuccess('Login successful! Welcome Admin.');
      setTimeout(() => {
        onSuccessLogin();
        setAdminId('');
        setPassword('');
        setSuccess('');
        onClose();
      }, 600);
    } else {
      setError('Invalid Admin ID or Password. Only authorised cafe admin can login.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-[#12110E] border border-[#C5A059]/60 max-w-md w-full p-6 relative shadow-2xl space-y-5">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#8E8A82] hover:text-white p-1 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#C5A059]/10 border border-[#C5A059] flex items-center justify-center text-[#C5A059]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-serif text-[#C5A059]">Admin Portal Access</h2>
            <p className="text-xs text-[#8E8A82]">Only authorised cafe staff can edit sold out items</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#E5E5E5] flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#C5A059]" /> Admin User ID
            </label>
            <input
              type="text"
              value={adminId}
              onChange={(e) => setAdminId(e.target.value)}
              placeholder="Enter Admin ID"
              required
              className="w-full bg-[#1A1815] border border-[#3A3732] px-3 py-2 text-xs text-white placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#E5E5E5] flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#C5A059]" /> Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Admin Password"
              required
              className="w-full bg-[#1A1815] border border-[#3A3732] px-3 py-2 text-xs text-white placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
            />
          </div>

          {error && (
            <div className="p-2.5 bg-red-950/60 border border-red-800/80 text-red-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="p-2.5 bg-emerald-950/60 border border-emerald-800/80 text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-2.5 bg-[#C5A059] hover:bg-[#D6B26A] text-black font-extrabold text-xs uppercase tracking-wider transition-colors shadow-md"
          >
            Login to Admin Panel
          </button>
        </form>

        <p className="text-[10px] text-[#6B665E] text-center border-t border-[#2A2824] pt-3">
          🔒 Secure Cafe Management Portal • Customer mode is read-only
        </p>

      </div>
    </div>
  );
};
