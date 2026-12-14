
import type { Transaction } from "@solana/web3.js";

declare global {
  interface PhantomProvider {
    isPhantom?: boolean;

    publicKey?: {
      toString(): string;
    } | null;

    connect: () => Promise<{
      publicKey: {
        toString(): string;
      };
    }>;

    disconnect: () => Promise<void>;

    signAndSendTransaction: (
      transaction: Transaction,
      options?: {
        preflightCommitment?: "processed" | "confirmed" | "finalized";
      }
    ) => Promise<{
      signature: string;
    }>;
  }

  interface Window {
    phantom?: {
      solana?: PhantomProvider;
    };
  }
}

export {};
