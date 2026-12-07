import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-950 hero-gradient px-4">
      <div className="text-center">
        <p className="text-8xl sm:text-9xl font-bold text-gradient leading-none mb-6">404</p>
        <h1 className="text-2xl font-bold mb-2">Page not found</h1>
        <p className="text-gray-500 text-sm mb-8 max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <a href="/" className="btn-primary">
          <Home size={16} />
          Back to Portfolio
        </a>
      </div>
    </div>
  );
}
