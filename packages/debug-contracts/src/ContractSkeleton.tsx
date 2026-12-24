import { ContractLayoutShell, MethodsCard } from "./components/ContractLayout.js";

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

const MethodSkeleton = ({ hasResultGap = false }: { hasResultGap?: boolean }) => (
  <div className="flex flex-col gap-3 py-5 first:pt-0 last:pb-1">
    <div className="flex items-center h-6">
      <div className="sui-skeleton h-4 w-36" />
    </div>
    <div className="flex flex-col gap-1.5 w-full">
      <div className="sui-skeleton h-3 w-24 ml-2" />
      <div className="sui-skeleton h-[calc(2.2rem+4px)] w-full" />
    </div>
    <div className={`sui-skeleton h-8 w-20 self-end ${hasResultGap ? "mt-2 md:mt-0" : ""}`} />
  </div>
);

/**
 * Loading placeholder for `Contract`. Shares `ContractLayoutShell` and `MethodsCard`
 * with `Contract` so the layout stays in sync when the contract replaces the skeleton.
 */
export const ContractSkeleton = () => (
  <div
    role="status"
    className="grid grid-cols-1 lg:grid-cols-6 px-6 lg:px-10 lg:gap-12 w-full max-w-7xl my-0 font-sans"
  >
    <span className="sr-only">Loading contract</span>
    <div
      aria-hidden="true"
      className="contents"
    >
      <ContractLayoutShell
        infoCard={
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
        }
        variablesCardClassName="[--color-sui-skeleton-base:var(--color-sui-skeleton-base-on-subtle)]"
        variablesCard={
          <>
            <VariableSkeleton />
            <VariableSkeleton />
            <VariableSkeleton />
            <VariableSkeleton />
          </>
        }
      >
        <MethodsCard title="Read">
          <MethodSkeleton hasResultGap />
          <MethodSkeleton hasResultGap />
          <MethodSkeleton hasResultGap />
        </MethodsCard>
        <MethodsCard title="Write">
          <MethodSkeleton />
          <MethodSkeleton />
          <MethodSkeleton />
        </MethodsCard>
      </ContractLayoutShell>
    </div>
  </div>
);
