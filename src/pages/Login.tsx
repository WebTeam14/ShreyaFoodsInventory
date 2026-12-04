import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { ROLES, Role } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import companyLogo from '@/assets/Logo.webp';

export default function Login() {
  const [selectedRole, setSelectedRole] = useState<Role>('CEO');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRole) {
      login(selectedRole);
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f4f9] flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-[400px] bg-white rounded-2xl border border-slate-200/90 shadow-sm p-8 sm:p-10">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center">
          <img
            src={companyLogo}
            alt="Shreya Agro Foods Ltd."
            className="h-20 w-auto object-contain"
          />
          <h1 className="mt-4 text-xl font-semibold tracking-tight text-slate-900">
            Shreya Agro Foods Ltd.
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Authentic Taste. Trusted Quality.
          </p>
        </div>

        {/* Classic Google-style Sign-In with Demo Role Dropdown */}
        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="demo-role-select"
              className="block text-xs font-medium text-slate-600 mb-1.5"
            >
              Demo Role
            </label>
            <div className="relative">
              <select
                id="demo-role-select"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value as Role)}
                className="w-full h-11 appearance-none rounded-xl border border-slate-300 bg-white pl-3.5 pr-10 text-sm font-medium text-slate-800 transition-colors hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-navy-500/20 focus:border-navy-700"
              >
                {ROLES.map(role => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            </div>
          </div>

          <Button
            type="submit"
            disabled={!selectedRole}
            className="w-full h-11 rounded-full text-sm font-medium bg-navy-900 hover:bg-navy-800 text-white"
          >
            Sign in
          </Button>
        </form>
      </div>

      <p className="mt-5 text-xs text-slate-500 text-center">
        Shreya Agro Foods Ltd. • ERP Portal
      </p>
    </div>
  );
}
