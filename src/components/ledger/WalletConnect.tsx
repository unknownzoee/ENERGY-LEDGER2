
import { useState } from "react";

export function WalletConnect() {
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function connectWallet() {
    setError("");
    setLoading(true);

    try {
      const provider = window.phantom?.solana;

      if (!provider?.isPhantom) {
        window.open("https://phantom.com/download", "_blank");
        setError(
          "Phantom belum terdeteksi. Instal ekstensi Phantom dahulu."
        );
        return;
      }

      const response = await provider.connect();

      setAddress(response.publicKey.toString());
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Koneksi wallet gagal."
      );
    } finally {
      setLoading(false);
    }
  }

  async function disconnectWallet() {
    try {
      const provider = window.phantom?.solana;

      await provider?.disconnect();

      setAddress("");
      setError("");
    } catch {
      setError("Gagal memutuskan koneksi wallet.");
    }
  }

  return (
    <div className="flex flex-col items-start gap-1">
      {address ? (
        <button
          type="button"
          onClick={disconnectWallet}
          className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
        >
          {address.slice(0, 4)}...{address.slice(-4)} · Disconnect
        </button>
      ) : (
        <button
          type="button"
          onClick={connectWallet}
          disabled={loading}
          className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50"
        >
          {loading ? "Menghubungkan..." : "Connect Phantom"}
        </button>
      )}

      {error && (
        <p className="max-w-64 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
