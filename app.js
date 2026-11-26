(function () {
  const D = window.APP_DATA;

  const state = {
    screen: 'MH-02a',
    role: 'customer',
    // Interactive selections
    selectedVehicleType: 'Ô tô dưới 7 chỗ',
    selectedServiceCode: 'DV02',
    selectedMyReqId: 'YC-0125',
    selectedIncomingId: 'YC-0129',
    selectedDispatchId: 'YC-0129',
    selectedPartnerTaskId: 'NV-0412',
    selectedActiveTaskId: 'NV-0405',
    selectedPayMethod: 'Ví điện tử',
    selectedUnit: 'Cứu hộ An Phát',
    // Filters / inputs
    priceSearch: '',
    priceVehicleFilter: 'Tất cả',
    calcService: 'DV02',
    calcKm: 16,
    calcTime: '2026-11-25T08:15',
    calcHoliday: false,
    incomingTab: 'Chờ tiếp nhận',
    incomingSearch: '',
    accountSearch: '',
    accountRoleFilter: 'Tất cả',
    accountStatusFilter: 'Tất cả',
    adminServiceSearch: '',
    adminServiceStatus: 'Tất cả',
    adminTab: 'Dịch vụ cứu hộ',
    // Toggles
    showMapEmpty5d: false,
    needReplacementStaff: true,
    hideProtoBar: false,
    openDropdown: null,
    toast: null
  };

  // --- SVG Icons (1.5px Lucide-style) ---
  const ICONS = {
    truck: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>`,
    bell: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`,
    chevronDown: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
    user: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    lock: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    eye: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    mapPin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    phone: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    clock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    check: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    fileText: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    creditCard: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>`,
    wallet: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>`,
    info: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
    alert: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`,
    pencil: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
    shield: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>`,
    key: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg>`,
    pause: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="10" x2="10" y1="15" y2="9"/><line x1="14" x2="14" y1="15" y2="9"/></svg>`,
    history: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>`,
    logout: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`,
    refresh: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>`,
    image: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>`,
    arrowLeft: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`,
    x: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    wrench: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`
  };

  function badge(text) {
    const cls = D.badgeClass[text] || 'badge-da-huy';
    return `<span class="badge ${cls}">${text}</span>`;
  }

  function formatVND(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' đ';
  }

  function showToast(msg) {
    state.toast = msg;
    render();
    setTimeout(() => {
      if (state.toast === msg) {
        state.toast = null;
        render();
      }
    }, 2800);
  }

  function go(screenId, opts = {}) {
    state.screen = screenId;
    state.openDropdown = null;
    if (opts.role) {
      state.role = opts.role;
    } else {
      const def = D.screensList.find(s => s.id === screenId);
      // Keep staff role on MH-10a/b/c if already staff, otherwise follow screen's default role
      if (def && !(state.role === 'staff' && screenId.startsWith('MH-10'))) {
        if (screenId !== 'MH-11c') {
          state.role = def.role;
        }
      }
    }
    if (window.location.hash !== '#' + screenId) {
      window.location.hash = screenId;
    }
    window.scrollTo(0, 0);
    render();
  }

  // --- Illustrated Flat City Map SVG ---
  function renderMapSVG({ width = '100%', height = 240, mode = 'single-pin', pinLabel = '', truckLabel = '', chipText = '' }) {
    let markers = '';
    if (mode === 'single-pin') {
      markers = `
        <g transform="translate(280,115)">
          <circle cx="0" cy="0" r="18" fill="rgba(220,38,38,0.15)"/>
          <path d="M0-22c-7.5 0-13.5 6-13.5 13.5C-13.5 2 0 14 0 14s13.5-12 13.5-22.5C13.5-16 7.5-22 0-22z" fill="#DC2626"/>
          <circle cx="0" cy="-8.5" r="4.5" fill="#FFFFFF"/>
          ${pinLabel ? `<rect x="-36" y="-48" width="72" height="20" rx="10" fill="#1E293B"/><text x="0" y="-34" text-anchor="middle" fill="#FFF" font-size="11" font-weight="600" font-family="Be Vietnam Pro, sans-serif">${pinLabel}</text>` : ''}
        </g>`;
    } else if (mode === 'route') {
      markers = `
        <path d="M 145 145 Q 245 75 415 110" fill="none" stroke="#F97316" stroke-width="3.5" stroke-dasharray="8 6" stroke-linecap="round"/>
        <g transform="translate(145,145)">
          <circle cx="0" cy="0" r="18" fill="#F97316" stroke="#FFFFFF" stroke-width="3"/>
          <path d="M-7 3h10V-4h-10v7zm10 0h4v-3l-2-2h-2v5z" fill="#FFFFFF"/>
          ${truckLabel ? `<rect x="-56" y="24" width="112" height="22" rx="6" fill="#FFFFFF" stroke="#E2E8F0"/><text x="0" y="39" text-anchor="middle" fill="#1E293B" font-size="11" font-weight="600" font-family="Be Vietnam Pro, sans-serif">${truckLabel}</text>` : ''}
        </g>
        <g transform="translate(415,110)">
          <circle cx="0" cy="0" r="18" fill="rgba(220,38,38,0.16)"/>
          <path d="M0-22c-7.5 0-13.5 6-13.5 13.5C-13.5 2 0 14 0 14s13.5-12 13.5-22.5C13.5-16 7.5-22 0-22z" fill="#DC2626"/>
          <circle cx="0" cy="-8.5" r="4.5" fill="#FFFFFF"/>
          ${pinLabel ? `<rect x="-48" y="18" width="96" height="22" rx="6" fill="#FFFFFF" stroke="#E2E8F0"/><text x="0" y="33" text-anchor="middle" fill="#1E293B" font-size="11" font-weight="600" font-family="Be Vietnam Pro, sans-serif">${pinLabel}</text>` : ''}
        </g>`;
    } else if (mode === 'coordinator-home') {
      markers = `
        <g transform="translate(120,85)"><path d="M0-16c-5.5 0-10 4.5-10 10C-10 1.5 0 10 0 10s10-8.5 10-16c0-5.5-4.5-10-10-10z" fill="#DC2626"/><circle cx="0" cy="-6" r="3.5" fill="#FFF"/></g>
        <g transform="translate(260,65)"><path d="M0-16c-5.5 0-10 4.5-10 10C-10 1.5 0 10 0 10s10-8.5 10-16c0-5.5-4.5-10-10-10z" fill="#DC2626"/><circle cx="0" cy="-6" r="3.5" fill="#FFF"/></g>
        <g transform="translate(390,140)"><path d="M0-16c-5.5 0-10 4.5-10 10C-10 1.5 0 10 0 10s10-8.5 10-16c0-5.5-4.5-10-10-10z" fill="#DC2626"/><circle cx="0" cy="-6" r="3.5" fill="#FFF"/></g>
        <g transform="translate(190,175)"><path d="M0-16c-5.5 0-10 4.5-10 10C-10 1.5 0 10 0 10s10-8.5 10-16c0-5.5-4.5-10-10-10z" fill="#DC2626"/><circle cx="0" cy="-6" r="3.5" fill="#FFF"/></g>
        <g transform="translate(195,115)"><circle cx="0" cy="0" r="14" fill="#F97316" stroke="#FFF" stroke-width="2.5"/><circle cx="0" cy="0" r="4" fill="#FFF"/></g>
        <g transform="translate(340,95)"><circle cx="0" cy="0" r="14" fill="#F97316" stroke="#FFF" stroke-width="2.5"/><circle cx="0" cy="0" r="4" fill="#FFF"/></g>`;
    } else if (mode === 'dispatch-units') {
      markers = `
        <g transform="translate(280,115)">
          <circle cx="0" cy="0" r="22" fill="rgba(220,38,38,0.14)"/>
          <path d="M0-20c-6.5 0-12 5.5-12 12C-12 1 0 12 0 12s12-11 12-20c0-6.5-5.5-12-12-12z" fill="#DC2626"/>
          <circle cx="0" cy="-8" r="4" fill="#FFF"/>
          <rect x="-34" y="15" width="68" height="20" rx="6" fill="#1E293B"/><text x="0" y="29" text-anchor="middle" fill="#FFF" font-size="11" font-weight="600" font-family="Be Vietnam Pro, sans-serif">YC-0129</text>
        </g>
        <g transform="translate(175,85)">
          <circle cx="0" cy="0" r="15" fill="#F97316" stroke="#FFF" stroke-width="2.5"/>
          <rect x="-46" y="-34" width="92" height="20" rx="6" fill="#FFF" stroke="#E2E8F0"/><text x="0" y="-20" text-anchor="middle" fill="#1E293B" font-size="11" font-weight="600" font-family="Be Vietnam Pro, sans-serif">An Phát 2,1 km</text>
        </g>
        <g transform="translate(385,78)">
          <circle cx="0" cy="0" r="15" fill="#F97316" stroke="#FFF" stroke-width="2.5"/>
          <rect x="-50" y="-34" width="100" height="20" rx="6" fill="#FFF" stroke="#E2E8F0"/><text x="0" y="-20" text-anchor="middle" fill="#1E293B" font-size="11" font-weight="600" font-family="Be Vietnam Pro, sans-serif">Minh Tâm 3,8 km</text>
        </g>
        <g transform="translate(425,165)">
          <circle cx="0" cy="0" r="15" fill="#94A3B8" stroke="#FFF" stroke-width="2.5"/>
          <rect x="-48" y="18" width="96" height="20" rx="6" fill="#FFF" stroke="#E2E8F0"/><text x="0" y="32" text-anchor="middle" fill="#64748B" font-size="11" font-weight="600" font-family="Be Vietnam Pro, sans-serif">Phúc Lộc 5,4 km</text>
        </g>`;
    }

    return `
      <div class="map-box" style="width:${typeof width === 'number' ? width + 'px' : width}; height:${height}px;">
        <svg viewBox="0 0 560 240" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
          <rect width="560" height="240" fill="#EEF2F6"/>
          <!-- Parks -->
          <rect x="30" y="25" width="95" height="65" rx="14" fill="#DCFCE7"/>
          <rect x="415" y="140" width="115" height="75" rx="16" fill="#DCFCE7"/>
          <!-- River -->
          <path d="M -20 205 Q 150 175 290 215 T 580 185 L 580 240 L -20 240 Z" fill="#DBEAFE"/>
          <!-- Roads -->
          <path d="M 0 115 L 560 115" stroke="#FFFFFF" stroke-width="14"/>
          <path d="M 280 0 L 280 240" stroke="#FFFFFF" stroke-width="12"/>
          <path d="M 0 55 L 560 175" stroke="#FFFFFF" stroke-width="8"/>
          <path d="M 140 0 L 180 240" stroke="#FFFFFF" stroke-width="8"/>
          <path d="M 410 0 L 380 240" stroke="#FFFFFF" stroke-width="8"/>
          <path d="M 0 115 L 560 115" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="6 6"/>
          ${markers}
        </svg>
        ${chipText ? `<div class="map-floating-chip">${chipText}</div>` : ''}
      </div>`;
  }

  function renderTowIllustration() {
    return `
      <svg viewBox="0 0 420 220" width="100%" style="max-width:400px;">
        <path d="M20 190 L400 190" stroke="#475569" stroke-width="2" stroke-dasharray="6 6"/>
        <path d="M40 165 Q160 120 270 150 T390 130" fill="none" stroke="#334155" stroke-width="18" stroke-linecap="round"/>
        <path d="M40 165 Q160 120 270 150 T390 130" fill="none" stroke="#64748B" stroke-width="2" stroke-dasharray="8 8"/>
        <!-- Skyline -->
        <rect x="65" y="65" width="32" height="70" rx="4" fill="#334155"/>
        <rect x="105" y="45" width="40" height="90" rx="4" fill="#293548"/>
        <rect x="155" y="75" width="28" height="60" rx="4" fill="#334155"/>
        <!-- Tow truck -->
        <g transform="translate(150,96)">
          <rect x="0" y="28" width="96" height="24" rx="4" fill="#F97316"/>
          <path d="M70 8h28l14 16v28H70V8z" fill="#EA580C"/>
          <rect x="78" y="14" width="20" height="14" rx="2" fill="#E2E8F0"/>
          <path d="M12 28 L42 6 L48 12 L22 30 Z" fill="#CBD5E1"/>
          <circle cx="24" cy="54" r="11" fill="#0F172A" stroke="#CBD5E1" stroke-width="3"/>
          <circle cx="90" cy="54" r="11" fill="#0F172A" stroke="#CBD5E1" stroke-width="3"/>
        </g>
        <!-- Red pin -->
        <g transform="translate(330,96)">
          <path d="M0-24c-8.5 0-15 6.5-15 15C-15 3 0 18 0 18s15-15 15-27c0-8.5-6.5-15-15-15z" fill="#DC2626"/>
          <circle cx="0" cy="-9" r="5" fill="#FFF"/>
        </g>
      </svg>`;
  }

  // --- Header ---
  function getActiveMenuId(screenId) {
    if (['MH-02a', 'MH-02b'].includes(screenId)) return 'home';
    if (['MH-04a', 'MH-04b', 'MH-04c'].includes(screenId)) return 'quote';
    if (['MH-03a', 'MH-03b', 'MH-05a', 'MH-05b', 'MH-05c', 'MH-06a', 'MH-06b', 'MH-06c'].includes(screenId)) return 'my-requests';
    if (['MH-07a', 'MH-07b', 'MH-07c', 'MH-08a', 'MH-08b'].includes(screenId)) return 'dispatch';
    if (['MH-09a', 'MH-09b', 'MH-10a', 'MH-10b', 'MH-10c'].includes(screenId)) return 'tasks';
    if (['MH-11a', 'MH-11b', 'MH-12a', 'MH-12b', 'MH-12c'].includes(screenId)) return 'admin';
    return null;
  }

  function renderHeader() {
    if (state.screen === 'MH-01a' || state.screen === 'MH-01b') return '';
    const r = D.roles[state.role];
    const activeMenu = getActiveMenuId(state.screen);
    const isProfile = state.screen === 'MH-11c';

    const navHtml = r.menus.map(m => {
      const isAct = activeMenu === m.id;
      if (!m.items) {
        return `<div class="nav-item-wrap"><button class="nav-link ${isAct ? 'active' : ''}" data-nav-screen="${m.screen}">${m.label}</button></div>`;
      }
      const isOpen = state.openDropdown === m.id;
      return `
        <div class="nav-item-wrap">
          <button class="nav-link ${isAct ? 'active' : ''}" data-dropdown="${m.id}">
            ${m.label} ${ICONS.chevronDown}
          </button>
          <div class="dropdown-menu ${isOpen ? 'open' : ''}">
            ${m.items.map(it => `<button class="dropdown-item" data-nav-screen="${it.screen}">${it.label}</button>`).join('')}
          </div>
        </div>`;
    }).join('');

    return `
      <header class="app-header">
        <div class="header-inner">
          <div class="header-left">
            <a class="brand-logo" data-nav-screen="${r.defaultScreen}">
              <div class="brand-icon">${ICONS.truck}</div>
              <span class="brand-wordmark">CỨU HỘ LƯU ĐỘNG</span>
            </a>
            <nav class="header-nav">${navHtml}</nav>
          </div>
          <div class="header-right">
            ${state.role === 'customer' ? `<button class="btn btn-primary btn-sm" data-nav-screen="MH-03a">+ Gửi yêu cầu cứu hộ</button>` : ''}
            <button class="bell-btn" title="Thông báo" data-toast="Bạn có ${r.bellCount} thông báo mới">
              ${ICONS.bell}
              <span class="bell-badge">${r.bellCount}</span>
            </button>
            <div class="user-menu-wrap">
              <button class="user-trigger ${isProfile ? 'active-profile' : ''}" data-dropdown="user-menu">
                <div class="avatar">${r.initials}</div>
                <div class="user-info">
                  <span class="user-name">${r.name}</span>
                  <span class="user-role">${r.label}</span>
                </div>
                ${ICONS.chevronDown}
              </button>
              <div class="dropdown-menu right ${state.openDropdown === 'user-menu' ? 'open' : ''}">
                <button class="dropdown-item" data-nav-screen="MH-11c">${ICONS.user} Cập nhật thông tin cá nhân</button>
                <button class="dropdown-item" data-nav-screen="MH-11c">${ICONS.lock} Đổi mật khẩu</button>
                <div class="dropdown-divider"></div>
                <button class="dropdown-item danger" data-nav-screen="MH-01a">${ICONS.logout} Đăng xuất</button>
              </div>
            </div>
          </div>
        </div>
      </header>`;
  }

  // --- Screens ---
  function renderMH01a() {
    return `
      <div class="auth-split">
        <div class="auth-left">
          <div class="flex items-center gap-3">
            <div class="brand-icon" style="background:#FFF; color:#F97316;">${ICONS.truck}</div>
            <span style="font-size:18px; font-weight:800; letter-spacing:-0.02em;">CỨU HỘ LƯU ĐỘNG</span>
          </div>
          <div style="max-width:480px;">
            <h1 style="font-size:36px; font-weight:800; line-height:1.2; margin-bottom:14px;">Cứu hộ nhanh, theo dõi rõ ràng</h1>
            <p style="font-size:16px; color:#CBD5E1;">Gửi yêu cầu, xem báo giá và theo dõi đội cứu hộ trên cùng một ứng dụng.</p>
          </div>
          <div>${renderTowIllustration()}</div>
        </div>
        <div class="auth-right">
          <div class="auth-card">
            <h2 style="font-size:24px; font-weight:700; color:var(--navy); margin-bottom:4px;">Đăng nhập</h2>
            <p class="text-muted mb-6">Chào mừng bạn quay lại</p>
            <div class="form-group">
              <label class="form-label">Tên đăng nhập</label>
              <div class="input-wrap">
                <span class="input-icon-left">${ICONS.user}</span>
                <input id="login-username" class="form-control has-left-icon" type="text" placeholder="Nhập tên đăng nhập" value="nguyenminhkhoi">
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Mật khẩu</label>
              <div class="input-wrap">
                <span class="input-icon-left">${ICONS.lock}</span>
                <input class="form-control has-left-icon has-right-icon" type="password" placeholder="Nhập mật khẩu" value="12345678">
                <button class="input-icon-right" type="button">${ICONS.eye}</button>
              </div>
            </div>
            <div class="flex items-center justify-between mb-6">
              <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
                <input type="checkbox" checked style="accent-color:var(--primary);"> Ghi nhớ đăng nhập
              </label>
              <button class="text-link" style="font-size:13px;" data-nav-screen="MH-01b">Quên mật khẩu?</button>
            </div>
            <button class="btn btn-primary btn-lg btn-block" id="btn-login-submit">Đăng nhập</button>
            <div class="text-sm text-muted mt-6" style="text-align:center;">
              Chưa có tài khoản? <button class="text-link" data-toast="Chức năng đăng ký tài khoản khách hàng">Đăng ký</button>
            </div>
            <div class="divider"></div>
            <div class="text-xs text-muted mb-2">Đăng nhập nhanh theo vai trò (Demo):</div>
            <div class="flex gap-2" style="flex-wrap:wrap;">
              <button class="btn btn-secondary btn-sm" data-quick-login="customer">Khách hàng</button>
              <button class="btn btn-secondary btn-sm" data-quick-login="coordinator">Điều phối viên</button>
              <button class="btn btn-secondary btn-sm" data-quick-login="partner">Đối tác</button>
              <button class="btn btn-secondary btn-sm" data-quick-login="staff">Nhân viên</button>
              <button class="btn btn-secondary btn-sm" data-quick-login="admin">Quản trị viên</button>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderMH01b() {
    return `
      <div class="auth-split">
        <div class="auth-left">
          <div class="flex items-center gap-3">
            <div class="brand-icon" style="background:#FFF; color:#F97316;">${ICONS.truck}</div>
            <span style="font-size:18px; font-weight:800; letter-spacing:-0.02em;">CỨU HỘ LƯU ĐỘNG</span>
          </div>
          <div style="max-width:480px;">
            <h1 style="font-size:36px; font-weight:800; line-height:1.2; margin-bottom:14px;">Cứu hộ nhanh, theo dõi rõ ràng</h1>
            <p style="font-size:16px; color:#CBD5E1;">Gửi yêu cầu, xem báo giá và theo dõi đội cứu hộ trên cùng một ứng dụng.</p>
          </div>
          <div>${renderTowIllustration()}</div>
        </div>
        <div class="auth-right">
          <div class="auth-card">
            <button class="text-link-muted mb-4" data-nav-screen="MH-01a">${ICONS.arrowLeft} Quay lại đăng nhập</button>
            <h2 style="font-size:24px; font-weight:700; color:var(--navy); margin-bottom:6px;">Quên mật khẩu</h2>
            <p class="text-muted mb-4">Nhập số điện thoại hoặc email đã đăng ký để nhận mã xác nhận.</p>
            <div class="form-group">
              <label class="form-label">Số điện thoại hoặc email</label>
              <div class="flex gap-2">
                <input class="form-control" type="text" value="0903 456 789">
                <button class="btn btn-secondary" data-toast="Đã gửi mã xác nhận đến 0903 456 789">Gửi mã</button>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Mã xác nhận</label>
              <input class="form-control" type="text" value="482 915">
            </div>
            <div class="form-group">
              <label class="form-label">Mật khẩu mới</label>
              <div class="input-wrap">
                <input class="form-control has-right-icon" type="password" value="••••••••">
                <button class="input-icon-right" type="button">${ICONS.eye}</button>
              </div>
            </div>
            <div class="form-group mb-6">
              <label class="form-label">Nhập lại mật khẩu mới</label>
              <div class="input-wrap">
                <input class="form-control has-right-icon" type="password" value="••••••••">
                <button class="input-icon-right" type="button">${ICONS.eye}</button>
              </div>
            </div>
            <button class="btn btn-primary btn-lg btn-block" data-nav-screen="MH-01a" data-toast="Đặt lại mật khẩu thành công">Đặt lại mật khẩu</button>
          </div>
        </div>
      </div>`;
  }

  function renderMH02a() {
    return `
      <div class="page-container">
        <div class="card mb-6" style="background:linear-gradient(135deg, #1E293B 0%, #334155 100%); color:#FFF; border:none; padding:36px 40px; display:flex; align-items:center; justify-content:space-between; gap:24px;">
          <div style="max-width:600px;">
            <h1 style="font-size:28px; font-weight:700; margin-bottom:8px;">Xin chào, Nguyễn Minh Khôi</h1>
            <p style="font-size:16px; color:#CBD5E1; margin-bottom:24px;">Xe gặp sự cố? Gửi yêu cầu để được hỗ trợ nhanh nhất.</p>
            <div class="flex gap-3">
              <button class="btn btn-primary btn-lg" data-nav-screen="MH-03a">Gửi yêu cầu cứu hộ</button>
              <button class="btn btn-white-outline btn-lg" data-nav-screen="MH-04a">Xem báo giá</button>
            </div>
          </div>
          <div style="width:320px; flex-shrink:0;">${renderTowIllustration()}</div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:24px;" class="mb-6">
          <div class="card" style="padding:20px; cursor:pointer;" data-nav-screen="MH-03a">
            <div class="flex items-center gap-3 mb-2">
              <div style="width:44px;height:44px;border-radius:50%;background:var(--primary-light);color:var(--primary);display:flex;align-items:center;justify-content:center;">${ICONS.truck}</div>
              <div class="font-semibold text-navy" style="font-size:15px;">Gửi yêu cầu cứu hộ</div>
            </div>
            <div class="text-sm text-muted">Mô tả sự cố và chia sẻ vị trí</div>
          </div>
          <div class="card" style="padding:20px; cursor:pointer;" data-nav-screen="MH-05a">
            <div class="flex items-center gap-3 mb-2">
              <div style="width:44px;height:44px;border-radius:50%;background:var(--primary-light);color:var(--primary);display:flex;align-items:center;justify-content:center;">${ICONS.mapPin}</div>
              <div class="font-semibold text-navy" style="font-size:15px;">Theo dõi tiến trình</div>
            </div>
            <div class="text-sm text-muted">Xem trạng thái và vị trí đội cứu hộ</div>
          </div>
          <div class="card" style="padding:20px; cursor:pointer;" data-nav-screen="MH-04a">
            <div class="flex items-center gap-3 mb-2">
              <div style="width:44px;height:44px;border-radius:50%;background:var(--primary-light);color:var(--primary);display:flex;align-items:center;justify-content:center;">${ICONS.fileText}</div>
              <div class="font-semibold text-navy" style="font-size:15px;">Xem báo giá</div>
            </div>
            <div class="text-sm text-muted">Bảng giá và chi phí dự kiến</div>
          </div>
          <div class="card" style="padding:20px; cursor:pointer;" data-nav-screen="MH-06a">
            <div class="flex items-center justify-between mb-2">
              <div class="flex items-center gap-3">
                <div style="width:44px;height:44px;border-radius:50%;background:var(--primary-light);color:var(--primary);display:flex;align-items:center;justify-content:center;">${ICONS.creditCard}</div>
                <div class="font-semibold text-navy" style="font-size:15px;">Thanh toán dịch vụ</div>
              </div>
            </div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-sm text-muted">1 khoản phí chưa thanh toán</span>
              ${badge('Chưa thanh toán')}
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h2 class="card-title">Yêu cầu gần đây</h2>
            <button class="text-link" data-nav-screen="MH-05a">Xem tất cả</button>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Mã yêu cầu</th>
                  <th>Dịch vụ</th>
                  <th>Thời gian gửi</th>
                  <th>Trạng thái</th>
                  <th style="text-align:right;">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                ${D.myRequests.map(req => `
                  <tr>
                    <td class="font-semibold text-navy">${req.id}</td>
                    <td>${req.service}</td>
                    <td>${req.sentAt}</td>
                    <td>
                      <div class="flex items-center gap-2">
                        ${badge(req.status)}
                        ${req.payStatus ? badge(req.payStatus) : ''}
                      </div>
                    </td>
                    <td style="text-align:right;">
                      <button class="text-link" data-view-my-req="${req.id}">Xem</button>
                    </td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>`;
  }

  function renderMH02b() {
    const kpis = [
      { label: 'Chờ tiếp nhận', val: '5', bg: '#FEF3C7', color: '#D97706', icon: ICONS.clock },
      { label: 'Đã tiếp nhận – chờ điều phối', val: '2', bg: '#DBEAFE', color: '#2563EB', icon: ICONS.fileText },
      { label: 'Chờ đối tác phản hồi', val: '1', bg: '#EDE9FE', color: '#7C3AED', icon: ICONS.truck },
      { label: 'Hoàn thành hôm nay', val: '12', bg: '#DCFCE7', color: '#16A34A', icon: ICONS.check }
    ];
    const rows = D.incomingRequests.filter(r => r.status === 'Chờ tiếp nhận').slice(0, 4);
    return `
      <div class="page-container">
        <div class="page-header-row">
          <h1 class="page-title">Xin chào, Phạm Thu Hà</h1>
          <span class="text-muted">Thứ Tư, 25/11/2026</span>
        </div>
        <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:24px;" class="mb-6">
          ${kpis.map(k => `
            <div class="card" style="padding:20px;">
              <div class="flex items-center gap-3 mb-3">
                <div style="width:38px;height:38px;border-radius:50%;background:${k.bg};color:${k.color};display:flex;align-items:center;justify-content:center;">${k.icon}</div>
                <span class="text-sm text-muted font-semibold">${k.label}</span>
              </div>
              <div style="font-size:28px;font-weight:700;color:var(--navy);">${k.val}</div>
            </div>`).join('')}
        </div>

        <div class="layout-760">
          <div class="card">
            <div class="card-header">
              <h2 class="card-title">Yêu cầu mới cần tiếp nhận</h2>
              <button class="text-link" data-nav-screen="MH-07a">Xem tất cả</button>
            </div>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Mã yêu cầu</th>
                    <th>Khách hàng</th>
                    <th>Loại sự cố</th>
                    <th>Thời gian gửi</th>
                    <th style="text-align:right;"></th>
                  </tr>
                </thead>
                <tbody>
                  ${rows.map(r => `
                    <tr>
                      <td class="font-semibold text-navy">${r.id}</td>
                      <td>${r.customer}</td>
                      <td>${r.incident}</td>
                      <td>${r.time}</td>
                      <td style="text-align:right;">
                        <button class="btn btn-primary btn-sm" data-open-incoming="${r.id}">Tiếp nhận</button>
                      </td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h2 class="card-title">Bản đồ yêu cầu đang xử lý</h2>
            </div>
            ${renderMapSVG({ height: 240, mode: 'coordinator-home' })}
            <div class="flex items-center gap-6 mt-4 text-sm text-muted">
              <span class="flex items-center gap-2"><span style="width:10px;height:10px;border-radius:50%;background:#DC2626;display:inline-block;"></span> Vị trí sự cố</span>
              <span class="flex items-center gap-2"><span style="width:10px;height:10px;border-radius:50%;background:#F97316;display:inline-block;"></span> Xe cứu hộ</span>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderMH03a(isModal = false) {
    const priceMap = {
      'Xe máy': { svc: 'Kéo xe máy', baseLabel: 'Giá cơ bản (5 km đầu)', base: 150000, extraLabel: 'Phụ thu quãng đường (11 km)', extra: 110000 },
      'Ô tô dưới 7 chỗ': { svc: 'Kéo ô tô dưới 7 chỗ', baseLabel: 'Giá cơ bản (10 km đầu)', base: 800000, extraLabel: 'Phụ thu quãng đường (6 km)', extra: 150000 },
      'Ô tô 7 chỗ trở lên': { svc: 'Kéo ô tô 7 chỗ trở lên', baseLabel: 'Giá cơ bản (10 km đầu)', base: 1200000, extraLabel: 'Phụ thu quãng đường (6 km)', extra: 210000 }
    };
    const p = priceMap[state.selectedVehicleType];
    const total = p.base + p.extra;

    return `
      <div class="page-container">
        <div class="breadcrumb">Yêu cầu cứu hộ của tôi / Gửi yêu cầu cứu hộ</div>
        <div class="page-header-row">
          <h1 class="page-title">Gửi yêu cầu cứu hộ</h1>
        </div>
        <div class="layout-l3">
          <div class="card">
            <h2 class="card-title mb-4">Thông tin sự cố</h2>
            <div class="form-group">
              <label class="form-label">Loại sự cố</label>
              <select class="form-control">
                <option selected>Xe chết máy, không khởi động được</option>
                <option>Thủng lốp, xẹp lốp</option>
                <option>Hết bình ắc quy</option>
                <option>Va chạm, tai nạn nhẹ</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Loại xe</label>
              <div class="segmented-control">
                ${['Xe máy', 'Ô tô dưới 7 chỗ', 'Ô tô 7 chỗ trở lên'].map(v => `
                  <button type="button" class="seg-btn ${state.selectedVehicleType === v ? 'active' : ''}" data-veh-type="${v}">${v}</button>
                `).join('')}
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Mô tả tình trạng xe</label>
              <textarea class="form-control" rows="3">Xe chết máy giữa đường, đã thử đề nhiều lần nhưng không nổ. Đèn báo ắc quy sáng.</textarea>
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">Ảnh hoặc video đính kèm (không bắt buộc)</label>
              <div class="flex gap-3 mt-2">
                <div style="width:80px;height:80px;border-radius:8px;background:#F1F5F9;border:1px solid var(--border);display:flex;align-items:center;justify-content:center;color:var(--text-muted);">${ICONS.image}</div>
                <div style="width:80px;height:80px;border-radius:8px;background:#F1F5F9;border:1px solid var(--border);display:flex;align-items:center;justify-content:center;color:var(--text-muted);">${ICONS.image}</div>
                <button type="button" style="width:88px;height:80px;border-radius:8px;background:#FFF;border:1.5px dashed var(--input-border);color:var(--text-muted);font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;" data-toast="Đã mở hộp thoại chọn tệp">+ Thêm tệp</button>
              </div>
            </div>
          </div>

          <div class="flex" style="flex-direction:column; gap:24px;">
            <div class="card">
              <h2 class="card-title mb-3">Vị trí cần cứu hộ</h2>
              ${renderMapSVG({ height: 220, mode: 'single-pin' })}
              <div class="flex items-center justify-between mt-3">
                <span class="badge badge-hoat-dong">Đã lấy vị trí GPS</span>
                <button class="text-link" style="font-size:13px;" data-toast="Chuyển sang nhập địa chỉ thủ công">Nhập địa chỉ thủ công</button>
              </div>
              <div class="mt-2 font-semibold text-navy">Xa lộ Hà Nội, gần cầu Rạch Chiếc, TP.HCM</div>
            </div>

            <div class="card">
              <h2 class="card-title mb-4">Báo giá dự kiến</h2>
              <div class="flex justify-between mb-2"><span class="text-muted">Dịch vụ</span><span class="font-semibold text-navy">${p.svc}</span></div>
              <div class="flex justify-between mb-2"><span class="text-muted">${p.baseLabel}</span><span>${formatVND(p.base)}</span></div>
              <div class="flex justify-between mb-2"><span class="text-muted">${p.extraLabel}</span><span>${formatVND(p.extra)}</span></div>
              <div class="divider"></div>
              <div class="flex items-center justify-between mb-2">
                <span class="font-semibold text-navy">Tổng dự kiến</span>
                <span style="font-size:20px;font-weight:700;color:var(--primary);">${formatVND(total)}</span>
              </div>
              <p class="text-xs text-muted">Chi phí thực tế có thể thay đổi theo quãng đường và thời điểm cứu hộ.</p>
            </div>
          </div>
        </div>
        <div class="flex justify-end gap-3 mt-6">
          <button class="btn btn-secondary" data-nav-screen="MH-02a">Hủy bỏ</button>
          <button class="btn btn-primary" data-nav-screen="MH-03b">Xác nhận gửi yêu cầu</button>
        </div>
      </div>
      ${isModal ? `
        <div class="overlay">
          <div class="modal-card" style="text-align:center;">
            <div style="width:64px;height:64px;border-radius:50%;background:var(--success);color:#FFF;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h2 style="font-size:20px;font-weight:700;color:var(--navy);margin-bottom:8px;">Gửi yêu cầu thành công</h2>
            <p class="text-muted mb-4">Yêu cầu YC-0125 đã được gửi. Điều phối viên sẽ tiếp nhận trong ít phút.</p>
            <div class="flex items-center justify-center gap-2 mb-6">
              <span class="text-sm text-muted">Trạng thái:</span> ${badge('Chờ tiếp nhận')}
            </div>
            <div class="flex justify-center gap-3">
              <button class="btn btn-secondary" data-nav-screen="MH-02a">Về trang chủ</button>
              <button class="btn btn-primary" data-nav-screen="MH-05a">Theo dõi tiến trình</button>
            </div>
          </div>
        </div>` : ''}`;
  }

  function renderQuoteTabs(activeTab) {
    return `
      <div class="tabs-bar">
        <button class="tab-btn ${activeTab === 'MH-04a' ? 'active' : ''}" data-nav-screen="MH-04a">Dịch vụ cứu hộ</button>
        <button class="tab-btn ${activeTab === 'MH-04b' ? 'active' : ''}" data-nav-screen="MH-04b">Bảng giá</button>
        <button class="tab-btn ${activeTab === 'MH-04c' ? 'active' : ''}" data-nav-screen="MH-04c">Tính chi phí dự kiến</button>
      </div>`;
  }

  function renderMH04a() {
    const list = D.services.slice(0, 6);
    const sel = list.find(s => s.code === state.selectedServiceCode) || list[1];
    return `
      <div class="page-container">
        <div class="breadcrumb">Dịch vụ và báo giá / Xem báo giá dịch vụ</div>
        <div class="page-header-row"><h1 class="page-title">Xem báo giá dịch vụ</h1></div>
        ${renderQuoteTabs('MH-04a')}
        <div class="layout-l2">
          <div class="card" style="padding:0;overflow:hidden;">
            ${list.map(s => `
              <div class="list-item ${s.code === sel.code ? 'selected' : ''}" data-select-svc="${s.code}">
                <div class="flex items-center gap-3">
                  <span style="color:var(--primary);display:flex;">${ICONS.wrench}</span>
                  <div>
                    <div class="font-semibold text-navy">${s.name}</div>
                    <div class="text-sm text-muted">Từ ${s.baseLabel}</div>
                  </div>
                </div>
              </div>`).join('')}
          </div>

          <div class="card">
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center gap-3">
                <h2 style="font-size:20px;font-weight:700;color:var(--navy);">${sel.name}</h2>
                <span class="text-sm text-muted font-semibold">${sel.code}</span>
              </div>
              ${badge(sel.status)}
            </div>
            <p class="mb-6">${sel.desc}</p>
            <h3 class="font-semibold text-navy mb-3" style="font-size:15px;">Chi tiết báo giá</h3>
            <div class="table-wrap mb-4" style="border:1px solid var(--border);border-radius:8px;overflow:hidden;">
              <table class="data-table">
                <tbody>
                  <tr><td class="text-muted">Giá cơ bản (${sel.baseKm ? sel.baseKm + ' km đầu' : 'lượt'})</td><td class="font-semibold text-navy" style="text-align:right;">${sel.baseLabel}</td></tr>
                  <tr><td class="text-muted">Phụ thu mỗi km tiếp theo</td><td class="font-semibold text-navy" style="text-align:right;">${sel.perKmLabel}</td></tr>
                  <tr><td class="text-muted">Phụ thu ban đêm (22:00–06:00)</td><td class="font-semibold text-navy" style="text-align:right;">+20% giá cơ bản</td></tr>
                  <tr><td class="text-muted">Phụ thu ngày lễ, Tết</td><td class="font-semibold text-navy" style="text-align:right;">+30% giá cơ bản</td></tr>
                </tbody>
              </table>
            </div>
            <div class="text-xs text-muted mb-6">Giá áp dụng từ 01/11/2026</div>
            <div class="flex justify-end gap-3">
              <button class="btn btn-secondary" data-nav-screen="MH-04c">Tính chi phí dự kiến</button>
              <button class="btn btn-primary" data-nav-screen="MH-03a">Gửi yêu cầu cứu hộ</button>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderMH04b() {
    const list = D.services.slice(0, 6).filter(s => {
      const matchText = s.name.toLowerCase().includes(state.priceSearch.toLowerCase());
      const matchVeh = state.priceVehicleFilter === 'Tất cả' || s.vehicleType === state.priceVehicleFilter;
      return matchText && matchVeh;
    });
    return `
      <div class="page-container">
        <div class="breadcrumb">Dịch vụ và báo giá / Tra cứu bảng giá</div>
        <div class="page-header-row"><h1 class="page-title">Xem báo giá dịch vụ</h1></div>
        ${renderQuoteTabs('MH-04b')}
        <div class="toolbar">
          <div class="input-wrap search-box">
            <span class="input-icon-left">${ICONS.search}</span>
            <input id="price-search" class="form-control has-left-icon" type="text" placeholder="Tìm tên dịch vụ" value="${state.priceSearch}">
          </div>
          <select id="price-veh-filter" class="form-control filter-select">
            <option value="Tất cả" ${state.priceVehicleFilter === 'Tất cả' ? 'selected' : ''}>Loại xe: Tất cả</option>
            <option value="Xe máy" ${state.priceVehicleFilter === 'Xe máy' ? 'selected' : ''}>Loại xe: Xe máy</option>
            <option value="Ô tô dưới 7 chỗ" ${state.priceVehicleFilter === 'Ô tô dưới 7 chỗ' ? 'selected' : ''}>Loại xe: Ô tô dưới 7 chỗ</option>
            <option value="Ô tô 7 chỗ trở lên" ${state.priceVehicleFilter === 'Ô tô 7 chỗ trở lên' ? 'selected' : ''}>Loại xe: Ô tô 7 chỗ trở lên</option>
          </select>
        </div>
        <div class="card" style="padding:0;overflow:hidden;">
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Mã DV</th>
                  <th>Tên dịch vụ</th>
                  <th>Giá cơ bản</th>
                  <th>Phụ thu theo km</th>
                  <th>Ghi chú</th>
                </tr>
              </thead>
              <tbody>
                ${list.map(s => `
                  <tr>
                    <td class="font-semibold text-navy">${s.code}</td>
                    <td class="font-semibold">${s.name}</td>
                    <td>${s.baseLabel}</td>
                    <td>${s.perKmLabel}</td>
                    <td class="text-muted">${s.note}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
        <div class="info-bar-blue mt-4">
          ${ICONS.info}
          <span>Phụ thu ban đêm (22:00–06:00): +20% giá cơ bản · Ngày lễ, Tết: +30% giá cơ bản</span>
        </div>
      </div>`;
  }

  function renderMH04c() {
    const svc = D.services.find(s => s.code === state.calcService) || D.services[1];
    const km = Math.max(0, Number(state.calcKm) || 0);
    const extraKm = svc.perKm > 0 ? Math.max(0, km - svc.baseKm) : 0;
    const extraFee = extraKm * svc.perKm;
    const hour = state.calcTime ? parseInt(state.calcTime.split('T')[1].split(':')[0], 10) : 8;
    const isNight = hour >= 22 || hour < 6;
    const nightFee = isNight ? Math.round(svc.basePrice * 0.2) : 0;
    const holidayFee = state.calcHoliday ? Math.round(svc.basePrice * 0.3) : 0;
    const total = svc.basePrice + extraFee + nightFee + holidayFee;

    return `
      <div class="page-container">
        <div class="breadcrumb">Dịch vụ và báo giá / Tính chi phí dự kiến</div>
        <div class="page-header-row"><h1 class="page-title">Xem báo giá dịch vụ</h1></div>
        ${renderQuoteTabs('MH-04c')}
        <div class="layout-l3">
          <div class="card">
            <h2 class="card-title mb-4">Thông tin tính chi phí</h2>
            <div class="form-group">
              <label class="form-label">Dịch vụ</label>
              <select id="calc-service" class="form-control">
                ${D.services.slice(0, 6).map(s => `<option value="${s.code}" ${s.code === svc.code ? 'selected' : ''}>${s.name}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Quãng đường dự kiến (km)</label>
              <input id="calc-km" class="form-control" type="number" min="1" value="${state.calcKm}">
            </div>
            <div class="form-group">
              <label class="form-label">Thời điểm cứu hộ</label>
              <input id="calc-time" class="form-control" type="datetime-local" value="${state.calcTime}">
            </div>
            <div class="form-group mb-6">
              <label class="flex items-center gap-2 text-sm font-semibold" style="cursor:pointer;">
                <input id="calc-holiday" type="checkbox" ${state.calcHoliday ? 'checked' : ''} style="accent-color:var(--primary);"> Ngày lễ, Tết
              </label>
            </div>
            <button class="btn btn-primary" data-toast="Đã cập nhật chi phí dự kiến">Tính chi phí</button>
          </div>

          <div class="card">
            <h2 class="card-title mb-2">Chi phí dự kiến</h2>
            <div style="font-size:32px;font-weight:700;color:var(--primary);margin-bottom:20px;">${formatVND(total)}</div>
            <div class="flex justify-between mb-3">
              <span class="text-muted">Giá cơ bản (${svc.baseKm ? svc.baseKm + ' km đầu' : 'lượt'})</span>
              <span>${formatVND(svc.basePrice)}</span>
            </div>
            <div class="flex justify-between mb-3">
              <span class="text-muted">Phụ thu quãng đường (${extraKm} km × ${formatVND(svc.perKm)})</span>
              <span>${formatVND(extraFee)}</span>
            </div>
            <div class="flex justify-between mb-3">
              <span class="text-muted">Phụ thu ban đêm</span>
              <span>${formatVND(nightFee)}</span>
            </div>
            ${state.calcHoliday ? `<div class="flex justify-between mb-3"><span class="text-muted">Phụ thu ngày lễ, Tết</span><span>${formatVND(holidayFee)}</span></div>` : ''}
            <div class="divider"></div>
            <div class="flex justify-between mb-4">
              <span class="font-bold text-navy">Tổng dự kiến</span>
              <span class="font-bold text-navy">${formatVND(total)}</span>
            </div>
            <p class="text-xs text-muted mb-6">Đây là chi phí ước tính theo bảng giá hiện hành.</p>
            <button class="btn btn-secondary" data-nav-screen="MH-03a">Gửi yêu cầu với dịch vụ này</button>
          </div>
        </div>
      </div>`;
  }

  function renderMH05a(overlayType = null) {
    const req = D.myRequests.find(r => r.id === state.selectedMyReqId) || D.myRequests[0];
    return `
      <div class="page-container">
        <div class="breadcrumb">Yêu cầu cứu hộ của tôi / Theo dõi tiến trình cứu hộ</div>
        <div class="page-header-row"><h1 class="page-title">Theo dõi tiến trình cứu hộ</h1></div>
        <div class="layout-l2">
          <div class="card" style="padding:0;overflow:hidden;">
            <div style="padding:16px; border-bottom:1px solid var(--border);">
              <div class="font-semibold text-navy mb-3">Yêu cầu của tôi</div>
              <div class="input-wrap">
                <span class="input-icon-left">${ICONS.search}</span>
                <input class="form-control has-left-icon" type="text" placeholder="Tìm mã yêu cầu">
              </div>
            </div>
            ${D.myRequests.map(r => `
              <div class="list-item ${r.id === req.id ? 'selected' : ''}" data-select-my-req="${r.id}">
                <div>
                  <div class="font-bold text-navy">${r.id}</div>
                  <div class="text-sm">${r.service}</div>
                  <div class="text-xs text-muted">${r.sentAt}</div>
                </div>
                ${badge(r.status)}
              </div>`).join('')}
          </div>

          <div class="card">
            <div class="flex items-center justify-between mb-4">
              <h2 style="font-size:20px;font-weight:700;color:var(--navy);">${req.id} · ${req.service}</h2>
              ${badge(req.status)}
            </div>
            <div class="info-grid mb-6">
              <div><div class="info-field-label">Thời gian gửi</div><div class="info-field-value">${req.sentAt}</div></div>
              <div><div class="info-field-label">Vị trí</div><div class="info-field-value">${req.location}</div></div>
              <div><div class="info-field-label">Đơn vị cứu hộ</div><div class="info-field-value">${req.partner}</div></div>
              <div><div class="info-field-label">Nhân viên</div><div class="info-field-value">${req.staff}</div></div>
              <div><div class="info-field-label">Phương tiện</div><div class="info-field-value">${req.vehicle}</div></div>
              <div><div class="info-field-label">Dự kiến đến</div><div class="info-field-value">${req.eta}</div></div>
            </div>
            <div class="divider"></div>
            <h3 class="font-semibold text-navy mb-4" style="font-size:15px;">Chi tiết tiến trình</h3>
            <div class="timeline mb-6">
              ${req.timeline.map(t => `
                <div class="timeline-item">
                  <div class="timeline-time">${t.time}</div>
                  <div class="timeline-dot ${t.state}"></div>
                  <div>
                    <div class="font-semibold ${t.state === 'current' ? 'text-primary' : t.state === 'pending' ? 'text-muted' : 'text-navy'}">${t.title}</div>
                    ${t.desc ? `<div class="text-sm text-muted">${t.desc}</div>` : ''}
                  </div>
                </div>`).join('')}
            </div>
            <div class="flex justify-end gap-3">
              ${req.status === 'Đã hoàn thành' && req.payStatus === 'Chưa thanh toán' ? `<button class="btn btn-primary" data-nav-screen="MH-06a">Thanh toán dịch vụ</button>` : ''}
              ${req.status === 'Đã chấp nhận' ? `
                <button class="btn btn-secondary" data-nav-screen="MH-05b">${ICONS.mapPin} Xem vị trí nhân viên cứu hộ</button>
                <button class="btn btn-danger-outline" data-nav-screen="MH-05c">Hủy yêu cầu cứu hộ</button>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
      ${overlayType === 'MH-05b' ? `
        <div class="overlay">
          <div class="modal-card w-960">
            <div class="flex items-center justify-between mb-4">
              <h2 class="card-title">Vị trí nhân viên cứu hộ – YC-0125</h2>
              <div class="flex items-center gap-3">
                <button class="btn btn-secondary btn-sm" data-toggle-5d>${state.showMapEmpty5d ? 'Xem bản đồ vị trí' : 'Xem trạng thái chưa có vị trí (MH-05d)'}</button>
                <button class="icon-btn" data-nav-screen="MH-05a">${ICONS.x}</button>
              </div>
            </div>
            ${state.showMapEmpty5d ? `
              <div style="height:400px;background:#F1F5F9;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--text-muted);gap:10px;">
                ${ICONS.mapPin}
                <div class="font-semibold text-navy">Chưa có dữ liệu vị trí của nhân viên cứu hộ. Vui lòng thử lại sau.</div>
              </div>
            ` : renderMapSVG({ height: 400, mode: 'route', pinLabel: 'Vị trí của bạn', truckLabel: 'Trần Văn Hùng', chipText: 'Cách 3,2 km · khoảng 15 phút' })}
            <div class="flex items-center justify-between mt-4">
              <div class="flex items-center gap-3">
                <div class="avatar">TH</div>
                <div>
                  <div class="font-semibold text-navy">Trần Văn Hùng</div>
                  <div class="text-sm text-muted">Cứu hộ An Phát · Xe kéo ô tô 51D-678.90</div>
                </div>
                <span class="text-xs text-muted" style="margin-left:16px;">Cập nhật lúc 08:40</span>
              </div>
              <div class="flex gap-3">
                <button class="btn btn-secondary" data-toast="Đang gọi 0912 345 678...">${ICONS.phone} Gọi nhân viên</button>
                <button class="btn btn-primary" data-nav-screen="MH-05a">Đóng</button>
              </div>
            </div>
          </div>
        </div>` : ''}
      ${overlayType === 'MH-05c' ? `
        <div class="overlay">
          <div class="modal-card">
            <div style="width:56px;height:56px;border-radius:50%;background:var(--warning);color:#FFF;display:flex;align-items:center;justify-content:center;margin-bottom:16px;">${ICONS.alert}</div>
            <h2 style="font-size:20px;font-weight:700;color:var(--navy);margin-bottom:8px;">Hủy yêu cầu cứu hộ?</h2>
            <p class="text-muted mb-4">Bạn có chắc muốn hủy yêu cầu YC-0125? Sau khi hủy, đội cứu hộ sẽ dừng thực hiện nhiệm vụ.</p>
            <div class="form-group mb-6">
              <label class="form-label">Lý do hủy (không bắt buộc)</label>
              <textarea class="form-control" placeholder="Nhập lý do hủy"></textarea>
            </div>
            <div class="flex justify-end gap-3">
              <button class="btn btn-secondary" data-nav-screen="MH-05a">Giữ yêu cầu</button>
              <button class="btn btn-danger" data-nav-screen="MH-05a" data-toast="Đã hủy yêu cầu YC-0125">Xác nhận hủy</button>
            </div>
          </div>
        </div>` : ''}`;
  }

  function renderMH06a() {
    const methods = [
      { id: 'Ví điện tử', icon: ICONS.wallet },
      { id: 'Thẻ ATM nội địa', icon: ICONS.creditCard },
      { id: 'Thẻ quốc tế', icon: ICONS.creditCard }
    ];
    return `
      <div class="page-container">
        <div class="breadcrumb">Yêu cầu cứu hộ của tôi / Thanh toán dịch vụ</div>
        <div class="page-header-row"><h1 class="page-title">Thanh toán dịch vụ</h1></div>
        <div class="layout-760">
          <div class="card">
            <div class="flex items-center justify-between mb-4">
              <h2 class="card-title">Chi tiết khoản phí</h2>
              ${badge('Chưa thanh toán')}
            </div>
            <div class="font-semibold text-navy mb-4" style="font-size:16px;">YC-0118 · Kéo ô tô dưới 7 chỗ</div>
            <div class="info-grid mb-6">
              <div><div class="info-field-label">Hoàn thành lúc</div><div class="info-field-value">20/11/2026 23:35</div></div>
              <div><div class="info-field-label">Đơn vị cứu hộ</div><div class="info-field-value">Cứu hộ Minh Tâm</div></div>
              <div><div class="info-field-label">Quãng đường</div><div class="info-field-value">16 km</div></div>
            </div>
            <div class="divider"></div>
            <div class="flex justify-between mb-3"><span class="text-muted">Giá cơ bản (10 km đầu)</span><span>800.000 đ</span></div>
            <div class="flex justify-between mb-3"><span class="text-muted">Phụ thu quãng đường (6 km × 25.000 đ)</span><span>150.000 đ</span></div>
            <div class="flex justify-between mb-3"><span class="text-muted">Phụ thu ban đêm (20%)</span><span>160.000 đ</span></div>
            <div class="divider"></div>
            <div class="flex items-center justify-between">
              <span class="font-bold text-navy">Tổng cần thanh toán</span>
              <span style="font-size:24px;font-weight:700;color:var(--primary);">1.110.000 đ</span>
            </div>
          </div>

          <div class="card">
            <h2 class="card-title mb-4">Phương thức thanh toán</h2>
            ${methods.map(m => `
              <div class="pay-option ${state.selectedPayMethod === m.id ? 'selected' : ''}" data-select-pay="${m.id}">
                <input type="radio" name="pay" ${state.selectedPayMethod === m.id ? 'checked' : ''} style="accent-color:var(--primary);">
                <span style="color:var(--primary);display:flex;">${m.icon}</span>
                <span class="font-semibold text-navy">${m.id}</span>
              </div>`).join('')}
            <div class="flex items-center gap-2 text-xs text-muted mt-2 mb-6">
              ${ICONS.lock} <span>Giao dịch được xử lý qua cổng thanh toán bảo mật.</span>
            </div>
            <button class="btn btn-primary btn-lg btn-block mb-3" data-nav-screen="MH-06b">Xác nhận thanh toán 1.110.000 đ</button>
            <div class="flex justify-between items-center mt-2">
              <button class="text-link-muted" data-nav-screen="MH-02a">Quay lại</button>
              <button class="text-link-muted" data-nav-screen="MH-06c">Mô phỏng giao dịch thất bại</button>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderMH06b() {
    return `
      <div class="page-container" style="display:flex;justify-content:center;padding-top:48px;">
        <div class="card" style="width:560px;text-align:center;padding:36px;">
          <div style="width:72px;height:72px;border-radius:50%;background:var(--success);color:#FFF;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h1 style="font-size:24px;font-weight:700;color:var(--navy);margin-bottom:6px;">Thanh toán thành công</h1>
          <div style="font-size:32px;font-weight:700;color:var(--primary);margin-bottom:24px;">1.110.000 đ</div>
          <div style="text-align:left;border:1px solid var(--border);border-radius:10px;padding:16px 20px;" class="mb-6">
            <div class="flex justify-between mb-3"><span class="text-muted">Mã giao dịch</span><span class="font-semibold text-navy">GD-20261125-0031</span></div>
            <div class="flex justify-between mb-3"><span class="text-muted">Mã yêu cầu</span><span class="font-semibold text-navy">YC-0118</span></div>
            <div class="flex justify-between mb-3"><span class="text-muted">Thời gian</span><span>25/11/2026 15:42</span></div>
            <div class="flex justify-between mb-3"><span class="text-muted">Phương thức</span><span>${state.selectedPayMethod}</span></div>
            <div class="flex justify-between items-center"><span class="text-muted">Trạng thái</span>${badge('Đã thanh toán')}</div>
          </div>
          <div class="flex justify-center gap-3">
            <button class="btn btn-secondary" data-nav-screen="MH-02a">Về trang chủ</button>
            <button class="btn btn-primary" data-nav-screen="MH-05a">Xem yêu cầu</button>
          </div>
        </div>
      </div>`;
  }

  function renderMH06c() {
    return `
      <div class="page-container" style="display:flex;justify-content:center;padding-top:48px;">
        <div class="card" style="width:560px;text-align:center;padding:36px;">
          <div style="width:72px;height:72px;border-radius:50%;background:var(--danger);color:#FFF;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </div>
          <h1 style="font-size:24px;font-weight:700;color:var(--navy);margin-bottom:8px;">Thanh toán thất bại</h1>
          <p class="text-muted mb-6">Giao dịch không thành công. Khoản phí vẫn ở trạng thái Chưa thanh toán.</p>
          <div style="text-align:left;border:1px solid var(--border);border-radius:10px;padding:16px 20px;" class="mb-6">
            <div class="flex justify-between mb-3"><span class="text-muted">Mã giao dịch</span><span class="font-semibold text-navy">GD-20261125-0030</span></div>
            <div class="flex justify-between mb-3"><span class="text-muted">Mã yêu cầu</span><span class="font-semibold text-navy">YC-0118</span></div>
            <div class="flex justify-between mb-3"><span class="text-muted">Số tiền</span><span class="font-semibold text-navy">1.110.000 đ</span></div>
            <div class="flex justify-between mb-3"><span class="text-muted">Thời gian</span><span>25/11/2026 15:38</span></div>
            <div class="flex justify-between items-center"><span class="text-muted">Trạng thái</span>${badge('Giao dịch thất bại')}</div>
          </div>
          <div class="flex justify-center gap-3">
            <button class="btn btn-secondary" data-nav-screen="MH-02a">Để sau</button>
            <button class="btn btn-primary" data-nav-screen="MH-06a">Thanh toán lại</button>
          </div>
        </div>
      </div>`;
  }

  function renderMH07a() {
    const rows = D.incomingRequests.filter(r => {
      const tabOk = state.incomingTab === 'Tất cả' || r.status === state.incomingTab;
      const q = state.incomingSearch.toLowerCase();
      const qOk = !q || r.id.toLowerCase().includes(q) || r.customer.toLowerCase().includes(q) || r.phone.includes(q);
      return tabOk && qOk;
    });
    const tabs = [
      { key: 'Chờ tiếp nhận', label: 'Chờ tiếp nhận (5)' },
      { key: 'Đã tiếp nhận', label: 'Đã tiếp nhận (2)' },
      { key: 'Đã từ chối', label: 'Đã từ chối (1)' },
      { key: 'Tất cả', label: 'Tất cả' }
    ];
    return `
      <div class="page-container">
        <div class="breadcrumb">Tiếp nhận và điều phối / Tiếp nhận yêu cầu cứu hộ</div>
        <div class="page-header-row"><h1 class="page-title">Tiếp nhận yêu cầu cứu hộ</h1></div>
        <div class="tabs-bar">
          ${tabs.map(t => `<button class="tab-btn ${state.incomingTab === t.key ? 'active' : ''}" data-incoming-tab="${t.key}">${t.label}</button>`).join('')}
        </div>
        <div class="toolbar">
          <div class="input-wrap search-box">
            <span class="input-icon-left">${ICONS.search}</span>
            <input id="incoming-search" class="form-control has-left-icon" type="text" placeholder="Tìm mã yêu cầu, tên hoặc số điện thoại" value="${state.incomingSearch}">
          </div>
          <select class="form-control filter-select"><option>Loại sự cố: Tất cả</option></select>
          <select class="form-control filter-select"><option>Hôm nay</option></select>
        </div>
        <div class="card" style="padding:0;overflow:hidden;">
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Mã yêu cầu</th>
                  <th>Khách hàng</th>
                  <th>Số điện thoại</th>
                  <th>Loại sự cố</th>
                  <th>Vị trí</th>
                  <th>Thời gian gửi</th>
                  <th>Trạng thái</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                ${rows.map(r => `
                  <tr>
                    <td class="font-semibold text-navy">${r.id}</td>
                    <td>${r.customer}</td>
                    <td>${r.phone}</td>
                    <td>${r.incident}</td>
                    <td>${r.location}</td>
                    <td>${r.time}</td>
                    <td>${badge(r.status)}</td>
                    <td><button class="btn btn-secondary btn-sm" data-open-incoming="${r.id}">Xem chi tiết</button></td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="pagination-bar" style="padding:14px 16px;">
            <div style="width:80px;"></div>
            <div class="pagination-pages">
              <button class="page-num">«</button>
              <button class="page-num active">1</button>
              <button class="page-num">»</button>
            </div>
            <div class="text-sm text-muted">1–${rows.length} của ${rows.length}</div>
          </div>
        </div>
      </div>`;
  }

  function renderMH07b(isRejectModal = false) {
    const r = D.incomingRequests.find(x => x.id === state.selectedIncomingId) || D.incomingRequests[1];
    return `
      <div class="page-container">
        <div class="breadcrumb">Tiếp nhận yêu cầu cứu hộ / ${r.id}</div>
        <div class="page-header-row">
          <div class="page-title-group">
            <h1 class="page-title">${r.id}</h1>
            ${badge(r.status)}
          </div>
          <span class="text-muted">Gửi lúc ${r.fullTime}</span>
        </div>
        <div class="layout-760">
          <div class="card">
            <div class="flex items-center justify-between mb-4">
              <h2 class="card-title">Thông tin khách hàng</h2>
              <span class="badge badge-hoat-dong">Khớp thông tin tài khoản</span>
            </div>
            <div class="info-grid mb-6">
              <div><div class="info-field-label">Họ tên</div><div class="info-field-value">${r.customer}</div></div>
              <div><div class="info-field-label">Số điện thoại</div><div class="info-field-value">${r.phone}</div></div>
              <div><div class="info-field-label">Tên đăng nhập</div><div class="info-field-value">${r.username}</div></div>
              <div><div class="info-field-label">Ngày tạo tài khoản</div><div class="info-field-value">${r.created}</div></div>
            </div>
            <div class="divider"></div>
            <h2 class="card-title mb-4">Thông tin sự cố</h2>
            <div class="info-grid mb-4">
              <div><div class="info-field-label">Loại sự cố</div><div class="info-field-value">Xe không khởi động được</div></div>
              <div><div class="info-field-label">Loại xe</div><div class="info-field-value">${r.vehicleType}</div></div>
            </div>
            <div class="mb-4">
              <div class="info-field-label">Mô tả</div>
              <div class="info-field-value">${r.desc}</div>
            </div>
            <div>
              <div class="info-field-label mb-2">Ảnh đính kèm</div>
              <div class="flex gap-3">
                <div style="width:96px;height:96px;border-radius:8px;background:#F1F5F9;border:1px solid var(--border);display:flex;align-items:center;justify-content:center;color:var(--text-muted);">${ICONS.image}</div>
                <div style="width:96px;height:96px;border-radius:8px;background:#F1F5F9;border:1px solid var(--border);display:flex;align-items:center;justify-content:center;color:var(--text-muted);">${ICONS.image}</div>
              </div>
            </div>
          </div>

          <div class="card">
            <h2 class="card-title mb-3">Vị trí cần cứu hộ</h2>
            ${renderMapSVG({ height: 260, mode: 'single-pin' })}
            <div class="flex items-center justify-between mt-3 mb-4">
              <span class="font-semibold text-navy">${r.location}</span>
              <span class="role-chip">Tọa độ GPS</span>
            </div>
            <div style="background:var(--bg-page);border:1px solid var(--border);border-radius:8px;padding:12px 14px;" class="text-sm font-semibold text-navy">
              Báo giá dự kiến: ${r.quote}
            </div>
          </div>
        </div>
        <div class="flex justify-end gap-3 mt-6">
          <button class="btn btn-danger-outline" data-nav-screen="MH-07c">Từ chối yêu cầu</button>
          <button class="btn btn-primary" data-nav-screen="MH-08a" data-toast="Đã tiếp nhận yêu cầu ${r.id}">Chấp nhận yêu cầu</button>
        </div>
      </div>
      ${isRejectModal ? `
        <div class="overlay">
          <div class="modal-card w-520">
            <div class="flex items-center justify-between mb-4">
              <h2 class="card-title">Từ chối yêu cầu ${r.id}</h2>
              <button class="icon-btn" data-nav-screen="MH-07b">${ICONS.x}</button>
            </div>
            <div class="form-group">
              <label class="form-label">Lý do từ chối</label>
              <select class="form-control">
                <option selected>Không xác thực được thông tin khách hàng</option>
                <option>Vị trí ngoài phạm vi hỗ trợ</option>
                <option>Yêu cầu trùng lặp</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Ghi chú gửi khách hàng</label>
              <textarea class="form-control" rows="3">Số điện thoại trong yêu cầu không khớp với tài khoản. Vui lòng kiểm tra và gửi lại yêu cầu.</textarea>
            </div>
            <div class="info-bar-blue mb-6">${ICONS.info} <span>Khách hàng sẽ nhận được thông báo kèm lý do từ chối.</span></div>
            <div class="flex justify-end gap-3">
              <button class="btn btn-secondary" data-nav-screen="MH-07b">Quay lại</button>
              <button class="btn btn-danger" data-nav-screen="MH-07a" data-toast="Đã từ chối yêu cầu ${r.id}">Xác nhận từ chối</button>
            </div>
          </div>
        </div>` : ''}`;
  }

  function renderMH08(forceEmpty = false) {
    const sel = forceEmpty
      ? D.dispatchQueue[1]
      : (D.dispatchQueue.find(x => x.id === state.selectedDispatchId) || D.dispatchQueue[0]);
    const isEmpty = forceEmpty || !sel.hasUnits;
    const units = [
      { name: 'Cứu hộ An Phát', dist: '2,1 km', veh: 'Xe sửa chữa lưu động', status: 'Sẵn sàng' },
      { name: 'Cứu hộ Minh Tâm', dist: '3,8 km', veh: 'Xe sửa chữa lưu động', status: 'Sẵn sàng' },
      { name: 'Cứu hộ Phúc Lộc', dist: '5,4 km', veh: 'Xe sửa chữa lưu động', status: 'Bận' }
    ];

    return `
      <div class="page-container">
        <div class="breadcrumb">Tiếp nhận và điều phối / Điều phối nhân viên cứu hộ</div>
        <div class="page-header-row"><h1 class="page-title">Điều phối nhân viên cứu hộ</h1></div>
        <div class="layout-l2">
          <div class="card" style="padding:0;overflow:hidden;">
            <div style="padding:16px; border-bottom:1px solid var(--border); font-weight:600; color:var(--navy);">
              Yêu cầu đã tiếp nhận (3)
            </div>
            ${D.dispatchQueue.map(d => `
              <div class="list-item ${d.id === sel.id ? 'selected' : ''}" data-select-dispatch="${d.id}">
                <div>
                  <div class="font-bold text-navy">${d.id}</div>
                  <div class="text-sm font-semibold">${d.incident}</div>
                  <div class="text-xs text-muted">${d.location}</div>
                </div>
                ${badge(d.status)}
              </div>`).join('')}
          </div>

          <div class="flex" style="flex-direction:column; gap:20px;">
            <div class="card" style="padding:16px;">
              ${renderMapSVG({ height: 220, mode: isEmpty ? 'single-pin' : 'dispatch-units', pinLabel: isEmpty ? sel.id : '' })}
            </div>

            <div class="card">
              <div class="flex items-center justify-between mb-4" style="flex-wrap:wrap;gap:12px;">
                <h2 class="card-title">Đơn vị cứu hộ phù hợp</h2>
                <div class="flex items-center gap-2">
                  <span class="role-chip">Bán kính: ${sel.radius}</span>
                  <span class="role-chip">Phương tiện: ${sel.vehicle}</span>
                  <button class="btn btn-secondary btn-sm" data-toast="Đã cập nhật kết quả tìm kiếm">Tìm kiếm đơn vị cứu hộ</button>
                </div>
              </div>

              ${isEmpty ? `
                <div style="padding:36px 20px; text-align:center;">
                  <div style="color:var(--text-muted);margin-bottom:12px;">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><line x1="2" x2="22" y1="2" y2="22"/></svg>
                  </div>
                  <div class="font-semibold text-navy mb-2" style="font-size:16px;">Chưa tìm thấy đơn vị cứu hộ có thể nhận nhiệm vụ</div>
                  <p class="text-muted mb-4">Yêu cầu vẫn ở trạng thái Đã tiếp nhận. Hãy mở rộng bán kính hoặc đổi loại phương tiện rồi tìm lại.</p>
                  <button class="btn btn-secondary" data-select-dispatch="YC-0129">Tìm lại</button>
                </div>
              ` : `
                <div class="table-wrap mb-4">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th style="width:40px;"></th>
                        <th>Đơn vị</th>
                        <th>Khoảng cách</th>
                        <th>Phương tiện</th>
                        <th>Trạng thái</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${units.map(u => {
                        const disabled = u.status === 'Bận';
                        return `
                          <tr class="${disabled ? 'row-muted' : ''}">
                            <td><input type="radio" name="unit" ${state.selectedUnit === u.name ? 'checked' : ''} ${disabled ? 'disabled' : ''} data-select-unit="${u.name}" style="accent-color:var(--primary);"></td>
                            <td class="font-semibold text-navy">${u.name}</td>
                            <td>${u.dist}</td>
                            <td>${u.veh}</td>
                            <td>${badge(u.status)}</td>
                          </tr>`;
                      }).join('')}
                    </tbody>
                  </table>
                </div>
                <div class="form-group" style="margin-bottom:0;">
                  <label class="form-label">Ghi chú, chỉ dẫn cứu hộ (không bắt buộc)</label>
                  <textarea class="form-control" rows="2">Xe đỗ ở tầng hầm B1, lối vào từ cổng phụ.</textarea>
                </div>
              `}
            </div>

            <div class="flex justify-end">
              <button class="btn btn-primary" ${isEmpty ? 'disabled' : ''} data-nav-screen="MH-09a" data-toast="Đã gửi lệnh điều phối đến ${state.selectedUnit}">Gửi lệnh điều phối</button>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderMH09a(isAssignModal = false) {
    const task = D.partnerTasksPending.find(t => t.id === state.selectedPartnerTaskId) || D.partnerTasksPending[0];
    return `
      <div class="page-container">
        <div class="breadcrumb">Nhiệm vụ được giao / Phản hồi nhiệm vụ được giao</div>
        <div class="page-header-row"><h1 class="page-title">Phản hồi nhiệm vụ được giao</h1></div>
        <div class="layout-l2">
          <div class="card" style="padding:0;overflow:hidden;">
            <div style="padding:16px; border-bottom:1px solid var(--border); font-weight:600; color:var(--navy);">
              Nhiệm vụ chờ phản hồi (2)
            </div>
            ${D.partnerTasksPending.map(t => `
              <div class="list-item ${t.id === task.id ? 'selected' : ''}" data-select-ptask="${t.id}">
                <div>
                  <div class="font-bold text-navy">${t.id}</div>
                  <div class="text-sm">${t.reqId} · ${t.service} · ${t.distance}</div>
                  <div class="text-xs text-muted">Giao lúc ${t.assignedAt}</div>
                </div>
                ${badge(t.status)}
              </div>`).join('')}
          </div>

          <div class="card">
            <div class="flex items-center justify-between mb-4">
              <h2 style="font-size:20px;font-weight:700;color:var(--navy);">Nhiệm vụ ${task.id}</h2>
              ${badge(task.status)}
            </div>
            <div class="info-grid mb-4">
              <div><div class="info-field-label">Yêu cầu</div><div class="info-field-value">${task.reqId} · ${task.service}</div></div>
              <div><div class="info-field-label">Khách hàng</div><div class="info-field-value">${task.customer}</div></div>
              <div><div class="info-field-label">Vị trí</div><div class="info-field-value">${task.location}</div></div>
              <div><div class="info-field-label">Giao bởi</div><div class="info-field-value">${task.assignedBy} · ${task.fullAssignedAt}</div></div>
            </div>
            <div class="mb-4">${renderMapSVG({ height: 200, mode: 'route' })}</div>
            <div class="mb-4">
              <div class="info-field-label">Mô tả sự cố</div>
              <div class="info-field-value">${task.desc}</div>
            </div>
            <div class="note-box-amber mb-6">
              <div class="font-semibold text-navy text-sm mb-1">Chỉ dẫn của điều phối viên</div>
              <div class="text-sm">${task.note}</div>
            </div>
            <div class="flex justify-end gap-3">
              <button class="btn btn-secondary" data-toast="Đã cập nhật trạng thái đơn vị: Bận">Báo trạng thái bận</button>
              <button class="btn btn-danger-outline" data-toast="Đã từ chối nhiệm vụ ${task.id}">Từ chối nhiệm vụ</button>
              <button class="btn btn-primary" data-nav-screen="MH-09b">Chấp nhận nhiệm vụ</button>
            </div>
          </div>
        </div>
      </div>
      ${isAssignModal ? `
        <div class="overlay">
          <div class="modal-card w-560">
            <div class="flex items-center justify-between mb-4">
              <h2 class="card-title">Phân công thực hiện nhiệm vụ ${task.id}</h2>
              <button class="icon-btn" data-nav-screen="MH-09a">${ICONS.x}</button>
            </div>
            <div class="form-group">
              <label class="form-label">Nhân viên thực hiện</label>
              <div class="input-wrap">
                <select class="form-control">
                  <option selected>Lê Quốc Bảo (Sẵn sàng)</option>
                  <option>Trần Văn Hùng (Đang thực hiện NV-0405)</option>
                </select>
                <span style="position:absolute;right:32px;">${badge('Sẵn sàng')}</span>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Phương tiện</label>
              <select class="form-control">
                <option selected>Xe sửa chữa lưu động 51C-246.80</option>
                <option>Xe kéo ô tô 51D-678.90</option>
              </select>
            </div>
            <div class="form-group mb-6">
              <label class="form-label">Ghi chú cho nhân viên</label>
              <textarea class="form-control" rows="2">Mang theo bình ắc quy dự phòng loại 12V.</textarea>
            </div>
            <div class="flex justify-end gap-3">
              <button class="btn btn-secondary" data-nav-screen="MH-09a">Quay lại</button>
              <button class="btn btn-primary" data-nav-screen="MH-10a" data-toast="Đã phân công nhân viên thực hiện ${task.id}">Xác nhận phân công</button>
            </div>
          </div>
        </div>` : ''}`;
  }

  function renderMH10a(overlayType = null) {
    const task = D.activeTasks.find(t => t.id === state.selectedActiveTaskId) || D.activeTasks[0];
    return `
      <div class="page-container">
        <div class="breadcrumb">Nhiệm vụ được giao / Cập nhật trạng thái nhiệm vụ</div>
        <div class="page-header-row"><h1 class="page-title">Cập nhật trạng thái nhiệm vụ</h1></div>
        <div class="layout-l2">
          <div class="card" style="padding:0;overflow:hidden;">
            <div style="padding:16px; border-bottom:1px solid var(--border); font-weight:600; color:var(--navy);">
              Nhiệm vụ đang thực hiện
            </div>
            ${D.activeTasks.map(t => `
              <div class="list-item ${t.id === task.id ? 'selected' : ''}" data-select-atask="${t.id}">
                <div>
                  <div class="font-bold text-navy">${t.id}</div>
                  <div class="text-sm">${t.reqId} · ${t.service}</div>
                  <div class="text-xs text-muted">${t.staff}</div>
                </div>
                ${badge(t.status)}
              </div>`).join('')}
          </div>

          <div class="card">
            <div class="flex items-center justify-between mb-4">
              <h2 style="font-size:20px;font-weight:700;color:var(--navy);">Nhiệm vụ ${task.id}</h2>
              ${badge(task.status)}
            </div>
            <div class="info-grid mb-4">
              <div><div class="info-field-label">Khách hàng</div><div class="info-field-value">${task.customer}</div></div>
              <div><div class="info-field-label">Vị trí</div><div class="info-field-value">${task.location}</div></div>
              <div><div class="info-field-label">Nhân viên</div><div class="info-field-value">${task.staff}</div></div>
              <div><div class="info-field-label">Phương tiện</div><div class="info-field-value">${task.vehicle}</div></div>
            </div>
            <div class="mb-4">${renderMapSVG({ height: 220, mode: 'route', chipText: task.chip })}</div>
            <div class="mb-6">
              <div class="font-semibold text-navy text-sm mb-2">Cập nhật gần đây</div>
              ${task.updates.map(u => `<div class="text-sm text-muted mb-1">• ${u}</div>`).join('')}
            </div>
            <div class="flex justify-end gap-3">
              <button class="btn btn-secondary" data-toast="Đã cập nhật lộ trình mới">Cập nhật lộ trình</button>
              <button class="btn btn-amber-outline" data-nav-screen="MH-10b">Thông báo sự cố</button>
              <button class="btn btn-primary" data-nav-screen="MH-10c">Hoàn thành nhiệm vụ</button>
            </div>
          </div>
        </div>
      </div>
      ${overlayType === 'MH-10b' ? `
        <div class="overlay">
          <div class="modal-card w-560">
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center gap-2">
                <span style="color:var(--warning);display:flex;">${ICONS.alert}</span>
                <h2 class="card-title">Thông báo sự cố – ${task.id}</h2>
              </div>
              <button class="icon-btn" data-nav-screen="MH-10a">${ICONS.x}</button>
            </div>
            <div class="form-group">
              <label class="form-label">Loại sự cố</label>
              <select class="form-control">
                <option selected>Phương tiện cứu hộ gặp trục trặc</option>
                <option>Kẹt xe nghiêm trọng, chậm thời gian đến</option>
                <option>Không liên hệ được khách hàng tại hiện trường</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Mô tả tình huống</label>
              <textarea class="form-control" rows="3">Xe kéo bị thủng lốp trên đường đến, cần khoảng 20 phút để thay.</textarea>
            </div>
            <div class="flex items-center justify-between mb-4">
              <span class="font-semibold text-sm text-navy">Cần thay thế nhân lực</span>
              <label class="switch">
                <input id="toggle-replace-staff" type="checkbox" ${state.needReplacementStaff ? 'checked' : ''}>
                <span class="slider"></span>
              </label>
            </div>
            ${state.needReplacementStaff ? `
              <div class="form-group mb-6">
                <label class="form-label">Nhân viên thay thế</label>
                <div class="input-wrap">
                  <select class="form-control"><option selected>Lê Quốc Bảo</option></select>
                  <span style="position:absolute;right:32px;">${badge('Sẵn sàng')}</span>
                </div>
              </div>` : '<div class="mb-6"></div>'}
            <div class="flex justify-end gap-3">
              <button class="btn btn-secondary" data-nav-screen="MH-10a">Quay lại</button>
              <button class="btn btn-primary" data-nav-screen="MH-10a" data-toast="Đã gửi thông báo sự cố">Gửi thông báo</button>
            </div>
          </div>
        </div>` : ''}
      ${overlayType === 'MH-10c' ? `
        <div class="overlay">
          <div class="modal-card w-560">
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center gap-2">
                <span style="width:28px;height:28px;border-radius:50%;background:var(--success);color:#FFF;display:flex;align-items:center;justify-content:center;">${ICONS.check}</span>
                <h2 class="card-title">Xác nhận hoàn thành nhiệm vụ ${task.id}</h2>
              </div>
              <button class="icon-btn" data-nav-screen="MH-10a">${ICONS.x}</button>
            </div>
            <div class="info-grid mb-4">
              <div class="form-group" style="margin:0;">
                <label class="form-label">Thời điểm hoàn thành</label>
                <input class="form-control" type="text" value="25/11/2026 09:35">
              </div>
              <div class="form-group" style="margin:0;">
                <label class="form-label">Quãng đường thực tế (km)</label>
                <input class="form-control" type="number" value="16">
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Kết quả thực hiện</label>
              <textarea class="form-control" rows="3">Đã kéo xe về gara theo yêu cầu của khách hàng. Khách hàng đã nhận xe.</textarea>
            </div>
            <div class="form-group mb-6">
              <label class="form-label">Ảnh xác nhận</label>
              <div class="flex gap-3 mt-1">
                <div style="width:80px;height:80px;border-radius:8px;background:#F1F5F9;border:1px solid var(--border);display:flex;align-items:center;justify-content:center;color:var(--text-muted);">${ICONS.image}</div>
                <button type="button" style="width:88px;height:80px;border-radius:8px;background:#FFF;border:1.5px dashed var(--input-border);color:var(--text-muted);font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;">+ Thêm ảnh</button>
              </div>
            </div>
            <div class="flex justify-end gap-3">
              <button class="btn btn-secondary" data-nav-screen="MH-10a">Quay lại</button>
              <button class="btn btn-primary" data-nav-screen="MH-10a" data-toast="Đã xác nhận hoàn thành nhiệm vụ ${task.id}">Xác nhận hoàn thành</button>
            </div>
          </div>
        </div>` : ''}`;
  }

  function renderMH11a(isDrawer = false) {
    const rows = D.accounts.filter(a => {
      const q = state.accountSearch.toLowerCase();
      const qOk = !q || a.username.includes(q) || a.name.toLowerCase().includes(q) || a.phone.includes(q);
      const rOk = state.accountRoleFilter === 'Tất cả' || a.role === state.accountRoleFilter;
      const sOk = state.accountStatusFilter === 'Tất cả' || a.status === state.accountStatusFilter;
      return qOk && rOk && sOk;
    });
    return `
      <div class="page-container">
        <div class="breadcrumb">Quản trị / Quản lý tài khoản người dùng</div>
        <div class="page-header-row">
          <h1 class="page-title">Quản lý tài khoản người dùng</h1>
          <button class="btn btn-primary" data-nav-screen="MH-11b">+ Tạo tài khoản người dùng</button>
        </div>
        <div class="toolbar">
          <div class="input-wrap search-box">
            <span class="input-icon-left">${ICONS.search}</span>
            <input id="acc-search" class="form-control has-left-icon" type="text" placeholder="Tìm tên đăng nhập, họ tên, số điện thoại" value="${state.accountSearch}">
          </div>
          <select id="acc-role-filter" class="form-control filter-select">
            <option value="Tất cả">Vai trò: Tất cả</option>
            ${['Khách hàng', 'Điều phối viên', 'Đối tác cứu hộ', 'Nhân viên cứu hộ', 'Quản trị viên'].map(r => `<option value="${r}" ${state.accountRoleFilter === r ? 'selected' : ''}>Vai trò: ${r}</option>`).join('')}
          </select>
          <select id="acc-status-filter" class="form-control filter-select">
            <option value="Tất cả">Trạng thái: Tất cả</option>
            <option value="Hoạt động" ${state.accountStatusFilter === 'Hoạt động' ? 'selected' : ''}>Trạng thái: Hoạt động</option>
            <option value="Đã khóa" ${state.accountStatusFilter === 'Đã khóa' ? 'selected' : ''}>Trạng thái: Đã khóa</option>
          </select>
        </div>
        <div class="card" style="padding:0;overflow:hidden;">
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Tên đăng nhập</th>
                  <th>Họ tên</th>
                  <th>Vai trò</th>
                  <th>Số điện thoại</th>
                  <th>Ngày tạo</th>
                  <th>Trạng thái</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                ${rows.map(a => `
                  <tr>
                    <td class="font-semibold text-navy">${a.username}</td>
                    <td>${a.name}</td>
                    <td><span class="role-chip">${a.role}</span></td>
                    <td>${a.phone}</td>
                    <td>${a.created}</td>
                    <td>${badge(a.status)}</td>
                    <td>
                      <div class="icon-actions">
                        <button class="icon-btn" title="Chỉnh sửa" data-toast="Chỉnh sửa tài khoản ${a.username}">${ICONS.pencil}</button>
                        <button class="icon-btn" title="Phân quyền" data-toast="Phân quyền tài khoản ${a.username}">${ICONS.shield}</button>
                        <button class="icon-btn" title="Khóa / Mở khóa" data-toast="Cập nhật trạng thái ${a.username}">${ICONS.lock}</button>
                        <button class="icon-btn" title="Đặt lại mật khẩu" data-toast="Đã đặt lại mật khẩu cho ${a.username}">${ICONS.key}</button>
                      </div>
                    </td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="pagination-bar" style="padding:14px 16px;">
            <div style="width:90px;"></div>
            <div class="pagination-pages">
              <button class="page-num">«</button>
              <button class="page-num active">1</button>
              <button class="page-num">2</button>
              <button class="page-num">3</button>
              <button class="page-num">4</button>
              <button class="page-num">5</button>
              <button class="page-num">6</button>
              <button class="page-num">»</button>
            </div>
            <div class="text-sm text-muted">1–8 của 42</div>
          </div>
        </div>
      </div>
      ${isDrawer ? `
        <div class="drawer-overlay">
          <div class="drawer-panel">
            <div class="drawer-header">
              <h2 class="card-title">Tạo tài khoản người dùng</h2>
              <button class="icon-btn" data-nav-screen="MH-11a">${ICONS.x}</button>
            </div>
            <div class="drawer-body">
              <div class="form-group"><label class="form-label">Họ tên</label><input class="form-control" type="text" value="Đỗ Thanh Phong"></div>
              <div class="form-group"><label class="form-label">Tên đăng nhập</label><input class="form-control" type="text" value="dothanhphong"></div>
              <div class="form-group"><label class="form-label">Số điện thoại</label><input class="form-control" type="text" value="0934 567 890"></div>
              <div class="form-group"><label class="form-label">Email</label><input class="form-control" type="email" value="phong.dt@example.com"></div>
              <div class="form-group">
                <label class="form-label">Vai trò</label>
                <select class="form-control">
                  <option>Khách hàng</option>
                  <option selected>Điều phối viên</option>
                  <option>Đối tác cứu hộ</option>
                  <option>Nhân viên cứu hộ</option>
                  <option>Quản trị viên</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Mật khẩu tạm thời</label>
                <div class="input-wrap">
                  <input class="form-control has-right-icon" type="password" value="••••••••">
                  <button class="input-icon-right" type="button" data-toast="Đã tạo mật khẩu ngẫu nhiên">${ICONS.refresh}</button>
                </div>
              </div>
              <div class="flex items-center justify-between mb-4">
                <span class="text-sm font-semibold text-navy">Yêu cầu đổi mật khẩu ở lần đăng nhập đầu</span>
                <label class="switch"><input type="checkbox" checked><span class="slider"></span></label>
              </div>
              <div class="form-group">
                <label class="form-label">Trạng thái</label>
                <div class="flex gap-6 mt-2">
                  <label class="flex items-center gap-2 text-sm"><input type="radio" name="acc-status" checked style="accent-color:var(--primary);"> Hoạt động</label>
                  <label class="flex items-center gap-2 text-sm"><input type="radio" name="acc-status" style="accent-color:var(--primary);"> Đã khóa</label>
                </div>
              </div>
            </div>
            <div class="drawer-footer">
              <button class="btn btn-secondary" data-nav-screen="MH-11a">Hủy</button>
              <button class="btn btn-primary" data-nav-screen="MH-11a" data-toast="Đã tạo tài khoản dothanhphong">Tạo tài khoản</button>
            </div>
          </div>
        </div>` : ''}`;
  }

  function renderMH11c() {
    const r = D.roles[state.role];
    return `
      <div class="page-container">
        <div class="breadcrumb">Tài khoản / Tài khoản của tôi</div>
        <div class="page-header-row"><h1 class="page-title">Tài khoản của tôi</h1></div>
        <div class="layout-l2">
          <div class="card" style="text-align:center;">
            <div class="avatar avatar-lg" style="margin:0 auto 14px;">${r.initials}</div>
            <h2 class="card-title mb-2">${r.name}</h2>
            <div class="mb-6"><span class="role-chip">${r.label}</span></div>
            <div style="text-align:left;" class="mb-6">
              <div class="flex justify-between mb-3"><span class="text-muted">Tên đăng nhập</span><span class="font-semibold text-navy">${r.username}</span></div>
              <div class="flex justify-between mb-3"><span class="text-muted">Ngày tham gia</span><span>${r.joined}</span></div>
              <div class="flex justify-between items-center"><span class="text-muted">Trạng thái</span>${badge('Hoạt động')}</div>
            </div>
            <div class="divider"></div>
            <button class="text-link text-danger" style="color:var(--danger);justify-content:center;" data-nav-screen="MH-01a">${ICONS.logout} Đăng xuất</button>
          </div>

          <div class="flex" style="flex-direction:column; gap:24px;">
            <div class="card">
              <h2 class="card-title mb-4">Thông tin cá nhân</h2>
              <div class="info-grid mb-4">
                <div class="form-group" style="margin:0;"><label class="form-label">Họ tên</label><input class="form-control" value="${r.name}"></div>
                <div class="form-group" style="margin:0;"><label class="form-label">Số điện thoại</label><input class="form-control" value="${r.phone}"></div>
                <div class="form-group" style="margin:0;"><label class="form-label">Email</label><input class="form-control" value="${r.email}"></div>
                <div class="form-group" style="margin:0;"><label class="form-label">Địa chỉ</label><input class="form-control" value="${r.address}"></div>
              </div>
              <div class="flex justify-end"><button class="btn btn-primary" data-toast="Đã lưu thông tin cá nhân">Lưu thay đổi</button></div>
            </div>

            <div class="card">
              <h2 class="card-title mb-4">Đổi mật khẩu</h2>
              <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:16px;" class="mb-3">
                <div class="form-group" style="margin:0;">
                  <label class="form-label">Mật khẩu hiện tại</label>
                  <div class="input-wrap"><input class="form-control has-right-icon" type="password" value="••••••••"><button class="input-icon-right" type="button">${ICONS.eye}</button></div>
                </div>
                <div class="form-group" style="margin:0;">
                  <label class="form-label">Mật khẩu mới</label>
                  <div class="input-wrap"><input class="form-control has-right-icon" type="password" value="••••••••"><button class="input-icon-right" type="button">${ICONS.eye}</button></div>
                </div>
                <div class="form-group" style="margin:0;">
                  <label class="form-label">Nhập lại mật khẩu mới</label>
                  <div class="input-wrap"><input class="form-control has-right-icon" type="password" value="••••••••"><button class="input-icon-right" type="button">${ICONS.eye}</button></div>
                </div>
              </div>
              <div class="text-xs text-muted mb-4">Mật khẩu tối thiểu 8 ký tự, gồm chữ và số.</div>
              <div class="flex justify-end"><button class="btn btn-secondary" data-toast="Đổi mật khẩu thành công">Đổi mật khẩu</button></div>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderMH12(overlayType = null) {
    const activeTab = overlayType ? 'Bảng giá' : state.adminTab;
    const rows = D.services.filter(s => {
      if (activeTab === 'Bảng giá' && s.status === 'Ngừng cung cấp') return false;
      const qOk = s.name.toLowerCase().includes(state.adminServiceSearch.toLowerCase());
      const stOk = state.adminServiceStatus === 'Tất cả' || s.status === state.adminServiceStatus;
      return qOk && (activeTab === 'Bảng giá' || stOk);
    });

    return `
      <div class="page-container">
        <div class="breadcrumb">Quản trị / Quản lý dịch vụ và bảng giá</div>
        <div class="page-header-row">
          <h1 class="page-title">Quản lý dịch vụ và bảng giá</h1>
          <button class="btn btn-primary" data-toast="Mở biểu mẫu thêm dịch vụ mới">+ Thêm dịch vụ</button>
        </div>
        <div class="tabs-bar">
          <button class="tab-btn ${activeTab === 'Dịch vụ cứu hộ' ? 'active' : ''}" data-admin-tab="Dịch vụ cứu hộ">Dịch vụ cứu hộ</button>
          <button class="tab-btn ${activeTab === 'Bảng giá' ? 'active' : ''}" data-admin-tab="Bảng giá">Bảng giá</button>
        </div>
        <div class="toolbar">
          <div class="input-wrap search-box">
            <span class="input-icon-left">${ICONS.search}</span>
            <input id="admin-svc-search" class="form-control has-left-icon" type="text" placeholder="Tìm tên dịch vụ" value="${state.adminServiceSearch}">
          </div>
          ${activeTab === 'Dịch vụ cứu hộ' ? `
            <select id="admin-svc-status" class="form-control filter-select">
              <option value="Tất cả">Trạng thái: Tất cả</option>
              <option value="Đang cung cấp" ${state.adminServiceStatus === 'Đang cung cấp' ? 'selected' : ''}>Đang cung cấp</option>
              <option value="Ngừng cung cấp" ${state.adminServiceStatus === 'Ngừng cung cấp' ? 'selected' : ''}>Ngừng cung cấp</option>
            </select>` : ''}
        </div>
        <div class="card" style="padding:0;overflow:hidden;">
          <div class="table-wrap">
            ${activeTab === 'Dịch vụ cứu hộ' ? `
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Mã DV</th>
                    <th>Tên dịch vụ</th>
                    <th>Phương tiện</th>
                    <th>Giá cơ bản</th>
                    <th>Cập nhật lần cuối</th>
                    <th>Trạng thái</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  ${rows.map(s => `
                    <tr class="${s.status === 'Ngừng cung cấp' ? 'row-muted' : ''}">
                      <td class="font-semibold text-navy">${s.code}</td>
                      <td class="font-semibold">${s.name}</td>
                      <td>${s.vehicle}</td>
                      <td>${s.baseLabel}</td>
                      <td>${s.updatedAt}</td>
                      <td>${badge(s.status)}</td>
                      <td>
                        <div class="icon-actions">
                          <button class="icon-btn" title="Sửa dịch vụ" data-toast="Chỉnh sửa ${s.code}">${ICONS.pencil}</button>
                          <button class="icon-btn" title="Ngừng / Mở cung cấp" data-toast="Cập nhật trạng thái ${s.code}">${ICONS.pause}</button>
                        </div>
                      </td>
                    </tr>`).join('')}
                </tbody>
              </table>
            ` : `
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Mã DV</th>
                    <th>Tên dịch vụ</th>
                    <th>Giá cơ bản</th>
                    <th>Phụ thu theo km</th>
                    <th>Áp dụng từ</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  ${rows.map(s => `
                    <tr>
                      <td class="font-semibold text-navy">${s.code}</td>
                      <td class="font-semibold">${s.name}</td>
                      <td>${s.baseLabel}</td>
                      <td>${s.perKmLabel}</td>
                      <td>${s.updatedAt}</td>
                      <td><button class="text-link" data-nav-screen="MH-12b">Thiết lập giá</button></td>
                    </tr>`).join('')}
                </tbody>
              </table>
            `}
          </div>
          <div class="pagination-bar" style="padding:14px 16px;">
            <div style="width:80px;"></div>
            <div class="pagination-pages">
              <button class="page-num">«</button>
              <button class="page-num active">1</button>
              <button class="page-num">»</button>
            </div>
            <div class="text-sm text-muted">1–${rows.length} của ${rows.length}</div>
          </div>
        </div>
      </div>
      ${overlayType === 'MH-12b' ? `
        <div class="overlay">
          <div class="modal-card w-560">
            <div class="flex items-center justify-between mb-4">
              <h2 class="card-title">Thiết lập giá – DV02 Kéo ô tô dưới 7 chỗ</h2>
              <button class="icon-btn" data-nav-screen="MH-12a">${ICONS.x}</button>
            </div>
            <div style="background:var(--bg-page);border:1px solid var(--border);border-radius:8px;padding:12px 14px;" class="text-sm text-muted mb-4">
              Giá hiện hành: <strong class="text-navy">800.000 đ</strong> · Phụ thu <strong class="text-navy">25.000 đ/km</strong> · Áp dụng từ 01/11/2026
            </div>
            <div class="info-grid mb-4">
              <div class="form-group" style="margin:0;"><label class="form-label">Giá cơ bản mới (đ)</label><input class="form-control" value="850.000"></div>
              <div class="form-group" style="margin:0;"><label class="form-label">Phụ thu mỗi km (đ)</label><input class="form-control" value="25.000"></div>
            </div>
            <div class="form-group"><label class="form-label">Áp dụng từ ngày</label><input class="form-control" value="01/12/2026"></div>
            <div class="form-group"><label class="form-label">Ghi chú</label><textarea class="form-control" rows="2">Điều chỉnh theo giá nhiên liệu</textarea></div>
            <div class="mb-6">
              <button class="text-link" data-nav-screen="MH-12c">${ICONS.history} Xem lịch sử thay đổi giá</button>
            </div>
            <div class="flex justify-end gap-3">
              <button class="btn btn-secondary" data-nav-screen="MH-12a">Hủy</button>
              <button class="btn btn-primary" data-nav-screen="MH-12a" data-toast="Đã lưu mức giá mới cho DV02">Lưu giá mới</button>
            </div>
          </div>
        </div>` : ''}
      ${overlayType === 'MH-12c' ? `
        <div class="overlay">
          <div class="modal-card w-720">
            <div class="flex items-center justify-between mb-4">
              <h2 class="card-title">Lịch sử thay đổi giá – DV02 Kéo ô tô dưới 7 chỗ</h2>
              <button class="icon-btn" data-nav-screen="MH-12b">${ICONS.x}</button>
            </div>
            <div class="table-wrap mb-6" style="border:1px solid var(--border);border-radius:8px;overflow:hidden;">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Thời gian áp dụng</th>
                    <th>Giá cơ bản</th>
                    <th>Phụ thu theo km</th>
                    <th>Người thay đổi</th>
                    <th>Ghi chú</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>01/11/2026 – nay ${badge('Hiện hành')}</td>
                    <td class="font-semibold text-navy">800.000 đ</td>
                    <td>25.000 đ/km</td>
                    <td>Võ Thanh Tùng</td>
                    <td>Điều chỉnh định kỳ</td>
                  </tr>
                  <tr>
                    <td>01/06/2026 – 31/10/2026</td>
                    <td>750.000 đ</td>
                    <td>25.000 đ/km</td>
                    <td>Võ Thanh Tùng</td>
                    <td>–</td>
                  </tr>
                  <tr>
                    <td>01/01/2026 – 31/05/2026</td>
                    <td>700.000 đ</td>
                    <td>20.000 đ/km</td>
                    <td>Võ Thanh Tùng</td>
                    <td>Giá khởi tạo</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="flex justify-end">
              <button class="btn btn-secondary" data-nav-screen="MH-12b">Đóng</button>
            </div>
          </div>
        </div>` : ''}`;
  }

  function renderMain() {
    switch (state.screen) {
      case 'MH-01a': return renderMH01a();
      case 'MH-01b': return renderMH01b();
      case 'MH-02a': return renderMH02a();
      case 'MH-02b': return renderMH02b();
      case 'MH-03a': return renderMH03a(false);
      case 'MH-03b': return renderMH03a(true);
      case 'MH-04a': return renderMH04a();
      case 'MH-04b': return renderMH04b();
      case 'MH-04c': return renderMH04c();
      case 'MH-05a': return renderMH05a(null);
      case 'MH-05b': return renderMH05a('MH-05b');
      case 'MH-05c': return renderMH05a('MH-05c');
      case 'MH-06a': return renderMH06a();
      case 'MH-06b': return renderMH06b();
      case 'MH-06c': return renderMH06c();
      case 'MH-07a': return renderMH07a();
      case 'MH-07b': return renderMH07b(false);
      case 'MH-07c': return renderMH07b(true);
      case 'MH-08a': return renderMH08(false);
      case 'MH-08b': return renderMH08(true);
      case 'MH-09a': return renderMH09a(false);
      case 'MH-09b': return renderMH09a(true);
      case 'MH-10a': return renderMH10a(null);
      case 'MH-10b': return renderMH10a('MH-10b');
      case 'MH-10c': return renderMH10a('MH-10c');
      case 'MH-11a': return renderMH11a(false);
      case 'MH-11b': return renderMH11a(true);
      case 'MH-11c': return renderMH11c();
      case 'MH-12a': return renderMH12(null);
      case 'MH-12b': return renderMH12('MH-12b');
      case 'MH-12c': return renderMH12('MH-12c');
      default: return renderMH02a();
    }
  }

  function renderProtoBar() {
    return `
      <div class="proto-bar">
        <span style="font-weight:700;color:#F97316;">31 Màn hình:</span>
        <select id="proto-screen-select">
          ${D.screensList.map(s => `<option value="${s.id}" ${s.id === state.screen ? 'selected' : ''}>${s.label}</option>`).join('')}
        </select>
        <select id="proto-role-select" style="max-width:150px;">
          ${Object.values(D.roles).map(r => `<option value="${r.key}" ${r.key === state.role ? 'selected' : ''}>${r.label}</option>`).join('')}
        </select>
        <button class="proto-btn" id="btn-hide-proto" title="Ẩn thanh điều khiển để chụp ảnh 1440×960">Ẩn (Chụp ảnh)</button>
      </div>
      <button class="proto-btn proto-restore" id="btn-show-proto">Hiện thanh MH</button>`;
  }

  function renderToast() {
    if (!state.toast) return '';
    return `
      <div style="position:fixed;top:80px;right:24px;z-index:300;background:#1E293B;color:#FFF;padding:12px 18px;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,0.2);font-size:13px;font-weight:600;display:flex;align-items:center;gap:8px;">
        <span style="color:#4ADE80;display:flex;">${ICONS.check}</span> ${state.toast}
      </div>`;
  }

  function render() {
    const app = document.getElementById('app');
    document.body.className = state.hideProtoBar ? 'proto-hidden' : '';
    app.innerHTML = renderHeader() + renderMain() + renderProtoBar() + renderToast();
    bindEvents();
  }

  function bindEvents() {
    document.querySelectorAll('[data-nav-screen]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const scr = el.getAttribute('data-nav-screen');
        const msg = el.getAttribute('data-toast');
        if (msg) state.toast = msg;
        go(scr);
        if (msg) setTimeout(() => { state.toast = null; render(); }, 2800);
      });
    });

    document.querySelectorAll('[data-dropdown]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = el.getAttribute('data-dropdown');
        state.openDropdown = state.openDropdown === id ? null : id;
        render();
      });
    });

    document.querySelectorAll('[data-toast]:not([data-nav-screen])').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        showToast(el.getAttribute('data-toast'));
      });
    });

    document.querySelectorAll('[data-quick-login]').forEach(el => {
      el.addEventListener('click', () => {
        const roleKey = el.getAttribute('data-quick-login');
        go(D.roles[roleKey].defaultScreen, { role: roleKey });
      });
    });

    const loginBtn = document.getElementById('btn-login-submit');
    if (loginBtn) {
      loginBtn.addEventListener('click', () => {
        const val = (document.getElementById('login-username').value || '').trim().toLowerCase();
        const found = Object.values(D.roles).find(r => r.username === val) || D.roles.customer;
        go(found.defaultScreen, { role: found.key });
      });
    }

    document.querySelectorAll('[data-veh-type]').forEach(el => {
      el.addEventListener('click', () => {
        state.selectedVehicleType = el.getAttribute('data-veh-type');
        render();
      });
    });

    document.querySelectorAll('[data-select-svc]').forEach(el => {
      el.addEventListener('click', () => {
        state.selectedServiceCode = el.getAttribute('data-select-svc');
        render();
      });
    });

    document.querySelectorAll('[data-select-my-req]').forEach(el => {
      el.addEventListener('click', () => {
        state.selectedMyReqId = el.getAttribute('data-select-my-req');
        render();
      });
    });

    document.querySelectorAll('[data-view-my-req]').forEach(el => {
      el.addEventListener('click', () => {
        state.selectedMyReqId = el.getAttribute('data-view-my-req');
        go('MH-05a');
      });
    });

    document.querySelectorAll('[data-select-pay]').forEach(el => {
      el.addEventListener('click', () => {
        state.selectedPayMethod = el.getAttribute('data-select-pay');
        render();
      });
    });

    document.querySelectorAll('[data-incoming-tab]').forEach(el => {
      el.addEventListener('click', () => {
        state.incomingTab = el.getAttribute('data-incoming-tab');
        render();
      });
    });

    document.querySelectorAll('[data-open-incoming]').forEach(el => {
      el.addEventListener('click', () => {
        state.selectedIncomingId = el.getAttribute('data-open-incoming');
        go('MH-07b');
      });
    });

    document.querySelectorAll('[data-select-dispatch]').forEach(el => {
      el.addEventListener('click', () => {
        state.selectedDispatchId = el.getAttribute('data-select-dispatch');
        go(state.selectedDispatchId === 'YC-0124' ? 'MH-08b' : 'MH-08a');
      });
    });

    document.querySelectorAll('[data-select-unit]').forEach(el => {
      el.addEventListener('change', () => {
        state.selectedUnit = el.getAttribute('data-select-unit');
        render();
      });
    });

    document.querySelectorAll('[data-select-ptask]').forEach(el => {
      el.addEventListener('click', () => {
        state.selectedPartnerTaskId = el.getAttribute('data-select-ptask');
        render();
      });
    });

    document.querySelectorAll('[data-select-atask]').forEach(el => {
      el.addEventListener('click', () => {
        state.selectedActiveTaskId = el.getAttribute('data-select-atask');
        render();
      });
    });

    document.querySelectorAll('[data-admin-tab]').forEach(el => {
      el.addEventListener('click', () => {
        state.adminTab = el.getAttribute('data-admin-tab');
        render();
      });
    });

    const toggle5d = document.querySelector('[data-toggle-5d]');
    if (toggle5d) {
      toggle5d.addEventListener('click', () => {
        state.showMapEmpty5d = !state.showMapEmpty5d;
        render();
      });
    }

    const repSwitch = document.getElementById('toggle-replace-staff');
    if (repSwitch) {
      repSwitch.addEventListener('change', (e) => {
        state.needReplacementStaff = e.target.checked;
        render();
      });
    }

    // Inputs
    const bindInput = (id, key, isCheck = false) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener(isCheck || el.tagName === 'SELECT' ? 'change' : 'input', (e) => {
        state[key] = isCheck ? e.target.checked : e.target.value;
        const pos = el.selectionStart;
        render();
        const nextEl = document.getElementById(id);
        if (nextEl && !isCheck && nextEl.tagName === 'INPUT') {
          nextEl.focus();
          if (typeof pos === 'number') nextEl.setSelectionRange(pos, pos);
        }
      });
    };

    bindInput('price-search', 'priceSearch');
    bindInput('price-veh-filter', 'priceVehicleFilter');
    bindInput('calc-service', 'calcService');
    bindInput('calc-km', 'calcKm');
    bindInput('calc-time', 'calcTime');
    bindInput('calc-holiday', 'calcHoliday', true);
    bindInput('incoming-search', 'incomingSearch');
    bindInput('acc-search', 'accountSearch');
    bindInput('acc-role-filter', 'accountRoleFilter');
    bindInput('acc-status-filter', 'accountStatusFilter');
    bindInput('admin-svc-search', 'adminServiceSearch');
    bindInput('admin-svc-status', 'adminServiceStatus');

    // Proto bar
    const pScreen = document.getElementById('proto-screen-select');
    if (pScreen) pScreen.addEventListener('change', (e) => go(e.target.value));
    const pRole = document.getElementById('proto-role-select');
    if (pRole) pRole.addEventListener('change', (e) => go(D.roles[e.target.value].defaultScreen, { role: e.target.value }));
    const btnHide = document.getElementById('btn-hide-proto');
    if (btnHide) btnHide.addEventListener('click', () => { state.hideProtoBar = true; render(); });
    const btnShow = document.getElementById('btn-show-proto');
    if (btnShow) btnShow.addEventListener('click', () => { state.hideProtoBar = false; render(); });
  }

  document.addEventListener('click', () => {
    if (state.openDropdown) {
      state.openDropdown = null;
      render();
    }
  });

  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '');
    if (h && D.screensList.some(s => s.id === h) && h !== state.screen) {
      go(h);
    }
  });

  // Init from hash if present
  const initHash = window.location.hash.replace('#', '');
  if (initHash && D.screensList.some(s => s.id === initHash)) {
    go(initHash);
  } else {
    render();
  }
})();
