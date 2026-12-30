/* ============================================================================
   HX Design Pack — Thermal-Hydraulic Engine, 2D/3D Assembly & 58-Line TEMA
   Prepared by: Kaleem Ahmad (PhD)
   100% preserves all original presets, equations, UG-27 wall check, auto-fit
   tube count, auto-balance Tube Tout, 3 unit systems, diagnostics, Chart.js,
   2D SVG, Three.js WebGL (+ touch pinch-to-zoom, GPU disposal, pause/resume),
   and automated 58-line TEMA datasheet with CSV/HTML/JSON export & share.
   ============================================================================ */
'use strict';

var PRESETS = {
  water_cooler: {
    frontHead: 'A', shellType: 'E', rearHead: 'S', temaClass: 'R',
    orientation: 'Horizontal', shellsConfig: '1-series', autoBalance: false,
    sName: 'Treated Process Water', sFlow: 65000, sTin: 85, sTout: 45,
    sRho: 980, sMu: 0.45, sCp: 1.0, sK: 0.56, sP: 350, sDpAllow: 70, sRf: 0.0002,
    tName: 'Cooling Tower Water', tFlow: 130000, tTin: 28, tTout: 48,
    tRho: 994, tMu: 0.72, tCp: 1.0, tK: 0.53, tP: 400, tDpAllow: 70, tRf: 0.0003,
    shellId: 600, tubeCount: 280, tubeOd: 19.05, tubeThk: 2.11, tubeLen: 4880,
    tubePitch: 25.4, tubePattern: '30-Triangular', tubePasses: 2,
    baffleCut: 25, baffleSpacing: 300, tubeMat: 'SS 316|14',
    nozzleS: 200, nozzleT: 250, sPdes: 600, tPdes: 600, ca: 3.0,
    meta: {
      company: 'Industrial Process Engineering Division',
      location: 'Unit 100 - Cooling Loop',
      unitName: 'E-101 Process Water Cooler',
      manufacturer: 'TBD',
      date: '2026-12-29',
      channelMat: 'SA-516 Gr.70 / 22Cr-5Ni-3Mo',
      chcoverMat: 'SA-516 Gr.70',
      tsStatMat: 'SS 316',
      jointType: 'Expanded & Seal Welded',
      gasketS: 'Spiral Wound SS316/Graphite',
      gasketT: 'Spiral Wound SS316/Graphite',
      remarks1: 'Preliminary thermal & mechanical sizing per TEMA Class R & Kern method.',
      remarks2: 'Verify nozzle impingement & vibration (TEMA RCB-4.6) prior to final issue.'
    }
  },
  hydrocarbon_cond: {
    frontHead: 'B', shellType: 'E', rearHead: 'M', temaClass: 'C',
    orientation: 'Horizontal', shellsConfig: '1-series', autoBalance: false,
    sName: 'Light Naphtha Stream', sFlow: 42000, sTin: 115, sTout: 55,
    sRho: 710, sMu: 0.34, sCp: 0.54, sK: 0.11, sP: 520, sDpAllow: 50, sRf: 0.00025,
    tName: 'Cooling Water', tFlow: 68040, tTin: 25, tTout: 45,
    tRho: 995, tMu: 0.75, tCp: 1.0, tK: 0.53, tP: 380, tDpAllow: 60, tRf: 0.0003,
    shellId: 686, tubeCount: 360, tubeOd: 19.05, tubeThk: 1.65, tubeLen: 6096,
    tubePitch: 25.4, tubePattern: '90-Square', tubePasses: 4,
    baffleCut: 28, baffleSpacing: 340, tubeMat: 'Carbon Steel SA-179|40',
    nozzleS: 200, nozzleT: 200, sPdes: 850, tPdes: 650, ca: 3.0,
    meta: {
      company: 'Refinery Offsites & Utilities',
      location: 'Hydrotreater Overhead',
      unitName: 'E-204 Naphtha Cooler',
      manufacturer: 'TBD',
      date: '2026-12-29',
      channelMat: 'Carbon Steel SA-516 Gr.70',
      chcoverMat: 'Carbon Steel SA-516 Gr.70',
      tsStatMat: 'SA-516 Gr.70',
      jointType: 'Strength Expanded',
      gasketS: 'CAF / Spiral Wound',
      gasketT: 'CAF / Spiral Wound',
      remarks1: 'Fixed tubesheet BEM configuration; verify thermal expansion stress per TEMA.',
      remarks2: 'Single-phase liquid cooling assumption applied.'
    }
  },
  crude_preheat: {
    frontHead: 'A', shellType: 'E', rearHead: 'U', temaClass: 'R',
    orientation: 'Horizontal', shellsConfig: '2-series', autoBalance: false,
    sName: 'Heavy Gas Oil (Hot)', sFlow: 88000, sTin: 220, sTout: 145,
    sRho: 815, sMu: 1.25, sCp: 0.58, sK: 0.105, sP: 780, sDpAllow: 90, sRf: 0.0004,
    tName: 'Desalted Crude Oil', tFlow: 112000, tTin: 80, tTout: 142.8,
    tRho: 835, tMu: 1.85, tCp: 0.544, tK: 0.11, tP: 1150, tDpAllow: 100, tRf: 0.0005,
    shellId: 850, tubeCount: 460, tubeOd: 25.4, tubeThk: 2.11, tubeLen: 6096,
    tubePitch: 31.75, tubePattern: '45-Rotated Sq', tubePasses: 2,
    baffleCut: 25, baffleSpacing: 400, tubeMat: 'Carbon Steel SA-179|40',
    nozzleS: 250, nozzleT: 250, sPdes: 1200, tPdes: 1600, ca: 3.2,
    meta: {
      company: 'Crude Distillation Train',
      location: 'Preheat Train Section B',
      unitName: 'E-301A/B Crude-HGO Exchanger',
      manufacturer: 'TBD',
      date: '2026-12-29',
      channelMat: 'SA-516 Gr.70',
      chcoverMat: 'SA-516 Gr.70',
      tsStatMat: 'SA-266 Cl.2',
      jointType: 'Expanded & Welded',
      gasketS: 'SS316 Spiral Wound',
      gasketT: 'SS316 Spiral Wound',
      remarks1: '2 Shells in series selected for high temperature cross recovery.',
      remarks2: 'U-tube bundle permits free differential thermal expansion.'
    }
  },
  blank: {
    frontHead: 'A', shellType: 'E', rearHead: 'S', temaClass: 'R',
    orientation: 'Horizontal', shellsConfig: '1-series', autoBalance: false,
    sName: '', sFlow: '', sTin: '', sTout: '',
    sRho: '', sMu: '', sCp: '', sK: '', sP: '', sDpAllow: '', sRf: '',
    tName: '', tFlow: '', tTin: '', tTout: '',
    tRho: '', tMu: '', tCp: '', tK: '', tP: '', tDpAllow: '', tRf: '',
    shellId: 600, tubeCount: 280, tubeOd: 19.05, tubeThk: 2.11, tubeLen: 4880,
    tubePitch: 25.4, tubePattern: '30-Triangular', tubePasses: 2,
    baffleCut: 25, baffleSpacing: 300, tubeMat: 'SS 316|14',
    nozzleS: 200, nozzleT: 250, sPdes: '', tPdes: '', ca: 3.0,
    meta: {
      company: '', location: '', unitName: '', manufacturer: '', date: '',
      channelMat: '', chcoverMat: '', tsStatMat: '', jointType: '',
      gasketS: '', gasketT: '', remarks1: '', remarks2: ''
    }
  }
};

var appState = {
  activeTab: 'calculator',
  unitSystem: 'metric_tema',
  explodeFactor: 0,
  cutaway: true,
  autoSpin: false,
  selectedComponent: 'all',
  currentPreset: 'water_cooler',
  inputs: JSON.parse(JSON.stringify(PRESETS.water_cooler))
};

var lastComputed = null;
var chartResistance = null;
var chartProfile = null;
var threeCtx = null;
var threeFailed = false;
var lifecyclePaused = false;
var animRafId = null;
var activePointers = new Map();
var prevPinchDist = null;
var saveTimer = null;

function notifyToast(msg, type) {
  if (window.notebookAppApi && typeof window.notebookAppApi.showToast === 'function') {
    window.notebookAppApi.showToast(msg, type || 'info');
  }
}

window.__hxShowWebToast = function (msg) {
  var toast = document.getElementById('web-toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('is-visible');
  clearTimeout(window.__hxToastTimer);
  window.__hxToastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 2600);
};

function numVal(v) {
  if (v === '' || v === null || v === undefined) return NaN;
  var n = Number(v);
  return isFinite(n) ? n : NaN;
}
function fmt(v, dec) {
  if (!isFinite(v)) return 'TBD';
  return Number(v).toFixed(dec === undefined ? 2 : dec);
}
function fmtText(v) {
  if (v === null || v === undefined || String(v).trim() === '') return 'Not Specified';
  return String(v).trim();
}
function getThemeColor(tokenName) {
  return getComputedStyle(document.documentElement).getPropertyValue(tokenName).trim();
}
function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/* ============================================================================
   CORE ENGINEERING EQUATIONS (THERMAL, HYDRAULIC, MECHANICAL UG-27)
   ============================================================================ */
function computeEngineering(inp) {
  var warnings = [], missing = [], errors = [];

  var sFlow = numVal(inp.sFlow), sTin = numVal(inp.sTin), sTout = numVal(inp.sTout);
  var sRho = numVal(inp.sRho), sMu = numVal(inp.sMu), sCp = numVal(inp.sCp), sK = numVal(inp.sK);
  var sP = numVal(inp.sP), sDpAllow = numVal(inp.sDpAllow), sRf = numVal(inp.sRf);

  var tFlow = numVal(inp.tFlow), tTin = numVal(inp.tTin), tTout = numVal(inp.tTout);
  var tRho = numVal(inp.tRho), tMu = numVal(inp.tMu), tCp = numVal(inp.tCp), tK = numVal(inp.tK);
  var tP = numVal(inp.tP), tDpAllow = numVal(inp.tDpAllow), tRf = numVal(inp.tRf);

  var Ds = numVal(inp.shellId), Nt = numVal(inp.tubeCount), doMm = numVal(inp.tubeOd), thkMm = numVal(inp.tubeThk);
  var Lmm = numVal(inp.tubeLen), PtMm = numVal(inp.tubePitch), Np = numVal(inp.tubePasses);
  var bcPct = numVal(inp.baffleCut), Bmm = numVal(inp.baffleSpacing);
  var nozSmm = numVal(inp.nozzleS), nozTmm = numVal(inp.nozzleT);
  var sPdes = numVal(inp.sPdes), tPdes = numVal(inp.tPdes), ca = numVal(inp.ca);

  var reqCheck = [
    ['Shell Mass Flow', sFlow], ['Shell Temp In', sTin], ['Shell Temp Out', sTout],
    ['Shell Density', sRho], ['Shell Viscosity', sMu], ['Shell Cp', sCp], ['Shell k', sK],
    ['Tube Mass Flow', tFlow], ['Tube Temp In', tTin],
    ['Tube Density', tRho], ['Tube Viscosity', tMu], ['Tube Cp', tCp], ['Tube k', tK]
  ];
  if (!inp.autoBalance) reqCheck.push(['Tube Temp Out', tTout]);
  for (var i = 0; i < reqCheck.length; i++) {
    if (!isFinite(reqCheck[i][1])) missing.push(reqCheck[i][0]);
  }
  if (!isFinite(sPdes)) missing.push('Shell Design Pressure');
  if (!isFinite(tPdes)) missing.push('Tube Design Pressure');

  if (inp.autoBalance && isFinite(sFlow) && isFinite(sTin) && isFinite(sTout) && isFinite(sCp) && isFinite(tFlow) && isFinite(tCp) && isFinite(tTin) && tFlow > 0 && tCp > 0) {
    var Qkcal = sFlow * sCp * (sTin - sTout);
    tTout = tTin + Qkcal / (tFlow * tCp);
    inp.tTout = Number(tTout.toFixed(2));
    var elTout = document.getElementById('in-t-tout');
    if (elTout) elTout.value = inp.tTout;
  }

  var diMm = (isFinite(doMm) && isFinite(thkMm)) ? (doMm - 2 * thkMm) : NaN;
  if (isFinite(diMm) && diMm <= 0) errors.push('Tube wall thickness exceeds tube radius (ID <= 0).');
  if (isFinite(PtMm) && isFinite(doMm) && PtMm <= doMm) errors.push('Tube pitch must be strictly greater than Tube OD.');
  if (isFinite(PtMm) && isFinite(doMm) && PtMm < 1.25 * doMm) warnings.push('TEMA RCB-2.4 recommends minimum tube pitch Pt >= 1.25 x OD.');
  if (isFinite(Bmm) && isFinite(Ds) && Bmm < 0.2 * Ds) warnings.push('Baffle spacing < 20% of Shell ID may cause excessive shell-side pressure drop.');
  if (isFinite(Bmm) && isFinite(Ds) && Bmm > Ds) warnings.push('Baffle spacing > 100% of Shell ID reduces cross-flow effectiveness.');
  if (isFinite(bcPct) && (bcPct < 15 || bcPct > 45)) warnings.push('TEMA typical segmental baffle cut is 15% to 45% (20-35% recommended).');

  var nShellsSeries = (inp.shellsConfig === '2-series') ? 2 : 1;
  var nShellsParallel = (inp.shellsConfig === '2-parallel') ? 2 : 1;
  var totalShells = nShellsSeries * nShellsParallel;

  var Q_s_kcal = (isFinite(sFlow) && isFinite(sCp) && isFinite(sTin) && isFinite(sTout)) ? Math.abs(sFlow * sCp * (sTin - sTout)) : NaN;
  var Q_t_kcal = (isFinite(tFlow) && isFinite(tCp) && isFinite(tTin) && isFinite(tTout)) ? Math.abs(tFlow * tCp * (tTout - tTin)) : NaN;
  var Q_kcal = isFinite(Q_s_kcal) ? Q_s_kcal : Q_t_kcal;
  var Q_mw = isFinite(Q_kcal) ? (Q_kcal / 859845.0) : NaN;
  var Q_per_unit_kcal = isFinite(Q_kcal) ? (Q_kcal / nShellsParallel) : NaN;

  if (isFinite(Q_s_kcal) && isFinite(Q_t_kcal) && Q_s_kcal > 0) {
    var imbalance = Math.abs(Q_s_kcal - Q_t_kcal) / Q_s_kcal * 100;
    if (imbalance > 2.5) {
      warnings.push('Energy balance discrepancy of ' + imbalance.toFixed(1) + '% between Shell (' + (Q_s_kcal / 859845).toFixed(3) + ' MW) and Tube (' + (Q_t_kcal / 859845).toFixed(3) + ' MW). Enable Auto-solve or verify flow/temperatures.');
    }
  }

  var lmtd = NaN, ft = NaN, mtd = NaN, R_val = NaN, P_val = NaN;
  if (isFinite(sTin) && isFinite(sTout) && isFinite(tTin) && isFinite(tTout)) {
    var hotIn = Math.max(sTin, tTin), hotOut = (sTin >= tTin) ? sTout : tTout;
    var coldIn = Math.min(sTin, tTin), coldOut = (sTin >= tTin) ? tTout : sTout;
    var dt1 = hotIn - coldOut, dt2 = hotOut - coldIn;
    if (dt1 <= 0 || dt2 <= 0) {
      errors.push('Thermodynamic temperature cross detected (Delta T <= 0). Heat transfer direction invalid.');
    } else {
      lmtd = Math.abs(dt1 - dt2) < 1e-4 ? dt1 : (dt1 - dt2) / Math.log(dt1 / dt2);
      var dTc = coldOut - coldIn, dTh = hotIn - hotOut;
      if (Np === 1 && inp.shellType === 'E') {
        ft = 1.0;
      } else if (dTc > 0 && (hotIn - coldIn) > 0) {
        R_val = dTh / dTc;
        P_val = dTc / (hotIn - coldIn);
        var P1 = P_val;
        if (nShellsSeries > 1) {
          if (Math.abs(R_val - 1) < 1e-4) {
            P1 = P_val / (nShellsSeries - P_val * (nShellsSeries - 1));
          } else {
            var ratio = (1 - P_val * R_val) / (1 - P_val);
            if (ratio > 0) {
              var W = Math.pow(ratio, 1 / nShellsSeries);
              P1 = (W - 1) / (W - R_val);
            } else { P1 = NaN; }
          }
        }
        if (isFinite(P1) && P1 > 0 && P1 < 1) {
          if (Math.abs(R_val - 1) < 1e-4) {
            var num = Math.SQRT2 * P1 / (1 - P1);
            var term = (2 / P1 - 2 + Math.SQRT2) / (2 / P1 - 2 - Math.SQRT2);
            ft = (term > 0) ? (num / Math.log(term)) : NaN;
          } else {
            var sq = Math.sqrt(R_val * R_val + 1);
            var arg1 = (1 - P1) / (1 - P1 * R_val);
            var arg2 = (2 / P1 - 1 - R_val + sq) / (2 / P1 - 1 - R_val - sq);
            if (arg1 > 0 && arg2 > 0) ft = (sq / (R_val - 1)) * Math.log(arg1) / Math.log(arg2);
          }
        }
      }
      if (!isFinite(ft) || ft <= 0 || ft > 1.0) {
        if (Np > 1) errors.push('Temperature cross exceeds 1-shell pass limit (Ft undefined). Use 2 shells in series or 1-pass counter-current.');
      } else {
        if (ft < 0.75) warnings.push('LMTD correction factor Ft = ' + ft.toFixed(3) + ' is below TEMA practical threshold (0.75). Consider 2 shells in series.');
        mtd = lmtd * ft;
      }
    }
  }

  var doM = doMm / 1000, diM = diMm / 1000, L_m = Lmm / 1000, DsM = Ds / 1000, PtM = PtMm / 1000, Bm = Bmm / 1000;
  var Leff_m = Math.max(0.1, L_m - 0.08);
  var areaShellEff = (isFinite(Nt) && isFinite(doM) && isFinite(Leff_m)) ? (Nt * Math.PI * doM * Leff_m) : NaN;
  var areaTotalEff = isFinite(areaShellEff) ? areaShellEff * totalShells : NaN;

  var mDotT_kg_s = isFinite(tFlow) ? (tFlow / 3600 / nShellsParallel) : NaN;
  var muT_Pas = isFinite(tMu) ? (tMu * 0.001) : NaN;
  var kT_WmK = isFinite(tK) ? (tK * 1.163) : NaN;
  var cpT_JkgK = isFinite(tCp) ? (tCp * 4186.8) : NaN;

  var at_m2 = (isFinite(Nt) && isFinite(Np) && isFinite(diM) && Np > 0) ? ((Nt / Np) * Math.PI * diM * diM / 4) : NaN;
  var vT = (isFinite(mDotT_kg_s) && isFinite(tRho) && isFinite(at_m2) && tRho > 0 && at_m2 > 0) ? (mDotT_kg_s / (tRho * at_m2)) : NaN;
  var ReT = (isFinite(tRho) && isFinite(vT) && isFinite(diM) && isFinite(muT_Pas) && muT_Pas > 0) ? (tRho * vT * diM / muT_Pas) : NaN;
  var PrT = (isFinite(cpT_JkgK) && isFinite(muT_Pas) && isFinite(kT_WmK) && kT_WmK > 0) ? (cpT_JkgK * muT_Pas / kT_WmK) : NaN;

  var NuT = NaN, h_i_Wm2K = NaN, h_io_kcal = NaN, dpT_kPa = NaN;
  if (isFinite(ReT) && isFinite(PrT) && ReT > 0) {
    if (ReT < 2100) {
      NuT = 1.86 * Math.pow(ReT * PrT * diM / L_m, 1 / 3);
      warnings.push('Tube-side flow is laminar (Re = ' + Math.round(ReT) + '). Consider increasing tube passes to boost h_i.');
    } else {
      var nExp = (isFinite(sTin) && isFinite(tTin) && tTin < sTin) ? 0.4 : 0.3;
      NuT = 0.023 * Math.pow(ReT, 0.8) * Math.pow(PrT, nExp);
    }
    h_i_Wm2K = NuT * kT_WmK / diM;
    h_io_kcal = (h_i_Wm2K / 1.163) * (diMm / doMm);
    var fT = (ReT < 2100) ? (16 / ReT) : (0.046 * Math.pow(ReT, -0.2));
    var fDarcy = 4 * fT;
    dpT_kPa = nShellsSeries * ((fDarcy * (L_m * Np / diM) + 4.0 * Np) * (tRho * vT * vT / 2)) / 1000.0;
    if (vT > 3.0) warnings.push('Tube velocity (' + vT.toFixed(2) + ' m/s) exceeds 3.0 m/s erosion limit for standard steels.');
    if (vT < 0.8) warnings.push('Tube velocity (' + vT.toFixed(2) + ' m/s) is below 0.8 m/s; increased fouling risk.');
  }

  var mDotS_kg_s = isFinite(sFlow) ? (sFlow / 3600 / nShellsParallel) : NaN;
  var muS_Pas = isFinite(sMu) ? (sMu * 0.001) : NaN;
  var kS_WmK = isFinite(sK) ? (sK * 1.163) : NaN;
  var cpS_JkgK = isFinite(sCp) ? (sCp * 4186.8) : NaN;

  var DeM = NaN;
  if (isFinite(PtM) && isFinite(doM) && doM > 0) {
    if (inp.tubePattern.indexOf('Square') >= 0 || inp.tubePattern.indexOf('Sq') >= 0) {
      DeM = 4 * (PtM * PtM - Math.PI * doM * doM / 4) / (Math.PI * doM);
    } else {
      DeM = 4 * ((Math.sqrt(3) / 4) * PtM * PtM - Math.PI * doM * doM / 8) / (Math.PI * doM / 2);
    }
  }
  var As_m2 = (isFinite(PtM) && isFinite(doM) && isFinite(DsM) && isFinite(Bm) && PtM > 0) ? ((PtM - doM) * DsM * Bm / PtM) : NaN;
  var Gs = (isFinite(mDotS_kg_s) && isFinite(As_m2) && As_m2 > 0) ? (mDotS_kg_s / As_m2) : NaN;
  var vS = (isFinite(Gs) && isFinite(sRho) && sRho > 0) ? (Gs / sRho) : NaN;
  var ReS = (isFinite(Gs) && isFinite(DeM) && isFinite(muS_Pas) && muS_Pas > 0) ? (Gs * DeM / muS_Pas) : NaN;
  var PrS = (isFinite(cpS_JkgK) && isFinite(muS_Pas) && isFinite(kS_WmK) && kS_WmK > 0) ? (cpS_JkgK * muS_Pas / kS_WmK) : NaN;

  var h_s_Wm2K = NaN, h_s_kcal = NaN, dpS_kPa = NaN, nBaffles = 0;
  if (isFinite(ReS) && isFinite(PrS) && ReS > 0 && isFinite(L_m) && isFinite(Bm) && Bm > 0) {
    var jH = 0.36 * Math.pow(ReS, 0.55);
    h_s_Wm2K = jH * (kS_WmK / DeM) * Math.pow(PrS, 1 / 3);
    h_s_kcal = h_s_Wm2K / 1.163;
    nBaffles = Math.max(1, Math.floor(L_m / Bm) - 1);
    var fS = Math.exp(0.576 - 0.19 * Math.log(Math.max(10, ReS)));
    dpS_kPa = nShellsSeries * (fS * Gs * Gs * DsM * (nBaffles + 1) / (2 * sRho * DeM)) / 1000.0;
  }

  var kWall_kcal = Number(String(inp.tubeMat).split('|')[1]) || 14;
  var Rw_kcal = (isFinite(doM) && isFinite(diM) && doM > diM) ? (doM * Math.log(doM / diM) / (2 * kWall_kcal)) : NaN;
  var rfs = isFinite(sRf) ? sRf : 0;
  var rft_o = (isFinite(tRf) && isFinite(doMm) && isFinite(diMm)) ? (tRf * doMm / diMm) : 0;

  var Uclean = NaN, Udirty = NaN, Uservice = NaN, Areq = NaN, overdesignPct = NaN, resBreakdown = null;
  if (isFinite(h_io_kcal) && isFinite(h_s_kcal) && isFinite(Rw_kcal)) {
    var rTubeFilm = 1 / h_io_kcal, rShellFilm = 1 / h_s_kcal;
    var rClean = rTubeFilm + Rw_kcal + rShellFilm;
    var rDirty = rClean + rfs + rft_o;
    Uclean = 1 / rClean;
    Udirty = 1 / rDirty;
    if (isFinite(Q_kcal) && isFinite(mtd) && mtd > 0 && Udirty > 0) {
      Areq = Q_kcal / (Udirty * mtd);
      if (isFinite(areaTotalEff) && areaTotalEff > 0) {
        Uservice = Q_kcal / (areaTotalEff * mtd);
        overdesignPct = ((areaTotalEff / Areq) - 1) * 100;
        if (overdesignPct < 0) {
          warnings.push('Surface area deficit (' + overdesignPct.toFixed(1) + '%): Required ' + Areq.toFixed(1) + ' m² exceeds effective ' + areaTotalEff.toFixed(1) + ' m². Increase shell ID, tube count, or length.');
        }
      }
    }
    resBreakdown = {
      tubeFilmPct: (rTubeFilm / rDirty) * 100,
      shellFilmPct: (rShellFilm / rDirty) * 100,
      wallPct: (Rw_kcal / rDirty) * 100,
      foulingPct: ((rfs + rft_o) / rDirty) * 100
    };
  }

  var rhoV2_s = NaN, rhoV2_t = NaN, impProt = 'None';
  if (isFinite(mDotS_kg_s) && isFinite(sRho) && sRho > 0 && isFinite(nozSmm) && nozSmm > 0) {
    var aNozS = Math.PI * Math.pow(nozSmm / 1000, 2) / 4;
    var vNozS = mDotS_kg_s / (sRho * aNozS);
    rhoV2_s = sRho * vNozS * vNozS;
    if (rhoV2_s > 2230) {
      impProt = 'Impingement Plate Required (TEMA RCB-4.6)';
      warnings.push('Shell inlet nozzle rho*V^2 = ' + Math.round(rhoV2_s) + ' kg/(m-s^2) exceeds TEMA 2,230 limit for non-corrosive liquids. Impingement plate required.');
    } else {
      impProt = 'Not Required (rho*V^2 <= 2230)';
    }
  }
  if (isFinite(mDotT_kg_s) && isFinite(tRho) && tRho > 0 && isFinite(nozTmm) && nozTmm > 0) {
    var aNozT = Math.PI * Math.pow(nozTmm / 1000, 2) / 4;
    var vNozT = mDotT_kg_s / (tRho * aNozT);
    rhoV2_t = tRho * vNozT * vNozT;
  }

  if (isFinite(dpS_kPa) && isFinite(sDpAllow) && dpS_kPa > sDpAllow) warnings.push('Shell-side calculated pressure drop (' + dpS_kPa.toFixed(1) + ' kPa) exceeds allowable (' + sDpAllow.toFixed(1) + ' kPa).');
  if (isFinite(dpT_kPa) && isFinite(tDpAllow) && dpT_kPa > tDpAllow) warnings.push('Tube-side calculated pressure drop (' + dpT_kPa.toFixed(1) + ' kPa) exceeds allowable (' + tDpAllow.toFixed(1) + ' kPa).');

  var tShellMinMm = NaN, shellOdMm = NaN, wtDryKg = NaN, wtBundleKg = NaN, wtWaterKg = NaN;
  if (isFinite(Ds) && isFinite(sPdes) && isFinite(ca)) {
    var S_allow_kPa = 137900, E_weld = 0.85, R_i = Ds / 2;
    tShellMinMm = (sPdes * R_i) / (S_allow_kPa * E_weld - 0.6 * sPdes) + ca;
    var nominalWall = Math.max(8, Math.ceil(tShellMinMm / 2) * 2);
    shellOdMm = Ds + 2 * nominalWall;
    if (isFinite(L_m) && isFinite(Nt) && isFinite(doM) && isFinite(diM)) {
      var steelRho = 7850;
      var volShellSteel = Math.PI * (Math.pow(shellOdMm / 2000, 2) - Math.pow(Ds / 2000, 2)) * (L_m + 0.6);
      var volTubesSteel = Nt * Math.PI * (Math.pow(doM / 2, 2) - Math.pow(diM / 2, 2)) * L_m;
      var volTs = 2 * Math.PI * Math.pow(Ds / 2000, 2) * 0.05;
      wtBundleKg = (volTubesSteel + volTs * 0.7) * steelRho;
      wtDryKg = (volShellSteel * 1.45 * steelRho) + wtBundleKg;
      var volWater = Math.PI * Math.pow(Ds / 2000, 2) * (L_m + 0.5) - (volTubesSteel + volTs);
      wtWaterKg = wtDryKg + Math.max(0, volWater) * 1000;
    }
  }

  return {
    temaCode: inp.frontHead + inp.shellType + inp.rearHead,
    nShellsSeries: nShellsSeries, nShellsParallel: nShellsParallel, totalShells: totalShells,
    Q_kcal: Q_kcal, Q_mw: Q_mw, Q_per_unit_kcal: Q_per_unit_kcal,
    lmtd: lmtd, ft: ft, mtd: mtd, R_val: R_val, P_val: P_val,
    diMm: diMm, Leff_m: Leff_m, areaShellEff: areaShellEff, areaTotalEff: areaTotalEff,
    Areq: Areq, overdesignPct: overdesignPct,
    vT: vT, ReT: ReT, PrT: PrT, h_i_Wm2K: h_i_Wm2K, h_io_kcal: h_io_kcal, dpT_kPa: dpT_kPa,
    vS: vS, ReS: ReS, PrS: PrS, h_s_Wm2K: h_s_Wm2K, h_s_kcal: h_s_kcal, dpS_kPa: dpS_kPa,
    DeM: DeM, nBaffles: nBaffles,
    Uclean: Uclean, Udirty: Udirty, Uservice: Uservice, resBreakdown: resBreakdown,
    rhoV2_s: rhoV2_s, rhoV2_t: rhoV2_t, impProt: impProt,
    tShellMinMm: tShellMinMm, shellOdMm: shellOdMm, wtDryKg: wtDryKg, wtBundleKg: wtBundleKg, wtWaterKg: wtWaterKg,
    warnings: warnings, errors: errors, missing: missing
  };
}

function autoEstimateTubeCount() {
  var Ds = numVal(appState.inputs.shellId);
  var Pt = numVal(appState.inputs.tubePitch);
  var Np = numVal(appState.inputs.tubePasses);
  if (!isFinite(Ds) || !isFinite(Pt) || Pt <= 0) return;

  var clearance = (appState.inputs.rearHead === 'S' || appState.inputs.rearHead === 'T') ? 38 : 16;
  var Db = Math.max(50, Ds - clearance);
  var ctp = (Np === 1) ? 0.93 : (Np === 2 ? 0.90 : 0.85);
  var cl = (appState.inputs.tubePattern.indexOf('Square') >= 0 || appState.inputs.tubePattern.indexOf('Sq') >= 0) ? 1.0 : 0.866;
  var estNt = Math.max(4, Math.floor(ctp * (Math.PI * Db * Db / 4) / (cl * Pt * Pt)));
  if (Np > 1) estNt = Math.floor(estNt / Np) * Np;
  appState.inputs.tubeCount = estNt;
  var el = document.getElementById('in-tube-count');
  if (el) el.value = estNt;
  onInputChanged();
  notifyToast('Auto-fitted tube count Nt = ' + estNt, 'success');
}

/* ============================================================================
   UI SYNC & RENDERERS
   ============================================================================ */
function writeInputsToDom() {
  var inp = appState.inputs;
  var map = {
    'in-front-head': inp.frontHead, 'in-shell-type': inp.shellType, 'in-rear-head': inp.rearHead,
    'in-tema-class': inp.temaClass, 'in-orientation': inp.orientation, 'in-shells-series': inp.shellsConfig,
    'in-s-name': inp.sName, 'in-s-flow': inp.sFlow, 'in-s-tin': inp.sTin, 'in-s-tout': inp.sTout,
    'in-s-rho': inp.sRho, 'in-s-mu': inp.sMu, 'in-s-cp': inp.sCp, 'in-s-k': inp.sK,
    'in-s-p': inp.sP, 'in-s-dpallow': inp.sDpAllow, 'in-s-rf': inp.sRf,
    'in-t-name': inp.tName, 'in-t-flow': inp.tFlow, 'in-t-tin': inp.tTin, 'in-t-tout': inp.tTout,
    'in-t-rho': inp.tRho, 'in-t-mu': inp.tMu, 'in-t-cp': inp.tCp, 'in-t-k': inp.tK,
    'in-t-p': inp.tP, 'in-t-dpallow': inp.tDpAllow, 'in-t-rf': inp.tRf,
    'in-shell-id': inp.shellId, 'in-tube-count': inp.tubeCount, 'in-tube-od': inp.tubeOd,
    'in-tube-thk': inp.tubeThk, 'in-tube-len': inp.tubeLen, 'in-tube-pitch': inp.tubePitch,
    'in-tube-pattern': inp.tubePattern, 'in-tube-passes': inp.tubePasses,
    'in-baffle-cut': inp.baffleCut, 'in-baffle-spacing': inp.baffleSpacing,
    'in-tube-mat': inp.tubeMat, 'in-nozzle-s': inp.nozzleS, 'in-nozzle-t': inp.nozzleT,
    'in-s-pdes': inp.sPdes, 'in-t-pdes': inp.tPdes, 'in-ca': inp.ca
  };
  Object.keys(map).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.value = map[id];
  });
  var cb = document.getElementById('in-auto-balance');
  if (cb) cb.checked = !!inp.autoBalance;

  var m = inp.meta || {};
  var metaMap = {
    'ds-company': m.company, 'ds-location': m.location, 'ds-unitname': m.unitName,
    'ds-manufacturer': m.manufacturer, 'ds-date': m.date, 'ds-channel-mat': m.channelMat,
    'ds-chcover-mat': m.chcoverMat, 'ds-ts-stat-mat': m.tsStatMat, 'ds-joint-type': m.jointType,
    'ds-gasket-s': m.gasketS, 'ds-gasket-t': m.gasketT, 'ds-remarks-1': m.remarks1, 'ds-remarks-2': m.remarks2
  };
  Object.keys(metaMap).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.value = metaMap[id] || '';
  });
}

function readInputsFromDom() {
  var inp = appState.inputs;
  function val(id) { var el = document.getElementById(id); return el ? el.value : ''; }
  inp.frontHead = val('in-front-head'); inp.shellType = val('in-shell-type'); inp.rearHead = val('in-rear-head');
  inp.temaClass = val('in-tema-class'); inp.orientation = val('in-orientation'); inp.shellsConfig = val('in-shells-series');
  var cb = document.getElementById('in-auto-balance');
  inp.autoBalance = cb ? cb.checked : false;

  inp.sName = val('in-s-name'); inp.sFlow = val('in-s-flow'); inp.sTin = val('in-s-tin'); inp.sTout = val('in-s-tout');
  inp.sRho = val('in-s-rho'); inp.sMu = val('in-s-mu'); inp.sCp = val('in-s-cp'); inp.sK = val('in-s-k');
  inp.sP = val('in-s-p'); inp.sDpAllow = val('in-s-dpallow'); inp.sRf = val('in-s-rf');

  inp.tName = val('in-t-name'); inp.tFlow = val('in-t-flow'); inp.tTin = val('in-t-tin'); inp.tTout = val('in-t-tout');
  inp.tRho = val('in-t-rho'); inp.tMu = val('in-t-mu'); inp.tCp = val('in-t-cp'); inp.tK = val('in-t-k');
  inp.tP = val('in-t-p'); inp.tDpAllow = val('in-t-dpallow'); inp.tRf = val('in-t-rf');

  inp.shellId = val('in-shell-id'); inp.tubeCount = val('in-tube-count'); inp.tubeOd = val('in-tube-od');
  inp.tubeThk = val('in-tube-thk'); inp.tubeLen = val('in-tube-len'); inp.tubePitch = val('in-tube-pitch');
  inp.tubePattern = val('in-tube-pattern'); inp.tubePasses = Number(val('in-tube-passes')) || 1;
  inp.baffleCut = val('in-baffle-cut'); inp.baffleSpacing = val('in-baffle-spacing');
  inp.tubeMat = val('in-tube-mat'); inp.nozzleS = val('in-nozzle-s'); inp.nozzleT = val('in-nozzle-t');
  inp.sPdes = val('in-s-pdes'); inp.tPdes = val('in-t-pdes'); inp.ca = val('in-ca');
}

function onMetaFieldEdit() {
  var m = appState.inputs.meta || {};
  function val(id) { var el = document.getElementById(id); return el ? el.value : ''; }
  m.company = val('ds-company'); m.location = val('ds-location'); m.unitName = val('ds-unitname');
  m.manufacturer = val('ds-manufacturer'); m.date = val('ds-date'); m.channelMat = val('ds-channel-mat');
  m.chcoverMat = val('ds-chcover-mat'); m.tsStatMat = val('ds-ts-stat-mat'); m.jointType = val('ds-joint-type');
  m.gasketS = val('ds-gasket-s'); m.gasketT = val('ds-gasket-t'); m.remarks1 = val('ds-remarks-1'); m.remarks2 = val('ds-remarks-2');
  appState.inputs.meta = m;
  persistState();
}

function onInputChanged() {
  readInputsFromDom();
  recalculateAndRender();
  persistState();
}

function onUnitSystemChange(sys) {
  appState.unitSystem = sys;
  var el = document.getElementById('unit-system');
  if (el) el.value = sys;
  recalculateAndRender();
  persistState();
  var label = sys === 'us' ? 'US Customary' : (sys === 'si' ? 'SI Strict' : 'TEMA Metric');
  notifyToast('Display units: ' + label, 'info');
}

function cycleUnitSystem() {
  var order = ['metric_tema', 'si', 'us'];
  var idx = order.indexOf(appState.unitSystem);
  onUnitSystemChange(order[(idx + 1) % order.length]);
}

function recalculateAndRender() {
  var res = computeEngineering(appState.inputs);
  lastComputed = res;

  renderKpis(res);
  renderResultsTable(res);
  renderFormulaTrace(res);
  renderDiagnostics(res);
  renderCharts(res);
  render2DSchematic(res);
  update3DScene(res);
  renderTemaDatasheet(res);
  updateComponentSpecCard();

  var unitShort = appState.unitSystem === 'us' ? 'US' : (appState.unitSystem === 'si' ? 'SI' : 'METRIC');
  var statusCode = res.errors.length > 0 ? 'ERROR' : (res.warnings.length > 0 || res.missing.length > 0 ? 'WARN' : 'OK');
  if (window.notebookAppApi && typeof window.notebookAppApi.notifyMetaUpdated === 'function') {
    window.notebookAppApi.notifyMetaUpdated({
      temaCode: res.temaCode,
      temaClass: appState.inputs.temaClass,
      unitShort: unitShort,
      unitName: (appState.inputs.meta && appState.inputs.meta.unitName) ? appState.inputs.meta.unitName : 'HX Pack',
      status: statusCode,
      tab: appState.activeTab
    });
  }
}

function convertDisplay(val, kind) {
  if (!isFinite(val)) return { v: 'TBD', u: '' };
  var sys = appState.unitSystem;
  if (kind === 'duty_mw') {
    if (sys === 'us') return { v: (val * 3.41214).toFixed(3), u: 'MMBTU/h' };
    if (sys === 'si') return { v: (val * 1000).toFixed(1), u: 'kW' };
    return { v: val.toFixed(3), u: 'MW' };
  }
  if (kind === 'dT') {
    if (sys === 'us') return { v: (val * 9 / 5).toFixed(1), u: '°F' };
    return { v: val.toFixed(1), u: '°C' };
  }
  if (kind === 'u') {
    if (sys === 'si') return { v: (val * 1.163).toFixed(1), u: 'W/(m²·K)' };
    if (sys === 'us') return { v: (val * 0.2048).toFixed(1), u: 'BTU/(h·ft²·°F)' };
    return { v: val.toFixed(1), u: 'kcal/(h·m²·°C)' };
  }
  if (kind === 'area') {
    if (sys === 'us') return { v: (val * 10.7639).toFixed(1), u: 'ft²' };
    return { v: val.toFixed(1), u: 'm²' };
  }
  if (kind === 'dp') {
    if (sys === 'us') return { v: (val * 0.145038).toFixed(2), u: 'psi' };
    return { v: val.toFixed(1), u: 'kPa' };
  }
  return { v: val.toFixed(2), u: '' };
}

function renderKpis(res) {
  var dDuty = convertDisplay(res.Q_mw, 'duty_mw');
  var dMtd = convertDisplay(res.mtd, 'dT');
  var dLmtd = convertDisplay(res.lmtd, 'dT');
  var dUd = convertDisplay(res.Udirty, 'u');
  var dUc = convertDisplay(res.Uclean, 'u');
  var dAeff = convertDisplay(res.areaTotalEff, 'area');
  var dAreq = convertDisplay(res.Areq, 'area');
  var dDpS = convertDisplay(res.dpS_kPa, 'dp');
  var dDpT = convertDisplay(res.dpT_kPa, 'dp');
  function setTxt(id, txt) { var el = document.getElementById(id); if (el) el.textContent = txt; }

  setTxt('kpi-duty', isFinite(res.Q_mw) ? dDuty.v + ' ' + dDuty.u : 'TBD');
  setTxt('kpi-duty-sub', isFinite(res.Q_kcal) ? Math.round(res.Q_kcal).toLocaleString() + ' kcal/h' : 'Missing flow or temperature');
  setTxt('kpi-mtd', isFinite(res.mtd) ? dMtd.v + ' ' + dMtd.u : 'TBD');
  setTxt('kpi-mtd-sub', isFinite(res.ft) ? 'LMTD: ' + dLmtd.v + ' ' + dLmtd.u + ' · Ft: ' + res.ft.toFixed(3) : 'Check terminal temperatures');
  setTxt('kpi-u', isFinite(res.Udirty) ? dUd.v : 'TBD');
  setTxt('kpi-u-sub', isFinite(res.Uclean) ? 'Clean: ' + dUc.v + ' ' + dUc.u : 'Awaiting fluid properties');
  setTxt('kpi-area', isFinite(res.areaTotalEff) ? dAeff.v + ' ' + dAeff.u : 'TBD');
  setTxt('kpi-area-sub', isFinite(res.overdesignPct) ? 'Req: ' + dAreq.v + ' ' + dAreq.u + ' (' + (res.overdesignPct >= 0 ? '+' : '') + res.overdesignPct.toFixed(1) + '% margin)' : 'Required area TBD');
  setTxt('kpi-dp', (isFinite(res.dpS_kPa) && isFinite(res.dpT_kPa)) ? dDpS.v + ' / ' + dDpT.v : 'TBD');
  setTxt('kpi-dp-sub', 'Unit: ' + (dDpS.u || 'kPa') + ' (Shell / Tube)');

  setTxt('tag-tema-type', 'TEMA: ' + res.temaCode);
  setTxt('calc-tema-badge', res.temaCode + ' · Class ' + appState.inputs.temaClass);
  setTxt('ref-active-type', 'Active Selection: ' + res.temaCode);
  setTxt('hero-unit-label', (appState.inputs.meta && appState.inputs.meta.unitName) ? appState.inputs.meta.unitName : 'Unspecified Unit');

  var banner = document.getElementById('validation-banner');
  var bannerTxt = document.getElementById('validation-banner-text');
  var compTag = document.getElementById('tag-compliance');
  if (banner && bannerTxt && compTag) {
    banner.classList.remove('is-ok', 'is-warn', 'is-err');
    compTag.classList.remove('tag-pass', 'tag-warn', 'tag-err');
    if (res.errors.length > 0) {
      banner.classList.add('is-err'); compTag.classList.add('tag-err');
      compTag.textContent = res.errors.length + ' DESIGN ERROR(S)';
      bannerTxt.textContent = res.errors[0];
    } else if (res.warnings.length > 0 || res.missing.length > 0) {
      banner.classList.add('is-warn'); compTag.classList.add('tag-warn');
      compTag.textContent = res.warnings.length + ' WARN · ' + res.missing.length + ' TBD';
      bannerTxt.textContent = res.warnings[0] || (res.missing.length + ' datasheet field(s) currently marked TBD / Not Specified.');
    } else {
      banner.classList.add('is-ok'); compTag.classList.add('tag-pass');
      compTag.textContent = 'PRELIMINARY CHECKS OK';
      bannerTxt.textContent = 'All primary thermal & hydraulic checks pass preliminary Kern / TEMA Class ' + appState.inputs.temaClass + ' criteria.';
    }
  }
}

function renderResultsTable(res) {
  var tbody = document.getElementById('results-table-body');
  if (!tbody) return;
  var rows = [
    ['Fluid Velocity (m/s)', fmt(res.vS, 2), fmt(res.vT, 2)],
    ['Reynolds Number (Re)', isFinite(res.ReS) ? Math.round(res.ReS).toLocaleString() : 'TBD', isFinite(res.ReT) ? Math.round(res.ReT).toLocaleString() : 'TBD'],
    ['Prandtl Number (Pr)', fmt(res.PrS, 2), fmt(res.PrT, 2)],
    ['Film Coeff. h (kcal/h·m²·°C)', fmt(res.h_s_kcal, 1), fmt(res.h_io_kcal, 1)],
    ['Film Coeff. h (W/m²·K)', fmt(res.h_s_Wm2K, 1), fmt(res.h_i_Wm2K, 1)],
    ['Calculated ΔP (kPa)', fmt(res.dpS_kPa, 2), fmt(res.dpT_kPa, 2)],
    ['Nozzle ρV² (kg/m·s²)', isFinite(res.rhoV2_s) ? Math.round(res.rhoV2_s).toLocaleString() : 'TBD', isFinite(res.rhoV2_t) ? Math.round(res.rhoV2_t).toLocaleString() : 'TBD'],
    ['Equiv. Dia / Tube ID (mm)', isFinite(res.DeM) ? (res.DeM * 1000).toFixed(2) : 'TBD', fmt(res.diMm, 2)]
  ];
  tbody.innerHTML = rows.map(function (r) {
    return '<tr><td>' + r[0] + '</td><td class="num">' + r[1] + '</td><td class="num">' + r[2] + '</td></tr>';
  }).join('');
}

function renderFormulaTrace(res) {
  var box = document.getElementById('formula-trace');
  if (!box) return;
  var lines = [
    ['Q = m · Cp · ΔT', isFinite(res.Q_mw) ? res.Q_mw.toFixed(3) + ' MW (' + Math.round(res.Q_kcal).toLocaleString() + ' kcal/h)' : 'TBD'],
    ['LMTD = (ΔT1 - ΔT2) / ln(ΔT1/ΔT2)', isFinite(res.lmtd) ? res.lmtd.toFixed(2) + ' °C' : 'TBD'],
    ['MTD = Ft · LMTD', isFinite(res.mtd) ? (res.ft || 1).toFixed(3) + ' × ' + (res.lmtd || 0).toFixed(2) + ' = ' + res.mtd.toFixed(2) + ' °C' : 'TBD'],
    ['1/U_dirty = 1/h_io + R_w + 1/h_s + Rf', isFinite(res.Udirty) ? 'U_d = ' + res.Udirty.toFixed(1) + ' | U_c = ' + res.Uclean.toFixed(1) + ' kcal/(h·m²·°C)' : 'TBD'],
    ['A_req = Q / (U_dirty · MTD)', isFinite(res.Areq) ? 'Req ' + res.Areq.toFixed(1) + ' m² vs Eff ' + res.areaTotalEff.toFixed(1) + ' m²' : 'TBD'],
    ['ASME UG-27 Prelim Shell Thk', isFinite(res.tShellMinMm) ? 't_min = ' + res.tShellMinMm.toFixed(2) + ' mm (incl. ' + appState.inputs.ca + ' mm CA)' : 'TBD (Design P missing)']
  ];
  box.innerHTML = lines.map(function (l) {
    return '<div class="formula-line"><span class="formula-eq">' + l[0] + '</span><span>' + l[1] + '</span></div>';
  }).join('');
}

function renderDiagnostics(res) {
  var el = document.getElementById('diagnostics-list');
  var lbl = document.getElementById('diag-count-label');
  if (!el || !lbl) return;
  var items = [];
  res.errors.forEach(function (msg) { items.push({ cls: 'is-err', tag: 'ERROR', msg: escapeHtml(msg) }); });
  res.warnings.forEach(function (msg) { items.push({ cls: 'is-warn', tag: 'WARNING', msg: escapeHtml(msg) }); });
  if (res.missing.length > 0) items.push({ cls: 'is-warn', tag: 'MISSING DATA', msg: 'Marked as TBD in datasheet: ' + escapeHtml(res.missing.join(', ')) + '.' });
  items.push({
    cls: 'is-ok', tag: 'ASSUMPTIONS',
    msg: 'Preliminary sizing uses steady-state single-phase Kern shell-side &amp; Dittus-Boelter tube-side correlations with constant fluid properties. Full ASME Sec. VIII Div. 1 &amp; Bell-Delaware/HTRI verification required for final mechanical stamping.'
  });
  lbl.textContent = (res.errors.length + res.warnings.length) + ' Alerts';
  el.innerHTML = items.map(function (it) {
    return '<div class="notice-strip ' + it.cls + '" style="font-size:0.8rem;box-shadow:none;"><div><strong>' + it.tag + ':</strong> ' + it.msg + '</div></div>';
  }).join('');
}

function renderCharts(res) {
  if (typeof Chart === 'undefined') return;
  var c1 = getThemeColor('--data-1') || '#0f62fe';
  var c2 = getThemeColor('--data-2') || '#0e7490';
  var c3 = getThemeColor('--data-3') || '#091e3a';
  var c4 = getThemeColor('--data-4') || '#d97706';
  var cInk = getThemeColor('--on-surface-variant') || '#475569';
  var cGrid = document.documentElement.getAttribute('data-theme') === 'dark' ? 'rgba(156,176,202,0.16)' : 'rgba(148,163,184,0.22)';

  var ctxRes = document.getElementById('resistanceChart');
  if (ctxRes) {
    var dataArr = res.resBreakdown
      ? [res.resBreakdown.shellFilmPct, res.resBreakdown.tubeFilmPct, res.resBreakdown.wallPct, res.resBreakdown.foulingPct]
      : [0, 0, 0, 0];
    if (chartResistance) {
      chartResistance.data.datasets[0].data = dataArr.map(function (x) { return Number(x.toFixed(1)); });
      chartResistance.data.datasets[0].backgroundColor = [c2, c1, c3, c4];
      chartResistance.options.scales.y.ticks.color = cInk;
      chartResistance.options.scales.y.grid.color = cGrid;
      chartResistance.options.scales.x.ticks.color = cInk;
      chartResistance.update('none');
    } else {
      chartResistance = new Chart(ctxRes, {
        type: 'bar',
        data: {
          labels: ['Shell Film', 'Tube Film', 'Tube Wall', 'Fouling'],
          datasets: [{
            label: '% of Total Resistance',
            data: dataArr.map(function (x) { return Number(x.toFixed(1)); }),
            backgroundColor: [c2, c1, c3, c4],
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, max: 100, ticks: { color: cInk, callback: function (v) { return v + '%'; } }, grid: { color: cGrid } },
            x: { ticks: { color: cInk }, grid: { display: false } }
          }
        }
      });
    }
  }

  var ctxProf = document.getElementById('tempProfileChart');
  if (ctxProf) {
    var sIn = numVal(appState.inputs.sTin), sOut = numVal(appState.inputs.sTout);
    var tIn = numVal(appState.inputs.tTin), tOut = numVal(appState.inputs.tTout);
    var validT = isFinite(sIn) && isFinite(sOut) && isFinite(tIn) && isFinite(tOut);
    var tUnit = (appState.unitSystem === 'us') ? '°F' : '°C';
    var toDispT = function (c) { return appState.unitSystem === 'us' ? (c * 9 / 5 + 32) : c; };
    var xLabs = ['0%', '25%', '50%', '75%', '100%'];
    var hotSeries = validT ? [0, 0.25, 0.5, 0.75, 1].map(function (f) { return Number(toDispT(sIn + f * (sOut - sIn)).toFixed(1)); }) : [0, 0, 0, 0, 0];
    var coldSeries = validT ? [0, 0.25, 0.5, 0.75, 1].map(function (f) { return Number(toDispT(tOut + f * (tIn - tOut)).toFixed(1)); }) : [0, 0, 0, 0, 0];

    if (chartProfile) {
      chartProfile.data.datasets[0].label = 'Shell Fluid (' + tUnit + ')';
      chartProfile.data.datasets[0].data = hotSeries;
      chartProfile.data.datasets[0].borderColor = c2;
      chartProfile.data.datasets[0].backgroundColor = c2;
      chartProfile.data.datasets[1].label = 'Tube Fluid (' + tUnit + ')';
      chartProfile.data.datasets[1].data = coldSeries;
      chartProfile.data.datasets[1].borderColor = c1;
      chartProfile.data.datasets[1].backgroundColor = c1;
      chartProfile.options.plugins.legend.labels.color = cInk;
      chartProfile.options.scales.y.title.text = 'Temperature (' + tUnit + ')';
      chartProfile.options.scales.y.title.color = cInk;
      chartProfile.options.scales.y.ticks.color = cInk;
      chartProfile.options.scales.y.grid.color = cGrid;
      chartProfile.options.scales.x.ticks.color = cInk;
      chartProfile.update('none');
    } else {
      chartProfile = new Chart(ctxProf, {
        type: 'line',
        data: {
          labels: xLabs,
          datasets: [
            { label: 'Shell Fluid (' + tUnit + ')', data: hotSeries, borderColor: c2, backgroundColor: c2, borderWidth: 2.5, pointRadius: 4, tension: 0.15 },
            { label: 'Tube Fluid (' + tUnit + ')', data: coldSeries, borderColor: c1, backgroundColor: c1, borderWidth: 2.5, pointRadius: 4, tension: 0.15 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: false,
          plugins: { legend: { position: 'top', labels: { color: cInk, usePointStyle: true } } },
          scales: {
            y: { title: { display: true, text: 'Temperature (' + tUnit + ')', color: cInk }, ticks: { color: cInk }, grid: { color: cGrid } },
            x: { ticks: { color: cInk }, grid: { display: false } }
          }
        }
      });
    }
  }
}

/* ============================================================================
   2D INTERACTIVE SVG SCHEMATIC
   ============================================================================ */
function render2DSchematic(res) {
  var wrap = document.getElementById('svg-2d-container');
  var titleEl = document.getElementById('svg-tema-title');
  if (!wrap) return;
  if (titleEl) titleEl.textContent = 'TEMA ' + res.temaCode + ' · ID ' + (appState.inputs.shellId || 'TBD') + ' mm · L ' + (appState.inputs.tubeLen || 'TBD') + ' mm';

  var navy = '#091e3a', blue = '#0f62fe', cyan = '#0891b2', slate = '#475569', bgLow = '#f4f7fb';
  var nBaf = Math.min(12, Math.max(3, res.nBaffles || 6));
  var bafflesSvg = '';
  for (var i = 1; i <= nBaf; i++) {
    var bx = 210 + (i / (nBaf + 1)) * 460;
    var isTop = (i % 2 === 1);
    bafflesSvg += '<line x1="' + bx.toFixed(1) + '" y1="' + (isTop ? 90 : 128) + '" x2="' + bx.toFixed(1) + '" y2="' + (isTop ? 212 : 250) + '" stroke="' + navy + '" stroke-width="3" />';
  }
  var tubesSvg = '';
  for (var r = 0; r < 7; r++) {
    tubesSvg += '<line x1="190" y1="' + (110 + r * 20) + '" x2="695" y2="' + (110 + r * 20) + '" stroke="' + blue + '" stroke-width="2" opacity="0.8" />';
  }
  if (appState.inputs.rearHead === 'U') {
    for (var u = 0; u < 3; u++) {
      var uy1 = 110 + u * 40, uy2 = uy1 + 20;
      tubesSvg += '<path d="M 695 ' + uy1 + ' A 10 10 0 0 1 695 ' + uy2 + '" fill="none" stroke="' + blue + '" stroke-width="2" />';
    }
  }
  var rearDome = (appState.inputs.rearHead === 'U' || appState.inputs.rearHead === 'M')
    ? '<path d="M 700 88 Q 765 88 765 170 Q 765 252 700 252 Z" fill="' + bgLow + '" stroke="' + navy + '" stroke-width="2.5"/>'
    : '<rect x="700" y="88" width="60" height="164" fill="' + bgLow + '" stroke="' + navy + '" stroke-width="2.5"/><path d="M 760 88 Q 785 170 760 252" fill="' + bgLow + '" stroke="' + navy + '" stroke-width="2.5"/>';

  wrap.innerHTML =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 340" style="width:100%;min-width:560px;max-width:880px;height:auto;display:block;font-family:\'IBM Plex Mono\',monospace;">' +
    '<rect x="115" y="88" width="75" height="164" fill="' + bgLow + '" stroke="' + navy + '" stroke-width="2.5"/>' +
    '<line x1="115" y1="170" x2="190" y2="170" stroke="' + navy + '" stroke-width="2" stroke-dasharray="5,3"/>' +
    '<rect x="190" y="84" width="12" height="172" fill="' + navy + '"/>' +
    '<rect x="202" y="88" width="498" height="164" fill="none" stroke="' + navy + '" stroke-width="2.5"/>' +
    '<rect x="692" y="92" width="10" height="156" fill="' + navy + '"/>' +
    rearDome + tubesSvg + bafflesSvg +
    '<rect x="142" y="50" width="22" height="38" fill="' + blue + '" opacity="0.2" stroke="' + blue + '" stroke-width="2"/>' +
    '<text x="153" y="42" text-anchor="middle" font-size="11" fill="' + blue + '" font-weight="600">T1 (In)</text>' +
    '<rect x="142" y="252" width="22" height="38" fill="' + blue + '" opacity="0.2" stroke="' + blue + '" stroke-width="2"/>' +
    '<text x="153" y="305" text-anchor="middle" font-size="11" fill="' + blue + '" font-weight="600">T2 (Out)</text>' +
    '<rect x="235" y="50" width="24" height="38" fill="' + cyan + '" opacity="0.25" stroke="' + cyan + '" stroke-width="2"/>' +
    '<text x="247" y="42" text-anchor="middle" font-size="11" fill="' + cyan + '" font-weight="600">S1 (In)</text>' +
    '<rect x="635" y="252" width="24" height="38" fill="' + cyan + '" opacity="0.25" stroke="' + cyan + '" stroke-width="2"/>' +
    '<text x="647" y="305" text-anchor="middle" font-size="11" fill="' + cyan + '" font-weight="600">S2 (Out)</text>' +
    '<line x1="202" y1="322" x2="700" y2="322" stroke="' + slate + '" stroke-width="1.2"/>' +
    '<text x="451" y="335" text-anchor="middle" font-size="11" fill="' + navy + '">' + (appState.inputs.tubeLen || 'TBD') + ' mm Tube Length · ' + (appState.inputs.tubeCount || 'TBD') + ' Tubes @ ' + appState.inputs.tubeOd + ' mm OD (' + appState.inputs.tubePattern + ')</text>' +
    '<line x1="70" y1="88" x2="70" y2="252" stroke="' + slate + '" stroke-width="1.2"/>' +
    '<text x="62" y="174" text-anchor="end" font-size="11" fill="' + navy + '">' + (appState.inputs.shellId || 'TBD') + ' mm ID</text>' +
    '</svg>';

  var sketchCell = document.getElementById('ds-sketch-cell');
  if (sketchCell) {
    sketchCell.innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120" style="width:220px;height:110px;">' +
      '<rect x="22" y="34" width="28" height="52" fill="none" stroke="' + navy + '" stroke-width="1.8"/>' +
      '<rect x="50" y="34" width="140" height="52" fill="none" stroke="' + navy + '" stroke-width="1.8"/>' +
      '<path d="M 190 34 Q 214 34 214 60 Q 214 86 190 86" fill="none" stroke="' + navy + '" stroke-width="1.8"/>' +
      '<line x1="36" y1="20" x2="36" y2="34" stroke="' + blue + '" stroke-width="2"/>' +
      '<text x="36" y="15" text-anchor="middle" font-size="9" fill="' + blue + '">T1</text>' +
      '<line x1="36" y1="86" x2="36" y2="100" stroke="' + blue + '" stroke-width="2"/>' +
      '<text x="36" y="112" text-anchor="middle" font-size="9" fill="' + blue + '">T2</text>' +
      '<line x1="68" y1="20" x2="68" y2="34" stroke="' + cyan + '" stroke-width="2"/>' +
      '<text x="68" y="15" text-anchor="middle" font-size="9" fill="' + cyan + '">S1</text>' +
      '<line x1="170" y1="86" x2="170" y2="100" stroke="' + cyan + '" stroke-width="2"/>' +
      '<text x="170" y="112" text-anchor="middle" font-size="9" fill="' + cyan + '">S2</text>' +
      '<text x="120" y="64" text-anchor="middle" font-size="10" fill="' + navy + '" font-weight="600">TEMA ' + res.temaCode + '</text>' +
      '</svg>';
  }
}

/* ============================================================================
   THREE.JS 3D ASSEMBLY (Multi-Touch Pinch + GPU Cleanup + Auto-Orbit Pause)
   ============================================================================ */
function init3DScene() {
  var stage = document.getElementById('three-stage');
  var fallback = document.getElementById('viz-3d-fallback');
  if (!stage || typeof THREE === 'undefined') {
    threeFailed = true;
    if (fallback) fallback.style.display = 'flex';
    return;
  }

  try {
    var w = stage.clientWidth || 640, h = stage.clientHeight || 380;
    var scene = new THREE.Scene();
    scene.background = new THREE.Color(0x091e3a);

    var camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    var renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    stage.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.68));
    var dir1 = new THREE.DirectionalLight(0xffffff, 0.92);
    dir1.position.set(6, 8, 5);
    scene.add(dir1);
    var dir2 = new THREE.DirectionalLight(0x22d3ee, 0.48);
    dir2.position.set(-6, -3, -5);
    scene.add(dir2);

    var grid = new THREE.GridHelper(12, 24, 0x22d3ee, 0x16355e);
    grid.position.y = -1.65;
    scene.add(grid);

    var rootGroup = new THREE.Group();
    scene.add(rootGroup);

    threeCtx = {
      stage: stage, scene: scene, camera: camera, renderer: renderer,
      rootGroup: rootGroup, theta: 0.72, phi: 0.42, radius: 8.2,
      prevX: 0, prevY: 0
    };

    threeCtx.updateOrbitCam = function () {
      var r = threeCtx.radius;
      camera.position.x = r * Math.sin(threeCtx.theta) * Math.cos(threeCtx.phi);
      camera.position.y = r * Math.sin(threeCtx.phi);
      camera.position.z = r * Math.cos(threeCtx.theta) * Math.cos(threeCtx.phi);
      camera.lookAt(0, 0, 0);
    };
    threeCtx.updateOrbitCam();

    var dom = renderer.domElement;
    dom.addEventListener('pointerdown', function (e) {
      try { dom.setPointerCapture(e.pointerId); } catch (err) {}
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (activePointers.size === 1) {
        threeCtx.prevX = e.clientX;
        threeCtx.prevY = e.clientY;
        prevPinchDist = null;
      } else if (activePointers.size === 2) {
        var pts = Array.from(activePointers.values());
        prevPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      }
    });
    dom.addEventListener('pointermove', function (e) {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (activePointers.size === 1) {
        var dx = e.clientX - threeCtx.prevX, dy = e.clientY - threeCtx.prevY;
        threeCtx.prevX = e.clientX;
        threeCtx.prevY = e.clientY;
        threeCtx.theta -= dx * 0.0085;
        threeCtx.phi = Math.max(-1.2, Math.min(1.2, threeCtx.phi + dy * 0.0085));
        threeCtx.updateOrbitCam();
        requestRender3D();
      } else if (activePointers.size === 2) {
        var pts = Array.from(activePointers.values());
        var dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (prevPinchDist !== null && dist > 10) {
          threeCtx.radius = Math.max(3.2, Math.min(16, threeCtx.radius + (prevPinchDist - dist) * 0.025));
          threeCtx.updateOrbitCam();
          requestRender3D();
        }
        prevPinchDist = dist;
      }
    });
    function releasePointer(e) {
      activePointers.delete(e.pointerId);
      if (activePointers.size < 2) prevPinchDist = null;
      if (activePointers.size === 1) {
        var rem = Array.from(activePointers.values())[0];
        threeCtx.prevX = rem.x;
        threeCtx.prevY = rem.y;
      }
    }
    dom.addEventListener('pointerup', releasePointer);
    dom.addEventListener('pointercancel', releasePointer);
    dom.addEventListener('pointerleave', releasePointer);
    dom.addEventListener('wheel', function (e) {
      e.preventDefault();
      threeCtx.radius = Math.max(3.2, Math.min(16, threeCtx.radius + e.deltaY * 0.005));
      threeCtx.updateOrbitCam();
      requestRender3D();
    }, { passive: false });
    dom.addEventListener('webglcontextlost', function (e) {
      e.preventDefault();
      threeFailed = true;
      if (fallback) fallback.style.display = 'flex';
    });

    window.addEventListener('resize', resize3D);
    requestRender3D();
  } catch (err) {
    threeFailed = true;
    if (fallback) fallback.style.display = 'flex';
  }
}

function resize3D() {
  if (!threeCtx || threeFailed) return;
  var nw = threeCtx.stage.clientWidth;
  var nh = threeCtx.stage.clientHeight;
  if (nw <= 0 || nh <= 0) return;
  threeCtx.camera.aspect = nw / nh;
  threeCtx.camera.updateProjectionMatrix();
  threeCtx.renderer.setSize(nw, nh);
  requestRender3D();
}

function is3DVisible() {
  return appState.activeTab === 'all' || appState.activeTab === 'visualization';
}

function requestRender3D() {
  if (!threeCtx || threeFailed || lifecyclePaused || !is3DVisible()) return;
  if (animRafId !== null) return;
  animRafId = requestAnimationFrame(function step() {
    animRafId = null;
    if (!threeCtx || threeFailed || lifecyclePaused || !is3DVisible()) return;
    if (appState.autoSpin && activePointers.size === 0) {
      threeCtx.theta += 0.007;
      threeCtx.updateOrbitCam();
    }
    threeCtx.renderer.render(threeCtx.scene, threeCtx.camera);
    if (appState.autoSpin) {
      animRafId = requestAnimationFrame(step);
    }
  });
}

function disposeObject3D(obj) {
  obj.traverse(function (node) {
    if (node.geometry && node.geometry.dispose) node.geometry.dispose();
    if (node.material) {
      if (Array.isArray(node.material)) node.material.forEach(function (m) { if (m && m.dispose) m.dispose(); });
      else if (node.material.dispose) node.material.dispose();
    }
  });
}

function update3DScene(res) {
  if (!threeCtx || threeFailed) return;
  var root = threeCtx.rootGroup;
  while (root.children.length > 0) {
    var ch = root.children[0];
    root.remove(ch);
    disposeObject3D(ch);
  }

  var Ds = numVal(appState.inputs.shellId) || 600;
  var L = numVal(appState.inputs.tubeLen) || 4880;
  var scaleL = Math.max(2.6, Math.min(6.2, L / 1000));
  var rad = Math.max(0.42, Math.min(1.15, Ds / 950));
  var exp = (appState.explodeFactor || 0) / 100;
  var sel = appState.selectedComponent;

  var hudDims = document.getElementById('hud-dims');
  if (hudDims) hudDims.textContent = 'ID: ' + Ds + ' mm · L: ' + L + ' mm · Nt: ' + (appState.inputs.tubeCount || 'TBD');

  function matFor(partKey, baseHex, opacityVal) {
    var isSel = (sel === 'all' || sel === partKey);
    return new THREE.MeshStandardMaterial({
      color: isSel ? baseHex : 0x334155,
      metalness: 0.45, roughness: 0.36,
      transparent: opacityVal < 1.0 || !isSel,
      opacity: isSel ? opacityVal : 0.25,
      side: THREE.DoubleSide
    });
  }

  var shellGroup = new THREE.Group();
  var thetaLen = appState.cutaway ? Math.PI * 1.35 : Math.PI * 2;
  var shellGeo = new THREE.CylinderGeometry(rad, rad, scaleL, 36, 1, true, 0.4, thetaLen);
  shellGeo.rotateZ(Math.PI / 2);
  shellGroup.add(new THREE.Mesh(shellGeo, matFor('shell', 0x64748b, appState.cutaway ? 0.78 : 0.96)));
  var nozGeo = new THREE.CylinderGeometry(rad * 0.2, rad * 0.2, rad * 0.7, 20);
  var nozS1 = new THREE.Mesh(nozGeo, matFor('shell', 0x22d3ee, 1));
  nozS1.position.set(-scaleL * 0.36, rad + rad * 0.25, 0);
  var nozS2 = new THREE.Mesh(nozGeo, matFor('shell', 0x22d3ee, 1));
  nozS2.position.set(scaleL * 0.36, -(rad + rad * 0.25), 0);
  shellGroup.add(nozS1, nozS2);
  root.add(shellGroup);

  var frontGroup = new THREE.Group();
  var fhGeo = new THREE.CylinderGeometry(rad * 1.02, rad * 1.02, 0.75, 32);
  fhGeo.rotateZ(Math.PI / 2);
  frontGroup.add(new THREE.Mesh(fhGeo, matFor('frontHead', 0x0f62fe, 1)));
  var nozT1 = new THREE.Mesh(nozGeo, matFor('frontHead', 0x60a5fa, 1));
  nozT1.position.set(0, rad * 1.25, 0);
  var nozT2 = new THREE.Mesh(nozGeo, matFor('frontHead', 0x60a5fa, 1));
  nozT2.position.set(0, -rad * 1.25, 0);
  frontGroup.add(nozT1, nozT2);
  frontGroup.position.x = -scaleL / 2 - 0.45 - exp * 1.8;
  root.add(frontGroup);

  var tsGeo = new THREE.CylinderGeometry(rad * 1.06, rad * 1.06, 0.14, 36);
  tsGeo.rotateZ(Math.PI / 2);
  var tsMesh = new THREE.Mesh(tsGeo, matFor('tubesheet', 0xe2e8f0, 1));
  tsMesh.position.x = -scaleL / 2 - exp * 0.7;
  root.add(tsMesh);

  var tubesGroup = new THREE.Group();
  var tRad = Math.max(0.02, rad * 0.045);
  var tubeGeo = new THREE.CylinderGeometry(tRad, tRad, scaleL * 0.98, 10);
  tubeGeo.rotateZ(Math.PI / 2);
  var tubeMat = matFor('tubes', 0x38bdf8, 1);
  [0, 0.35, 0.68].forEach(function (rf, rIdx) {
    var cnt = rf === 0 ? 1 : (rIdx === 1 ? 6 : 12);
    for (var k = 0; k < cnt; k++) {
      var ang = (k / cnt) * Math.PI * 2;
      var tm = new THREE.Mesh(tubeGeo, tubeMat);
      tm.position.set(0, Math.sin(ang) * rad * rf, Math.cos(ang) * rad * rf);
      tubesGroup.add(tm);
    }
  });
  tubesGroup.position.x = -exp * 0.5;
  root.add(tubesGroup);

  var bafGroup = new THREE.Group();
  var nBaf = Math.min(10, Math.max(3, res.nBaffles || 5));
  var bafGeo = new THREE.CylinderGeometry(rad * 0.94, rad * 0.94, 0.04, 28, 1, false, 0, Math.PI * 1.5);
  bafGeo.rotateZ(Math.PI / 2);
  var bafMat = matFor('baffles', 0xfbbf24, 0.92);
  for (var b = 1; b <= nBaf; b++) {
    var bm = new THREE.Mesh(bafGeo, bafMat);
    bm.position.x = -scaleL / 2 + (b / (nBaf + 1)) * scaleL;
    if (b % 2 === 0) bm.rotation.x = Math.PI;
    bafGroup.add(bm);
  }
  bafGroup.position.y = exp * 0.65;
  root.add(bafGroup);

  var rearGroup = new THREE.Group();
  var rhGeo = new THREE.SphereGeometry(rad * 1.0, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2);
  rhGeo.rotateZ(-Math.PI / 2);
  rearGroup.add(new THREE.Mesh(rhGeo, matFor('rearHead', 0x1e40af, 1)));
  rearGroup.position.x = scaleL / 2 + exp * 1.6;
  root.add(rearGroup);

  requestRender3D();
}

function toggleCutaway() {
  appState.cutaway = !appState.cutaway;
  var btn = document.getElementById('btn-cutaway');
  if (btn) btn.textContent = 'Shell Cutaway: ' + (appState.cutaway ? 'ON' : 'OFF');
  update3DScene(lastComputed || computeEngineering(appState.inputs));
  persistState();
  if (window.notebookAppApi) window.notebookAppApi.hapticTick();
}

function toggleAutoSpin() {
  appState.autoSpin = !appState.autoSpin;
  var btn = document.getElementById('btn-spin');
  if (btn) btn.textContent = 'Auto-Orbit: ' + (appState.autoSpin ? 'ON' : 'OFF');
  requestRender3D();
  persistState();
}

function resetCameraView() {
  if (!threeCtx) return;
  threeCtx.theta = 0.72; threeCtx.phi = 0.42; threeCtx.radius = 8.2;
  threeCtx.updateOrbitCam();
  requestRender3D();
}

function syncExplodeFromSlider(val) {
  appState.explodeFactor = Number(val) || 0;
  var num = document.getElementById('input-explode');
  if (num) num.value = appState.explodeFactor;
  update3DScene(lastComputed || computeEngineering(appState.inputs));
  persistState();
}

function syncExplodeFromNumber(val) {
  var v = Math.max(0, Math.min(100, Number(val) || 0));
  appState.explodeFactor = v;
  var sl = document.getElementById('slider-explode');
  if (sl) sl.value = v;
  update3DScene(lastComputed || computeEngineering(appState.inputs));
  persistState();
}

function selectComponent(compKey) {
  appState.selectedComponent = compKey;
  var keys = ['all', 'frontHead', 'tubesheet', 'shell', 'baffles', 'tubes', 'rearHead'];
  document.querySelectorAll('.comp-btn').forEach(function (b, idx) {
    b.classList.toggle('is-active', keys[idx] === compKey);
  });
  updateComponentSpecCard();
  update3DScene(lastComputed || computeEngineering(appState.inputs));
  if (window.notebookAppApi) window.notebookAppApi.hapticTick();
}

function updateComponentSpecCard() {
  var titleEl = document.getElementById('comp-spec-title');
  var bodyEl = document.getElementById('comp-spec-body');
  var hudSel = document.getElementById('hud-selected');
  if (!titleEl || !bodyEl) return;
  var inp = appState.inputs;
  var res = lastComputed || computeEngineering(inp);
  var info = {
    all: ['Complete Assembly', 'TEMA ' + res.temaCode + ' (' + inp.orientation + ') · Effective Area: ' + fmt(res.areaTotalEff, 1) + ' m² · Est. Dry Weight: ' + (isFinite(res.wtDryKg) ? Math.round(res.wtDryKg).toLocaleString() + ' kg' : 'TBD') + '.'],
    frontHead: ['Front Head Type ' + inp.frontHead, 'Distributes tube-side fluid into ' + inp.tubePasses + ' pass(es). Channel material: ' + fmtText(inp.meta.channelMat) + '. Nozzle ID: ' + (inp.nozzleT || 'TBD') + ' mm.'],
    tubesheet: ['Stationary Tubesheet', 'Drilled for ' + (inp.tubeCount || 'TBD') + ' tubes on ' + (inp.tubePitch || 'TBD') + ' mm ' + inp.tubePattern + ' pitch. Material: ' + fmtText(inp.meta.tsStatMat) + '.'],
    shell: ['Shell Type ' + inp.shellType, 'Shell ID: ' + (inp.shellId || 'TBD') + ' mm · Calc OD: ' + (isFinite(res.shellOdMm) ? res.shellOdMm.toFixed(0) + ' mm' : 'TBD') + ' · Nozzle ID: ' + (inp.nozzleS || 'TBD') + ' mm.'],
    baffles: ['Segmental Cross Baffles', 'Cut: ' + (inp.baffleCut || 'TBD') + '% · Spacing c/c: ' + (inp.baffleSpacing || 'TBD') + ' mm · Est. Count: ' + (res.nBaffles || 'TBD') + ' baffles directing shell cross-flow.'],
    tubes: ['Tube Bundle', (inp.tubeCount || 'TBD') + ' tubes × ' + inp.tubeOd + ' mm OD × ' + inp.tubeThk + ' mm wall × ' + inp.tubeLen + ' mm length. Material: ' + String(inp.tubeMat).split('|')[0] + '.'],
    rearHead: ['Rear Head Type ' + inp.rearHead, 'TEMA Rear Designation \'' + inp.rearHead + '\' (' + (inp.rearHead === 'U' ? 'U-Tube return bend' : ((inp.rearHead === 'S' || inp.rearHead === 'T') ? 'Floating head thermal expansion' : 'Fixed tubesheet construction')) + ').']
  };
  var picked = info[appState.selectedComponent] || info.all;
  titleEl.textContent = picked[0];
  bodyEl.textContent = picked[1];
  if (hudSel) hudSel.textContent = 'Selected: ' + picked[0];
}

/* ============================================================================
   AUTOMATED 58-LINE TEMA DATASHEET & EXPORTS
   ============================================================================ */
function setCell(id, text, isTbd) {
  var el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
  el.className = isTbd ? 'tema-tbd' : 'tema-val';
}

function renderTemaDatasheet(res) {
  var inp = appState.inputs;
  var seriesTxt = (inp.shellsConfig === '2-series') ? 'series' : (inp.shellsConfig === '2-parallel' ? 'parallel' : '1 unit (single)');
  setCell('ds-line-6', 'Size: ' + (inp.shellId || 'TBD') + ' mm   |   Type: ' + res.temaCode + ' (' + inp.orientation + ')   |   Connected in: ' + seriesTxt, !inp.shellId);
  setCell('ds-line-7', 'Surf/unit (eff.): ' + fmt(res.areaTotalEff, 1) + ' m²   |   Shells/unit: ' + res.totalShells + '   |   Surf/shell (eff.): ' + fmt(res.areaShellEff, 1) + ' m²', !isFinite(res.areaTotalEff));
  var badge = document.getElementById('tema-sheet-code-badge');
  if (badge) badge.textContent = 'ASME Code Sec VIII Div 1 · TEMA Class ' + inp.temaClass;

  setCell('ds-10-s', fmtText(inp.sName), !inp.sName);
  setCell('ds-10-t', fmtText(inp.tName), !inp.tName);
  setCell('ds-11-s', isFinite(numVal(inp.sFlow)) ? Number(inp.sFlow).toLocaleString() : 'TBD', !isFinite(numVal(inp.sFlow)));
  setCell('ds-11-t', isFinite(numVal(inp.tFlow)) ? Number(inp.tFlow).toLocaleString() : 'TBD', !isFinite(numVal(inp.tFlow)));
  setCell('ds-12-s', '0 / 0 (Single-phase liquid)', false);
  setCell('ds-12-t', '0 / 0 (Single-phase liquid)', false);
  setCell('ds-13-s', isFinite(numVal(inp.sFlow)) ? Number(inp.sFlow).toLocaleString() : 'TBD', !isFinite(numVal(inp.sFlow)));
  setCell('ds-13-t', isFinite(numVal(inp.tFlow)) ? Number(inp.tFlow).toLocaleString() : 'TBD', !isFinite(numVal(inp.tFlow)));
  setCell('ds-14-s', '0', false); setCell('ds-14-t', '0', false);

  var sTstr = (isFinite(numVal(inp.sTin)) && isFinite(numVal(inp.sTout))) ? inp.sTin + ' / ' + inp.sTout : 'TBD';
  var tTstr = (isFinite(numVal(inp.tTin)) && isFinite(numVal(inp.tTout))) ? inp.tTin + ' / ' + inp.tTout : 'TBD';
  setCell('ds-16-s', sTstr, sTstr === 'TBD'); setCell('ds-16-t', tTstr, tTstr === 'TBD');
  setCell('ds-17-s', 'Not Specified', true); setCell('ds-17-t', 'Not Specified', true);
  setCell('ds-18-s', isFinite(numVal(inp.sRho)) ? '— / ' + inp.sRho : 'TBD', !isFinite(numVal(inp.sRho)));
  setCell('ds-18-t', isFinite(numVal(inp.tRho)) ? '— / ' + inp.tRho : 'TBD', !isFinite(numVal(inp.tRho)));
  setCell('ds-19-s', isFinite(numVal(inp.sMu)) ? String(inp.sMu) : 'TBD', !isFinite(numVal(inp.sMu)));
  setCell('ds-19-t', isFinite(numVal(inp.tMu)) ? String(inp.tMu) : 'TBD', !isFinite(numVal(inp.tMu)));
  setCell('ds-20-s', 'Not Specified', true); setCell('ds-20-t', 'Not Specified', true);
  setCell('ds-21-s', 'Not Specified', true); setCell('ds-21-t', 'Not Specified', true);
  setCell('ds-22-s', isFinite(numVal(inp.sCp)) ? String(inp.sCp) : 'TBD', !isFinite(numVal(inp.sCp)));
  setCell('ds-22-t', isFinite(numVal(inp.tCp)) ? String(inp.tCp) : 'TBD', !isFinite(numVal(inp.tCp)));
  setCell('ds-23-s', isFinite(numVal(inp.sK)) ? String(inp.sK) : 'TBD', !isFinite(numVal(inp.sK)));
  setCell('ds-23-t', isFinite(numVal(inp.tK)) ? String(inp.tK) : 'TBD', !isFinite(numVal(inp.tK)));
  setCell('ds-24-s', 'Not Specified', true); setCell('ds-24-t', 'Not Specified', true);
  setCell('ds-25-s', isFinite(numVal(inp.sP)) ? String(inp.sP) : 'TBD', !isFinite(numVal(inp.sP)));
  setCell('ds-25-t', isFinite(numVal(inp.tP)) ? String(inp.tP) : 'TBD', !isFinite(numVal(inp.tP)));
  setCell('ds-26-s', isFinite(res.vS) ? res.vS.toFixed(2) + ' / ' + (res.vS * 1.25).toFixed(2) : 'TBD', !isFinite(res.vS));
  setCell('ds-26-t', isFinite(res.vT) ? res.vT.toFixed(2) + ' / ' + res.vT.toFixed(2) : 'TBD', !isFinite(res.vT));
  setCell('ds-27-s', (isFinite(numVal(inp.sDpAllow)) ? inp.sDpAllow : 'TBD') + ' / ' + fmt(res.dpS_kPa, 1), !isFinite(res.dpS_kPa));
  setCell('ds-27-t', (isFinite(numVal(inp.tDpAllow)) ? inp.tDpAllow : 'TBD') + ' / ' + fmt(res.dpT_kPa, 1), !isFinite(res.dpT_kPa));
  setCell('ds-28-s', isFinite(numVal(inp.sRf)) ? String(inp.sRf) : 'TBD', !isFinite(numVal(inp.sRf)));
  setCell('ds-28-t', isFinite(numVal(inp.tRf)) ? String(inp.tRf) : 'TBD', !isFinite(numVal(inp.tRf)));

  setCell('ds-29', 'Heat exchanged: ' + fmt(res.Q_mw, 3) + ' MW (' + (isFinite(res.Q_kcal) ? Math.round(res.Q_kcal).toLocaleString() : 'TBD') + ' kcal/h)   |   MTD (corrected): ' + fmt(res.mtd, 2) + ' °C (Ft = ' + fmt(res.ft, 3) + ')', !isFinite(res.Q_mw));
  setCell('ds-30', 'Transfer rate — Service: ' + fmt(res.Uservice, 1) + '   |   Dirty: ' + fmt(res.Udirty, 1) + '   |   Clean: ' + fmt(res.Uclean, 1) + ' kcal/(h-m²-C)', !isFinite(res.Udirty));

  var sTestP = isFinite(numVal(inp.sPdes)) ? (Number(inp.sPdes) * 1.3).toFixed(0) : 'TBD';
  var tTestP = isFinite(numVal(inp.tPdes)) ? (Number(inp.tPdes) * 1.3).toFixed(0) : 'TBD';
  setCell('ds-33-s', (isFinite(numVal(inp.sPdes)) ? inp.sPdes : 'TBD') + ' / Not Spec. / ' + sTestP, !isFinite(numVal(inp.sPdes)));
  setCell('ds-33-t', (isFinite(numVal(inp.tPdes)) ? inp.tPdes : 'TBD') + ' / Not Spec. / ' + tTestP, !isFinite(numVal(inp.tPdes)));

  var sTdes = isFinite(numVal(inp.sTin)) ? Math.ceil(Math.max(Number(inp.sTin), Number(inp.sTout || 0)) + 25) + ' / TBD' : 'TBD / TBD';
  var tTdes = isFinite(numVal(inp.tTout)) ? Math.ceil(Math.max(Number(inp.tTin || 0), Number(inp.tTout)) + 25) + ' / TBD' : 'TBD / TBD';
  setCell('ds-34-s', sTdes, sTdes.indexOf('TBD') === 0);
  setCell('ds-34-t', tTdes, tTdes.indexOf('TBD') === 0);
  setCell('ds-35-s', inp.shellType === 'F' ? '2' : '1', false);
  setCell('ds-35-t', String(inp.tubePasses || 'TBD'), !inp.tubePasses);
  setCell('ds-36-s', isFinite(numVal(inp.ca)) ? String(inp.ca) : 'TBD', !isFinite(numVal(inp.ca)));
  setCell('ds-36-t', isFinite(numVal(inp.ca)) ? String(inp.ca) : 'TBD', !isFinite(numVal(inp.ca)));
  setCell('ds-37-s', (inp.nozzleS || 'TBD') + ' / TBD', !inp.nozzleS);
  setCell('ds-37-t', (inp.nozzleT || 'TBD') + ' / TBD', !inp.nozzleT);
  setCell('ds-38-s', (inp.nozzleS || 'TBD') + ' / TBD', !inp.nozzleS);
  setCell('ds-38-t', (inp.nozzleT || 'TBD') + ' / TBD', !inp.nozzleT);
  setCell('ds-39-s', '—', false); setCell('ds-39-t', '—', false);

  var tMatName = String(inp.tubeMat || '').split('|')[0] || 'TBD';
  setCell('ds-40', 'Tube #: ' + (inp.tubeCount || 'TBD') + '   |   OD: ' + inp.tubeOd + ' mm   |   Tks Average: ' + inp.tubeThk + ' mm   |   Length: ' + inp.tubeLen + ' mm   |   Pitch: ' + inp.tubePitch + ' mm   |   Pattern: ' + inp.tubePattern, !inp.tubeCount);
  setCell('ds-41', 'Tube type: Plain (Bare)   |   Insert: None   |   Fin#: 0 #/m   |   Material: ' + tMatName, false);
  setCell('ds-42-s', (inp.shellId || 'TBD') + ' / ' + (isFinite(res.shellOdMm) ? res.shellOdMm.toFixed(0) : 'TBD') + ' mm', !inp.shellId);
  setCell('ds-42-c', (inp.rearHead === 'M' || inp.rearHead === 'L' || inp.rearHead === 'N') ? 'Integral w/ Tubesheet' : 'Removable Bonnet', false);
  setCell('ds-44-f', (inp.rearHead === 'S' || inp.rearHead === 'T' || inp.rearHead === 'P') ? tMatName : '— (N/A)', false);
  setCell('ds-45-fh', (inp.rearHead === 'S' || inp.rearHead === 'T') ? 'Split Ring / Bolted Cover' : '— (N/A)', false);
  setCell('ds-45-imp', res.impProt, false);
  setCell('ds-46', 'Baffle-cross: ' + tMatName + '   |   Type: Single Segmental   |   Cut (%d): ' + (inp.baffleCut || 'TBD') + '%   |   Hori Spacing c/c: ' + (inp.baffleSpacing || 'TBD') + ' mm', !inp.baffleSpacing);
  setCell('ds-47', 'Baffle-long: ' + (inp.shellType === 'F' ? 'Welded / Seal Strip' : 'None') + '   |   Seal Type: —   |   Inlet: ' + (inp.baffleSpacing || 'TBD') + ' mm', false);
  setCell('ds-48', 'Supports-tube: ' + (res.nBaffles || 'TBD') + '   |   Type: Segmental Baffle', !res.nBaffles);
  setCell('ds-49-b', 'Seal Strips per TEMA RCB-4.42', false);
  setCell('ds-50-e', (inp.rearHead === 'M' || inp.rearHead === 'L') ? 'Check Thermal Stress' : 'Not Required', false);
  setCell('ds-50-t', 'None', false);
  setCell('ds-51', 'RhoV2 — Inlet nozzle: ' + (isFinite(res.rhoV2_s) ? Math.round(res.rhoV2_s) : 'TBD') + '   |   Bundle entrance: TBD   |   Bundle exit: TBD kg/(m-s²)', !isFinite(res.rhoV2_s));
  setCell('ds-53', (inp.rearHead === 'S' || inp.rearHead === 'T') ? 'Spiral Wound SS316/Graphite' : '— (N/A)', false);
  setCell('ds-54-code', 'ASME Code Sec VIII Div 1 (Prelim. UG-27)', false);
  setCell('ds-54-tema', 'TEMA Class ' + inp.temaClass, false);
  setCell('ds-55', 'Weight/Shell (Empty): ' + (isFinite(res.wtDryKg) ? Math.round(res.wtDryKg).toLocaleString() : 'TBD') + ' kg   |   Filled with water: ' + (isFinite(res.wtWaterKg) ? Math.round(res.wtWaterKg).toLocaleString() : 'TBD') + ' kg   |   Bundle: ' + (isFinite(res.wtBundleKg) ? Math.round(res.wtBundleKg).toLocaleString() : 'TBD') + ' kg', !isFinite(res.wtDryKg));
  setCell('ds-58', 'Prepared by: Kaleem Ahmad (PhD)   |   Calculated Shell Min Wall (UG-27): ' + (isFinite(res.tShellMinMm) ? res.tShellMinMm.toFixed(2) + ' mm' : 'TBD'), false);

  var tsEl = document.getElementById('ds-sync-timestamp');
  if (tsEl) tsEl.textContent = 'Synchronized: ' + new Date().toLocaleTimeString() + ' · Overdesign: ' + fmt(res.overdesignPct, 1) + '%';
}

function buildCsv() {
  var table = document.getElementById('tema-datasheet-table');
  if (!table) return '';
  var lines = ['"Line","Field / Description","Shell Side / Value 1","Tube Side / Value 2","Additional Specs"'];
  table.querySelectorAll('tr').forEach(function (tr) {
    var cells = [];
    tr.querySelectorAll('td, th').forEach(function (td) {
      var inp = td.querySelector('input');
      var txt = inp ? inp.value : td.textContent;
      txt = String(txt || '').replace(/\s+/g, ' ').trim();
      cells.push('"' + txt.replace(/"/g, '""') + '"');
    });
    if (cells.length > 0) lines.push(cells.join(','));
  });
  lines.push('"","Prepared by: Kaleem Ahmad (PhD)","","",""');
  return '\uFEFF' + lines.join('\r\n');
}

function buildStandaloneHtml() {
  var root = document.getElementById('tema-sheet-root');
  if (!root) return '';
  var clone = root.cloneNode(true);
  clone.querySelectorAll('input').forEach(function (inp) {
    var span = document.createElement('span');
    span.textContent = inp.value || 'TBD';
    inp.parentNode.replaceChild(span, inp);
  });
  return '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HX Design Pack — TEMA Specification Sheet</title>' +
    '<style>body{font-family:Arial,sans-serif;margin:18px;color:#0f172a;}table{width:100%;border-collapse:collapse;font-size:11px;}td,th{border:1px solid #64748b;padding:4px 6px;}.tema-sec-band{background:#091e3a;color:#fff;font-weight:bold;}.tema-sub-band{background:#dce6f2;font-weight:bold;}.tema-line-no{background:#f4f7fb;text-align:center;width:28px;}.tema-footer-sign{margin-top:10px;display:flex;justify-content:space-between;font-size:12px;border-top:2px solid #091e3a;padding-top:6px;}</style></head><body>' +
    clone.innerHTML + '</body></html>';
}

function buildSummaryText() {
  var res = lastComputed || computeEngineering(appState.inputs);
  var unitName = (appState.inputs.meta && appState.inputs.meta.unitName) ? appState.inputs.meta.unitName : 'HX Pack Unit';
  var dDuty = convertDisplay(res.Q_mw, 'duty_mw');
  var dMtd = convertDisplay(res.mtd, 'dT');
  var dUd = convertDisplay(res.Udirty, 'u');
  var dUc = convertDisplay(res.Uclean, 'u');
  var dAeff = convertDisplay(res.areaTotalEff, 'area');
  var dAreq = convertDisplay(res.Areq, 'area');
  return [
    'HX Design Pack — Thermal-Hydraulic Summary',
    'Unit: ' + unitName + ' (TEMA ' + res.temaCode + ', Class ' + appState.inputs.temaClass + ')',
    'Duty: ' + (isFinite(res.Q_mw) ? dDuty.v + ' ' + dDuty.u : 'TBD'),
    'Corrected MTD: ' + (isFinite(res.mtd) ? dMtd.v + ' ' + dMtd.u + ' (Ft=' + res.ft.toFixed(3) + ')' : 'TBD'),
    'U_dirty / U_clean: ' + (isFinite(res.Udirty) ? dUd.v + ' / ' + dUc.v + ' ' + dUd.u : 'TBD'),
    'Eff. / Req. Area: ' + (isFinite(res.areaTotalEff) ? dAeff.v + ' / ' + dAreq.v + ' ' + dAeff.u : 'TBD'),
    'Prelim Shell Min Wall (UG-27): ' + (isFinite(res.tShellMinMm) ? res.tShellMinMm.toFixed(2) + ' mm' : 'TBD'),
    'Prepared by: Kaleem Ahmad (PhD)'
  ].join('\n');
}

function getSafeUnitFileBase() {
  return ((appState.inputs.meta && appState.inputs.meta.unitName) ? appState.inputs.meta.unitName : 'HX_Design_Pack').replace(/[^a-zA-Z0-9_-]+/g, '_').slice(0, 32);
}

function printDatasheet() { window.print(); }

function exportTemaCsv() {
  if (window.notebookAppApi) {
    window.notebookAppApi.triggerFileDownload({ content: buildCsv(), contentType: 'text/csv', encoding: 'UTF-8', filename: getSafeUnitFileBase() + '_TEMA_Datasheet.csv' });
  }
}

function exportTemaHtml() {
  if (window.notebookAppApi) {
    window.notebookAppApi.triggerFileDownload({ content: buildStandaloneHtml(), contentType: 'text/html', encoding: 'UTF-8', filename: getSafeUnitFileBase() + '_TEMA_Datasheet.html' });
  }
}

function shareTemaCsv() {
  if (window.notebookAppApi) {
    window.notebookAppApi.shareFile({ content: buildCsv(), contentType: 'text/csv', filename: getSafeUnitFileBase() + '_TEMA_Datasheet.csv' });
  }
}

function shareSummaryText() {
  if (window.notebookAppApi) {
    window.notebookAppApi.shareText('HX Design Pack Summary', buildSummaryText());
  }
}

function exportProjectJson() {
  if (window.notebookAppApi) {
    window.notebookAppApi.triggerFileDownload({
      content: JSON.stringify(appState, null, 2),
      contentType: 'application/json',
      encoding: 'UTF-8',
      filename: getSafeUnitFileBase() + '.hxpack.json'
    });
  }
}

function triggerProjectUpload() {
  var inp = document.getElementById('inp-project-upload');
  if (inp) { inp.value = ''; inp.click(); }
}

function importProjectJson(rawJson) {
  try {
    var parsed = JSON.parse(rawJson);
    if (!parsed || typeof parsed !== 'object' || !parsed.inputs) {
      notifyToast('Invalid HX Design Pack JSON file.', 'error');
      return false;
    }
    appState = parsed;
    syncControlsFromState();
    writeInputsToDom();
    recalculateAndRender();
    switchTab(appState.activeTab || 'calculator');
    notifyToast('Project loaded!', 'success');
    return true;
  } catch (e) {
    notifyToast('Failed to parse project JSON.', 'error');
    return false;
  }
}

/* ============================================================================
   NAVIGATION, PRESETS, THEME & PERSISTENCE
   ============================================================================ */
function switchTab(tabKey) {
  var valid = ['calculator', 'results', 'visualization', 'datasheet', 'standards', 'all'];
  if (valid.indexOf(tabKey) === -1) tabKey = 'calculator';
  appState.activeTab = tabKey;

  var secOverview = document.getElementById('section-overview');
  var secCalc = document.getElementById('section-calculator');
  var wbGrid = secCalc ? secCalc.querySelector('.workbench-grid') : null;
  var secInputs = document.getElementById('calc-inputs-pane');
  var secResults = document.getElementById('section-results');
  var secViz = document.getElementById('section-visualization');
  var secDs = document.getElementById('section-datasheet');
  var secStd = document.getElementById('section-standards');
  if (wbGrid) wbGrid.classList.toggle('results-only', tabKey === 'results');

  if (tabKey === 'all') {
    [secOverview, secCalc, secInputs, secResults, secViz, secDs, secStd].forEach(function (s) { if (s) s.classList.remove('is-hidden', 'is-hidden-mobile'); });
  } else if (tabKey === 'calculator') {
    if (secOverview) secOverview.classList.remove('is-hidden');
    if (secCalc) secCalc.classList.remove('is-hidden');
    if (secInputs) secInputs.classList.remove('is-hidden');
    if (secResults) secResults.classList.remove('is-hidden-mobile');
    if (secViz) secViz.classList.add('is-hidden');
    if (secDs) secDs.classList.add('is-hidden');
    if (secStd) secStd.classList.add('is-hidden');
  } else if (tabKey === 'results') {
    if (secOverview) secOverview.classList.remove('is-hidden');
    if (secCalc) secCalc.classList.remove('is-hidden');
    if (secInputs) secInputs.classList.add('is-hidden');
    if (secResults) secResults.classList.remove('is-hidden-mobile');
    if (secViz) secViz.classList.add('is-hidden');
    if (secDs) secDs.classList.add('is-hidden');
    if (secStd) secStd.classList.add('is-hidden');
  } else {
    if (secOverview) secOverview.classList.add('is-hidden');
    if (secCalc) secCalc.classList.add('is-hidden');
    if (secViz) secViz.classList.toggle('is-hidden', tabKey !== 'visualization');
    if (secDs) secDs.classList.toggle('is-hidden', tabKey !== 'datasheet');
    if (secStd) secStd.classList.toggle('is-hidden', tabKey !== 'standards');
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
  setTimeout(function () {
    if (tabKey === 'all' || tabKey === 'calculator' || tabKey === 'results') {
      if (chartResistance) { chartResistance.resize(); chartResistance.update('none'); }
      if (chartProfile) { chartProfile.resize(); chartProfile.update('none'); }
    }
    if (tabKey === 'all' || tabKey === 'visualization') {
      resize3D();
    }
  }, 45);

  if (window.notebookAppApi && typeof window.notebookAppApi.notifyMetaUpdated === 'function' && lastComputed) {
    window.notebookAppApi.notifyMetaUpdated({
      temaCode: lastComputed.temaCode,
      temaClass: appState.inputs.temaClass,
      unitShort: appState.unitSystem === 'us' ? 'US' : (appState.unitSystem === 'si' ? 'SI' : 'METRIC'),
      unitName: (appState.inputs.meta && appState.inputs.meta.unitName) ? appState.inputs.meta.unitName : 'HX Pack',
      status: lastComputed.errors.length > 0 ? 'ERROR' : (lastComputed.warnings.length > 0 || lastComputed.missing.length > 0 ? 'WARN' : 'OK'),
      tab: appState.activeTab
    });
  }
  persistState();
}

function loadPreset(presetKey) {
  if (!PRESETS[presetKey]) return;
  appState.currentPreset = presetKey;
  appState.inputs = JSON.parse(JSON.stringify(PRESETS[presetKey]));
  var ps = document.getElementById('preset-select');
  if (ps) ps.value = presetKey;
  writeInputsToDom();
  recalculateAndRender();
  persistState();
  var labels = {
    water_cooler: 'Water–Water Cooler (AES)',
    hydrocarbon_cond: 'Light Hydrocarbon Cooler (BEM)',
    crude_preheat: 'Crude Oil Preheater (AEU)',
    blank: 'Blank / TBD Audit Mode'
  };
  notifyToast('Loaded: ' + (labels[presetKey] || presetKey), 'success');
}

function handleReset(btn) {
  if (btn && btn.dataset.armed !== 'true') {
    btn.dataset.armed = 'true';
    btn.textContent = 'Confirm Reset';
    setTimeout(function () {
      if (btn && btn.dataset.armed === 'true') {
        btn.dataset.armed = 'false';
        btn.textContent = 'Reset Defaults';
      }
    }, 3500);
    return;
  }
  if (btn) { btn.dataset.armed = 'false'; btn.textContent = 'Reset Defaults'; }
  loadPreset('water_cooler');
}

function setTheme(mode) {
  document.documentElement.setAttribute('data-theme', mode === 'dark' ? 'dark' : 'light');
  if (lastComputed) renderCharts(lastComputed);
}

function syncControlsFromState() {
  var ps = document.getElementById('preset-select');
  if (ps && appState.currentPreset) ps.value = appState.currentPreset;
  var us = document.getElementById('unit-system');
  if (us && appState.unitSystem) us.value = appState.unitSystem;
  var sl = document.getElementById('slider-explode');
  if (sl) sl.value = appState.explodeFactor || 0;
  var ne = document.getElementById('input-explode');
  if (ne) ne.value = appState.explodeFactor || 0;
  var bc = document.getElementById('btn-cutaway');
  if (bc) bc.textContent = 'Shell Cutaway: ' + (appState.cutaway ? 'ON' : 'OFF');
  var bs = document.getElementById('btn-spin');
  if (bs) bs.textContent = 'Auto-Orbit: ' + (appState.autoSpin ? 'ON' : 'OFF');
}

function persistState() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(function () {
    if (window.notebookAppApi && typeof window.notebookAppApi.setAppState === 'function') {
      window.notebookAppApi.setAppState(appState).catch(function () {});
    }
  }, 260);
}

window.hxApp = {
  switchTab: switchTab,
  cycleUnitSystem: cycleUnitSystem,
  loadPreset: loadPreset,
  resetInputsDirect: function () { loadPreset('water_cooler'); },
  setTheme: setTheme,
  exportCsv: exportTemaCsv,
  exportHtml: exportTemaHtml,
  exportProjectJson: exportProjectJson,
  importProjectJson: importProjectJson,
  shareCsv: shareTemaCsv,
  shareSummaryText: shareSummaryText,
  getProjectSnapshot: function () { return JSON.stringify(appState); },
  loadProjectSnapshot: importProjectJson,
  setPrintMode: function (on) { document.body.classList.toggle('is-printing', !!on); },
  setLifecyclePaused: function (paused) {
    lifecyclePaused = !!paused;
    if (!lifecyclePaused && is3DVisible()) { resize3D(); requestRender3D(); }
  },
  onResize: function () {
    if (chartResistance) { chartResistance.resize(); chartResistance.update('none'); }
    if (chartProfile) { chartProfile.resize(); chartProfile.update('none'); }
    resize3D();
  }
};

async function initApp() {
  if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
    try { lucide.createIcons(); } catch (e) {}
  }

  var uploadEl = document.getElementById('inp-project-upload');
  if (uploadEl) {
    uploadEl.addEventListener('change', function (ev) {
      var file = ev.target && ev.target.files ? ev.target.files[0] : null;
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () { importProjectJson(String(reader.result || '')); };
      reader.onerror = function () { notifyToast('Could not read file.', 'error'); };
      reader.readAsText(file);
    });
  }

  init3DScene();

  if (window.notebookAppApi && typeof window.notebookAppApi.getAppState === 'function') {
    try {
      var saved = await window.notebookAppApi.getAppState();
      if (saved && saved.inputs) appState = saved;
    } catch (e) {}
  }

  syncControlsFromState();
  writeInputsToDom();
  recalculateAndRender();
  var initHash = (window.location.hash || '').replace('#', '').trim();
  var validInitTabs = ['calculator', 'results', 'visualization', 'datasheet', 'standards', 'all'];
  switchTab(validInitTabs.indexOf(initHash) !== -1 ? initHash : (appState.activeTab || 'calculator'));

  if (window.notebookAppApi && typeof window.notebookAppApi.notifyAppReady === 'function') {
    window.notebookAppApi.notifyAppReady();
  }
}

document.addEventListener('DOMContentLoaded', initApp);
