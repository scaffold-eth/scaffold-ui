import { Abi, AbiFunction, Address } from "viem";
import { useReadContract } from "wagmi";
import { useAnimationConfig } from "../hooks/useAnimationConfig.js";
import { useEffect } from "react";
import { getParsedError } from "../utils/getParsedError.js";
import { ArrowPathIcon } from "@heroicons/react/24/outline";
import { InheritanceTooltip } from "./InheritanceTooltip.js";
import { displayTxResult } from "../utils/utilsDisplay.js";
import { notification } from "../utils/notification.js";
import { useContractConfig } from "../contexts/ContractConfigContext.js";

type DisplayVariableProps = {
  contractAddress: Address;
  abiFunction: AbiFunction;
  refreshDisplayVariables: boolean;
  inheritedFrom?: string;
  abi: Abi;
};

export const DisplayVariable = ({
  contractAddress,
  abiFunction,
  refreshDisplayVariables,
  abi,
  inheritedFrom,
}: DisplayVariableProps) => {
  const { chainId } = useContractConfig();
  const {
    data: result,
    isFetching,
    refetch,
    error,
  } = useReadContract({
    address: contractAddress,
    functionName: abiFunction.name,
    abi: abi,
    chainId: chainId,
    query: {
      retry: false,
    },
  });

  const { showAnimation } = useAnimationConfig(result);

  useEffect(() => {
    refetch();
  }, [refetch, refreshDisplayVariables]);

  useEffect(() => {
    if (error) {
      const parsedError = getParsedError(error);
      console.log("The parsedError is:", parsedError);
      notification.error(parsedError);
    }
  }, [error]);

  return (
    <div className="space-y-1 pb-2">
      <div className="flex items-center">
        <h3 className="font-medium text-lg mb-0 break-all">{abiFunction.name}</h3>
        <button
          className="p-1 text-sui-primary-content/60 hover:text-sui-primary-content dark:hover:bg-sui-primary-neutral hover:bg-sui-primary transition-colors duration-200 cursor-pointer ml-1"
          onClick={async () => await refetch()}
          aria-label="Refresh"
        >
          {isFetching ? (
            <div className="w-3 h-3 border border-sui-primary-subtle border-t-transparent animate-spin"></div>
          ) : (
            <ArrowPathIcon
              className="h-3 w-3 cursor-pointer"
              aria-hidden="true"
            />
          )}
        </button>
        <InheritanceTooltip inheritedFrom={inheritedFrom} />
      </div>
      <div className="text-sui-primary-content/80 flex flex-col items-start">
        <div>
          <div
            className={`block min-h-6 transition ${showAnimation ? "bg-[#e2d563] animate-pulse-fast" : "bg-transparent"}`}
          >
            {displayTxResult(result, "base")}
          </div>
        </div>
      </div>
    </div>
  );
};
