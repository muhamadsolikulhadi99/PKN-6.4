let suaraBenar = new Audio("audio/benar.mp3");
let suaraSalah = new Audio("audio/salah.mp3");

let statusJawaban = []; // null = belum, true = benar, false = salah


function ucapkan(teks){
    if(!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    setTimeout(()=>{
        let u = new SpeechSynthesisUtterance(teks);
        u.lang = 'id-ID';
        u.rate = 0.9;
        speechSynthesis.speak(u);
    }, 300);
}

// Daftar soal PKn
const soalPKn = [
  {"t":"Indonesia disebut negara kepulauan karena …","p":["Terdiri atas ribuan pulau","Memiliki wilayah laut yang sempit","Terdiri dari satu pulau besar"],"k":0},
  {"t":"Bentuk negara Indonesia adalah …","p":["Kesatuan","Federasi","Serikat"],"k":0},
  {"t":"Negara Kesatuan Republik Indonesia berarti …","p":["Negara dengan satu pemerintahan pusat","Negara tanpa daerah","Negara yang terpisah-pisah"],"k":0},
  {"t":"Keberagaman wilayah Indonesia memengaruhi …","p":["Mata pencaharian penduduk","Warna bendera","Bahasa nasional"],"k":0},
  {"t":"Wilayah pantai umumnya penduduk bekerja sebagai …","p":["Nelayan","Pedagang kaki lima","Petani"],"k":0},
  {"t":"Wilayah pegunungan banyak dimanfaatkan untuk …","p":["Pertanian","Perdagangan internasional","Perikanan laut"],"k":0},
  {"t":"Kegiatan utama masyarakat perkotaan adalah …","p":["Perdagangan dan jasa","Bertani","Berladang"],"k":0},
  {"t":"Sungai dimanfaatkan masyarakat sebagai berikut, kecuali …","p":["Rekreasi","Transportasi","Irigasi"],"k":0},
  {"t":"Keberagaman wilayah Indonesia harus disikapi dengan …","p":["Persatuan","Persaingan","Perpecahan"],"k":0},
  {"t":"Memahami wilayah Indonesia dapat menumbuhkan sikap …","p":["Cinta tanah air","Acuh","Egois"],"k":0},
  {"t":"Indonesia terdiri dari wilayah …","p":["Daratan dan perairan","Perairan saja","Daratan saja"],"k":0},
  {"t":"Negara kepulauan memiliki tantangan utama dalam hal …","p":["Transportasi dan komunikasi","Pakaian adat","Bahasa daerah"],"k":0},
  {"t":"Keragaman wilayah Indonesia merupakan …","p":["Kekayaan bangsa","Penyebab konflik","Hambatan pembangunan"],"k":0},
  {"t":"Kesatuan wilayah Indonesia harus dijaga oleh …","p":["Semua warga negara","Pemerintah saja","TNI saja"],"k":0},
  {"t":"NKRI terdiri atas …","p":["Provinsi","Negara bagian","Kerajaan"],"k":0},
  {"t":"Setiap provinsi di Indonesia memiliki …","p":["Karakteristik wilayah berbeda","Presiden sendiri","Mata uang sendiri"],"k":0},
  {"t":"Wilayah Indonesia yang luas memerlukan sistem …","p":["Pemerintahan daerah","Monarki","Penjajahan"],"k":0},
  {"t":"Keberagaman wilayah tidak boleh menyebabkan …","p":["Perpecahan","Kerja sama","Persatuan"],"k":0},
  {"t":"Sikap yang tepat terhadap perbedaan wilayah adalah …","p":["Menghargai","Merendahkan","Mengabaikan"],"k":0},
  {"t":"NKRI merupakan hasil perjuangan …","p":["Seluruh rakyat Indonesia","Daerah tertentu","Kelompok tertentu"],"k":0},
  {"t":"Karakteristik wilayah alam meliputi …","p":["Bentuk permukaan bumi","Mata pencaharian","Jumlah penduduk"],"k":0},
  {"t":"Dataran tinggi termasuk karakteristik …","p":["Alam","Sosial","Budaya"],"k":0},
  {"t":"Iklim dan cuaca termasuk karakteristik …","p":["Alam","Sosial","Budaya"],"k":0},
  {"t":"Mata pencaharian penduduk termasuk karakteristik …","p":["Sosial","Alam","Geografis"],"k":0},
  {"t":"Kebiasaan hidup masyarakat termasuk karakteristik …","p":["Sosial","Alam","Cuaca"],"k":0},
  {"t":"Wilayah dengan tanah subur cocok untuk kegiatan …","p":["Pertanian","Perdagangan","Industri berat"],"k":0},
  {"t":"Karakteristik wilayah memengaruhi … masyarakat","p":["Gaya hidup","Warna kulit","Tinggi badan"],"k":0},
  {"t":"Jumlah penduduk termasuk karakteristik …","p":["Sosial","Alam","Geologis"],"k":0},
  {"t":"Sumber daya alam termasuk karakteristik …","p":["Alam","Sosial","Budaya"],"k":0},
  {"t":"Perbedaan karakteristik wilayah menyebabkan perbedaan …","p":["Mata pencaharian","Bahasa nasional","Bendera"],"k":0},
  {"t":"Penduduk di daerah pantai banyak bekerja sebagai nelayan karena …","p":["Dekat laut","Tanah subur","Udara sejuk"],"k":0},
  {"t":"Wilayah pegunungan biasanya memiliki udara …","p":["Sejuk","Lembap","Panas"],"k":0},
  {"t":"Karakteristik sosial suatu wilayah dapat berubah karena …","p":["Teknologi dan pembangunan","Cuaca","Bentuk tanah"],"k":0},
  {"t":"Wilayah perkotaan memiliki ciri …","p":["Kegiatan jasa dan perdagangan","Banyak lahan pertanian","Sedikit penduduk"],"k":0},
  {"t":"Keberagaman wilayah harus dijadikan dasar untuk …","p":["Kerja sama antardaerah","Persaingan daerah","Perpecahan"],"k":0},
  {"t":"Karakteristik wilayah membantu pemerintah dalam …","p":["Merencanakan pembangunan","Membuat lagu daerah","Menentukan agama"],"k":0},
  {"t":"Wilayah dengan sungai besar biasanya berkembang sebagai pusat …","p":["Transportasi dan ekonomi","Pertambangan","Pegunungan"],"k":0},
  {"t":"Perbedaan wilayah menunjukkan bahwa Indonesia adalah negara …","p":["Beragam","Seragam","Tertutup"],"k":0},
  {"t":"Karakteristik wilayah perlu dipahami agar pembangunan …","p":["Tepat sasaran","Tidak merata","Terpusat"],"k":0},
  {"t":"Setiap daerah memiliki keunggulan yang dapat dimanfaatkan untuk …","p":["Kesejahteraan","Persaingan tidak sehat","Konflik"],"k":0},
  {"t":"Sungai adalah aliran air yang mengalir dari …","p":["Hulu ke hilir","Dataran rendah ke tinggi","Hilir ke hulu"],"k":0},
  {"t":"Bagian awal sungai disebut …","p":["Hulu","Muara","Hilir"],"k":0},
  {"t":"Tempat berakhirnya aliran sungai disebut …","p":["Hilir","Hulu","Anak sungai"],"k":0},
  {"t":"Sungai bermuara ke …","p":["Laut, danau, atau sungai lain","Gunung","Hutan"],"k":0},
  {"t":"Anak sungai berfungsi untuk …","p":["Menambah aliran sungai utama","Memutus aliran","Mengeringkan sungai"],"k":0},
  {"t":"Salah satu manfaat sungai adalah …","p":["Pembangkit listrik tenaga air","Jalur udara","Jalur darat"],"k":0},
  {"t":"Sungai dimanfaatkan petani untuk …","p":["Irigasi","Transportasi udara","Rekreasi"],"k":0},
  {"t":"Selat adalah …","p":["Laut sempit di antara pulau","Danau besar","Daratan yang menjorok ke laut"],"k":0},
  {"t":"Selat berfungsi sebagai jalur …","p":["Pelayaran","Darat","Udara"],"k":0},
  {"t":"Selat Sunda terletak antara Pulau …","p":["Jawa dan Sumatra","Jawa dan Bali","Sumatra dan Kalimantan"],"k":0},
  {"t":"Selat Malaka terletak antara …","p":["Sumatra dan Malaysia","Kalimantan dan Sulawesi","Jawa dan Sumatra"],"k":0},
  {"t":"Selat Lombok terletak antara Pulau …","p":["Bali dan Lombok","Lombok dan Sumbawa","Jawa dan Bali"],"k":0},
  {"t":"Selat Makassar berada antara Pulau …","p":["Kalimantan dan Sulawesi","Sulawesi dan Papua","Jawa dan Kalimantan"],"k":0},
  {"t":"Danau adalah …","p":["Cekungan berisi air","Aliran air memanjang","Laut sempit"],"k":0},
  {"t":"Teluk adalah …","p":["Laut menjorok ke daratan","Daratan menjorok ke laut","Sungai besar"],"k":0},
  {"t":"Tanjung adalah …","p":["Daratan menjorok ke laut","Laut sempit","Danau alami"],"k":0},
  {"t":"Pegunungan merupakan …","p":["Deretan gunung","Sungai besar","Dataran rendah"],"k":0},
  {"t":"Sungai dapat digunakan sebagai sarana …","p":["Transportasi","Udara","Kereta api"],"k":0},
  {"t":"Sungai sebagai sumber air bersih sangat penting bagi …","p":["Kehidupan manusia","Gedung","Jalan raya"],"k":0},
  {"t":"Wilayah sungai perlu dijaga agar tidak …","p":["Dicemari","Digunakan","Dimanfaatkan"],"k":0},
  {"t":"Selat Karimata terletak antara Pulau …","p":["Sumatra dan Kalimantan","Jawa dan Bali","Kalimantan dan Sulawesi"],"k":0},
  {"t":"Selat Madura berada di sekitar Pulau …","p":["Jawa Timur","Bali","Lombok"],"k":0},
  {"t":"Selat Bali memisahkan Pulau …","p":["Jawa dan Bali","Bali dan Lombok","Sumatra dan Jawa"],"k":0},
  {"t":"Selat Alas terletak antara Pulau …","p":["Lombok dan Sumbawa","Bali dan Lombok","Sumbawa dan Flores"],"k":0},
  {"t":"Keberadaan selat memperlancar kegiatan …","p":["Pelayaran dan perdagangan","Pertanian","Pertambangan"],"k":0},
  {"t":"Provinsi yang menerapkan Syariat Islam adalah …","p":["Aceh","DIY","DKI Jakarta"],"k":0},
  {"t":"Keistimewaan Aceh diatur dalam …","p":["UU Nomor 11 Tahun 2006","UUD 1945","Perda"],"k":0},
  {"t":"Daerah Istimewa Yogyakarta dipimpin oleh …","p":["Sultan","Bupati","Presiden"],"k":0},
  {"t":"Wakil Gubernur DIY dijabat oleh …","p":["Adipati Pakualaman","Raja Jawa","Menteri"],"k":0},
  {"t":"DKI Jakarta berkedudukan sebagai …","p":["Ibu kota negara","Kota budaya","Provinsi biasa"],"k":0},
  {"t":"Wali kota di DKI Jakarta …","p":["Diangkat oleh Gubernur","Dipilih langsung","Dipilih DPR"],"k":0},
  {"t":"Papua dan Papua Barat mendapatkan …","p":["Otonomi khusus","Otonomi daerah biasa","Pemerintahan khusus agama"],"k":0},
  {"t":"Otonomi khusus Papua bertujuan untuk …","p":["Meningkatkan kesejahteraan","Memisahkan diri","Menghapus budaya"],"k":0},
  {"t":"Kekhususan daerah diberikan karena faktor …","p":["Sejarah dan budaya","Kekayaan pribadi","Jumlah penduduk"],"k":0},
  {"t":"Perangkat daerah bertugas membantu …","p":["Kepala daerah","Presiden","DPR RI"],"k":0},
  {"t":"Salah satu tugas perangkat daerah adalah …","p":["Pelayanan publik","Menentukan presiden","Membuat undang-undang pusat"],"k":0},
  {"t":"Sekretariat Daerah berfungsi untuk …","p":["Mengatur administrasi pemerintahan daerah","Mengawasi pemerintahan","Membuat hukum nasional"],"k":0},
  {"t":"Sekretariat DPRD bertugas mendukung …","p":["DPRD","Presiden","Kepala daerah"],"k":0},
  {"t":"Inspektorat bertugas untuk …","p":["Mengawasi pemerintahan","Mengajar","Berdagang"],"k":0},
  {"t":"Dinas bertugas melaksanakan …","p":["Urusan pemerintahan sesuai bidang","Politik luar negeri","Pertahanan negara"],"k":0},
  {"t":"Badan daerah berfungsi sebagai …","p":["Penunjang pemerintahan","Pelaksana utama","Penguasa wilayah"],"k":0},
  {"t":"Perangkat daerah harus bekerja secara …","p":["Terkoordinasi","Sembarangan","Sendiri-sendiri"],"k":0},
  {"t":"Pelayanan publik harus dilakukan secara …","p":["Efektif dan efisien","Lambat","Rumit"],"k":0},
  {"t":"Pemerintahan daerah bertujuan untuk …","p":["Meningkatkan kesejahteraan rakyat","Memperkaya pejabat","Membatasi masyarakat"],"k":0},
  {"t":"Otonomi daerah memberikan kewenangan kepada daerah untuk …","p":["Mengatur urusan sendiri sesuai aturan","Memisahkan diri","Membuat undang-undang pusat"],"k":0},
  {"t":"Kekhasan daerah harus tetap berada dalam …","p":["NKRI","Negara lain","Negara bagian"],"k":0},
  {"t":"Pemerintah daerah dipimpin oleh …","p":["Gubernur/Bupati/Wali Kota","Presiden","Menteri"],"k":0},
  {"t":"Kerja sama antardaerah penting untuk …","p":["Pemerataan pembangunan","Persaingan","Konflik"],"k":0},
  {"t":"Keberagaman wilayah NKRI harus menjadi dasar …","p":["Persatuan","Perpecahan","Diskriminasi"],"k":0},
  {"t":"Setiap warga negara wajib menjaga keutuhan …","p":["NKRI","Provinsi","Desa"],"k":0},
  {"t":"Pemahaman wilayah Indonesia menumbuhkan sikap …","p":["Nasionalisme","Egoisme","Individualisme"],"k":0},
  {"t":"Pembangunan daerah harus disesuaikan dengan …","p":["Karakteristik wilayah","Keinginan pribadi","Daerah lain"],"k":0},
  {"t":"Sungai yang bersih bermanfaat untuk …","p":["Kehidupan masyarakat","Pencemaran","Penyakit"],"k":0},
  {"t":"Selat sangat penting bagi Indonesia karena …","p":["Negara kepulauan","Negara daratan","Negara kecil"],"k":0},
  {"t":"Provinsi khusus tetap berada di bawah …","p":["NKRI","Negara asing","Kerajaan"],"k":0},
  {"t":"Pemerintahan daerah harus mengutamakan …","p":["Kepentingan masyarakat","Kepentingan pribadi","Kepentingan kelompok"],"k":0},
  {"t":"Keberagaman wilayah Indonesia menunjukkan bahwa NKRI adalah negara yang …","p":["Kaya","Lemah","Tertutup"],"k":0},
  {"t":"Wilayah Indonesia yang luas memerlukan …","p":["Kerja sama","Perpecahan","Penolakan"],"k":0},
  {"t":"Menghargai perbedaan wilayah berarti menghargai …","p":["Keberagaman bangsa","Budaya asing","Kepentingan pribadi"],"k":0},
  {"t":"Menjaga keutuhan wilayah NKRI merupakan tanggung jawab …","p":["Semua warga negara","Pemerintah saja","TNI saja"],"k":0}

];
// Fungsi acak soal agar total 100
function acakSoal(daftarSoal, total=100){
    let hasil=[];
    while(hasil.length<total){
        let s=daftarSoal[Math.floor(Math.random()*daftarSoal.length)];
        if(!hasil.includes(s)) hasil.push(s);
        if(hasil.length===daftarSoal.length) break;
    }
    while(hasil.length<total){
        hasil.push(daftarSoal[Math.floor(Math.random()*daftarSoal.length)]);
    }
    return hasil;
}

let soal=[]; // nanti berisi 100 soal acak
let totalSoal=100;
let i=0, benar=0, salah=0;
let waktuMulai, namaSiswa="";
let kotakSoal=[];

// ===== Mulai Kuis =====
document.getElementById("mulaiBtn").addEventListener("click", function(){
    const input = document.getElementById("namaSiswaInput");
    if(input.value.trim()===""){ 
        alert("Masukkan nama siswa!"); 
        return; 
    }
    namaSiswa = input.value.trim();
    document.getElementById("namaSertifikat").textContent = namaSiswa;

    const teksSambutan = `Assalamualaikum ${namaSiswa}! Mari Belajar PKn Bersama Pak Solihul.Tentang NKRI, Provinsi dan Karakteristik Wilayahnya. Semoga belajar dengan semangat dan menyenangkan!..Aamiin`;
    
    document.getElementById("kataSambutan").textContent = teksSambutan;
    ucapkan(teksSambutan);

    document.getElementById("halaman1").style.display="none";
    document.getElementById("halaman2").style.display="flex";

    i = 0; benar = 0; salah = 0;
    waktuMulai = new Date();
    soal = acakSoal(soalPKn, totalSoal);
    statusJawaban = new Array(totalSoal).fill(null);


    buatProgressTracker();
    tampilSoal();
});

// ===== Tampil Soal =====
function tampilSoal(){
    document.getElementById("soal").textContent = `${i+1}. ${soal[i].t}`;
    const tombol = document.querySelectorAll("#pilihan button");

    tombol.forEach((btn,index)=>{
        btn.textContent = soal[i].p[index];
        btn.disabled = false;
        btn.classList.remove("blink-green","blink-red"); 
    });

    document.getElementById("feedback").textContent="";
    document.getElementById("infoSkor").textContent =
        `Soal: ${i+1} / ${totalSoal} | Benar: ${benar} | Salah: ${salah}`;

    updateProgress();
}

// ===== Cek Jawaban =====
function cekJawaban(btn){
    const semuaBtn = document.querySelectorAll("#pilihan button");
    semuaBtn.forEach(b => b.disabled = true);

    let jawabanAnak = btn.textContent;
    let jawabanBenar = soal[i].p[soal[i].k];
    if(statusJawaban[i] !== null) return; // cegah jawab ulang


    btn.classList.remove("blink-green","blink-red");

    if(jawabanAnak === jawabanBenar){
        benar++;
        statusJawaban[i] = true;
        if(suaraBenar) suaraBenar.play();
        document.getElementById("feedback").textContent="Benar! 🎉";
        document.getElementById("feedback").style.color="#00c853";
        void btn.offsetWidth;
        btn.classList.add("blink-green");
        updateProgressJawaban(i,true);
    }else{
        salah++;
        statusJawaban[i] = false;
        if(suaraSalah) suaraSalah.play();
        if(navigator.vibrate) navigator.vibrate(200);
        document.getElementById("feedback").textContent =
            `Salah 😢 Jawaban benar: ${jawabanBenar}`;
        document.getElementById("feedback").style.color = "#ffab00";
        void btn.offsetWidth;
        btn.classList.add("blink-red");

        document.querySelectorAll("#pilihan button").forEach(b=>{
            if(b.textContent === jawabanBenar){
                b.classList.add("blink-green");
            }
        });

        updateProgressJawaban(i,false);
    }

    document.getElementById("infoSkor").textContent =
        `Soal: ${i+1} / ${totalSoal} | Benar: ${benar} | Salah: ${salah}`;

    let next = statusJawaban.findIndex((v, idx) => v === null && idx > i);

    if(next !== -1){
        i = next;
        setTimeout(tampilSoal,1200);
    }else{
        setTimeout(selesaiUjian,1200);
    }
} // ← INI WAJIB (penutup cekJawaban)



// ===== Selesai Ujian =====
function selesaiUjian(){
    document.getElementById("halaman2").style.display="none";
    document.getElementById("halaman3").style.display="flex";

    let waktuSelesai = new Date();
    let durasiDetik = Math.floor((waktuSelesai - waktuMulai)/1000);
    let menit = Math.floor(durasiDetik/60);
    let detik = durasiDetik%60;
    let durasiText = `${menit} menit ${detik} detik`;

    let predikat;
    if(benar>=90) predikat="A (Sangat Baik)";
    else if(benar>=75) predikat="B (Baik)";
    else if(benar>=60) predikat="C (Cukup)";
    else predikat="D (Perlu Latihan)";

    document.getElementById("sertifBenar").textContent = benar;
    document.getElementById("sertifSalah").textContent = salah;
    document.getElementById("sertifSkor").textContent = `${benar} / ${totalSoal}`;
    document.getElementById("sertifPredikat").textContent = predikat;
    document.getElementById("durasiSertifikat").textContent = durasiText;
    document.getElementById("tanggalSertifikat").textContent = "Tanggal: " + waktuSelesai.toLocaleDateString('id-ID')+' '+waktuSelesai.toLocaleTimeString('id-ID');

    document.getElementById("sambutanSertifikat").textContent =
    `Selamat ya, ${namaSiswa}! 
    Kamu telah berhasil menyelesaikan pembelajaran dan mendapatkan Sertifikat Belajar. 
    Teruslah semangat belajar, patuh kepada guru dan orang tua, serta menjadi anak yang berakhlak baik dan berprestasi.Aamiin`;
    const teksSertifikat =
    `Selamat ya, ${namaSiswa}!
    Kamu telah berhasil menyelesaikan pembelajaran dan mendapatkan Sertifikat Belajar.
    Teruslah semangat belajar, patuh kepada guru dan orang tua, serta menjadi anak yang berakhlak baik dan berprestasi.`;

    document.getElementById("sambutanSertifikat").textContent = teksSertifikat;
    ucapkan(teksSertifikat);


}

// ===== Cetak Sertifikat =====
document.getElementById("cetakBtn").addEventListener("click",function(){
    this.style.display="none";
    window.print();
    this.style.display="inline-block";
});

// ===== Progress Tracker =====
function buatProgressTracker(){
    const progressDiv = document.getElementById("progress");
    progressDiv.innerHTML = "";
    kotakSoal = [];
    for(let idx=0; idx<soal.length; idx++){
        let box = document.createElement("div");
        box.className = "kotak-soal";
        box.textContent = idx + 1;
        box.addEventListener("click", ()=>gotoSoal(idx));
        progressDiv.appendChild(box);
        kotakSoal.push(box);
    }
}

function gotoSoal(idx){
    i = idx;
    tampilSoal();
}

function updateProgress(){
    kotakSoal.forEach((b,j)=>{
        b.classList.remove("saatIni");
        if(j===i) b.classList.add("saatIni");
    });
}

function updateProgressJawaban(idx, isBenar){
    const box = kotakSoal[idx];
    if(isBenar) box.classList.add("benar");
    else box.classList.add("salah");
}

// ===== Navigasi Next / Prev =====
document.getElementById("prevBtn").addEventListener("click", ()=>{
    if(i>0){ i--; tampilSoal(); }
});
document.getElementById("nextBtn").addEventListener("click", ()=>{
    if(i<soal.length-1){ i++; tampilSoal(); }
});
