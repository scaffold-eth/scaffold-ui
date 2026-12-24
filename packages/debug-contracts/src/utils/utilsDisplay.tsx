import { ReactElement, useState } from "react";
import { TransactionBase, TransactionReceipt, formatEther, isAddress, isHex } from "viem";
import { ArrowsRightLeftIcon } from "@heroicons/react/24/solid";
import { Address } from "@scaffold-ui/components";
import { Tooltip } from "../components/Tooltip.js";
import { useContractConfig } from "../contexts/ContractConfigContext.js";

// To be used in JSON.stringify when a field might be bigint
// https://wagmi.sh/react/faq#bigint-serialization
export const replacer = (_key: string, value: unknown) => (typeof value === "bigint" ? value.toString() : value);

type DisplayContent =
  | string
  | number
  | bigint
  | Record<string, any>
  | TransactionBase
  | TransactionReceipt
  | undefined
  | unknown;

type ResultFontSize = "sm" | "base" | "xs" | "lg" | "xl" | "2xl" | "3xl";

const AddressWithConfig = ({ address, size }: { address: string; size: ResultFontSize }) => {
  const { chain, resolveAddressLink } = useContractConfig();
  return (
    <Address
      address={address as `0x${string}`}
      size={size}
      onlyEnsOrAddress
      chain={chain}
      blockExplorerAddressLink={resolveAddressLink?.(address)}
    />
  );
};

export const displayTxResult = (
  displayContent: DisplayContent | DisplayContent[],
  fontSize: ResultFontSize = "base",
): string | ReactElement | number => {
  if (displayContent == null) {
    return "";
  }

  if (typeof displayContent === "bigint") {
    return <NumberDisplay value={displayContent} />;
  }

  if (typeof displayContent === "string") {
    if (isAddress(displayContent)) {
      return (
        <AddressWithConfig
          address={displayContent}
          size={fontSize}
        />
      );
    }

    if (isHex(displayContent)) {
      return displayContent; // don't add quotes
    }
  }

  if (Array.isArray(displayContent)) {
    return (
      <ArrayDisplay
        values={displayContent}
        size={fontSize}
      />
    );
  }

  if (typeof displayContent === "object") {
    return (
      <StructDisplay
        struct={displayContent}
        size={fontSize}
      />
    );
  }

  return JSON.stringify(displayContent, replacer, 2);
};

const NumberDisplay = ({ value }: { value: bigint }) => {
  const [isEther, setIsEther] = useState(false);

  const asNumber = Number(value);
  if (asNumber <= Number.MAX_SAFE_INTEGER && asNumber >= Number.MIN_SAFE_INTEGER) {
    return String(value);
  }

  return (
    <div className="flex items-baseline">
      {isEther ? "Ξ" + formatEther(value) : String(value)}
      <Tooltip
        content={isEther ? "Multiply by 1e18" : "Divide by 1e18"}
        position="top"
        className="font-sans ml-2"
      >
        <button
          className="p-1 text-sui-primary-content/60 hover:text-sui-primary-content hover:bg-sui-primary-neutral transition-colors duration-200 w-6 h-6 flex items-center justify-center cursor-pointer"
          onClick={() => setIsEther(!isEther)}
          aria-label={isEther ? "Multiply by 1e18" : "Divide by 1e18"}
        >
          <ArrowsRightLeftIcon className="h-3 w-3 opacity-65" />
        </button>
      </Tooltip>
    </div>
  );
};

export const ObjectFieldDisplay = ({
  name,
  value,
  size,
  leftPad = true,
}: {
  name: string;
  value: DisplayContent;
  size: ResultFontSize;
  leftPad?: boolean;
}) => {
  return (
    <div className={`flex flex-row items-baseline ${leftPad ? "ml-4" : ""}`}>
      <span className="text-sui-primary-content/60 mr-2">{name}:</span>
      <span className="text-sui-primary-content">{displayTxResult(value, size)}</span>
    </div>
  );
};

const ArrayDisplay = ({ values, size }: { values: DisplayContent[]; size: ResultFontSize }) => {
  return (
    <div className="flex flex-col gap-y-1">
      {values.length ? "array" : "[]"}
      {values.map((v, i) => (
        <ObjectFieldDisplay
          key={i}
          name={`[${i}]`}
          value={v}
          size={size}
        />
      ))}
    </div>
  );
};

const StructDisplay = ({ struct, size }: { struct: Record<string, any>; size: ResultFontSize }) => {
  return (
    <div className="flex flex-col gap-y-1">
      struct
      {Object.entries(struct).map(([k, v]) => (
        <ObjectFieldDisplay
          key={k}
          name={k}
          value={v}
          size={size}
        />
      ))}
    </div>
  );
};
