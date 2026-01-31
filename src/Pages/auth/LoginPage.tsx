import { AuthLayout } from '../../features/auth/components/AuthLayout';

export default function LoginPage() {
  return (
    <AuthLayout
      title="Welcome back!"
      subtitle="Enter your credentials to access your account"
    >
      <div className="text-sm text-gray-400">Login form coming next</div>
    </AuthLayout>
  );
}
