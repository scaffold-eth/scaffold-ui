import React, { ReactNode } from "react";

export const ContractLayoutShell = ({
  infoCard,
  variablesCard,
  variablesCardClassName = "",
  children,
}: {
  infoCard: ReactNode;
  variablesCard: ReactNode;
  variablesCardClassName?: string;
  children: ReactNode;
}) => (
  <div className="col-span-5 grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
    <div className="col-span-1 flex flex-col">
      <div className="bg-sui-base-100 border-sui-primary-subtle dark:border-sui-primary border shadow-md shadow-sui-primary-subtle px-6 lg:px-8 mb-6 space-y-1 py-4">
        {infoCard}
      </div>
      <div
        className={`bg-sui-primary-subtle dark:bg-sui-primary px-6 lg:px-8 py-4 shadow-lg shadow-sui-primary-subtle dark:shadow-sui-primary overflow-y-auto ${variablesCardClassName}`}
      >
        {variablesCard}
      </div>
    </div>
    <div className="col-span-1 lg:col-span-2 flex flex-col gap-6">{children}</div>
  </div>
);

export const MethodsCard = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="z-10">
    <div className="bg-sui-base-100 shadow-md shadow-sui-primary-subtle border border-sui-primary-subtle dark:border-sui-primary flex flex-col mt-10 relative">
      <div className="h-[5rem] w-[5.5rem] bg-sui-primary-subtle dark:bg-sui-primary absolute self-start -top-[38px] -left-[1px] -z-10 py-[0.65rem] shadow-lg shadow-sui-primary-subtle dark:shadow-sui-primary">
        <div className="flex items-center justify-center space-x-2">
          <p className="my-0 text-sm">{title}</p>
        </div>
      </div>
      <div className="p-5 divide-y divide-sui-primary-subtle">{children}</div>
    </div>
  </div>
);
