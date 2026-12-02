export function Skeleton() {
  return (
    <div
      className="border border-[#dddddd] dark:border-[#333333] rounded-lg flex flex-col items-center bg-white dark:bg-[#1e1e1e] shadow-md p-4"
      aria-hidden="true"
    >
      <div className="w-full aspect-square max-h-[200px] mb-4 rounded bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
      <div className="h-4 w-11/12 mb-2 rounded bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
      <div className="h-4 w-3/5 mb-2 rounded bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
      <div className="h-6 w-5/12 mt-1.5 mb-4 rounded bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
      <div className="w-full mt-auto flex flex-col gap-2">
        <div className="h-11 w-full rounded bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
        <div className="h-11 w-full rounded bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
      </div>
    </div>
  );
}
