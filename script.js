const STORAGE_KEY = 'DATA_BIODATA_10RPL3';
const RENAMED_STORAGE_KEY = 'DATA_BIODATA_XRPL3';

const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav a').forEach((link) => {
    if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');
    }
});

function getDataSiswa() {
    try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        const renamedData = JSON.parse(localStorage.getItem(RENAMED_STORAGE_KEY) || '[]');
        if (!Array.isArray(data) || !Array.isArray(renamedData)) {
            throw new Error('Data biodata di penyimpanan browser tidak valid.');
        }

        if (renamedData.length === 0) return data;

        const merged = new Map(renamedData.map(siswa => [siswa.id, siswa]));
        data.forEach(siswa => merged.set(siswa.id, siswa));
        const daftarSiswa = Array.from(merged.values()).sort((a, b) => b.id - a.id);
        saveDataSiswa(daftarSiswa);
        localStorage.removeItem(RENAMED_STORAGE_KEY);
        return daftarSiswa;
    } catch (error) {
        console.error('Gagal membaca data biodata dari penyimpanan browser.', error);
        throw new Error('Penyimpanan browser tidak dapat dibaca. Buka website di browser modern dan aktifkan penyimpanan lokal.');
    }
}

function saveDataSiswa(data) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
        console.error('Gagal menyimpan data biodata ke penyimpanan browser.', error);
        throw new Error('Data gagal disimpan. Periksa ruang penyimpanan browser Anda.');
    }
}

function showStorageError(container, error) {
    console.error(error);
    container.innerHTML = `<p class="empty-state" role="alert">${escapeHtml(error.message)}</p>`;
}

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// 1. LOGIKA FORM BIODATA (form.html)
const form = document.getElementById('biodataForm');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const jkTerpilih = document.querySelector('input[name="jk"]:checked');
        if (!jkTerpilih) {
            alert('Silakan pilih jenis kelamin.');
            return;
        }

        const dataBaru = {
            id: Date.now(),
            nama: document.getElementById('nama').value.trim(),
            alamat: document.getElementById('alamat').value.trim(),
            jurusan: document.getElementById('jurusan').value.trim(),
            jk: jkTerpilih.value,
            tinggi: document.getElementById('tinggi').value,
            berat: document.getElementById('berat').value,
            hobi: document.getElementById('hobi').value.trim(),
            nohp: document.getElementById('nohp').value.trim()
        };

        try {
            const daftarSiswa = getDataSiswa();
            daftarSiswa.unshift(dataBaru);
            saveDataSiswa(daftarSiswa);
        } catch (error) {
            console.error('Gagal menyimpan biodata siswa.', error);
            alert(error.message);
            return;
        }

        alert('Biodata berhasil disimpan!');
        window.location.href = 'hasil.html';
    });
}

// 2. LOGIKA HALAMAN HASIL BIODATA (hasil.html)
const hasilContainer = document.getElementById('hasilContainer');
function renderHasil() {
    if (!hasilContainer) return;

    let daftarSiswa;
    try {
        daftarSiswa = getDataSiswa();
    } catch (error) {
        showStorageError(hasilContainer, error);
        return;
    }
    hasilContainer.innerHTML = '';

    if (daftarSiswa.length === 0) {
        hasilContainer.innerHTML = '<p class="empty-state">Belum ada data biodata. Silakan isi terlebih dahulu di menu <strong>Isi Biodata</strong>.</p>';
        return;
    }

    daftarSiswa.forEach((siswa, index) => {
        const box = document.createElement('div');
        box.className = 'hasil-box';
        box.innerHTML = `
            <h3 class="section-title">#${index + 1} - Tabel Ringkasan Biodata</h3>
            <div class="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th style="width: 35%;">Field / Atribut</th>
                            <th>Keterangan / Hasil Input</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Nama:</strong></td><td>${escapeHtml(siswa.nama)}</td></tr>
                        <tr><td><strong>Alamat:</strong></td><td>${escapeHtml(siswa.alamat)}</td></tr>
                        <tr><td><strong>Jenis kelamin:</strong></td><td>${escapeHtml(siswa.jk)}</td></tr>
                        <tr><td><strong>Jurusan:</strong></td><td>${escapeHtml(siswa.jurusan)}</td></tr>
                        <tr><td><strong>Tinggi badan (cm):</strong></td><td>${escapeHtml(siswa.tinggi)}</td></tr>
                        <tr><td><strong>Berat badan (kg):</strong></td><td>${escapeHtml(siswa.berat)}</td></tr>
                        <tr><td><strong>Hobi:</strong></td><td>${escapeHtml(siswa.hobi)}</td></tr>
                        <tr><td><strong>No HP:</strong></td><td>${escapeHtml(siswa.nohp)}</td></tr>
                    </tbody>
                </table>
            </div>

            <h3 class="section-title" style="margin-top: 25px;">Tabel Kategori Slot</h3>
            <div class="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th style="width: 25%;">Nama Slot</th>
                            <th style="width: 25%;">Atribut</th>
                            <th>Hasil / Keterangan</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td rowspan="3" class="slot-cell">Identitas Diri</td>
                            <td>Nama</td>
                            <td>${escapeHtml(siswa.nama)}</td>
                        </tr>
                        <tr>
                            <td>Alamat</td>
                            <td>${escapeHtml(siswa.alamat)}</td>
                        </tr>
                        <tr>
                            <td>No HP</td>
                            <td>${escapeHtml(siswa.nohp)}</td>
                        </tr>
                        <tr>
                            <td class="slot-cell">Akademik</td>
                            <td>Jurusan</td>
                            <td>${escapeHtml(siswa.jurusan)}</td>
                        </tr>
                        <tr>
                            <td class="slot-cell">Preferensi</td>
                            <td>Jenis Kelamin</td>
                            <td>${escapeHtml(siswa.jk)}</td>
                        </tr>
                        <tr>
                            <td class="slot-cell">Data Fisik</td>
                            <td>Pengukuran Badan</td>
                            <td>
                                Tinggi Badan: ${escapeHtml(siswa.tinggi)} cm<br>
                                Berat Badan: ${escapeHtml(siswa.berat)} kg
                            </td>
                        </tr>
                        <tr>
                            <td class="slot-cell">Lain-lain</td>
                            <td>Hobi</td>
                            <td>${escapeHtml(siswa.hobi)}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `;
        hasilContainer.appendChild(box);
    });
}

// 3. LOGIKA HALAMAN REKAP TABEL SISWA (tabel.html)
const tabelBody = document.getElementById('tabelSiswa');
function renderTabel() {
    if (!tabelBody) return;

    let daftarSiswa;
    try {
        daftarSiswa = getDataSiswa();
    } catch (error) {
        tabelBody.innerHTML = `<tr><td colspan="9" class="empty-state" role="alert">${escapeHtml(error.message)}</td></tr>`;
        return;
    }
    tabelBody.innerHTML = '';

    if (daftarSiswa.length === 0) {
        tabelBody.innerHTML = '<tr><td colspan="9" class="empty-state">Belum ada data siswa yang tersimpan.</td></tr>';
        return;
    }

    daftarSiswa.forEach((siswa, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td><strong>${escapeHtml(siswa.nama)}</strong></td>
            <td>${escapeHtml(siswa.alamat)}</td>
            <td><strong>${escapeHtml(siswa.jurusan)}</strong></td>
            <td>${escapeHtml(siswa.jk)}</td>
            <td>${escapeHtml(siswa.tinggi)} cm / ${escapeHtml(siswa.berat)} kg</td>
            <td>${escapeHtml(siswa.hobi)}</td>
            <td>${escapeHtml(siswa.nohp)}</td>
            <td><button class="btn btn-danger" onclick="hapusSiswa(${siswa.id})">Hapus</button></td>
        `;
        tabelBody.appendChild(row);
    });
}

function hapusSiswa(id) {
    if (confirm('Yakin ingin menghapus data siswa ini?')) {
        try {
            const daftarSiswa = getDataSiswa().filter(siswa => siswa.id !== id);
            saveDataSiswa(daftarSiswa);
            renderTabel();
            renderHasil();
        } catch (error) {
            console.error('Gagal menghapus data siswa.', error);
            alert(error.message);
        }
    }
}

function hapusSemua() {
    if (confirm('PERINGATAN: Semua data siswa akan dihapus permanen. Lanjutkan?')) {
        try {
            localStorage.removeItem(STORAGE_KEY);
            localStorage.removeItem(RENAMED_STORAGE_KEY);
            renderTabel();
            renderHasil();
        } catch (error) {
            console.error('Gagal menghapus semua data siswa.', error);
            alert('Data gagal dihapus dari penyimpanan browser.');
        }
    }
}

renderHasil();
renderTabel();
