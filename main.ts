import { mkdirSync, writeFileSync } from "node:fs";

const STORY = `Di ujung gang sempit, Pak Darma menambal payung-payung rusak. Setiap payung yang ia perbaiki menyimpan kenangan pemiliknya: payung kuning milik pengantin yang kehujanan di hari pernikahan, payung biru anak sekolah yang selalu lupa dibawa pulang.

Suatu sore, seorang gadis kecil datang membawa payung merah yang robek parah. "Ini payung Ibu," katanya pelan. "Ibu bilang, kalau payung ini diperbaiki, Ibu akan pulang."

Pak Darma membuka payung itu. Di balik kain merah yang pudar, tertulis nama yang ia kenal baik: Ratna — nama istrinya yang hilang dalam hujan sepuluh tahun lalu.

Tangannya gemetar. Jarum dan benang menari. Malam itu, saat jahitan terakhir selesai, payung merah itu terbuka sendiri — dan hujan di luar berhenti, seolah langit akhirnya mengizinkan seseorang pulang.

Gadis itu tersenyum, air mata menetes di pipinya. "Terima kasih, Ayah."`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
console.log(`Wrote /output/entry.txt (${STORY.length} characters)`);
