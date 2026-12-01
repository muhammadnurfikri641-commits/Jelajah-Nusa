(() => {
  const kunci = 'jn-tampilan';
  const setelan = { navbar: true, gerak: true, kontras: false, orang: 1 };
  const baca = () => {
    try { Object.assign(setelan, JSON.parse(localStorage.getItem(kunci) || '{}')); } catch {}
  };
  const simpan = () => {
    setelan.navbar = document.querySelector('#ubahNavbar').checked;
    setelan.gerak = document.querySelector('#gerakHalus').checked;
    setelan.kontras = document.querySelector('#kontrasTinggi').checked;
    setelan.orang = Math.min(10, Math.max(1, Number(document.querySelector('#orangAwal').value) || 1));
    try { localStorage.setItem(kunci, JSON.stringify(setelan)); } catch {}
    document.documentElement.classList.toggle('kontras-tinggi', setelan.kontras);
    document.documentElement.classList.toggle('gerak-mati', !setelan.gerak);
    document.querySelector('#statusSetelan').textContent = 'Pengaturan tersimpan.';
  };

  baca();
  document.querySelector('#ubahNavbar').checked = setelan.navbar;
  document.querySelector('#gerakHalus').checked = setelan.gerak;
  document.querySelector('#kontrasTinggi').checked = setelan.kontras;
  document.querySelector('#orangAwal').value = setelan.orang;
  document.querySelector('#formSetelan').addEventListener('change', simpan);
})();
