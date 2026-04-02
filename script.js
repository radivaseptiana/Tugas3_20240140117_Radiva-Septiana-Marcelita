function kirimData() {
  var nama = document.getElementById("nama").value;
  var nim = document.getElementById("nim").value;
  var angkatan = document.getElementById("angkatan").value;
  var minat = document.querySelector("input[name=minat]:checked");
  var tanggal = document.getElementById("tanggal").value;
  var alamat = document.getElementById("alamat").value;

  if (!nama || !nim || !angkatan || !minat || !tanggal || !alamat) {
    alert("Mohon lengkapi semua data!");
    return;
  }

  var nilaiMinat = minat.value;

  var sekarang = new Date();

  alert(
    "Nama: " + nama +
    "\nNIM: " + nim +
    "\nAngkatan: " + angkatan +
    "\nPeminatan: " + nilaiMinat +
    "\nTanggal Dipilih: " + tanggal +
    "\nWaktu Submit: " + sekarang +
    "\nAlamat: " + alamat
  );

  clearForm();
}

function clearForm() {
  document.getElementById("nama").value = "";
  document.getElementById("nim").value = "";
  document.getElementById("angkatan").value = "";
  document.getElementById("tanggal").value = "";
  document.getElementById("alamat").value = "";

  var radio = document.querySelectorAll("input[name=minat]");
  radio.forEach(r => r.checked = false);
}