type AuthLayoutProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
    
      <div className="flex items-center justify-center px-6">
        <div className="w-full max-w-md">
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="mt-2 text-sm text-gray-500">{subtitle}</p>

          <div className="mt-6">{children}</div>
        </div>
      </div>

     
      <div className="hidden lg:block">
        <img
          src="/leaf.jpg"
          alt="Auth visual"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
