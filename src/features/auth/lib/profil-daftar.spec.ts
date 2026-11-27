import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  BELANJA_BULANAN_OPSI,
  MEREK_DETERJEN,
  MEREK_LAINNYA,
  PROVINSI_ASAL,
  SUMBER_INFO_OPSI,
  kapasitasKg,
  kotaAsalUntuk,
  merekTerpilih,
} from "./profil-daftar";

/** Revisi form daftar RGP 25 Nov 2026. Nilai harus sama dengan crm-rsq `src/lib/rmc-profil-daftar.ts`. */
describe("pilihan profil laundry", () => {
  it("tiga provinsi; kota per provinsi 6 / 27 / 8", () => {
    assert.deepEqual(PROVINSI_ASAL, ["DKI Jakarta", "Jawa Barat", "Banten"]);
    assert.equal(kotaAsalUntuk("DKI Jakarta").length, 6);
    assert.equal(kotaAsalUntuk("Jawa Barat").length, 27);
    assert.equal(kotaAsalUntuk("Banten").length, 8);
  });

  it("kota mengikuti provinsi; provinsi kosong/tak dikenal → tanpa kota", () => {
    assert.ok(kotaAsalUntuk("Banten").includes("Kota Tangerang Selatan"));
    assert.ok(!kotaAsalUntuk("Banten").includes("Kota Bekasi"));
    assert.deepEqual(kotaAsalUntuk(""), []);
    assert.deepEqual(kotaAsalUntuk("Jawa Tengah"), []);
  });

  it("merek deterjen preset + opsi isi sendiri", () => {
    assert.deepEqual(MEREK_DETERJEN, ["Rinso", "Berkah", "Smart Kijang"]);
    assert.equal(merekTerpilih("Berkah", "abaikan"), "Berkah");
    assert.equal(merekTerpilih(MEREK_LAINNYA, "  So Klin "), "So Klin");
    assert.equal(merekTerpilih(MEREK_LAINNYA, "   "), undefined);
    assert.equal(merekTerpilih("", ""), undefined);
  });

  it("kode belanja bulanan & sumber informasi sama dengan backend", () => {
    assert.deepEqual(BELANJA_BULANAN_OPSI.map((o) => o.value), ["RP_1_5_JT", "RP_5_10_JT", "DI_ATAS_10_JT"]);
    // "Event" dibuang dari form (Adi, 26 Nov 2026); backend tetap menerima EVENT untuk data lama.
    assert.deepEqual(SUMBER_INFO_OPSI.map((o) => o.value), ["ADS", "COMMUNITY_EVENT", "SOSMED", "BROADCAST"]);
    assert.match(SUMBER_INFO_OPSI.find((o) => o.value === "COMMUNITY_EVENT")!.label, /Commeet\/Kulique/);
  });

  it("kapasitas: angka bulat 1–100.000 kg, selain itu null", () => {
    assert.equal(kapasitasKg("50"), 50);
    assert.equal(kapasitasKg(" 120 "), 120);
    assert.equal(kapasitasKg("100000"), 100000);
    for (const salah of ["", "0", "-5", "12.5", "12,5", "abc", "100001"]) assert.equal(kapasitasKg(salah), null, salah);
  });
});
