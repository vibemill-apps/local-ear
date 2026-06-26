interface ResultCardProps {
  title: string;
  artist: string;
}

export function ResultCard({ title, artist }: ResultCardProps) {
  return (
    <div className="text-left">
      {/* In a real app, we'd show album art here */}
      <div className="w-full h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl mb-4 flex items-center justify-center">
        <svg className="w-12 h-12 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
        </svg>
      </div>
      <h3 className="text-lg font-bold tracking-tight">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{artist}</p>
    </div>
  );
}
