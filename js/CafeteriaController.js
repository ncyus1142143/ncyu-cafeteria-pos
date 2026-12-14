export class CafeteriaController {
  constructor(model, view) {
    this.model = model;
    this.view = view;
  }

  init() {
    this.view.renderStalls();
    this.view.renderCategoryTabs(this.model.state.selectedCat);
    this.view.renderMenu(this.model.getFilteredMenu(), this.model.state.photos);
    this.view.updateShareCode(this.model.state.shareCode);
    this._bindEvents();
  }

  _syncCartUI() {
    const summary = this.model.getCartSummary();
    this.view.updateFloatingCart(summary, this.model.state);
    this.view.renderCartModal(summary, this.model.state);
  }

  _bindEvents() {
    document.addEventListener('click', (e) => {
      if (e.target.classList && e.target.classList.contains('modal-backdrop')) {
        e.target.classList.add('hidden');
        return;
      }

      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      this._handleAction(btn.dataset.action, btn, e);
    });

    document.getElementById('menuSearch').addEventListener('input', (e) => {
      this.model.setSearch(e.target.value);
      this.view.renderMenu(this.model.getFilteredMenu(), this.model.state.photos);
    });

    document.getElementById('lookupInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this._executeLookup();
      }
    });

    document.getElementById('upsizeCheck').addEventListener('change', (e) => {
      this.model.updateDishDraft({ upsize: e.target.checked });
      this.view.updateModalNutrition(this.model.computeDraftNutrition());
    });

    document.addEventListener('change', (e) => {
      const uploadId = e.target.dataset && e.target.dataset.uploadId;
      if (uploadId === undefined || !this.model.state.vendorAuthed) return;
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        const persisted = this.model.setDishPhoto(uploadId, reader.result);
        this.view.renderVendorDashboard(this.model.state);
        this.view.renderMenu(this.model.getFilteredMenu(), this.model.state.photos);
        this.view.showToast(
          persisted
            ? 'Photo updated & synced / 照片已上傳並同步至前台'
            : 'Storage full: photo kept for current session / 暫存於本次工作階段'
        );
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('vendorLoginForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const u = document.getElementById('vendorUser').value.trim();
      const p = document.getElementById('vendorPass').value.trim();
      const result = this.model.authenticateVendor(u, p);
      if (result.ok) {
        this.view.setVendorAuthUI(true);
        this.view.renderVendorDashboard(this.model.state);
        this.view.showToast('Welcome, Su Xiang Yuan! / 老闆後台登入成功');
      } else {
        this.view.showToast(result.reason);
      }
    });
  }

  _executeLookup() {
    const code = document.getElementById('lookupInput').value.trim().toUpperCase();
    const matches = this.model.lookupOrdersByCode(code);
    this.view.renderLookupResult(code, matches);
  }

  _handleAction(action, btn, event) {
    switch (action) {
      case 'switch-mode': {
        this.model.setMode(btn.dataset.mode);
        this.view.switchMode(this.model.state.mode);
        this.view.updateFloatingCart(this.model.getCartSummary(), this.model.state);
        if (this.model.state.mode === 'vendor') {
          this.view.renderVendorDashboard(this.model.state);
        }
        break;
      }
      case 'set-dining': {
        this.model.setDining(btn.dataset.val);
        btn.parentElement.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b === btn));
        this.view.updateFloatingCart(this.model.getCartSummary(), this.model.state);
        break;
      }
      case 'set-pay': {
        this.model.setPayment(btn.dataset.val);
        btn.parentElement.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b === btn));
        break;
      }
      case 'copy-share-code': {
        const code = this.model.state.shareCode;
        if (navigator.clipboard) navigator.clipboard.writeText(code).catch(() => {});
        this.view.showToast(`Copied Share Order Number: ${code} / 已複製編號`);
        break;
      }
      case 'new-share-code': {
        const code = this.model.regenerateShareCode();
        this.view.updateShareCode(code);
        this.view.updateFloatingCart(this.model.getCartSummary(), this.model.state);
        this.view.showToast(`New Share Order Number: ${code} / 已產生新編號`);
        break;
      }
      case 'open-lookup': {
        document.getElementById('lookupInput').value = this.model.state.shareCode;
        document.getElementById('lookupResult').innerHTML = '';
        this.view.openModal('lookupModal');
        break;
      }
      case 'run-lookup': {
        this._executeLookup();
        break;
      }
      case 'open-callboard': {
        this.view.renderCallboard(this.model.state.orders);
        this.view.openModal('callboardModal');
        break;
      }
      case 'tap-stall': {
        if (btn.dataset.open === '1') {
          document.getElementById('menuSection').scrollIntoView({ behavior: 'smooth' });
        } else {
          this.view.showToast(`${btn.dataset.name}: Display signboard only / 僅展示招牌，未開放線上點餐`);
        }
        break;
      }
      case 'toggle-compare': {
        document.getElementById('comparePanel').classList.toggle('hidden');
        break;
      }
      case 'select-cat': {
        this.model.setCategory(btn.dataset.cat);
        this.view.renderCategoryTabs(this.model.state.selectedCat);
        this.view.renderMenu(this.model.getFilteredMenu(), this.model.state.photos);
        break;
      }
      case 'quick-add': {
        event.stopPropagation();
        const dish = this.model.addToCart(btn.dataset.id, null, false, 1);
        if (dish) {
          this.view.updateFloatingCart(this.model.getCartSummary(), this.model.state);
          this.view.showToast(`Added ${dish.en} (×1) • 已加入購物車`);
        }
        break;
      }
      case 'open-dish': {
        const dish = this.model.openDishDraft(btn.dataset.id);
        if (dish) {
          const draft = this.model.computeDraftNutrition();
          this.view.openDishModal(draft, this.model.state.photos[dish.id]);
        }
        break;
      }
      case 'select-base': {
        this.model.updateDishDraft({ base: btn.dataset.base });
        this.view.updateModalNutrition(this.model.computeDraftNutrition());
        break;
      }
      case 'modal-qty-dec': {
        this.model.updateDishDraft({ qtyDelta: -1 });
        this.view.updateModalNutrition(this.model.computeDraftNutrition());
        break;
      }
      case 'modal-qty-inc': {
        this.model.updateDishDraft({ qtyDelta: 1 });
        this.view.updateModalNutrition(this.model.computeDraftNutrition());
        break;
      }
      case 'modal-add-cart': {
        const s = this.model.state;
        const dish = this.model.addToCart(s.modalDishId, s.modalBase, s.modalUpsize, s.modalQty);
        if (dish) {
          this.view.updateFloatingCart(this.model.getCartSummary(), s);
          this.view.closeModal('dishModal');
          this.view.showToast(`Added ${dish.en} (×${s.modalQty}) • 已加入購物車`);
        }
        break;
      }
      case 'open-cart': {
        this.view.renderCartModal(this.model.getCartSummary(), this.model.state);
        this.view.openModal('cartModal');
        break;
      }
      case 'cart-inc': {
        this.model.adjustCartItemQty(Number(btn.dataset.idx), 1);
        this._syncCartUI();
        break;
      }
      case 'cart-dec': {
        this.model.adjustCartItemQty(Number(btn.dataset.idx), -1);
        this._syncCartUI();
        break;
      }
      case 'cart-del': {
        this.model.removeCartItem(Number(btn.dataset.idx));
        this._syncCartUI();
        this.view.showToast('Item removed / 已移除餐點');
        break;
      }
      case 'clear-cart': {
        this.model.clearCart();
        this._syncCartUI();
        this.view.showToast('Cart cleared / 購物車已清空');
        break;
      }
      case 'submit-order': {
        const order = this.model.submitOrder();
        if (!order) {
          this.view.showToast('Cart is empty • 購物車是空的');
          return;
        }
        this.view.updateFloatingCart(this.model.getCartSummary(), this.model.state);
        this.view.closeModal('cartModal');
        this.view.showLiveOrderTracker(order);
        this.view.renderVendorDashboard(this.model.state);
        this.view.showToast(`Order #${order.orderNum} Submitted! / 訂單已送出`);
        break;
      }
      case 'test-chime': {
        this.view.playAlertChime();
        this.view.showToast('🔔 Order Ready Alert! / 餐點已完成取餐提醒');
        break;
      }
      case 'close-modal': {
        this.view.closeModal(btn.dataset.target);
        break;
      }
      case 'vendor-tab': {
        this.model.setVendorTab(btn.dataset.tab);
        btn.parentElement.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b === btn));
        this.view.renderVendorDashboard(this.model.state);
        break;
      }
      case 'vendor-verify': {
        const order = this.model.verifyOrderPayment(Number(btn.dataset.idx));
        if (order) {
          this.view.renderVendorDashboard(this.model.state);
          this.view.showToast(`Order #${order.orderNum} Payment Verified / 已核銷收款`);
        }
        break;
      }
      case 'vendor-ready': {
        const order = this.model.markOrderReady(Number(btn.dataset.idx));
        if (order) {
          this.view.playAlertChime();
          this.view.markTrackerReady();
          this.view.renderVendorDashboard(this.model.state);
          this.view.showToast(`🔔 Order #${order.orderNum} Ready Alert Sent! / 已發送取餐通知`);
        }
        break;
      }
      case 'sim-order': {
        this.model.simulateDemoOrder();
        this.view.renderVendorDashboard(this.model.state);
        this.view.showToast('⚡ Simulated New Order Added / 已模擬新訂單');
        break;
      }
      case 'vendor-logout': {
        this.model.logoutVendor();
        this.view.setVendorAuthUI(false);
        this.view.showToast('Logged out / 已登出老闆後台');
        break;
      }
      case 'vendor-del-photo': {
        this.model.deleteDishPhoto(btn.dataset.id);
        this.view.renderVendorDashboard(this.model.state);
        this.view.renderMenu(this.model.getFilteredMenu(), this.model.state.photos);
        this.view.showToast('Photo removed / 已刪除照片');
        break;
      }
    }
  }
}
