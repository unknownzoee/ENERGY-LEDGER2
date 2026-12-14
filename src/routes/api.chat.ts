
import "dotenv/config";
import { createFileRoute } from "@tanstack/react-router";

const MODELS = [
  "gemini-3.8-flash",
  "gemini-3.5-flash-lite",
];

const SYSTEM_INSTRUCTION = `
Kamu adalah Energy AI Assistant pada website Energy Ledger.

KONTEKS APLIKASI:
Energy Ledger adalah aplikasi demo pencatatan konsumsi listrik menggunakan
konsep blockchain. Data pelanggan dan catatan konsumsi dikirim oleh aplikasi.

TUGAS:
1. Menjawab pertanyaan tentang konsumsi listrik.
2. Menganalisis total dan rata-rata konsumsi kWh.
3. Membandingkan konsumsi antarperiode.
4. Memberikan rekomendasi penghematan listrik.
5. Menjelaskan status valid atau invalid pada blockchain.
6. Membantu admin memahami kemungkinan manipulasi data.

ATURAN:
- Selalu gunakan bahasa Indonesia.
- Jawab dengan ramah, jelas, dan terstruktur.
- Gunakan data yang diberikan aplikasi sebagai sumber analisis.
- Jangan mengarang data konsumsi, tarif, tagihan, atau status blockchain.
- Jika tarif rupiah per kWh tidak tersedia, jangan mengarang nominal tagihan.
- Jika status blockchain pending, jangan menyebutnya valid atau invalid.
- Jelaskan bahwa blockchain pada aplikasi ini merupakan simulasi demo,
  bukan bukti bahwa data sudah tersimpan pada blockchain publik.
- Berikan saran yang praktis dan mudah dilakukan.
`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const apiKey = process.env["GEMINI_API_KEY"];

          if (!apiKey) {
            return Response.json(
              {
                success: false,
                error: "GEMINI_API_KEY tidak ditemukan. Periksa file .env.",
              },
              { status: 500 },
            );
          }

          const body = await request.json();

          const message = body?.message;
          const context = body?.context ?? {};

          if (
            typeof message !== "string" ||
            !message.trim() ||
            message.length > 4000
          ) {
            return Response.json(
              {
                success: false,
                error: "Pesan harus diisi dan maksimal 4000 karakter.",
              },
              { status: 400 },
            );
          }

          const contextText = JSON.stringify(context);

          if (contextText.length > 30000) {
            return Response.json(
              {
                success: false,
                error: "Data analisis terlalu besar untuk dikirim.",
              },
              { status: 413 },
            );
          }

          const prompt = `
DATA ENERGY LEDGER DARI APLIKASI:
${contextText}

PERTANYAAN PENGGUNA:
${message.trim()}

Jawab berdasarkan pertanyaan dan data aplikasi di atas.
Jika data tidak tersedia, katakan dengan jujur.
`;

          let lastError = "Gemini belum memberikan jawaban.";

          for (const model of MODELS) {
            const response = await fetch(
              `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  "x-goog-api-key": apiKey,
                },
                body: JSON.stringify({
                  systemInstruction: {
                    parts: [{ text: SYSTEM_INSTRUCTION }],
                  },
                  contents: [
                    {
                      role: "user",
                      parts: [{ text: prompt }],
                    },
                  ],
                  generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 2048,
                  },
                }),
                signal: AbortSignal.timeout(60000),
              },
            );

            const result = await response.json();

            if (response.ok) {
              const reply = result?.candidates?.[0]?.content?.parts
                ?.map((part: { text?: string }) => part.text || "")
                .join("")
                .trim();

              if (reply) {
                return Response.json({
                  success: true,
                  reply,
                  model,
                });
              }

              lastError = "Gemini tidak memberikan jawaban.";
              continue;
            }

            const apiMessage =
              result?.error?.message ||
              `Gemini API mengalami kesalahan (${response.status}).`;

            lastError = apiMessage;

            console.error(`Gemini ${model} Error:`, result);

            // Coba model cadangan jika model utama sedang sibuk
            // atau tidak tersedia untuk API key ini.
            if (![404, 429, 500, 502, 503, 504].includes(response.status)) {
              return Response.json(
                {
                  success: false,
                  error: apiMessage,
                },
                { status: response.status },
              );
            }
          }

          return Response.json(
            {
              success: false,
              error: `Semua model Gemini gagal merespons. Detail: ${lastError}`,
            },
            { status: 503 },
          );
        } catch (error) {
          console.error("========== GEMINI SERVER ERROR ==========");
          console.error(error);

          return Response.json(
            {
              success: false,
              error:
                error instanceof Error
                  ? error.message
                  : "Terjadi kesalahan pada server AI.",
            },
            { status: 500 },
          );
        }
      },
    },
  },
});
