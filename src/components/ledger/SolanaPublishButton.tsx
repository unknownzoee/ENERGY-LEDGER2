
import { useState } from "react";
import { Buffer } from "buffer";

import {
  Connection,
  PublicKey,
  Transaction,
  TransactionInstruction,
} from "@solana/web3.js";

import { supabase } from "@/lib/supabase";

type Props = {
  recordId: string;
  recordHash: string;
};

const DEVNET_RPC = import.meta.env.VITE_SOLANA_RPC_URL;

const MEMO_PROGRAM_ID = new PublicKey(
  "MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr"
);

const EXPLORER_URL = "https://explorer.solana.com/tx/";

function getErrorMessage(err: unknown): string {
  if (
    typeof err === "object" &&
    err !== null &&
    "message" in err
  ) {
    const error = err as {
      message?: string;
      code?: string;
      details?: string;
      hint?: string;
    };

    return [
      error.message,
      error.code ? `Kode: ${error.code}` : "",
      error.details ? `Detail: ${error.details}` : "",
      error.hint ? `Petunjuk: ${error.hint}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  return err instanceof Error
    ? err.message
    : "Terjadi kesalahan yang tidak diketahui.";
}

export function SolanaPublishButton({
  recordId,
  recordHash,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [signature, setSignature] = useState("");
  const [message, setMessage] = useState("");

  async function publishHash() {
    if (loading || signature) return;

    setLoading(true);
    setError("");
    setMessage("");

    let submittedSignature = "";

    try {
      // 1. Periksa konfigurasi RPC
      if (!DEVNET_RPC) {
        throw new Error(
          "Helius RPC belum dikonfigurasi. Periksa VITE_SOLANA_RPC_URL di .env.local."
        );
      }

      // 2. Periksa data catatan
      if (!recordId || !recordHash) {
        throw new Error(
          "ID catatan atau hash integritas tidak tersedia."
        );
      }

      // 3. Periksa sesi Supabase
      const {
        data: sessionData,
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) {
        throw new Error(
          `Gagal memeriksa sesi login: ${sessionError.message}`
        );
      }

      if (!sessionData.session) {
        throw new Error(
          "Sesi login tidak ditemukan. Silakan login kembali."
        );
      }

      // 4. Periksa data publikasi sebelumnya
      const {
        data: existing,
        error: fetchError,
      } = await supabase
        .from("energy_records")
        .select(
          "solana_signature, solana_network, solana_confirmed_at"
        )
        .eq("id", recordId)
        .maybeSingle();

      if (fetchError) {
        throw new Error(
          `Gagal membaca energy_records:\n${getErrorMessage(fetchError)}`
        );
      }

      if (!existing) {
        throw new Error(
          "Data energy_records tidak ditemukan atau tidak dapat diakses."
        );
      }

      if (existing.solana_signature) {
        setSignature(existing.solana_signature);

        setMessage(
          existing.solana_confirmed_at
            ? "Hash sudah tersimpan dan dikonfirmasi di Solana."
            : "Signature sudah tersimpan. Silakan periksa status transaksi di Solana Explorer."
        );

        return;
      }

      // 5. Periksa Phantom
      const provider = window.phantom?.solana;

      if (!provider?.isPhantom) {
        throw new Error(
          "Phantom Wallet tidak ditemukan. Silakan instal atau aktifkan ekstensi Phantom."
        );
      }

      // 6. Hubungkan wallet
      const wallet = provider.publicKey
        ? provider.publicKey
        : (await provider.connect()).publicKey;

      const walletAddress = wallet.toString();
      const walletPublicKey = new PublicKey(walletAddress);

      // 7. Hubungkan ke Solana Devnet
      const connection = new Connection(
        DEVNET_RPC,
        "confirmed"
      );

      // 8. Ambil blockhash
      setMessage("Menghubungkan ke Solana Devnet...");

      const {
        blockhash,
        lastValidBlockHeight,
      } = await connection.getLatestBlockhash("confirmed");

      // 9. Siapkan Memo
      // Hanya hash integritas yang dicatat ke blockchain.
      const memo = `ENERGY_LEDGER|v1|${recordHash}`;

      const memoData = Buffer.from(memo, "utf8");

      const memoInstruction = new TransactionInstruction({
        programId: MEMO_PROGRAM_ID,
        keys: [
          {
            pubkey: walletPublicKey,
            isSigner: true,
            isWritable: false,
          },
        ],
        data: memoData,
      });

      // 10. Buat transaksi
      const transaction = new Transaction({
        feePayer: walletPublicKey,
        blockhash,
        lastValidBlockHeight,
      });

      transaction.add(memoInstruction);

      // 11. Minta persetujuan Phantom
      setMessage(
        "Menunggu persetujuan transaksi dari Phantom..."
      );

      const response = await provider.signAndSendTransaction(
        transaction,
        {
          preflightCommitment: "confirmed",
        }
      );

      const txSignature = response.signature;

      if (!txSignature) {
        throw new Error(
          "Phantom tidak mengembalikan signature transaksi."
        );
      }

      submittedSignature = txSignature;

      // Simpan signature di tampilan agar transaksi tidak dikirim ulang.
      setSignature(txSignature);

      setMessage(
        "Transaksi berhasil dikirim. Sedang menyimpan signature ke database..."
      );

      // 12. Simpan signature ke Supabase
      const {
        data: savedRecord,
        error: saveError,
      } = await supabase
        .from("energy_records")
        .update({
          solana_signature: txSignature,
          solana_wallet: walletAddress,
          solana_network: "devnet",
        })
        .eq("id", recordId)
        .is("solana_signature", null)
        .select("id")
        .maybeSingle();

      if (saveError) {
        throw new Error(
          `TRANSAKSI SOLANA SUDAH DIKIRIM, TETAPI GAGAL MENYIMPAN SIGNATURE KE SUPABASE.\n\n${getErrorMessage(saveError)}\n\nSignature: ${txSignature}`
        );
      }

      if (!savedRecord) {
        throw new Error(
          `Database tidak mengembalikan data yang diperbarui. Mungkin signature sudah tersimpan atau kondisi UPDATE tidak cocok.\n\nSignature: ${txSignature}`
        );
      }

      // 13. Tunggu konfirmasi blockchain
      setMessage(
        "Signature tersimpan. Menunggu konfirmasi jaringan Solana..."
      );

      const confirmation = await connection.confirmTransaction(
        {
          signature: txSignature,
          blockhash,
          lastValidBlockHeight,
        },
        "confirmed"
      );

      if (confirmation.value.err) {
        throw new Error(
          `Transaksi mengalami kegagalan di jaringan Solana.\nSignature: ${txSignature}`
        );
      }

      // 14. Simpan waktu konfirmasi
      const {
        error: confirmSaveError,
      } = await supabase
        .from("energy_records")
        .update({
          solana_confirmed_at: new Date().toISOString(),
        })
        .eq("id", recordId)
        .eq("solana_signature", txSignature);

      if (confirmSaveError) {
        throw new Error(
          `Transaksi sudah dikonfirmasi di Solana, tetapi waktu konfirmasi gagal disimpan ke Supabase.\n\n${getErrorMessage(confirmSaveError)}\n\nSignature: ${txSignature}`
        );
      }

      setMessage(
        "Berhasil! Hash integritas sudah tercatat dan dikonfirmasi di Solana Devnet."
      );
    } catch (err) {
      console.error(
        "Solana publishing error:",
        err
      );

      const errorMessage = getErrorMessage(err);

      setError(errorMessage);

      if (submittedSignature) {
        setMessage(
          "Signature sudah diperoleh. Jangan mengirim transaksi ulang sebelum memeriksa statusnya."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3 rounded-lg border p-4">
      <div>
        <h3 className="font-semibold">
          Blockchain Solana
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          Catat hash integritas data ke Solana Devnet melalui Phantom Wallet.
        </p>
      </div>

      <button
        type="button"
        onClick={() => void publishHash()}
        disabled={loading || Boolean(signature)}
        className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading
          ? "Memproses transaksi..."
          : signature
            ? "Transaksi Sudah Dikirim"
            : "Simpan Hash ke Solana"}
      </button>

      {message && (
        <p className="break-words whitespace-pre-line text-sm text-green-600">
          {message}
        </p>
      )}

      {error && (
        <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </pre>
      )}

      {signature && (
        <div className="space-y-2 text-sm">
          <p className="font-medium">
            Transaction Signature
          </p>

          <p className="break-all font-mono text-xs">
            {signature}
          </p>

          <a
            href={`${EXPLORER_URL}${signature}?cluster=devnet`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-primary underline"
          >
            Lihat transaksi di Solana Explorer
          </a>
        </div>
      )}
    </div>
  );
}
