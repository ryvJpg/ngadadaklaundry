/**
 * ═══════════════════════════════════════════════════════════
 * KONFIGURASI FORM ORDER - NGADADAK Laundry
 * ═══════════════════════════════════════════════════════════
 * 
 * Pilih metode pengiriman data dengan mengubah SUBMISSION_METHOD:
 * 
 * 1. 'whatsapp'       → Kirim ke WhatsApp (REKOMENDASI - Paling praktis)
 * 2. 'backend-api'    → Kirim ke Backend API/Server
 * 3. 'email'          → Kirim via Email (mailto)
 * 4. 'google-sheets'  → Simpan ke Google Sheets
 * 5. 'formspree'      → Kirim via Formspree (third-party)
 * 
 * Lihat file KONFIGURASI_FORM.md untuk panduan lengkap.
 */

const SUBMISSION_METHOD = 'whatsapp'; // ← UBAH DI SINI sesuai kebutuhan

// Nomor WhatsApp untuk menerima order (format: 6281331020249)
const WHATSAPP_NUMBER = '6281331020249';

// URL Backend API (jika menggunakan metode backend-api)
const API_ENDPOINT = 'https://your-backend-api.com/api/orders';

// URL Formspree (jika menggunakan metode formspree)
const FORMSPREE_ID = 'your-formspree-id';

function handleDemoSubmit(event) {
  event.preventDefault();
  
  // Ambil elemen form dengan null check
  const namaEl = document.getElementById('nama');
  const waEl = document.getElementById('wa');
  const alamatEl = document.getElementById('alamat');
  const layananEl = document.getElementById('layanan');
  const beratEl = document.getElementById('berat');
  const catatanEl = document.getElementById('catatan');
  
  // Validasi apakah semua element ada
  if (!namaEl || !waEl || !alamatEl || !layananEl || !beratEl || !catatanEl) {
    alert('Error: Form tidak lengkap. Silakan refresh halaman.');
    return;
  }
  
  // Ambil values dengan trim untuk text fields
  const nama = (namaEl.value || '').toString().trim();
  const wa = (waEl.value || '').toString().trim();
  const alamat = (alamatEl.value || '').toString().trim();
  // Untuk select, ambil langsung value-nya dari element (tidak perlu trim)
  const layanan = layananEl.value || '';
  const beratStr = (beratEl.value || '').toString().trim();
  const catatan = (catatanEl.value || '').toString().trim();

  // Validasi form dengan pesan spesifik
  let errorMessage = '';
  let firstErrorField = null;
  
  // Validasi nama
  if (nama.length === 0) {
    errorMessage += '• Nama pelanggan harus diisi\n';
    if (!firstErrorField) firstErrorField = namaEl;
  }
  
  // Validasi WhatsApp
  if (wa.length === 0) {
    errorMessage += '• Nomor WhatsApp harus diisi\n';
    if (!firstErrorField) firstErrorField = waEl;
  }
  
  // Validasi alamat
  if (alamat.length === 0) {
    errorMessage += '• Alamat lengkap harus diisi\n';
    if (!firstErrorField) firstErrorField = alamatEl;
  }
  
  // Validasi layanan: harus dipilih (cek selectedIndex saja, paling reliable)
  // Option pertama (index 0) adalah "Pilih jenis layanan" dengan value=""
  // Jika selectedIndex === 0, berarti masih di option placeholder yang belum dipilih
  if (layananEl.selectedIndex === 0) {
    errorMessage += '• Jenis layanan harus dipilih\n';
    if (!firstErrorField) firstErrorField = layananEl;
  }
  
  // Validasi berat: harus diisi dan harus angka valid >= 1
  if (beratStr.length === 0) {
    errorMessage += '• Perkiraan berat harus diisi\n';
    if (!firstErrorField) firstErrorField = beratEl;
  } else {
    const beratNum = parseFloat(beratStr);
    if (isNaN(beratNum) || beratNum < 1) {
      errorMessage += '• Perkiraan berat harus angka minimal 1 kg\n';
      if (!firstErrorField) firstErrorField = beratEl;
    }
  }
  
  // Tampilkan error jika ada
  if (errorMessage.length > 0) {
    alert('Mohon lengkapi field berikut:\n\n' + errorMessage);
    if (firstErrorField) {
      firstErrorField.focus();
      setTimeout(() => {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
    return;
  }

  // Pastikan berat adalah angka valid (sudah divalidasi di atas, jadi pasti valid)
  const beratNum = parseFloat(beratStr);
  const berat = beratNum.toString();

  // Ambil ulang layanan dari select element untuk memastikan value yang benar
  // (setelah validasi berhasil, pastikan kita ambil value yang terpilih)
  const layananFinal = layananEl.value || '';

  // Jika semua valid, buat object formData
  const formData = {
    nama: nama,
    wa: wa,
    alamat: alamat,
    layanan: layananFinal,
    berat: berat,
    catatan: catatan || '-'
  };

  // Kirim data sesuai metode yang dipilih
  switch (SUBMISSION_METHOD) {
    case 'whatsapp':
      submitViaWhatsApp(formData);
      break;
    case 'backend-api':
      submitViaAPI(formData);
      break;
    case 'email':
      submitViaEmail(formData);
      break;
    case 'google-sheets':
      submitViaGoogleSheets(formData);
      break;
    case 'formspree':
      submitViaFormspree(formData);
      break;
    default:
      alert('Metode pengiriman belum dikonfigurasi!');
  }
}

// OPSI 1: Kirim via WhatsApp (PALING PRAKTIS)
function submitViaWhatsApp(formData) {
  const namaLayanan = {
    'kiloan-harian': 'Laundry kiloan harian',
    'cuci-saja': 'Cuci saja',
    'setrika-saja': 'Setrika saja',
    'kilat-ngadadak': 'Kilat / NGADADAK'
  };

  const message = `*ORDER LOUNDRY BARU - NGADADAK Laundry*

👤 *Nama:* ${formData.nama}
📱 *WhatsApp:* ${formData.wa}
📍 *Alamat:* ${formData.alamat}
🧺 *Layanan:* ${namaLayanan[formData.layanan] || formData.layanan}
⚖️ *Berat:* ${formData.berat} kg
📝 *Catatan:* ${formData.catatan || '-'}

_Order diterima pada ${new Date().toLocaleString('id-ID')}_`;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
  
  // Reset form setelah kirim
  alert('Terima kasih! Form akan dibuka di WhatsApp. Silakan kirim pesan untuk konfirmasi order Anda.');
  document.querySelector('form').reset();
}

// OPSI 2: Kirim ke Backend API
async function submitViaAPI(formData) {
  try {
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...formData,
        timestamp: new Date().toISOString()
      })
    });

    if (response.ok) {
      const result = await response.json();
      alert('Order berhasil dikirim! Nomor order: ' + (result.orderId || 'Tunggu konfirmasi'));
      document.querySelector('form').reset();
    } else {
      throw new Error('Gagal mengirim data');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Terjadi kesalahan saat mengirim order. Silakan coba lagi atau hubungi via WhatsApp.');
  }
}

// OPSI 3: Kirim via Email (menggunakan mailto, atau service seperti EmailJS)
function submitViaEmail(formData) {
  // Menggunakan mailto sebagai fallback
  const subject = `Order Laundry Baru - ${formData.nama}`;
  const body = `Nama: ${formData.nama}\nWhatsApp: ${formData.wa}\nAlamat: ${formData.alamat}\nLayanan: ${formData.layanan}\nBerat: ${formData.berat} kg\nCatatan: ${formData.catatan || '-'}`;
  
  window.location.href = `mailto:info@ngadadaklaundry.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  alert('Form akan dibuka di email client Anda.');
}

// OPSI 4: Kirim ke Google Sheets (menggunakan Google Apps Script)
function submitViaGoogleSheets(formData) {
  // Butuh Google Apps Script endpoint
  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';
  
  fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData)
  })
  .then(() => {
    alert('Order berhasil dikirim! Data akan tersimpan di sistem.');
    document.querySelector('form').reset();
  })
  .catch(() => {
    alert('Terjadi kesalahan. Silakan coba lagi atau hubungi via WhatsApp.');
  });
}

// OPSI 5: Kirim via Formspree (third-party service)
async function submitViaFormspree(formData) {
  try {
    const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      alert('Order berhasil dikirim! Kami akan menghubungi Anda segera.');
      document.querySelector('form').reset();
    } else {
      throw new Error('Gagal mengirim');
    }
  } catch (error) {
    alert('Terjadi kesalahan. Silakan coba lagi atau hubungi via WhatsApp.');
  }
}

function scrollToOrder() {
  var section = document.getElementById("order");
  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// Set tahun otomatis di footer
var yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}


