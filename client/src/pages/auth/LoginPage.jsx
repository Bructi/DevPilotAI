import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Terminal, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { authAPI } from '../../services/api';
import { useAuthStore } from '../../store';

const schema = z.object({
  email: z.string().email('Valid email required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await authAPI.login(data);
      setAuth(res.data.user, res.data.accessToken);
      toast.success(`Signed in as ${res.data.user.name}`);
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthPageWrapper title="Sign in" subtitle="Access your DevPilot workspace">
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <FormField label="Email" icon={<Mail size={15} />} error={errors.email?.message}>
          <input type="email" placeholder="you@example.com" className="input" style={{ paddingLeft: 38 }} {...register('email')} />
        </FormField>

        <FormField label="Password" icon={<Lock size={15} />} error={errors.password?.message}>
          <div style={{ position: 'relative' }}>
            <input type={showPassword ? 'text' : 'password'} placeholder="Your password" className="input" style={{ paddingLeft: 38, paddingRight: 38 }} {...register('password')} />
            <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </FormField>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Link to="/forgot-password" style={{ fontSize: '0.84rem', color: 'var(--color-primary-light)', textDecoration: 'none' }}>Forgot password?</Link>
        </div>

        <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', padding: '11px 18px' }}>
          {loading ? <Loader2 size={16} className="animate-spin" /> : 'Sign in'}
        </button>

        <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.86rem' }}>
          No account yet?{' '}
          <Link to="/register" style={{ color: 'var(--color-primary-light)', textDecoration: 'none', fontWeight: 600 }}>Create workspace</Link>
        </p>

        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 14, marginTop: 2 }}>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: 8 }}>Quick Demo Login (Password@123)</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {[
              { label: 'Riya', email: 'riya.sharma@devpilot.dev' },
              { label: 'Arjun', email: 'arjun.mehta@devpilot.dev' },
              { label: 'Kabir', email: 'kabir.verma@devpilot.dev' },
              { label: 'Neha', email: 'neha.patel@devpilot.dev' },
              { label: 'Vikram', email: 'vikram.singh@devpilot.dev' },
            ].map((demo) => (
              <button
                key={demo.email}
                type="button"
                disabled={loading}
                onClick={() => onSubmit({ email: demo.email, password: 'Password@123' })}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: '0.76rem', padding: '4px 10px' }}
              >
                {demo.label}
              </button>
            ))}
          </div>
        </div>
      </form>
    </AuthPageWrapper>
  );
}


const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Valid email required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine(d => d.password === d.confirmPassword, { message: "Passwords don't match", path: ['confirmPassword'] });

export function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await authAPI.register({ name: data.name, email: data.email, password: data.password });
      setAuth(res.data.user, res.data.accessToken);
      toast.success(`Workspace ready for ${res.data.user.name}`);
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthPageWrapper title="Create workspace" subtitle="Start managing sprints, tasks, and AI reviews">
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <FormField label="Full Name" error={errors.name?.message}>
          <input type="text" placeholder="Aniket Dhoke" className="input" {...register('name')} />
        </FormField>
        <FormField label="Email" error={errors.email?.message}>
          <input type="email" placeholder="you@example.com" className="input" {...register('email')} />
        </FormField>
        <FormField label="Password" error={errors.password?.message}>
          <div style={{ position: 'relative' }}>
            <input type={showPassword ? 'text' : 'password'} placeholder="Min 6 characters" className="input" style={{ paddingRight: 38 }} {...register('password')} />
            <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </FormField>
        <FormField label="Confirm Password" error={errors.confirmPassword?.message}>
          <input type="password" placeholder="Repeat password" className="input" {...register('confirmPassword')} />
        </FormField>

        <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', padding: '11px 18px', marginTop: 4 }}>
          {loading ? <Loader2 size={16} className="animate-spin" /> : 'Create account'}
        </button>

        <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.86rem' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--color-primary-light)', textDecoration: 'none', fontWeight: 600 }}>Sign in</Link>
        </p>
      </form>
    </AuthPageWrapper>
  );
}


export function AuthPageWrapper({ title, subtitle, children }) {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
    }}>
      <div style={{ width: '100%', maxWidth: 410 }}>
        <div style={{ marginBottom: 24 }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, textDecoration: 'none', marginBottom: 24, color: 'var(--text-primary)' }}>
            <div style={{ width: 30, height: 30, borderRadius: 7, background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Terminal size={15} color="#04120c" strokeWidth={2.5} />
            </div>
            <span style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '-0.02em' }}>DevPilot</span>
          </Link>
          <h1 style={{ color: 'var(--text-primary)', fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.025em', marginBottom: 6 }}>{title}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{subtitle}</p>
        </div>

        <div style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: 12,
          padding: 28,
        }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export function FormField({ label, icon, error, children }) {
  return (
    <div className="form-group">
      <label className="label" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{label}</label>
      <div style={{ position: 'relative' }}>
        {icon && (
          <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none', zIndex: 1 }}>
            {icon}
          </div>
        )}
        {children}
      </div>
      {error && <span style={{ fontSize: '0.76rem', color: 'var(--color-danger)' }}>{error}</span>}
    </div>
  );
}
