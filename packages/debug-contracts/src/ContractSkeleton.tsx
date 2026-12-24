const VariableSkeleton = () => (
  <div className="space-y-1 pb-2">
    <div className="flex items-center h-7">
      <div className="sui-skeleton h-5 w-32" />
    </div>
    <div className="flex items-center h-6">
      <div className="sui-skeleton h-4 w-48 max-w-full" />
    </div>
  </div>
);

const MethodSkeleton = () => (
  <div className="flex flex-col gap-3 py-5 first:pt-0 last:pb-1">
    <div className="flex items-center h-6">
      <div className="sui-skeleton h-4 w-36" />
    </div>
    <div className="flex flex-col gap-1.5 w-full">
      <div className="sui-skeleton h-3 w-24 ml-2" />
      <div className="sui-skeleton h-[calc(2.2rem+4px)] w-full" />
    </div>
    <div className="sui-skeleton h-8 w-20 self-end" />
  </div>
);

const MethodsCardSkeleton = ({ title }: { title: string }) => (
  <div className="z-10">
    <div className="bg-sui-base-100 shadow-md shadow-sui-primary-subtle border border-sui-primary-subtle dark:border-sui-primary flex flex-col mt-10 relative">
      <div className="h-[5rem] w-[5.5rem] bg-sui-primary-subtle dark:bg-sui-primary absolute self-start -top-[38px] -left-[1px] -z-10 py-[0.65rem] shadow-lg shadow-sui-primary-subtle dark:shadow-sui-primary">
        <div className="flex items-center justify-center space-x-2">
          <p className="my-0 text-sm">{title}</p>
        </div>
      </div>
      <div className="p-5 divide-y divide-sui-primary-subtle">
        <MethodSkeleton />
        <MethodSkeleton />
        <MethodSkeleton />
      </div>
    </div>
  </div>
);

/**
 * Loading placeholder for `Contract`. It repeats the layout classes of `Contract`, so keep the two in sync:
 * a difference between them shows up as a layout shift when the contract replaces the skeleton.
 */
export const ContractSkeleton = () => (
  <div
    role="status"
    aria-label="Loading contract"
    className="grid grid-cols-1 lg:grid-cols-6 px-6 lg:px-10 lg:gap-12 w-full max-w-7xl my-0 font-sans"
  >
    <div
      aria-hidden="true"
      className="col-span-5 grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10"
    >
      <div className="col-span-1 flex flex-col">
        <div className="bg-sui-base-100 border-sui-primary-subtle dark:border-sui-primary border shadow-md shadow-sui-primary-subtle px-6 lg:px-8 mb-6 space-y-1 py-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center h-6">
              <div className="sui-skeleton h-4 w-32" />
            </div>
            <div className="flex items-center h-6">
              <div className="sui-skeleton size-6 shrink-0" />
              <div className="sui-skeleton h-4 w-28 ml-1.5" />
            </div>
            <div className="flex items-center h-5 mt-1">
              <div className="sui-skeleton h-3.5 w-36" />
            </div>
            <div className="flex items-center h-5">
              <div className="sui-skeleton h-3.5 w-32" />
            </div>
          </div>
        </div>
        {/* The light card has the same color as the default skeleton base, so the bars need a darker one there. */}
        <div className="[--color-sui-skeleton-base:var(--color-sui-primary)] dark:[--color-sui-skeleton-base:var(--color-sui-primary-subtle)] bg-sui-primary-subtle dark:bg-sui-primary px-6 lg:px-8 py-4 shadow-lg shadow-sui-primary-subtle dark:shadow-sui-primary overflow-y-auto">
          <VariableSkeleton />
          <VariableSkeleton />
          <VariableSkeleton />
          <VariableSkeleton />
        </div>
      </div>
      <div className="col-span-1 lg:col-span-2 flex flex-col gap-6">
        <MethodsCardSkeleton title="Read" />
        <MethodsCardSkeleton title="Write" />
      </div>
    </div>
  </div>
);
