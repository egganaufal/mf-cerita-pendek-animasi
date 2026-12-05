# Cerita Pendek Terbaik untuk Animasi AI — Design Notes

## The chosen story: "Penambal Payung"

**Exact character count: 827** (well within the 1–1000 gate).

> Di ujung gang sempit, Pak Darma menambal payung-payung rusak. Setiap payung yang ia perbaiki menyimpan kenangan pemiliknya: payung kuning milik pengantin yang kehujanan di hari pernikahan, payung biru anak sekolah yang selalu lupa dibawa pulang.
>
> Suatu sore, seorang gadis kecil datang membawa payung merah yang robek parah. "Ini payung Ibu," katanya pelan. "Ibu bilang, kalau payung ini diperbaiki, Ibu akan pulang."
>
> Pak Darma membuka payung itu. Di balik kain merah yang pudar, tertulis nama yang ia kenal baik: Ratna — nama istrinya yang hilang dalam hujan sepuluh tahun lalu.
>
> Tangannya gemetar. Jarum dan benang menari. Malam itu, saat jahitan terakhir selesai, payung merah itu terbuka sendiri — dan hujan di luar berhenti, seolah langit akhirnya mengizinkan seseorang pulang.
>
> Gadis itu tersenyum. "Terima kasih, Ayah."

## Why this story

- **Complete arc:** setup (a repairman whose umbrellas hold memories) → inciting
  incident (the girl with the red umbrella) → revelation (the name Ratna, his
  lost wife) → climax (the last stitch, the umbrella opening by itself, the
  rain stopping) → landing line ("Terima kasih, Ayah.") that reframes
  everything in three words.
- **Originality:** the premise — a repairman who mends umbrellas that carry
  their owners' memories — is a fresh magical-realist device, and the twist
  (the customer is his own daughter, the umbrella his late wife's) is earned
  by the setup rather than bolted on.
- **Emotion shown, not announced:** grief and reunion are carried by physical
  action — trembling hands, needle and thread, a self-opening umbrella, rain
  stopping — never by telling the reader how to feel.
- **Highly visual, shot by shot:** a narrow alley, a small workshop hung with
  coloured umbrellas, a torn red umbrella, a faded name stitched inside the
  cloth, a final image of the umbrella blooming open as the rain stops. An
  animator can storyboard every paragraph without inventing anything.
- **Characters alive through action:** Pak Darma is defined by patient,
  repetitive craft; the girl by her quiet faith in her mother's promise.

## Alternative ideas considered and rejected

1. **"Penjaga Mercusuar yang berbicara dengan laut"** — a lighthouse keeper's
   daughter who leaves messages in bottles for the sea, and the sea answers.
   Rejected: the sea-as-character is hard to animate as a *character* with a
   face and movement, and the ending leans on narration rather than a visible
   turn.
2. **"Robot di sawah yang jatuh cinta pada orang-orangan sawah"** — a scarecrow
   robot that learns to scare birds, then protects the scarecrow from being
   burned at harvest. Rejected: charming and very visual, but the emotional
   beat (a machine learning attachment) is a familiar template in AI-animation
   entries and would read as predictable against the judge's originality
   criterion.
3. **"Nenek yang melipat perahu kertas untuk cucunya yang di seberang"** — a
   grandmother folds paper boats that sail across a river to her grandchild.
   Rejected: gentle but too quiet — no real turn or surprise, and the paper-boat
   image, while pretty, is a well-worn metaphor.

## Verification

- `main.ts` writes the story verbatim to `/output/entry.txt` (absolute path,
  `mkdirSync` recursive).
- Local runs (from the entry dir and from `/`) both produce the file; the
  content is 827 characters, UTF-8, non-whitespace — inside the 1–1000 gate.
