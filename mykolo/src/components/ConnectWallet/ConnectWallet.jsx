import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function ConnectWallet() {
  return (
    <ConnectButton.Custom>
      {({
        account,
        mounted,
        openAccountModal,
        openConnectModal,
      }) => {
        const ready = mounted;

        if (!ready || !account) {
          return (
            <button
              onClick={openConnectModal}
              className="rounded-lg bg-black px-4 py-2 text-white"
            >
              Connect Wallet
            </button>
          );
        }

        return (
          <button
            onClick={openAccountModal}
            className="rounded-lg bg-black px-4 py-2 text-white"
          >
            {account.displayName}
          </button>
        );
      }}
    </ConnectButton.Custom>
  );
}