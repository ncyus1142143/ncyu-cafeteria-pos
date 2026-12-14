import { MENU_ITEMS, VENDOR_CREDENTIALS } from '../data/catalogData.js';

const STORAGE_KEY = 'sxy_vendor_photos_v1';

export class CafeteriaModel {
  constructor() {
    this.state = {
      mode: 'customer',
      dining: 'Dine-In',
      payment: 'Line Pay / Mobile',
      shareCode: 'A83K',
      selectedCat: 'ALL',
      search: '',
      cart: [],
      orders: [],
      nextOrderNum: 101,
      vendorAuthed: false,
      vendorTab: 'orders',
      photos: this._loadPhotos(),
      modalDishId: null,
      modalBase: '',
      modalUpsize: false,
      modalQty: 1
    };
  }

  _loadPhotos() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  _persistPhotos() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state.photos));
      return true;
    } catch {
      return false;
    }
  }

  setMode(mode) { this.state.mode = mode; }
  setDining(dining) { this.state.dining = dining; }
  setPayment(payment) { this.state.payment = payment; }
  setCategory(cat) { this.state.selectedCat = cat; }
  setSearch(query) { this.state.search = query; }

  regenerateShareCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 4; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    this.state.shareCode = code;
    return code;
  }

  lookupOrdersByCode(code) {
    const clean = (code || '').trim().toUpperCase();
    return this.state.orders.filter(o => o.shareCode === clean);
  }

  getFilteredMenu() {
    const q = this.state.search.trim().toLowerCase();
    return MENU_ITEMS.filter(d => {
      const matchCat = this.state.selectedCat === 'ALL' || d.cat === this.state.selectedCat;
      const matchQ = !q || d.en.toLowerCase().includes(q) || d.zh.includes(q);
      return matchCat && matchQ;
    });
  }

  getDishById(id) {
    return MENU_ITEMS.find(d => d.id === Number(id)) || null;
  }

  openDishDraft(id) {
    const dish = this.getDishById(id);
    if (!dish) return null;
    this.state.modalDishId = dish.id;
    this.state.modalBase = dish.bases[0];
    this.state.modalUpsize = false;
    this.state.modalQty = 1;
    return dish;
  }

  updateDishDraft({ base, upsize, qtyDelta }) {
    if (base !== undefined) this.state.modalBase = base;
    if (upsize !== undefined) this.state.modalUpsize = Boolean(upsize);
    if (qtyDelta !== undefined) {
      this.state.modalQty = Math.max(1, this.state.modalQty + qtyDelta);
    }
  }

  computeDraftNutrition() {
    const dish = this.getDishById(this.state.modalDishId);
    if (!dish) return null;

    const mult = this.state.modalUpsize ? 1.25 : 1.0;
    const baseAdj = this.state.modalBase.includes('Glass Noodles')
      ? -35
      : (this.state.modalBase.includes('Rice Vermicelli') ? -15 : 0);

    const unitPrice = dish.price + (this.state.modalUpsize ? 10 : 0);
    const totalPrice = unitPrice * this.state.modalQty;

    const metrics = [
      { label: 'Calories / 熱量', val: `${Math.max(50, Math.round((dish.n[0] + baseAdj) * mult))} kcal` },
      { label: 'Protein / 蛋白質', val: `${(dish.n[1] * mult).toFixed(1)} g` },
      { label: 'Total Fat / 脂肪', val: `${(dish.n[2] * mult).toFixed(1)} g` },
      { label: 'Saturated Fat / 飽和脂肪', val: `${(dish.n[3] * mult).toFixed(1)} g` },
      { label: 'Trans Fat / 反式脂肪', val: `${(dish.n[4] * mult).toFixed(1)} g` },
      { label: 'Carbohydrates / 碳水化合物', val: `${Math.max(5, ((dish.n[5] + baseAdj * 0.2) * mult)).toFixed(1)} g` },
      { label: 'Sugar / 糖', val: `${(dish.n[6] * mult).toFixed(1)} g` },
      { label: 'Sodium / 鈉', val: `${Math.round(dish.n[7] * mult)} mg` }
    ];

    return {
      dish,
      base: this.state.modalBase,
      upsize: this.state.modalUpsize,
      qty: this.state.modalQty,
      unitPrice,
      totalPrice,
      ingredientsText: `${dish.ing} (${this.state.modalBase}${this.state.modalUpsize ? ', Upsized +25%' : ''})`,
      servingNote: this.state.modalUpsize ? 'Upsized (+25%)' : 'Standard Serving',
      metrics
    };
  }

  addToCart(dishId, base = null, upsize = false, qty = 1) {
    const dish = this.getDishById(dishId);
    if (!dish) return null;
    const chosenBase = base || dish.bases[0];
    const unitPrice = dish.price + (upsize ? 10 : 0);

    const existing = this.state.cart.find(
      c => c.id === dish.id && c.base === chosenBase && c.upsize === Boolean(upsize)
    );
    if (existing) {
      existing.qty += qty;
    } else {
      this.state.cart.push({
        id: dish.id,
        en: dish.en,
        zh: dish.zh,
        base: chosenBase,
        upsize: Boolean(upsize),
        unitPrice,
        qty
      });
    }
    return dish;
  }

  adjustCartItemQty(idx, delta) {
    const item = this.state.cart[idx];
    if (!item) return;
    if (item.qty + delta > 0) {
      item.qty += delta;
    } else {
      this.state.cart.splice(idx, 1);
    }
  }

  removeCartItem(idx) {
    if (this.state.cart[idx]) {
      this.state.cart.splice(idx, 1);
    }
  }

  clearCart() {
    this.state.cart = [];
  }

  getCartSummary() {
    const totalQty = this.state.cart.reduce((sum, i) => sum + i.qty, 0);
    const totalAmt = this.state.cart.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
    return { items: this.state.cart, totalQty, totalAmt };
  }

  submitOrder() {
    const { items, totalAmt } = this.getCartSummary();
    if (!items.length) return null;

    const order = {
      orderNum: this.state.nextOrderNum++,
      shareCode: this.state.shareCode,
      dining: this.state.dining,
      payment: this.state.payment,
      paid: this.state.payment.includes('Line Pay'),
      ready: false,
      items: items.map(i => ({ ...i })),
      total: totalAmt
    };
    this.state.orders.unshift(order);
    this.clearCart();
    return order;
  }

  authenticateVendor(username, password) {
    const alnum = /^[A-Za-z0-9]+$/;
    if (!alnum.test(username) || !alnum.test(password)) {
      return { ok: false, reason: 'Alphanumeric characters only (A-Z, a-z, 0-9) / 僅限英數字' };
    }
    if (username === VENDOR_CREDENTIALS.username && password === VENDOR_CREDENTIALS.password) {
      this.state.vendorAuthed = true;
      return { ok: true };
    }
    return { ok: false, reason: 'Invalid credentials / 帳號或密碼錯誤' };
  }

  logoutVendor() { this.state.vendorAuthed = false; }
  setVendorTab(tab) { this.state.vendorTab = tab; }

  verifyOrderPayment(idx) {
    const order = this.state.orders[idx];
    if (!order) return null;
    order.paid = true;
    return order;
  }

  markOrderReady(idx) {
    const order = this.state.orders[idx];
    if (!order) return null;
    order.paid = true;
    order.ready = true;
    return order;
  }

  simulateDemoOrder() {
    const d0 = MENU_ITEMS[0];
    const d1 = MENU_ITEMS[30];
    const order = {
      orderNum: this.state.nextOrderNum++,
      shareCode: this.state.shareCode,
      dining: 'Dine-In',
      payment: 'Counter Cash',
      paid: false,
      ready: false,
      items: [
        { id: d0.id, en: d0.en, zh: d0.zh, base: d0.bases[0], upsize: false, unitPrice: d0.price, qty: 1 },
        { id: d1.id, en: d1.en, zh: d1.zh, base: d1.bases[0], upsize: false, unitPrice: d1.price, qty: 1 }
      ],
      total: d0.price + d1.price
    };
    this.state.orders.unshift(order);
    return order;
  }

  setDishPhoto(dishId, dataUrl) {
    if (!this.state.vendorAuthed) return false;
    this.state.photos[Number(dishId)] = dataUrl;
    return this._persistPhotos();
  }

  deleteDishPhoto(dishId) {
    if (!this.state.vendorAuthed) return false;
    delete this.state.photos[Number(dishId)];
    this._persistPhotos();
    return true;
  }
}
