(() => {
  'use strict';

  const emailTujuan = 'hello@jelajahnusa.id';

  const daftarPaket = [
    {
      id: 'bali',
      name: 'Bali Escape',
      destination: 'Bali, Indonesia',
      duration: '3 Hari 2 Malam',
      price: 'Rp2.450.000',
      highlight: 'Pantai, budaya, dan sunset',
      description: 'Temukan sisi terbaik Bali dalam perjalanan santai yang memadukan pantai tropis, tradisi lokal, dan matahari terbenam yang tak terlupakan.',
      image: 'assets/images/bali.jpg',
      alt: 'Lanskap hijau Bali'
    },
    {
      id: 'bromo',
      name: 'Bromo Sunrise Trip',
      destination: 'Jawa Timur, Indonesia',
      duration: '2 Hari 1 Malam',
      price: 'Rp1.350.000',
      highlight: 'Sunrise dan lautan pasir',
      description: 'Saksikan matahari terbit dari sudut pandang terbaik, lalu jelajahi lautan pasir dan lanskap vulkanik Taman Nasional Bromo Tengger Semeru.',
      image: 'assets/images/bromo.jpg',
      alt: 'Gunung Bromo saat matahari terbit'
    },
    {
      id: 'raja-ampat',
      name: 'Raja Ampat Discovery',
      destination: 'Papua Barat Daya, Indonesia',
      duration: '4 Hari 3 Malam',
      price: 'Rp5.750.000',
      highlight: 'Island hopping dan snorkeling',
      description: 'Jelajahi gugusan pulau yang menawan, nikmati waktu di atas air sebening kristal, dan temukan kehidupan bawah laut Raja Ampat.',
      image: 'assets/images/raja-ampat.jpg',
      alt: 'Gugusan pulau karst dan laut biru Raja Ampat'
    },
    {
      id: 'labuan-bajo',
      name: 'Labuan Bajo Explorer',
      destination: 'Nusa Tenggara Timur, Indonesia',
      duration: '3 Hari 2 Malam',
      price: 'Rp3.950.000',
      highlight: 'Pulau Komodo dan sailing',
      description: 'Berlayar melintasi pulau-pulau eksotis, mengunjungi habitat komodo, dan menikmati panorama laut Labuan Bajo yang istimewa.',
      image: 'assets/images/labuan-bajo.jpg',
      alt: 'Pulau tropis di Indonesia'
    }
  ];

  const ambil = (selector) => document.querySelector(selector);
  const bootstrap = window.bootstrap;
  const mediaGerak = matchMedia('(prefers-reduced-motion: reduce)');
  const kurangiAnimasi = () => mediaGerak.matches;
  const namaIkon = {
    pin: ['fa-solid', 'fa-location-dot'],
    clock: ['fa-regular', 'fa-clock'],
    tag: ['fa-solid', 'fa-tag'],
    close: ['fa-solid', 'fa-xmark']
  };
  const ikon = (id) => `<i class="icon ${namaIkon[id].join(' ')}" aria-hidden="true"></i>`;
  const buatIkon = (id) => {
    const element = document.createElement('i');
    element.className = `icon ${namaIkon[id].join(' ')}`;
    element.setAttribute('aria-hidden', 'true');
    return element;
  };
  const angkaRupiah = (paket) => Number(paket.price.replace(/\D/g, ''));
  const tautanEmail = `<a href="mailto:${emailTujuan}">${emailTujuan}</a>`;
  /* Paket: memuat / kosong / galat */
  const daftarPaketEl = ambil('#listPaket');
  const statusPaketEl = ambil('#statusPaket');

  function tampilkanStatus(html, isError = false) {
    daftarPaketEl.hidden = true;
    statusPaketEl.hidden = false;
    statusPaketEl.className = isError ? 'status text-body' : 'status';
    statusPaketEl.innerHTML = html;
  }

  function tampilkanPaket(daftarPaket) {
    if (!daftarPaket.length) {
      tampilkanStatus(`Belum ada paket yang tersedia. Hubungi kami di ${tautanEmail} untuk rencana perjalanan khusus.`);

      return;
    }

    daftarPaketEl.innerHTML = daftarPaket.map((paket) => `
      <li class="kartu-paket">
        <img class="foto-paket" src="${paket.image}" alt="${paket.alt}" loading="lazy" width="520" height="390">
        <div class="isi-paket">
          <h3>${paket.name}</h3>
          <p class="info-paket"><span>${ikon('pin')}${paket.destination}</span><span>${ikon('clock')}${paket.duration}</span></p>
          <p class="unggulan-paket">${paket.highlight}</p>
        </div>
        <div class="area-harga">
          <p class="harga-paket"><small>Harga per orang</small><strong>${paket.price}</strong></p>
          <button class="btn btn-garis" type="button" data-booking-package="${paket.id}">Pesan paket</button>
        </div>
      </li>`).join('');
    statusPaketEl.hidden = true;
    daftarPaketEl.hidden = false;

    // Harga hero dihitung dari data yang sama
    const paketTermurah = daftarPaket.reduce((min, paket) => (angkaRupiah(paket) < angkaRupiah(min) ? paket : min));
    const hargaMulai = ambil('#hargaMulai');

    hargaMulai.innerHTML = `Paket mulai dari <strong>${paketTermurah.price}</strong> per orang.`;
    hargaMulai.hidden = false;
  }

  try {
    tampilkanPaket(daftarPaket);
  } catch (error) {
    console.error(error);
    tampilkanStatus(`Daftar paket belum bisa ditampilkan. Muat ulang halaman atau hubungi ${tautanEmail}.`, true);
  }

  const modalEl = ambil('#modalDest');
  const modal = bootstrap && new bootstrap.Modal(modalEl);
  let paketDipilih = null;

  const keDestinasi = () => ambil('#destinasi').scrollIntoView({ behavior: kurangiAnimasi() ? 'auto' : 'smooth' });
  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-package], [data-booking-package]');

    if (!button) return;

    const kodePaket = button.dataset.package || button.dataset.bookingPackage;
    paketDipilih = daftarPaket.find((paket) => paket.id === kodePaket);

    if (!paketDipilih) return;

    ambil('#fotoDest').src = paketDipilih.image;
    ambil('#fotoDest').alt = paketDipilih.alt;
    ambil('#lokasiDest').textContent = paketDipilih.destination;
    ambil('#judulDest').textContent = paketDipilih.name;
    ambil('#durasiDest').textContent = paketDipilih.duration;
    ambil('#hargaDest').textContent = paketDipilih.price;
    ambil('#infoDest').textContent = paketDipilih.description;

    if (modal) modal.show();
    else keDestinasi();
  });

  const artikelGaleri = {
    barong: ['Bali', 'Pertunjukan Barong', 'Pertunjukan Barong memadukan tari, gamelan, kostum, dan cerita tradisional Bali. Ini salah satu cara menarik untuk mengenal seni pertunjukan setempat.', 'Jadwal dan lokasi pertunjukan dapat berbeda. Periksa informasi terbaru sebelum berkunjung.'],
    bromo: ['Jawa Timur', 'Menjelajah lautan pasir Bromo', 'Hamparan pasir di kawasan Bromo memberi pemandangan berbeda dari pegunungan pada umumnya. Pengunjung dapat menjelajah dengan berjalan atau kendaraan wisata yang tersedia.', 'Udara sebelum matahari terbit bisa sangat dingin. Gunakan pakaian hangat dan ikuti arahan petugas.'],
    gwk: ['Bali', 'Garuda Wisnu Kencana', 'Kawasan Garuda Wisnu Kencana dikenal dengan patung besar dan ruang pertunjukan. Pengunjung dapat melihat karya seni sekaligus mengenal kisah budaya yang menginspirasinya.', 'Periksa jadwal acara sebelum datang agar bisa menyesuaikan waktu kunjungan.'],
    komodo: ['Nusa Tenggara Timur', 'Komodo di habitat aslinya', 'Taman Nasional Komodo melindungi komodo dan lingkungan pulau-pulau di sekitarnya. Kunjungan dilakukan bersama pemandu agar pengunjung dapat mengamati satwa dengan aman.', 'Jaga jarak, jangan memberi makan satwa, dan ikuti instruksi pemandu.'],
    karang: ['Papua Barat Daya', 'Kehidupan bawah laut Raja Ampat', 'Perairan Raja Ampat dikenal dengan gugusan pulau dan beragam kehidupan laut. Snorkeling memberi kesempatan melihat terumbu karang dari permukaan.', 'Jangan menyentuh atau menginjak karang agar ekosistemnya terjaga.'],
    viewpoint: ['Papua Barat Daya', 'Gugusan pulau Raja Ampat', 'Dari viewpoint, pulau-pulau karst Raja Ampat terlihat membentuk gugusan di tengah laut. Pemandangan ini menjadi cara menikmati bentang alam kepulauan dari darat.', 'Gunakan alas kaki nyaman untuk jalur menuju titik pandang dan bawa kembali sampahmu.']
  };
  const modalArtikel = bootstrap && new bootstrap.Modal(ambil('#modalArtikel'));
  document.addEventListener('click', (event) => {
    const tombol = event.target.closest('[data-artikel]');
    if (!tombol) return;
    const cerita = artikelGaleri[tombol.dataset.artikel];
    if (!cerita) return;
    ambil('#lokasiArtikel').textContent = cerita[0];
    ambil('#judulArtikel').textContent = cerita[1];
    const foto = tombol.querySelector('img');
    ambil('#fotoArtikel').src = foto.src;
    ambil('#fotoArtikel').alt = cerita[1];
    ambil('#teksArtikel').replaceChildren(...cerita.slice(2).map((teks) => {
      const paragraf = document.createElement('p');
      paragraf.textContent = teks;
      return paragraf;
    }));
    modalArtikel?.show();
  });

  const modalPesanEl = ambil('#modalPesan');
  const modalPesan = bootstrap && new bootstrap.Modal(modalPesanEl);
  const formKontak = ambil('#formKontak');
  const formPesan = ambil('#formPesan');
  const pilihPaket = ambil('#pilihPaket');
  const namaPesan = ambil('#namaPesan');
  const jmlOrang = ambil('#jmlOrang');
  const kurangOrang = ambil('#kurangOrang');
  const tambahOrang = ambil('#tambahOrang');
  const tglBerangkat = ambil('#tglBerangkat');
  const ringkasanPaket = ambil('#ringkasPaket');
  const hasilPesan = ambil('#hasilPesan');
  const minOrang = Number(jmlOrang.min);
  const maxOrang = Number(jmlOrang.max);

  const formatTanggal = (tanggal = new Date()) => {
    const year = tanggal.getFullYear();
    const month = String(tanggal.getMonth() + 1).padStart(2, '0');
    const day = String(tanggal.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const cekTanggalBerangkat = () => tglBerangkat.value !== '' && tglBerangkat.value >= formatTanggal();

  tglBerangkat.min = formatTanggal();
  tglBerangkat.addEventListener('input', () => {
    const valid = cekTanggalBerangkat();
    tglBerangkat.classList.toggle('is-invalid', !valid);
    tglBerangkat.setAttribute('aria-invalid', String(!valid));
  });

  ambil('#errOrang').textContent = `Jumlah orang harus bilangan bulat antara ${minOrang} dan ${maxOrang}.`;

  daftarPaket.forEach((paket) => pilihPaket.append(new Option(paket.name, paket.name)));

  const hitungOrang = () => Number(jmlOrang.value);
  const jumlahValid = () => jmlOrang.value.trim() !== '' && Number.isInteger(hitungOrang()) && hitungOrang() >= minOrang && hitungOrang() <= maxOrang;
  const formatUang = (value) => `Rp${value.toLocaleString('id-ID')}`;

  function perbaruiPesanan() {
    const paket = daftarPaket.find((pkg) => pkg.name === pilihPaket.value);

    kurangOrang.disabled = !(hitungOrang() > minOrang);
    tambahOrang.disabled = !(hitungOrang() < maxOrang);
    jmlOrang.classList.toggle('is-invalid', !jumlahValid());
    jmlOrang.setAttribute('aria-invalid', String(!jumlahValid()));
    jmlOrang.setAttribute('aria-describedby', 'errOrang');
    ringkasanPaket.hidden = !paket;

    if (!paket) return;

    ringkasanPaket.replaceChildren();
    const tempatPaket = document.createElement('span');
    tempatPaket.append(buatIkon('pin'), paket.destination);
    const durasiPaket = document.createElement('span');
    durasiPaket.append(buatIkon('clock'), paket.duration);
    const hargaPaket = document.createElement('span');
    hargaPaket.append(buatIkon('tag'), `${paket.price} per orang`);
    ringkasanPaket.append(tempatPaket, durasiPaket, hargaPaket);

    if (jumlahValid()) {
      const total = document.createElement('span');
      total.className = 'total-paket';
      const totalPrice = document.createElement('strong');
      totalPrice.textContent = formatUang(angkaRupiah(paket) * hitungOrang());
      total.append(`Perkiraan total (${hitungOrang()} orang): `, totalPrice);
      ringkasanPaket.append(total);
    }
  }

  [pilihPaket, jmlOrang].forEach((kolom) => kolom.addEventListener('input', perbaruiPesanan));
  namaPesan.addEventListener('input', () => {
    if (namaPesan.value.trim().length < 3) return;
    namaPesan.classList.remove('is-invalid');
    namaPesan.setAttribute('aria-invalid', 'false');
  });
  pilihPaket.addEventListener('change', () => {
    if (!daftarPaket.some((paket) => paket.name === pilihPaket.value)) return;
    pilihPaket.classList.remove('is-invalid');
    pilihPaket.setAttribute('aria-invalid', 'false');
  });
  formPesan.addEventListener('reset', () => setTimeout(() => {
    tglBerangkat.min = formatTanggal();
    formPesan.hidden = false;
    hasilPesan.hidden = true;
    hasilPesan.replaceChildren();
    [pilihPaket, namaPesan, jmlOrang, tglBerangkat].forEach((kolom) => {
      kolom.classList.remove('is-invalid');
      kolom.removeAttribute('aria-invalid');
    });
    perbaruiPesanan();
  }));

  document.querySelectorAll('.atur-orang [data-step]').forEach((button) => button.addEventListener('click', () => {
    const next = (jumlahValid() ? hitungOrang() : minOrang) + Number(button.dataset.step);

    jmlOrang.value = Math.min(maxOrang, Math.max(minOrang, next));
    jmlOrang.dispatchEvent(new Event('input', { bubbles: true }));
  }));

  perbaruiPesanan();

  function bukaPemesanan(choice = null) {
    formPesan.reset();
    if (choice) pilihPaket.value = choice.name;
    pilihPaket.classList.remove('is-invalid');
    pilihPaket.setAttribute('aria-invalid', 'false');
    perbaruiPesanan();
    modalPesan?.show();
    const firstField = choice ? namaPesan : pilihPaket;
    setTimeout(() => firstField.focus({ preventScroll: true }), kurangiAnimasi() ? 0 : 450);
  }

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-booking-open]');
    if (!button) return;

    bukaPemesanan();
  });

  ambil('#pesanDest').addEventListener('click', () => {
    if (!paketDipilih) return;

    const choice = paketDipilih;

    if (modal) {
      // Bootstrap hanya menampilkan satu modal; tunggu detail tertutup sebelum membuka form.
      modalEl.addEventListener('hidden.bs.modal', () => bukaPemesanan(choice), { once: true });
      modal.hide();
    } else {
      bukaPemesanan(choice);
    }
  });

  const kolomKontak = ['name', 'email', 'subject', 'message'].map((id) => ambil(`#${id}`));

  function cekKolomKontak(kolom) {
    const text = kolom.value.trim();

    return kolom.type === 'email' ? polaEmail.test(text) : text !== '';
  }

  kolomKontak.forEach((kolom) => kolom.addEventListener('input', () => {
    kolom.classList.remove('is-invalid');
    kolom.setAttribute('aria-invalid', 'false');
    ambil('#statusKontak').hidden = true;
  }));

  formKontak.addEventListener('submit', (event) => {
    event.preventDefault();

    const invalid = kolomKontak.filter((kolom) => !cekKolomKontak(kolom));

    kolomKontak.forEach((kolom) => {
      const bad = invalid.includes(kolom);

      kolom.classList.toggle('is-invalid', bad);
      kolom.setAttribute('aria-invalid', String(bad));
    });

    if (invalid.length) {
      invalid[0].focus();

      return;
    }

    ambil('#statusKontak').textContent = 'Terima kasih, pesanmu sudah terkirim, tunggu tim kami membalas melalui email yaaa.';
    ambil('#statusKontak').hidden = false;
    formKontak.reset();
  });

  formPesan.addEventListener('submit', (event) => {
    event.preventDefault();

    const namaValid = namaPesan.value.trim().length >= 3;
    const paketValid = daftarPaket.some((paket) => paket.name === pilihPaket.value);
    const orangValid = jumlahValid();
    const tanggalValid = cekTanggalBerangkat();
    const daftarKolom = [
      [namaPesan, namaValid],
      [pilihPaket, paketValid],
      [jmlOrang, orangValid],
      [tglBerangkat, tanggalValid]
    ];

    daftarKolom.forEach(([kolom, valid]) => {
      kolom.classList.toggle('is-invalid', !valid);
      kolom.setAttribute('aria-invalid', String(!valid));
    });

    const kolomSalahPertama = daftarKolom.find(([, valid]) => !valid)?.[0];
    if (kolomSalahPertama) {
      kolomSalahPertama.focus();

      return;
    }

    const paket = daftarPaket.find((pkg) => pkg.name === pilihPaket.value);
    const tanggal = new Date(`${tglBerangkat.value}T00:00:00`);
    const kepalaHasil = document.createElement('div');
    kepalaHasil.className = 'hasil-kepala';
    const judulHasil = document.createElement('h3');
    judulHasil.id = 'judulHasil';
    judulHasil.textContent = 'Ringkasan pemesanan';
    const statusHasil = document.createElement('span');
    statusHasil.className = 'hasil-status';
    statusHasil.textContent = 'Ringkasan saja';
    kepalaHasil.append(judulHasil, statusHasil);

    const catatanHasil = document.createElement('p');
    catatanHasil.className = 'hasil-catatan';
    catatanHasil.textContent = 'Data ini hanya ditampilkan di halaman dan tidak dikirim atau disimpan.';

    const ringkasanHasil = document.createElement('div');
    ringkasanHasil.className = 'hasil-ringkas';
    const namaPemesan = document.createElement('strong');
    namaPemesan.textContent = namaPesan.value.trim();
    const namaPaket = document.createElement('strong');
    namaPaket.textContent = paket.name;
    const tanggalBerangkat = document.createElement('strong');
    tanggalBerangkat.textContent = tanggal.toLocaleDateString('id-ID', {
      day: 'numeric', month: 'long', year: 'numeric'
    });
    ringkasanHasil.append('Atas nama ', namaPemesan, ' memesan ', namaPaket, ', berangkat tanggal ', tanggalBerangkat, '.');

    const rincianPesanan = document.createElement('dl');
    rincianPesanan.className = 'hasil-rincian';
    const dataRincian = [
      ['Destinasi', paket.destination],
      ['Durasi', paket.duration],
      ['Jumlah peserta', `${hitungOrang()} orang`],
      ['Harga per orang', paket.price]
    ];
    dataRincian.forEach(([teksLabel, teksIsi]) => {
      const baris = document.createElement('div');
      const label = document.createElement('dt');
      label.textContent = teksLabel;
      const isi = document.createElement('dd');
      isi.textContent = teksIsi;
      baris.append(label, isi);
      rincianPesanan.append(baris);
    });

    const total = document.createElement('div');
    total.className = 'hasil-total';
    const labelTotal = document.createElement('span');
    labelTotal.textContent = 'Perkiraan total';
    const nilaiTotal = document.createElement('strong');
    nilaiTotal.textContent = formatUang(angkaRupiah(paket) * hitungOrang());
    total.append(labelTotal, nilaiTotal);

    const tombolUlang = document.createElement('button');
    Object.assign(tombolUlang, { type: 'button', className: 'btn btn-garis w-100 mt-3', id: 'pesanUlang', textContent: 'Booking Lagi' });
    hasilPesan.replaceChildren(kepalaHasil, catatanHasil, ringkasanHasil, rincianPesanan, total, tombolUlang);
    formPesan.hidden = true;
    hasilPesan.hidden = false;
  });

  hasilPesan.addEventListener('click', (event) => {
    if (event.target.closest('#pesanUlang')) formPesan.reset();
  });

  const menuNav = [...document.querySelectorAll('#menuNav a.nav-link')];

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        menuNav.forEach((link) => link.removeAttribute('aria-current'));
        menuNav.find((link) => link.getAttribute('href') === `#${entry.target.id}`)?.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    document.querySelectorAll('main > section[id]').forEach((section) => spy.observe(section));
  }

  const header = ambil('.header-situs');
  let scrolled = false;
  let queued = false;

  const aturHeader = () => {
    queued = false;

    const y = window.scrollY;

    if (!scrolled && y > 56) scrolled = true;
    else if (scrolled && y < 16) scrolled = false;

    header.classList.toggle('is-scrolled', scrolled);
  };

  window.addEventListener('scroll', () => {
    if (queued) return;

    queued = true;
    requestAnimationFrame(aturHeader);
  }, { passive: true });
  aturHeader();

  const wa = ambil('.wa');
  const ponsel = matchMedia('(max-width: 767.98px)');
  let waPositionQueued = false;

  // Safari's bottom toolbar shrinks the visible viewport while scrolling.
  const aturPosisiWa = () => {
    if (!wa || waPositionQueued) return;

    waPositionQueued = true;
    requestAnimationFrame(() => {
      waPositionQueued = false;
      const view = window.visualViewport;
      const covered = ponsel.matches && view
        ? Math.max(0, window.innerHeight - view.height - view.offsetTop)
        : 0;

      wa.style.setProperty('--wa-browser-gap', `${Math.min(covered, 160)}px`);
    });
  };

  aturPosisiWa();
  window.addEventListener('resize', aturPosisiWa);
  window.visualViewport?.addEventListener('resize', aturPosisiWa);
  window.visualViewport?.addEventListener('scroll', aturPosisiWa);
  ponsel.addEventListener('change', aturPosisiWa);

  if (wa && 'IntersectionObserver' in window) {
    let tombolHeroTerlihat = false;
    const sembunyikanWa = () => wa.classList.toggle('is-tucked', ponsel.matches && tombolHeroTerlihat);

    new IntersectionObserver(([entry]) => {
      tombolHeroTerlihat = entry.isIntersecting;
      sembunyikanWa();
    }).observe(ambil('.aksi-hero'));
    ponsel.addEventListener('change', sembunyikanWa);
  }

  document.querySelectorAll('#navUtama a').forEach((link) => link.addEventListener('click', () => {
    const nav = ambil('#navUtama');

    if (nav.classList.contains('show')) bootstrap?.Collapse.getOrCreateInstance(nav).hide();
  }));
})();
