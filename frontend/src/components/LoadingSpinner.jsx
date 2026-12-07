export default function LoadingSpinner({ label = 'Loading portfolio...' }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-950">
      <div className="flex flex-col items-center gap-5">
        <div className="relative w-14 h-14">
          <div className="absolute inset-0 rounded-full border-2 border-accent/20 border-t-accent animate-spin" />
          <div className="absolute inset-2 rounded-full border-2 border-cyan-glow/20 border-b-cyan-glow/60 animate-spin [animation-duration:1.6s]" />
        </div>
        <p className="text-gray-400 text-sm tracking-wide">{label}</p>
      </div>
    </div>
  );
}
