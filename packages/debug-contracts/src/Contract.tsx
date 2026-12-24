"use client";
import { Address, Balance } from "@scaffold-ui/components";
import { useMemo, useReducer } from "react";
import { Abi, defineChain, type Address as AddressType } from "viem";
import { useConfig } from "wagmi";
import { ContractVariables } from "./components/ContractVariables.js";
import { ContractReadMethods } from "./components/ContractReadMethods.js";
import { ContractWriteMethods } from "./components/ContractWriteMethods.js";
import { ContractLayoutShell, MethodsCard } from "./components/ContractLayout.js";
import { Toaster } from "react-hot-toast";
import { ContractConfigProvider } from "./contexts/ContractConfigContext.js";
import { NETWORKS_EXTRA_DATA } from "./utils/common.js";
import { allChains } from "./utils/networks.js";

export type ContractProps = {
  contractName: string;
  contract: {
    address: AddressType;
    abi: Abi;
  };
  chainId: number;
  /**
   * Optional base URL override for the block explorer. The component appends `/address/{addr}`
   * per-rendered address. If omitted, uses the chain's default resolution (local `/blockexplorer`
   * for chain 31337, `chain.blockExplorers.default.url` otherwise).
   */
  blockExplorerBaseUrl?: string;
};

export const Contract: React.FC<ContractProps> = ({ contractName, contract, chainId, blockExplorerBaseUrl }) => {
  const [refreshDisplayVariables, triggerRefreshDisplayVariables] = useReducer((value) => !value, false);
  const { chains: configuredChains } = useConfig();
  const chain = useMemo(
    () =>
      configuredChains.find((c) => c.id === chainId) ??
      allChains.find((c) => c.id === chainId) ??
      defineChain({
        id: chainId,
        name: `Chain ${chainId}`,
        nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
        rpcUrls: { default: { http: [] } },
      }),
    [configuredChains, chainId],
  );

  const resolveAddressLink = (addr: string): string | undefined => {
    if (blockExplorerBaseUrl) return `${blockExplorerBaseUrl.replace(/\/$/, "")}/address/${addr}`;
    return undefined;
  };

  const balanceStyle = useMemo(
    () => ({
      fontSize: "0.75rem",
    }),
    [],
  );

  return (
    <ContractConfigProvider config={{ resolveAddressLink, chain, chainId }}>
      <div className="grid grid-cols-1 lg:grid-cols-6 px-6 lg:px-10 lg:gap-12 w-full max-w-7xl my-0 font-sans">
        <ContractLayoutShell
          infoCard={
            <div className="flex">
              <div className="flex flex-col gap-1">
                <span className="font-bold">{contractName}</span>
                <Address
                  address={contract.address}
                  onlyEnsOrAddress
                  size="base"
                  chain={chain}
                  blockExplorerAddressLink={resolveAddressLink(contract.address)}
                />
                <div className="flex gap-1 items-center mt-1">
                  <span className="font-bold text-sm">Balance:</span>
                  {contract.address && (
                    <Balance
                      address={contract.address}
                      style={balanceStyle}
                    />
                  )}
                </div>
                <p className="my-0 text-sm">
                  <span className="font-bold">Network</span>:{" "}
                  <span style={{ color: NETWORKS_EXTRA_DATA[chainId]?.color }}>
                    {chain.id === 31_337 ? "Localhost" : chain.name}
                  </span>
                </p>
              </div>
            </div>
          }
          variablesCard={
            <ContractVariables
              refreshDisplayVariables={refreshDisplayVariables}
              contract={contract}
            />
          }
        >
          <MethodsCard title="Read">
            <ContractReadMethods contract={contract} />
          </MethodsCard>
          <MethodsCard title="Write">
            <ContractWriteMethods
              contract={contract}
              onChange={triggerRefreshDisplayVariables}
            />
          </MethodsCard>
        </ContractLayoutShell>
      </div>
      <Toaster />
    </ContractConfigProvider>
  );
};
