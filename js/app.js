const rupiah = n => "Rp" + n.toLocaleString("id-ID");
const KEY = "koperasi_cart";
const getCart = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const setCart = c => { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} updateBadge(); };
const findProduk = id => PRODUK.find(p => p.id === Number(id));
function updateBadge(){
  const n = Object.values(getCart()).reduce((a, b) => a + b, 0);
  const el = document.getElementById("badge"); if (el) el.textContent = n;
}
function toast(msg){
  const t = document.getElementById("toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
}
function addToCart(id, qty = 1){
  const p = findProduk(id), c = getCart(), now = (c[id] || 0) + qty;
  if (!p || p.stok === 0) return toast("Maaf, stok " + (p ? p.nama : "produk") + " kosong."), false;
  if (now > p.stok) return toast("Jumlah melebihi stok (" + p.stok + ")."), false;
  c[id] = now; setCart(c); toast(p.nama + " masuk keranjang."); return true;
}
document.addEventListener("DOMContentLoaded", updateBadge);
