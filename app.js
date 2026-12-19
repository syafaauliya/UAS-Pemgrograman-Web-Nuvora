// Nuvora — aplikasi frontend simulasi pembayaran.
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];
const rupiah = n => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
// Migrasi penyimpanan versi lama ke identitas Nuvora (agar riwayat dan preferensi tetap terbawa).
(function migrateLegacyStorage(){
  const legacyPrefix = "kanto" + "ngin" + "_";
  const pairs = [
    [legacyPrefix + "history", "nuvora_history"],
    [legacyPrefix + "spp_paid", "nuvora_spp_paid"],
    [legacyPrefix + "dark", "nuvora_dark"]
  ];
  pairs.forEach(([oldKey, newKey]) => {
    if (localStorage.getItem(newKey) === null && localStorage.getItem(oldKey) !== null) {
      localStorage.setItem(newKey, localStorage.getItem(oldKey));
    }
  });
})();
const loadHistory = () => { try{return JSON.parse(localStorage.getItem("nuvora_history")||"[]")}catch{return []} };
let history = loadHistory(), currentCategory="pln", currentBill=null, currentSpp=null, selectedSpp=[], provider="Telkomsel", topupType="pulsa", topupAmount=null, selectedDataPackage=null, paymentMethod=null, pendingTransaction=null, historyFilter="all", qrisExpired=false, qrisTimer=null, isProcessing=false;
const INITIAL_BALANCE = 5500000;
let balance = Number(localStorage.getItem("nuvora_balance") ?? INITIAL_BALANCE);
function saveBalance(){ localStorage.setItem("nuvora_balance", String(balance)); }
function renderBalance(){ const el=$("#balanceAmount"); if(el) el.textContent=rupiah(balance); }
const loadSppPaid = () => { try{return JSON.parse(localStorage.getItem("nuvora_spp_paid")||"{}")}catch{return {}} };
let sppPaidState = loadSppPaid();
function applySavedSppStatus(){
  Object.entries(sppPaidState).forEach(([nim, paidIndexes])=>{
    if(SPP_DATA[nim]) paidIndexes.forEach(i=>{if(SPP_DATA[nim].items[i]) SPP_DATA[nim].items[i][2]="paid"});
  });
}
function saveSppStatus(nim){
  sppPaidState[nim]=SPP_DATA[nim].items.map((item,i)=>item[2]==="paid"?i:null).filter(i=>i!==null);
  localStorage.setItem("nuvora_spp_paid",JSON.stringify(sppPaidState));
}
applySavedSppStatus();

function saveHistory(){localStorage.setItem("nuvora_history",JSON.stringify(history))}
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2300)}
function showView(name){
  $$(".view").forEach(v=>v.classList.toggle("active",v.id===`view-${name}`));
  $$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.nav===name));
  if(name==="history")renderHistory();if(name==="home")renderRecent();
  window.scrollTo({top:0,behavior:"smooth"});
}
$$("[data-nav]").forEach(b=>b.addEventListener("click",e=>{e.preventDefault();showView(b.dataset.nav)}));
$("#themeToggle").addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem("nuvora_dark",document.body.classList.contains("dark")?"1":"0")});
if(localStorage.getItem("nuvora_dark")==="1")document.body.classList.add("dark");
$("#profileBtn").addEventListener("click",()=>toast("Halo, Alya! Ini akun simulasi Nuvora."));

const billMeta={pln:["ϟ","Tagihan listrik"],pdam:["♧","Tagihan air PDAM"],internet:["⌁","Tagihan internet"],seminar:["✳","Biaya seminar & event"]};
function setCategory(cat){
  currentCategory=cat;currentBill=null;$("#billResult").innerHTML="";
  $$(".category-tab").forEach(b=>b.classList.toggle("selected",b.dataset.category===cat));
  const d=BILL_DATA[cat];$("#billTitle").textContent=d.title;$("#billHint").textContent=d.hint;$("#customerLabel").textContent=d.label;$("#customerId").placeholder=cat==="seminar"?"Contoh: SEM2026A01":"Masukkan nomor pelanggan";
  $("#customerId").inputMode=d.numeric?"numeric":"text";
  $("#customerId").maxLength=d.max;
  $("#customerId").placeholder=cat==="seminar"?"Contoh: SEM2026A01":`Masukkan ${d.label.toLowerCase()}`;
  const examples={pln:"123456789012",pdam:"880012340001",internet:"770045670001",seminar:"SEM2026A01"};
  $("#billExample").innerHTML=`Contoh ${cat==="seminar"?"kode referensi":"ID pelanggan"}: <b>${examples[cat]}</b> · ${d.min}–${d.max} karakter${d.numeric?" (angka saja)":" (huruf dan angka)"}`;
  $("#billIcon").textContent=billMeta[cat][0];$("#billError").textContent="";
}
$$(".category-tab").forEach(b=>b.addEventListener("click",()=>setCategory(b.dataset.category)));
$("#clearCustomer").addEventListener("click",()=>{$("#customerId").value="";$("#billError").textContent="";$("#customerId").focus()});
$("#checkBillBtn").addEventListener("click",()=>{
  const d=BILL_DATA[currentCategory],id=$("#customerId").value.trim();
  if(id.length<d.min||id.length>d.max||(d.numeric&&!/^\d+$/.test(id))||(!d.numeric&&!/^[a-z0-9]+$/i.test(id))){$("#billError").textContent=`Masukkan ${d.min}–${d.max} karakter ${d.numeric?"angka":"huruf/angka"} yang valid.`;return}
  $("#billError").textContent="";const btn=$("#checkBillBtn");btn.disabled=true;btn.innerHTML='<span class="spinner"></span> Mengecek tagihan...';
  setTimeout(()=>{btn.disabled=false;btn.innerHTML='Cek tagihan <span>→</span>';const record=d.records[id];if(!record){$("#billResult").innerHTML='<div class="empty-state"><span>🔎</span><b>Data belum ditemukan</b>Nomor tidak terdaftar pada data simulasi. Coba nomor contoh di bawah form.</div>';return}
    currentBill={type:"Tagihan",category:currentCategory,id,...record,total:record.amount+record.fee,description:d.title};renderBillResult();
  },950);
});
function renderBillResult(){
  const b=currentBill;$("#billResult").innerHTML=`<article class="bill-result"><div class="result-head"><h3>Hasil cek tagihan</h3><span class="status">BELUM DIBAYAR</span></div><div class="detail-row"><span>Nama pelanggan</span><b>${b.name}</b></div><div class="detail-row"><span>Nomor pelanggan</span><b>${b.id}</b></div><div class="detail-row"><span>Alamat / layanan</span><b>${b.address}</b></div><div class="detail-row"><span>Periode tagihan</span><b>${b.period}</b></div><div class="detail-row"><span>Jumlah tagihan pokok</span><b>${rupiah(b.amount)}</b></div><div class="detail-row"><span>Denda / biaya tambahan</span><b>${rupiah(b.fee)}</b></div><div class="detail-row"><span>Tanggal jatuh tempo</span><b>${b.due}</b></div><div class="total-row"><span>Total bayar</span><b>${rupiah(b.total)}</b></div><button class="primary-btn full" id="billPayBtn">Pilih pembayaran →</button></article>`;
  $("#billPayBtn").addEventListener("click",()=>openPayment(b));
}

$("#checkSppBtn").addEventListener("click",()=>{
  const nim=$("#nimInput").value.trim();if(!/^\d{12}$/.test(nim)){$("#nimError").textContent="NIM harus terdiri dari 12 digit angka.";return}
  $("#nimError").textContent="";const btn=$("#checkSppBtn");btn.disabled=true;btn.innerHTML='<span class="spinner"></span> Memuat tagihan...';
  setTimeout(()=>{btn.disabled=false;btn.innerHTML='Lihat tagihan semester <span>→</span>';const student=SPP_DATA[nim];if(!student){$("#sppResult").innerHTML='<div class="empty-state"><span>🎓</span><b>NIM tidak ditemukan</b>Pastikan NIM sesuai data simulasi yang tersedia.</div>';return}currentSpp={nim,...student};selectedSpp=[];renderSpp()},850);
});
$("#checkBillCodeBtn").addEventListener("click",()=>{
  const code=$("#billCodeInput").value.trim();
  const error=$("#billCodeError"),result=$("#billCodeResult");
  error.textContent="";result.innerHTML="";
  if(!/^\d{15}$/.test(code)){error.textContent="Kode tagihan harus terdiri dari 15 digit angka.";return}
  const btn=$("#checkBillCodeBtn");btn.disabled=true;btn.innerHTML='<span class="spinner"></span> Mengecek kode...';
  setTimeout(()=>{
    btn.disabled=false;btn.innerHTML='Cek Kode Tagihan <span>→</span>';
    const bill=BILL_CODE_DATA[code];
    if(!bill){result.innerHTML='<div class="empty-state"><span>🔎</span><b>Kode tagihan tidak ditemukan</b>Periksa kembali nomor tagihan atau gunakan kode contoh yang tersedia.</div>';return}
    const status=bill.status==="paid"?"LUNAS":"BELUM LUNAS";
    const statusStyle=bill.status==="paid"?"background:#d9f3ee;color:#0f766e":"background:#fff3d9;color:#946313";
    result.innerHTML=`<article class="bill-result"><div class="result-head"><h3>Detail kode tagihan</h3><span class="status" style="${statusStyle}">${status}</span></div><div class="detail-row"><span>No. Tagihan</span><b>${code}</b></div><div class="detail-row"><span>Nama tagihan</span><b>${bill.name}</b></div><div class="detail-row"><span>Nama mahasiswa</span><b>${bill.student}</b></div><div class="detail-row"><span>NIM</span><b>${bill.nim}</b></div><div class="detail-row"><span>Semester</span><b>${bill.semester}</b></div><div class="detail-row"><span>Tagihan pokok</span><b>${rupiah(bill.amount)}</b></div><div class="detail-row"><span>Denda / biaya tambahan</span><b>${rupiah(bill.fee)}</b></div><div class="detail-row"><span>Jatuh tempo</span><b>${bill.due}</b></div><div class="total-row"><span>Total tagihan</span><b>${rupiah(bill.amount+bill.fee)}</b></div>${bill.status==="unpaid"?'<button class="primary-btn full" id="payBillCodeBtn">Bayar tagihan ini →</button>':'<p class="helper-text">Tagihan ini sudah lunas.</p>'}</article>`;
    if(bill.status==="unpaid")$("#payBillCodeBtn").addEventListener("click",()=>openPayment({type:"SPP Kuliah",category:"spp",id:code,name:bill.student,description:bill.name,amount:bill.amount,fee:bill.fee,total:bill.amount+bill.fee,semester:bill.semester}));
  },650);
});
function renderSpp(){
  const s=currentSpp;const unpaid=s.items.filter(x=>x[2]==="unpaid").length;
  $("#sppResult").innerHTML=`<article class="spp-box"><div class="result-head"><div><h3>${s.name}</h3><small class="muted">${s.nim} · ${s.program}</small></div><span class="status">${unpaid} BELUM LUNAS</span></div><p class="eyebrow">DAFTAR TAGIHAN SEMESTER GANJIL 2026/2027</p><div id="sppItems"></div><div class="total-row"><span>Total dipilih</span><b id="sppTotal">Rp 0</b></div><button class="primary-btn full" id="sppPayBtn" disabled>Bayar tagihan terpilih →</button></article>`;
  const holder=$("#sppItems");s.items.forEach((it,i)=>{const paid=it[2]==="paid";const row=document.createElement("label");row.className="spp-row";row.style.cssText="display:flex;align-items:center;gap:9px;padding:10px 0;border-bottom:1px solid var(--line);margin:0";row.innerHTML=`<input type="checkbox" ${paid?"disabled":""} data-spp="${i}" style="width:16px;height:16px;accent-color:var(--green);flex-shrink:0"><span style="flex:1"><b style="font-size:10px;display:block">${it[0]}</b><small style="font-size:9px;color:var(--muted)">${paid?"Lunas":"Belum lunas"} · ${rupiah(it[1])}</small></span><span class="status" style="${paid?"background:#e2f6eb;color:#13845e":""}">${paid?"LUNAS":"BELUM"}</span>`;holder.appendChild(row)});
  $$("[data-spp]").forEach(c=>c.addEventListener("change",()=>{const i=+c.dataset.spp;if(c.checked)selectedSpp.push(i);else selectedSpp=selectedSpp.filter(x=>x!==i);updateSppTotal()}));
}
function updateSppTotal(){const total=selectedSpp.reduce((sum,i)=>sum+currentSpp.items[i][1],0);$("#sppTotal").textContent=rupiah(total);$("#sppPayBtn").disabled=selectedSpp.length===0;$("#sppPayBtn").onclick=()=>{const items=selectedSpp.map(i=>({index:i,desc:currentSpp.items[i][0],amount:currentSpp.items[i][1]}));openPayment({type:"SPP Kuliah",category:"spp",id:currentSpp.nim,name:currentSpp.name,description:`${items.length} tagihan kuliah`,items,total})}}

function renderAmountOptions(){
  const grid=$("#amountGrid");
  if(topupType==="data"){
    $("#topupOptionLabel").textContent="Pilih paket data populer";
    grid.classList.add("package-grid");
    grid.innerHTML=DATA_PACKAGES.map(pkg=>`<button type="button" class="package-option ${selectedDataPackage===pkg.id?"selected":""}" data-package="${pkg.id}"><span class="package-tag">${pkg.tag}</span><b class="package-quota">${pkg.quota}</b><span class="package-name">${pkg.name}</span><span class="package-duration">${pkg.duration}</span><strong>${rupiah(pkg.price)}</strong></button>`).join("");
    $$('[data-package]').forEach(b=>b.addEventListener("click",()=>{
      selectedDataPackage=b.dataset.package;
      const pkg=DATA_PACKAGES.find(x=>x.id===selectedDataPackage);
      topupAmount=pkg ? pkg.price : null;
      renderAmountOptions(); updateTopupPreview();
    }));
  }else{
    $("#topupOptionLabel").textContent="Pilih nominal pulsa";
    grid.classList.remove("package-grid");
    grid.innerHTML=TOPUP_OPTIONS.pulsa.map(n=>`<button type="button" class="amount-option ${topupAmount===n?"selected":""}" data-amount="${n}">${rupiah(n)}</button>`).join("")+`<div class="custom-amount-wrap"><label for="customTopupAmount">Atau masukkan nominal sendiri</label><div class="custom-amount-input"><span>Rp</span><input id="customTopupAmount" type="number" inputmode="numeric" min="5000" max="500000" step="1000" placeholder="Contoh: 75000" value="${topupAmount!==null&&!TOPUP_OPTIONS.pulsa.includes(topupAmount)?topupAmount:""}"></div><small class="custom-amount-hint">Minimal Rp5.000 · Maksimal Rp500.000 · Kelipatan Rp1.000</small></div>`;
    $$('[data-amount]').forEach(b=>b.addEventListener("click",()=>{topupAmount=Number(b.dataset.amount);selectedDataPackage=null;renderAmountOptions();updateTopupPreview()}));
    $("#customTopupAmount").addEventListener("input",e=>{
      const raw=e.target.value.trim(); topupAmount=raw===""?null:Number(raw);
      $$('[data-amount]').forEach(b=>b.classList.toggle("selected",Number(b.dataset.amount)===topupAmount));
      updateTopupPreview();
    });
  }
}
function updateTopupPreview(){
  const validAmount=Number.isInteger(topupAmount)&&topupAmount>=5000&&topupAmount<=500000&&(topupType!=="pulsa"||topupAmount%1000===0);
  const price=validAmount?topupAmount+(topupType==="pulsa"?1000:1500):0;
  const label=topupType==="data"?"Pilih paket data dulu":"Pilih nominal dulu";
  $("#topupPreview").innerHTML=`<span>Harga pilihan</span><b>${validAmount?rupiah(price):label}</b>`;
  const error=$("#topupError");
  if(error && topupType==="pulsa") error.textContent=topupAmount!==null&&!validAmount?"Nominal harus Rp5.000–Rp500.000 dan kelipatan Rp1.000.":"";
  if(error && topupType==="data") error.textContent="";
}
$$(".provider").forEach(b=>b.addEventListener("click",()=>{provider=b.dataset.provider;$$(".provider").forEach(x=>x.classList.toggle("selected",x===b));$("#phoneError").textContent=""}));
$$("[data-topup-type]").forEach(b=>b.addEventListener("click",()=>{topupType=b.dataset.topupType;topupAmount=null;selectedDataPackage=null;$$("[data-topup-type]").forEach(x=>x.classList.toggle("selected",x===b));renderAmountOptions();updateTopupPreview()}));
renderAmountOptions();updateTopupPreview();
$("#topupContinue").addEventListener("click",()=>{
  const phone=$("#phoneInput").value.trim();if(!/^08\d{8,11}$/.test(phone)){$("#phoneError").textContent="Nomor harus 10–13 digit dan diawali 08.";return}
  const prefix=phone.slice(0,4),detected=Object.entries(PROVIDER_PREFIX).find(([p,arr])=>arr.includes(prefix));
  if(!detected){$("#phoneError").textContent="Prefix nomor belum dikenali. Periksa kembali nomor tujuan.";return}
  if(detected[0]!==provider){$("#phoneError").textContent=`Nomor ini terdeteksi sebagai ${detected[0]}. Pilih provider yang sesuai.`;return}
  if(topupType==="pulsa"){
    if(!Number.isInteger(topupAmount)||topupAmount<5000||topupAmount>500000||topupAmount%1000!==0){
      $("#topupError").textContent="Masukkan nominal pulsa Rp5.000–Rp500.000 dengan kelipatan Rp1.000."; return;
    }
  }else{
    const selectedPackage=DATA_PACKAGES.find(pkg=>pkg.id===selectedDataPackage);
    if(!selectedPackage){$("#topupError").textContent="Silakan pilih paket data terlebih dahulu.";return;}
    topupAmount=selectedPackage.price;
  }
  $("#phoneError").textContent="";$("#topupError").textContent="";
  const total=topupAmount+(topupType==="pulsa"?1000:1500);openPayment({type:topupType==="pulsa"?"Isi pulsa":"Paket data",category:"topup",id:phone,name:provider,description:topupType==="pulsa"?`Pulsa ${rupiah(topupAmount)}`:(()=>{const pkg=DATA_PACKAGES.find(x=>x.id===selectedDataPackage);return pkg?`${pkg.name} — ${pkg.quota} / ${pkg.duration}`:`Paket data ${rupiah(topupAmount)}`})(),amount:topupAmount,fee:total-topupAmount,total});
});

function openPayment(tx){
  if(!tx || !Number.isFinite(Number(tx.total)) || tx.total<=0){toast("Data transaksi tidak valid.");return;}
  if(tx.total>balance){toast("Saldo tidak mencukupi untuk transaksi ini.");return;}
  pendingTransaction={...tx};paymentMethod=null;
  $("#modalContent").innerHTML=`<p class="eyebrow">LANGKAH TERAKHIR</p><h2>Konfirmasi pembayaran</h2><p class="modal-sub">Pastikan detail transaksi kamu sudah benar sebelum lanjut.</p><div class="detail-row"><span>Layanan</span><b>${tx.description}</b></div><div class="detail-row"><span>Nama / provider</span><b>${tx.name}</b></div><div class="detail-row"><span>Nomor tujuan</span><b>${tx.id}</b></div><div class="total-row"><span>Total pembayaran</span><b>${rupiah(tx.total)}</b></div><p class="method-title">Pilih metode pembayaran</p><label for="bankSelect">Bank untuk Virtual Account</label><select id="bankSelect" class="bank-select"><option value="BCA">BCA</option><option value="BNI">BNI</option><option value="Mandiri" selected>Mandiri</option><option value="BRI">BRI</option></select><div class="payment-methods"><button class="payment-choice" data-method="va"><span>🏦</span><div><b>Virtual Account</b><small>Transfer BCA, BNI, atau Mandiri (simulasi)</small></div></button><button class="payment-choice" data-method="qris"><span>▦</span><div><b>QRIS</b><small>Scan kode QR simulasi</small></div></button><button class="payment-choice" data-method="teller"><span>🏪</span><div><b>Teller / Kasir</b><small>Bayar dengan kode di lokasi mitra</small></div></button></div><button class="primary-btn full" id="confirmMethod" disabled>Lanjut ke pembayaran →</button>`;
  $$(".payment-choice").forEach(b=>b.addEventListener("click",()=>{paymentMethod=b.dataset.method;$$(".payment-choice").forEach(x=>x.classList.toggle("selected",x===b));$("#confirmMethod").disabled=false}));
  $("#confirmMethod").addEventListener("click",showPaymentInstruction);openModal();
}
function showPaymentInstruction(){
  if(qrisTimer){clearInterval(qrisTimer);qrisTimer=null}
  qrisExpired=false;
  const codes={va:"8808 1200 2600 2048",qris:"",teller:"NUV-2026-2048"};
  let content=`<p class="eyebrow">INSTRUKSI PEMBAYARAN</p><h2>${paymentMethod==="va"?"Virtual Account":paymentMethod==="qris"?"Pembayaran QRIS":"Bayar di teller / kasir"}</h2>`;
  if(paymentMethod==="va"){
    const bank=$("#bankSelect")?.value || "Mandiri";
    const bankPrefix={BCA:"8801",BNI:"8802",Mandiri:"8808",BRI:"8809"}[bank];
    const uniqueVa=bankPrefix+String(Date.now()).slice(-12);
    pendingTransaction.bank=bank;pendingTransaction.va=uniqueVa;
    content+=`<p class="modal-sub">Transfer ke Virtual Account ${bank} (simulasi). Nomor VA dibuat unik untuk transaksi ini dan tidak dapat digunakan untuk pembayaran nyata.</p><div class="payment-code"><small>NOMOR VIRTUAL ACCOUNT · ${bank}</small><strong>${uniqueVa}</strong><button class="text-btn" id="copyCode">Salin nomor</button></div><p class="modal-sub">Buka mobile banking → Transfer → Virtual Account → masukkan nomor di atas. Setelah itu tekan tombol simulasi pembayaran.</p>`;
  }
  if(paymentMethod==="qris")content+=`<p class="modal-sub">Scan QR simulasi berikut. QR ini bukan kode pembayaran sungguhan.</p><div class="qr-placeholder" id="qrCodeCanvas" aria-label="QR simulasi"></div><div class="payment-code"><small>BATAS WAKTU SIMULASI</small><strong id="countdown">05:00</strong></div>`;
  if(paymentMethod==="teller")content+=`<p class="modal-sub">Tunjukkan kode pembayaran berikut kepada kasir mitra (simulasi).</p><div class="payment-code"><small>KODE PEMBAYARAN</small><strong>${codes.teller}</strong></div><p class="modal-sub">Lokasi mitra: Nuvora Point — Jl. Merdeka No. 10, Jakarta Pusat. Jam layanan 08.00–20.00.</p>`;
  content+=`<button class="primary-btn full" id="simulatePay">Saya sudah bayar — simulasi</button><p class="helper-text" style="text-align:center">Tidak ada uang sungguhan yang diproses.</p>`;
  $("#modalContent").innerHTML=content;
  if($("#copyCode"))$("#copyCode").onclick=()=>{navigator.clipboard?.writeText(pendingTransaction.va || codes.va);toast("Nomor VA disalin")};
  if(paymentMethod==="qris"){
    const qrTarget=$("#qrCodeCanvas");
    if(qrTarget && window.QRCode){
      new QRCode(qrTarget,{text:`NUVORA-SIMULASI|${pendingTransaction.id}|${pendingTransaction.total}|${Date.now()}`,width:164,height:164,colorDark:"#0f766e",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.M});
    }
    let left=300;
    $("#simulatePay").disabled=false;
    qrisTimer=setInterval(()=>{
      left--;
      if(!$("#countdown")){clearInterval(qrisTimer);qrisTimer=null;return}
      $("#countdown").textContent=`${String(Math.floor(left/60)).padStart(2,"0")}:${String(left%60).padStart(2,"0")}`;
      if(left<=0){
        clearInterval(qrisTimer);qrisTimer=null;qrisExpired=true;
        $("#countdown").textContent="Kedaluwarsa";
        $("#simulatePay").disabled=true;
        $("#simulatePay").textContent="QRIS kedaluwarsa";
        toast("Waktu QRIS habis. Silakan ulangi pembayaran.");
      }
    },1000);
  }
  $("#simulatePay").onclick=processPayment;
}
function processPayment(){
  if(isProcessing) return;
  if(paymentMethod==="qris" && qrisExpired){toast("QRIS sudah kedaluwarsa. Ulangi pembayaran.");return;}
  if(!pendingTransaction){toast("Data transaksi tidak ditemukan.");return;}
  if(pendingTransaction.total>balance){toast("Saldo tidak mencukupi.");return;}
  if(qrisTimer){clearInterval(qrisTimer);qrisTimer=null;}
  isProcessing=true;
  const btn=$("#simulatePay"); btn.disabled=true; btn.innerHTML='<span class="spinner"></span> Memproses pembayaran...';
  setTimeout(()=>{
    const tx={...pendingTransaction,transactionId:"NUV"+Date.now().toString().slice(-9),method:paymentMethod,date:new Date().toISOString(),status:"success"};
    balance-=Number(tx.total); saveBalance(); renderBalance();
    history.unshift(tx); saveHistory();
    if(tx.category==="spp" && currentSpp && Array.isArray(tx.items)){
      tx.items.forEach(item=>{if(currentSpp.items[item.index]) currentSpp.items[item.index][2]="paid";});
      SPP_DATA[currentSpp.nim].items=currentSpp.items; saveSppStatus(currentSpp.nim);
    }
    if(tx.category==="spp" && tx.billCode && BILL_CODE_DATA[tx.billCode]){
      BILL_CODE_DATA[tx.billCode].status="paid";
      let paid={}; try{paid=JSON.parse(localStorage.getItem("nuvora_paid_bill_codes")||"{}");}catch{paid={};}
      paid[tx.billCode]=true; localStorage.setItem("nuvora_paid_bill_codes",JSON.stringify(paid));
    }
    isProcessing=false; closeModal(); showReceipt(tx); renderRecent(); toast("Yeay! Pembayaran berhasil. Saldo telah dipotong.");
  },1300);
}
function showReceipt(tx){
  $("#modalContent").innerHTML=`<div class="receipt"><div class="receipt-check">✓</div><p class="eyebrow">TRANSAKSI BERHASIL</p><h2>Pembayaran sukses!</h2><p class="receipt-number">${tx.transactionId}</p><div class="receipt-total">${rupiah(tx.total)}</div></div><div class="detail-row"><span>Layanan</span><b>${tx.description}</b></div><div class="detail-row"><span>Nama</span><b>${tx.name}</b></div><div class="detail-row"><span>Nomor tujuan</span><b>${tx.id}</b></div><div class="detail-row"><span>Metode</span><b>${methodName(tx.method)}</b></div><div class="detail-row"><span>Waktu</span><b>${new Date(tx.date).toLocaleString("id-ID")}</b></div><div class="detail-row"><span>Sisa saldo</span><b>${rupiah(balance)}</b></div><div class="receipt-actions"><button class="secondary-btn" id="printReceipt">Cetak struk</button><button class="primary-btn" id="doneReceipt">Selesai</button></div>`;
  $("#printReceipt").onclick=()=>printTransaction(tx);$("#doneReceipt").onclick=()=>{closeModal();if(tx.category==="spp")renderSpp();showView("history")};openModal();
}
function methodName(m){return m==="va"?"Virtual Account":m==="qris"?"QRIS":"Teller / Kasir"}
function printTransaction(tx){
  if(window.jspdf && window.jspdf.jsPDF){
    const {jsPDF}=window.jspdf;
    const doc=new jsPDF({unit:"mm",format:[80,150]});
    let y=16;
    doc.setFont("helvetica","bold");doc.setFontSize(16);doc.setTextColor(15,118,110);
    doc.text("NUVORA",40,y,{align:"center"});y+=8;
    doc.setFont("helvetica","normal");doc.setFontSize(9);doc.setTextColor(70,85,83);
    doc.text("Bukti Pembayaran Simulasi",40,y,{align:"center"});y+=9;
    doc.setDrawColor(190,210,205);doc.line(8,y,72,y);y+=8;
    const rows=[["ID Transaksi",tx.transactionId],["Layanan",tx.description],["Nama",tx.name],["Nomor",tx.id],["Metode",methodName(tx.method)],["Waktu",new Date(tx.date).toLocaleString("id-ID")]];
    rows.forEach(([label,value])=>{
      doc.setFont("helvetica","normal");doc.setFontSize(8);doc.setTextColor(100,110,108);doc.text(label,8,y);y+=4;
      doc.setFont("helvetica","bold");doc.setFontSize(9);doc.setTextColor(30,55,52);
      const lines=doc.splitTextToSize(String(value),64);doc.text(lines,8,y);y+=Math.max(5,lines.length*4)+3;
    });
    doc.setDrawColor(190,210,205);doc.line(8,y,72,y);y+=9;
    doc.setFont("helvetica","bold");doc.setFontSize(13);doc.setTextColor(15,118,110);doc.text(rupiah(tx.total),40,y,{align:"center"});y+=9;
    doc.setFont("helvetica","normal");doc.setFontSize(7);doc.setTextColor(100,110,108);
    doc.text("Transaksi ini hanya simulasi, bukan bukti pembayaran nyata.",40,y,{align:"center",maxWidth:64});
    doc.save(`Struk-${tx.transactionId}.pdf`);toast("Struk PDF berhasil dibuat.");return;
  }
  toast("Library PDF belum termuat. Periksa koneksi internet lalu coba lagi.");
}
function openModal(){$("#modalBackdrop").classList.add("show");$("#modalBackdrop").setAttribute("aria-hidden","false");$("#closeModal").focus()}
function closeModal(){if(isProcessing)return;if(qrisTimer){clearInterval(qrisTimer);qrisTimer=null}$("#modalBackdrop").classList.remove("show");$("#modalBackdrop").setAttribute("aria-hidden","true")}
$("#closeModal").addEventListener("click",closeModal);$("#modalBackdrop").addEventListener("click",e=>{if(e.target===$("#modalBackdrop"))closeModal()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
function renderRecent(){renderExpenseChart();const el=$("#homeRecent");if(!history.length){el.innerHTML='<div class="empty-state"><span>🧾</span><b>Belum ada transaksi</b>Transaksi pertamamu akan muncul di sini.</div>';return}el.innerHTML=history.slice(0,3).map(item=>historyMarkup(item)).join("")}
function historyMarkup(item){return `<div class="history-item"><span class="history-icon">${item.category==="topup"?"▰":item.category==="spp"?"▤":"ϟ"}</span><div class="history-info"><b>${item.description}</b><small>${item.name} · ${new Date(item.date).toLocaleDateString("id-ID")}</small></div><div class="history-price">${rupiah(item.total)}<small style="display:block;text-align:right;color:#16936f;font-size:8px;margin-top:4px">BERHASIL</small></div></div>`}
let expenseChartInstance=null;
function renderExpenseChart(){
  const categoryNames={bill:"Tagihan umum",topup:"Pulsa & data",spp:"SPP & kuliah"};
  const totals={bill:0,topup:0,spp:0};
  history.filter(x=>x.status==="success").forEach(item=>{
    const key=Object.prototype.hasOwnProperty.call(totals,item.category)?item.category:"bill";
    totals[key]+=Number(item.total)||0;
  });
  const labels=Object.keys(totals).map(key=>categoryNames[key]);
  const values=Object.keys(totals).map(key=>totals[key]);
  const total=values.reduce((sum,value)=>sum+value,0);
  $("#chartTotal").textContent=rupiah(total);
  const hasData=values.some(value=>value>0);
  $("#chartEmpty").hidden=hasData;
  $("#expenseChart").hidden=!hasData;
  $("#chartLegend").innerHTML=hasData?labels.map((label,i)=>`<span><i class="legend-dot legend-${i}"></i>${label}: <b>${rupiah(values[i])}</b></span>`).join(""):"";
  if(expenseChartInstance){expenseChartInstance.destroy();expenseChartInstance=null}
  if(!hasData||typeof Chart==="undefined")return;
  expenseChartInstance=new Chart($("#expenseChart"),{
    type:"bar",
    data:{labels,datasets:[{label:"Pengeluaran",data:values,backgroundColor:["#0f766e","#2dd4bf","#8b9ee8"],borderRadius:9,borderSkipped:false,maxBarThickness:54}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx=>rupiah(ctx.parsed.y)}}},scales:{y:{beginAtZero:true,ticks:{callback:value=>new Intl.NumberFormat("id-ID",{notation:"compact",compactDisplay:"short"}).format(value)},grid:{color:"rgba(120,145,140,.12)"}},x:{grid:{display:false}}}}
  });
}
function renderHistory(){const el=$("#historyList"),filtered=historyFilter==="all"?history:history.filter(x=>x.status==="success");el.innerHTML=filtered.length?filtered.map(historyMarkup).join(""):'<div class="empty-state"><span>🧾</span><b>Belum ada transaksi</b>Yuk, mulai bayar tagihan pertamamu.</div>'}
$$("[data-filter]").forEach(b=>b.addEventListener("click",()=>{historyFilter=b.dataset.filter;$$("[data-filter]").forEach(x=>x.classList.toggle("selected",x===b));renderHistory()}));
$("#clearHistory").addEventListener("click",()=>{if(!history.length){toast("Riwayat masih kosong.");return}if(confirm("Hapus semua riwayat transaksi di perangkat ini?")){history=[];saveHistory();renderHistory();renderRecent();toast("Riwayat berhasil dihapus.")}});
renderBalance();
renderRecent();
