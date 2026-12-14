import { STALLS, CATEGORIES, MENU_ITEMS } from '../data/catalogData.js';

export class CafeteriaView {
  constructor() {
    this.timerHandle = null;
    this.timerSec = 300;
  }

  showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  playAlertChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      [587.33, 880].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.18, ctx.currentTime + idx * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.16 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.16);
        osc.stop(ctx.currentTime + idx * 0.16 + 0.36);
      });
      if (navigator.vibrate) navigator.vibrate([120, 60, 180]);
    } catch {}
  }

  switchMode(mode) {
    document.querySelectorAll('.mode-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.mode === mode);
    });
    document.getElementById('customerView').classList.toggle('hidden', mode !== 'customer');
    document.getElementById('vendorView').classList.toggle('hidden', mode !== 'vendor');
  }

  renderStalls() {
    const grid = document.getElementById('stallGrid');
    grid.innerHTML = STALLS.map(s => `
      <div class="stall-card ${s.open ? 'active-stall' : 'locked-stall'}"
           data-action="tap-stall"
           data-open="${s.open ? '1' : '0'}"
           data-name="${s.en}">
        <div class="stall-en">${s.en}</div>
        <div class="stall-zh">${s.zh}</div>
        <div class="stall-status">
          ${s.open ? '🟢 Open • 點餐中 ✓' : '🔒 Display Only • 僅展示招牌'}
        </div>
      </div>
    `).join('');
  }

  renderCategoryTabs(selectedCat) {
    const wrap = document.getElementById('catTabs');
    wrap.innerHTML = CATEGORIES.map(c => `
      <button class="cat-tab ${selectedCat === c.key ? 'active' : ''}"
              data-action="select-cat"
              data-cat="${c.key}">
        ${c.en} / ${c.zh}
      </button>
    `).join('');
  }

  renderMenu(filteredItems, photos) {
    const pWrap = document.getElementById('proposalPhotoWrap');
    const pImg = document.getElementById('proposalPhotoImg');
    if (photos[0]) {
      pImg.src = photos[0];
      pWrap.classList.remove('hidden');
    } else {
      pWrap.classList.add('hidden');
    }

    const list = document.getElementById('menuList');
    if (!filteredItems.length) {
      list.innerHTML = `<div style="padding:20px;text-align:center;color:var(--muted);font-size:13px;">No matching dishes • 找不到符合的餐點</div>`;
      return;
    }

    list.innerHTML = filteredItems.map(d => {
      const photoUrl = photos[d.id];
      return `
        <div class="dish-row" data-action="open-dish" data-id="${d.id}">
          ${photoUrl ? `<img class="dish-thumb" src="${photoUrl}" alt="${d.en}" />` : ''}
          <div class="dish-info">
            <div class="dish-en">${d.cat === 'PROPOSAL' ? '✨ ' : ''}${d.en}</div>
            <div class="dish-zh">${d.zh}</div>
            <div class="dish-meta">
              <span class="dish-price">NT$ ${d.price}</span>
              <span class="dish-kcal">• ${d.n[0]} kcal • Protein ${d.n[1]}g</span>
            </div>
          </div>
          <button class="quick-add-btn" data-action="quick-add" data-id="${d.id}" title="Quick Add">+</button>
        </div>
      `;
    }).join('');
  }

  updateShareCode(code) {
    document.getElementById('shareCodeDisplay').textContent = code;
    document.getElementById('cartShareCode').textContent = code;
  }

  updateFloatingCart({ totalQty, totalAmt }, { dining, shareCode, mode }) {
    const bar = document.getElementById('floatingCart');
    if (totalQty === 0 || mode !== 'customer') {
      bar.classList.add('hidden');
      return;
    }
    bar.classList.remove('hidden');
    document.getElementById('floatingCartCount').textContent = `${totalQty} Item${totalQty > 1 ? 's' : ''} • ${totalQty} 份餐點`;
    document.getElementById('floatingCartMeta').textContent = `${dining} • Shared #${shareCode}`;
    document.getElementById('floatingCartTotal').textContent = `NT$ ${totalAmt} →`;
  }

  openDishModal(draftData, photoUrl) {
    const { dish, base } = draftData;
    document.getElementById('modalCatBadge').textContent = dish.cat;
    document.getElementById('modalDishEn').textContent = dish.en;
    document.getElementById('modalDishZh').textContent = dish.zh;
    document.getElementById('upsizeCheck').checked = false;

    const mPhotoWrap = document.getElementById('modalPhotoWrap');
    const mPhotoImg = document.getElementById('modalPhotoImg');
    if (photoUrl) {
      mPhotoImg.src = photoUrl;
      mPhotoWrap.classList.remove('hidden');
    } else {
      mPhotoWrap.classList.add('hidden');
    }

    const baseWrap = document.getElementById('baseSelectorWrap');
    if (dish.bases.length > 1) {
      baseWrap.classList.remove('hidden');
      document.getElementById('baseOptions').innerHTML = dish.bases.map(b => `
        <button class="cat-tab ${b === base ? 'active' : ''}" data-action="select-base" data-base="${b}">${b}</button>
      `).join('');
    } else {
      baseWrap.classList.add('hidden');
    }

    this.updateModalNutrition(draftData);
    document.getElementById('dishModal').classList.remove('hidden');
  }

  updateModalNutrition(draftData) {
    if (!draftData) return;
    document.querySelectorAll('#baseOptions .cat-tab').forEach(b => {
      b.classList.toggle('active', b.dataset.base === draftData.base);
    });
    document.getElementById('modalIngredients').textContent = draftData.ingredientsText;
    document.getElementById('nutriServingNote').textContent = draftData.servingNote;
    document.getElementById('modalNutriGrid').innerHTML = draftData.metrics.map(v => `
      <div class="nutri-item"><span>${v.label}</span><strong>${v.val}</strong></div>
    `).join('');
    document.getElementById('modalQtyVal').textContent = draftData.qty;
    document.getElementById('modalAddBtn').textContent = `Add to Cart • NT$ ${draftData.totalPrice} / 加入購物車`;
  }

  renderCartModal({ items, totalAmt }, { dining, shareCode }) {
    document.getElementById('cartHeaderMeta').textContent = `${dining} • Shared #${shareCode}`;
    document.getElementById('cartShareCode').textContent = shareCode;
    const list = document.getElementById('cartItemsList');

    if (!items.length) {
      list.innerHTML = `<div style="padding:24px 0;text-align:center;color:var(--muted);font-size:13px;">Your cart is empty • 購物車目前是空的</div>`;
      document.getElementById('cartModalTotal').textContent = 'NT$ 0';
      return;
    }

    list.innerHTML = items.map((item, idx) => `
      <div class="cart-item">
        <div class="dish-info">
          <div style="font-size:13px;font-weight:700;">${item.en}</div>
          <div style="font-size:12px;color:var(--muted);">${item.zh}</div>
          <div style="font-size:11px;color:var(--brand);margin-top:2px;">
            ${item.base}${item.upsize ? ' • Upsized (+NT$10)' : ''} • NT$ ${item.unitPrice} each
          </div>
        </div>
        <div class="btn-group">
          <div class="qty-stepper">
            <button class="qty-btn" data-action="cart-dec" data-idx="${idx}">−</button>
            <strong style="min-width:18px;text-align:center;font-size:13px;">${item.qty}</strong>
            <button class="qty-btn" data-action="cart-inc" data-idx="${idx}">+</button>
          </div>
          <button class="btn btn-danger btn-sm" data-action="cart-del" data-idx="${idx}" title="Remove">✕</button>
        </div>
      </div>
    `).join('');

    document.getElementById('cartModalTotal').textContent = `NT$ ${totalAmt}`;
  }

  showLiveOrderTracker(order) {
    const tracker = document.getElementById('liveTrackerCard');
    tracker.classList.remove('hidden');
    document.getElementById('trackerBadge').textContent = order.paid
      ? 'Paid • Preparing / 已付款製作中'
      : 'Unpaid • Pay at Counter / 待櫃檯付款';
    document.getElementById('trackerTitle').textContent = `Order #${order.orderNum} • Shared #${order.shareCode} (${order.dining})`;
    document.getElementById('trackerItems').textContent = order.items.map(i => `${i.en} ×${i.qty}`).join(' | ');

    clearInterval(this.timerHandle);
    this.timerSec = 300;
    const tick = () => {
      const m = String(Math.floor(this.timerSec / 60)).padStart(2, '0');
      const s = String(this.timerSec % 60).padStart(2, '0');
      document.getElementById('trackerMeta').textContent = `Est. Prep Countdown: ${m}:${s} • Zero-SMS System Alert Active`;
      if (this.timerSec > 0) this.timerSec--;
    };
    tick();
    this.timerHandle = setInterval(tick, 1000);
  }

  markTrackerReady() {
    document.getElementById('trackerBadge').textContent = '🔔 Ready for Pickup! / 餐點已完成請取餐';
  }

  renderLookupResult(code, matches) {
    const res = document.getElementById('lookupResult');
    if (!matches.length) {
      res.innerHTML = `<div style="color:var(--muted);">No submitted orders found for <strong>#${code || '----'}</strong> yet.</div>`;
      return;
    }
    res.innerHTML = matches.map(o => `
      <div class="nutri-panel">
        <strong>Order #${o.orderNum} • Shared #${o.shareCode}</strong> — ${o.ready ? '🔔 Ready / 可取餐' : '⏳ Preparing / 製作中'}
        <div style="margin-top:4px;color:var(--muted);">${o.items.map(i => `${i.en} ×${i.qty}`).join(', ')}</div>
      </div>
    `).join('');
  }

  renderCallboard(orders) {
    const body = document.getElementById('callboardBody');
    if (!orders.length) {
      body.innerHTML = `<div style="padding:20px;text-align:center;color:var(--muted);font-size:13px;">No active orders on board • 目前尚無叫號訂單</div>`;
      return;
    }
    body.innerHTML = orders.map(o => `
      <div class="row-between" style="padding:10px 12px;border-radius:12px;background:${o.ready ? '#EBF3EC' : '#F8F9FA'};margin-bottom:8px;border:1px solid var(--line);">
        <div>
          <strong style="font-size:16px;">#${o.orderNum}</strong> <span class="label-muted">(Shared #${o.shareCode})</span>
        </div>
        <span class="badge ${o.ready ? '' : 'warn'}">${o.ready ? '🔔 Ready for Pickup / 請取餐' : '⏳ Preparing / 製作中'}</span>
      </div>
    `).join('');
  }

  setVendorAuthUI(isAuthed) {
    document.getElementById('vendorLoginCard').classList.toggle('hidden', isAuthed);
    document.getElementById('vendorDashboard').classList.toggle('hidden', !isAuthed);
  }

  renderVendorDashboard(state) {
    if (!state.vendorAuthed) return;
    const ordersPanel = document.getElementById('vendorOrdersPanel');
    const photosPanel = document.getElementById('vendorPhotosPanel');

    if (state.vendorTab === 'orders') {
      ordersPanel.classList.remove('hidden');
      photosPanel.classList.add('hidden');

      if (!state.orders.length) {
        ordersPanel.innerHTML = `<div class="card" style="text-align:center;color:var(--muted);font-size:13px;">No orders yet. Click "⚡ Demo Order" or place an order in Customer view.<br/>尚無訂單，可點擊上方「模擬新單」或至客人端下單。</div>`;
        return;
      }

      ordersPanel.innerHTML = state.orders.map((o, idx) => `
        <div class="card">
          <div class="row-between">
            <div>
              <strong style="font-size:16px;">Order #${o.orderNum}</strong>
              <span class="badge">Shared #${o.shareCode}</span>
              <span class="badge gray">${o.dining}</span>
              <span class="badge ${o.paid ? '' : 'warn'}">${o.paid ? 'Paid / 已收款' : 'Unpaid / 待收款'}</span>
              ${o.ready ? `<span class="badge badge-info">🔔 Ready / 已叫號取餐</span>` : ''}
            </div>
            <strong style="color:var(--brand);">NT$ ${o.total}</strong>
          </div>
          <div style="font-size:13px;margin:8px 0;line-height:1.5;">
            ${o.items.map(i => `• <strong>${i.en}</strong> (${i.zh}) ×${i.qty} <span class="label-muted">[${i.base}${i.upsize ? ', Upsized' : ''}]</span>`).join('<br/>')}
          </div>
          <div class="btn-group mt-8">
            ${!o.paid ? `<button class="btn btn-accent btn-sm" data-action="vendor-verify" data-idx="${idx}">💵 1. Verify & Redeem Payment / 確認收款核銷</button>` : ''}
            ${!o.ready ? `<button class="btn btn-primary btn-sm" data-action="vendor-ready" data-idx="${idx}">🔔 2. Mark Ready & Alert Customer / 出餐並推播通知</button>` : ''}
          </div>
        </div>
      `).join('');
    } else {
      ordersPanel.classList.add('hidden');
      photosPanel.classList.remove('hidden');

      photosPanel.innerHTML = `
        <strong class="section-title">📷 Vendor-Only Dish Photo Manager • 老闆專屬菜色照片管理</strong>
        <div class="label-muted mt-4" style="margin-bottom:12px;">
          Upload or remove dish photos here. Changes sync immediately to Customer view.<br/>
          僅老闆後台可上傳或刪除圖片，更新後前台菜單與營養標示彈窗將同步顯示。
        </div>
        ${MENU_ITEMS.map(d => `
          <div class="dish-row" style="cursor:default;">
            ${state.photos[d.id]
              ? `<img class="dish-thumb" src="${state.photos[d.id]}" alt="${d.en}" />`
              : `<div class="dish-thumb dish-thumb-empty">No Photo</div>`}
            <div class="dish-info">
              <div class="dish-en">${d.en}</div>
              <div class="dish-zh">${d.zh} • NT$ ${d.price}</div>
            </div>
            <div class="btn-group" style="flex-shrink:0;">
              <label class="btn btn-soft btn-sm file-btn-wrap">
                📷 Upload
                <input type="file" accept="image/*" data-upload-id="${d.id}" />
              </label>
              ${state.photos[d.id] ? `<button class="btn btn-danger btn-sm" data-action="vendor-del-photo" data-id="${d.id}">🗑️</button>` : ''}
            </div>
          </div>
        `).join('')}
      `;
    }
  }

  openModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.classList.remove('hidden');
  }

  closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.classList.add('hidden');
  }
}
