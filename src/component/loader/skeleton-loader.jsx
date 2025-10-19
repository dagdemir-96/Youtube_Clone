const SkeletonLoader = () => {
  const array = new Array(20).fill();

  return (
    <div className="page">
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 lg:gap-6">
        {array.map((item, key) => (
          <div key={key} className="animate-pulse">
            <div className="w-full aspect-video bg-gray-400 rounded-xl mb-3" />
            <div className="flex gap-3">
              <div className="size-9 rounded-full bg-gray-400" />
              <div className="flex-1 space-y-2">
                <div className="h-2 bg-gray-400 rounded w-full" />
                <div className="h-2 bg-gray-400 rounded w-3/4" />
                <div className="h-3 bg-gray-400 w-1/3 rounded" />

                <div className="flex gap-2">
                  <div className="h-3 bg-gray-400 rounded w-20" />
                  <div className="h-3 bg-gray-400 rounded w-24" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkeletonLoader;
