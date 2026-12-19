// Data dummy aplikasi Nuvora. Seluruh data hanya untuk simulasi tugas.
const BILL_DATA = {
  pln: {
    label: "ID pelanggan", hint: "Masukkan nomor pelanggan PLN.", title: "Tagihan listrik", min: 8, max: 12, numeric: true,
    records: {
      "123456789012": {name:"Nadia Putri",address:"Jl. Melati No. 12, Jakarta",period:"Desember 2026",amount:245000,fee:2500,due:"25 Desember 2026"},
      "123456789013": {name:"Rizky Ramadhan",address:"Jl. Kenanga No. 8, Depok",period:"Desember 2026",amount:178500,fee:0,due:"27 Desember 2026"},
      "123456789014": {name:"Dina Maharani",address:"Jl. Mawar No. 4, Bekasi",period:"Desember 2026",amount:320000,fee:5000,due:"23 Desember 2026"},
      "123456789015": {name:"Bima Pratama",address:"Jl. Anggrek No. 2, Tangerang",period:"Desember 2026",amount:96000,fee:0,due:"28 Desember 2026"},
      "123456789016": {name:"Salsa Aulia",address:"Jl. Cempaka No. 5, Jakarta",period:"Desember 2026",amount:415000,fee:2500,due:"24 Desember 2026"}
    }
  },
  pdam: {
    label:"Nomor pelanggan PDAM",hint:"Masukkan nomor pelanggan air.",title:"Tagihan air PDAM",min:8,max:12,numeric:true,
    records:{
      "880012340001":{name:"Nadia Putri",address:"Jakarta Selatan",period:"November 2026",amount:86500,fee:1500,due:"22 Desember 2026"},
      "880012340002":{name:"Fajar Nugraha",address:"Jakarta Timur",period:"November 2026",amount:112000,fee:0,due:"24 Desember 2026"},
      "880012340003":{name:"Mira Lestari",address:"Depok",period:"November 2026",amount:74500,fee:2000,due:"26 Desember 2026"}
    }
  },
  internet:{
    label:"ID pelanggan internet",hint:"Masukkan ID pelanggan internet.",title:"Tagihan internet",min:8,max:12,numeric:true,
    records:{
      "770045670001":{name:"Ardi Saputra",address:"Paket Fiber Home 30 Mbps",period:"Desember 2026",amount:285000,fee:0,due:"21 Desember 2026"},
      "770045670002":{name:"Nadia Putri",address:"Paket Fiber Home 50 Mbps",period:"Desember 2026",amount:350000,fee:2500,due:"23 Desember 2026"},
      "770045670003":{name:"Kevin Wijaya",address:"Paket Home Lite 20 Mbps",period:"Desember 2026",amount:210000,fee:0,due:"26 Desember 2026"}
    }
  },
  seminar:{
    label:"Kode registrasi event",hint:"Masukkan kode registrasi seminar/event.",title:"Biaya seminar & event",min:8,max:12,numeric:false,
    records:{
      "SEM2026A01":{name:"Alya Rahma",address:"Seminar UI/UX Next Level — Aula Kampus",period:"Tiket peserta reguler",amount:150000,fee:0,due:"20 Desember 2026"},
      "WEB2026B02":{name:"Daffa Akbar",address:"Webinar Frontend Future — Online",period:"Tiket webinar",amount:75000,fee:0,due:"21 Desember 2026"},
      "DEV2026C03":{name:"Sinta Amelia",address:"DevFest Student — Jakarta",period:"Tiket mahasiswa",amount:125000,fee:2500,due:"22 Desember 2026"}
    }
  }
};

const SPP_DATA = {
  "202310001001": {name:"Alya Rahma",program:"Teknik Informatika",items:[
    ["SPP Semester Ganjil 2026/2027 — Cicilan 1",1250000,"paid"],
    ["SPP Semester Ganjil 2026/2027 — Cicilan 2",1250000,"unpaid"],
    ["SPP Semester Ganjil 2026/2027 — Cicilan 3",1250000,"unpaid"],
    ["Biaya Praktikum",350000,"paid"],
    ["Ujian Tengah Semester",275000,"unpaid"],
    ["Ujian Akhir Semester",275000,"unpaid"],
    ["Dana Kegiatan Mahasiswa",150000,"unpaid"],
    ["Biaya Administrasi",50000,"paid"]
  ]},
  "202310001002": {name:"Daffa Akbar",program:"Sistem Informasi",items:[
    ["SPP Semester Ganjil 2026/2027 — Cicilan 1",1200000,"paid"],["SPP Semester Ganjil 2026/2027 — Cicilan 2",1200000,"paid"],["SPP Semester Ganjil 2026/2027 — Cicilan 3",1200000,"unpaid"],["Biaya Praktikum",300000,"unpaid"],["Ujian Tengah Semester",250000,"paid"],["Ujian Akhir Semester",250000,"unpaid"],["Dana Kegiatan Mahasiswa",150000,"unpaid"],["Biaya Administrasi",50000,"paid"]
  ]},
  "202310001003": {name:"Sinta Amelia",program:"Teknik Informatika",items:[
    ["SPP Semester Ganjil 2026/2027 — Cicilan 1",1300000,"paid"],["SPP Semester Ganjil 2026/2027 — Cicilan 2",1300000,"unpaid"],["SPP Semester Ganjil 2026/2027 — Cicilan 3",1300000,"unpaid"],["Biaya Praktikum",375000,"paid"],["Ujian Tengah Semester",275000,"unpaid"],["Ujian Akhir Semester",275000,"unpaid"],["Dana Kegiatan Mahasiswa",175000,"unpaid"],["Biaya Administrasi",50000,"paid"]
  ]}
};
const TOPUP_OPTIONS = {
  pulsa:[10000,25000,50000,100000,200000],
  data:[15000,30000,50000,75000,100000]
};

const DATA_PACKAGES = [
  {id:"data3",name:"Hemat Harian",quota:"3 GB",duration:"7 hari",price:15000,tag:"Paket hemat"},
  {id:"data6",name:"Internet Mingguan",quota:"6 GB",duration:"7 hari",price:25000,tag:"Populer"},
  {id:"data10",name:"Internet Bulanan",quota:"10 GB",duration:"30 hari",price:50000,tag:"Best seller"},
  {id:"data18",name:"Internet Bulanan Plus",quota:"18 GB",duration:"30 hari",price:75000,tag:"Favorit"},
  {id:"data25",name:"Internet Maxi",quota:"25 GB",duration:"30 hari",price:100000,tag:"Kuota besar"}
];

const PROVIDER_PREFIX = {
  Telkomsel:["0811","0812","0813","0821","0822","0852","0853"],
  XL:["0817","0818","0819","0859","0877","0878"],
  Indosat:["0814","0815","0816","0855","0856","0857","0858"],
  Tri:["0895","0896","0897","0898","0899"],
  Smartfren:["0881","0882","0883","0884","0885","0886","0887","0888","0889"],
  Axis:["0831","0832","0833","0838"]
};

const BILL_CODE_DATA = {
  "986248962486438": {name:"Tagihan UTS",semester:"20252",status:"unpaid",amount:275000,fee:0,due:"30 Desember 2026",student:"Alya Rahma",nim:"202310001001"},
  "986248962486439": {name:"Tagihan UAS",semester:"20252",status:"unpaid",amount:275000,fee:0,due:"5 Januari 2027",student:"Daffa Akbar",nim:"202310001002"},
  "986248962486440": {name:"Biaya Praktikum",semester:"20252",status:"paid",amount:350000,fee:0,due:"15 Desember 2026",student:"Sinta Amelia",nim:"202310001003"}
};
