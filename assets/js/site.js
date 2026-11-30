/* Sampada Health Care — shared site script (homepage + service pages) */
(function () {
  "use strict";

  var WHATSAPP = "917338465377";
  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function store(key, value) {
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, value);
    } catch (e) { return null; }
  }

  /* ------------------------------------------------------------------
     Kannada translations.
     English text lives in the HTML itself; only Kannada is listed here.
     Please have a native Kannada speaker (ideally clinical staff)
     review these before going live.
     ------------------------------------------------------------------ */
  var KN = {
    "skip": "ವಿಷಯಕ್ಕೆ ನೇರವಾಗಿ ಹೋಗಿ",
    "nav.home": "ಮುಖಪುಟ",
    "nav.services": "ಸೇವೆಗಳು",
    "nav.facility": "ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ",
    "nav.why": "ಸಂಪದ ಏಕೆ",
    "nav.contact": "ಸಂಪರ್ಕಿಸಿ",
    "call": "ಕರೆ ಮಾಡಿ",
    "callShort": "ಕರೆ",
    "menu": "ಮೆನು",
    "whatsapp": "ವಾಟ್ಸಾಪ್ ಮಾಡಿ",

    "svc.palliative": "ಉಪಶಾಮಕ ಆರೈಕೆ",
    "svc.bedridden": "ಹಾಸಿಗೆ ಹಿಡಿದವರು ಮತ್ತು ವೃದ್ಧರ ಆರೈಕೆ",
    "svc.recovery": "ಆಸ್ಪತ್ರೆಯ ನಂತರದ ಚೇತರಿಕೆ",
    "svc.stroke": "ಪಾರ್ಶ್ವವಾಯು ಮತ್ತು ಪಾರ್ಕಿನ್ಸನ್ಸ್ ಪುನರ್ವಸತಿ",
    "svc.trach": "ಟ್ರೇಕಿಯೊಸ್ಟೊಮಿ ಮತ್ತು ದೀರ್ಘಾವಧಿ ಶುಶ್ರೂಷೆ",
    "svc.home": "ಮನೆಯಲ್ಲೇ ಶುಶ್ರೂಷೆ",
    "svc.physio": "ಫಿಸಿಯೋಥೆರಪಿ",
    "svc.nri": "ವಿದೇಶದಲ್ಲಿರುವವರ ಪೋಷಕರ ಆರೈಕೆ / NRI",

    "hero.eyebrow": "ಸಂಪದ ಹೆಲ್ತ್ ಕೇರ್ · ಶ್ರೀರಾಂಪುರ, ಮೈಸೂರು",
    "hero.title": "ಮೈಸೂರಿನಲ್ಲಿ ಉಪಶಾಮಕ, ವೃದ್ಧರ ಮತ್ತು ಹಾಸಿಗೆ ಹಿಡಿದ ರೋಗಿಗಳ ಆರೈಕೆ.",
    "hero.lead": "ವೈದ್ಯರು ಮತ್ತು ದಾದಿಯರು, ಜೊತೆಗೆ ಫಿಸಿಯೋಥೆರಪಿ ಮತ್ತು ಪ್ರಯೋಗಾಲಯ ಸೇವೆಗಳು. ದಿನದ 24 ಗಂಟೆಯೂ ತೆರೆದಿರುತ್ತದೆ.",
    "hero.body": "ಆಸ್ಪತ್ರೆ ವಾಸ, ಪಾರ್ಶ್ವವಾಯು ಅಥವಾ ಗಂಭೀರ ಕಾಯಿಲೆಯ ನಂತರ ಪೋಷಕರು ಅಥವಾ ಪ್ರೀತಿಪಾತ್ರರನ್ನು ನೋಡಿಕೊಳ್ಳುತ್ತಿರುವ ಕುಟುಂಬಗಳಿಗಾಗಿ — ನಮ್ಮ ಶ್ರೀರಾಂಪುರ ಕೇಂದ್ರದಲ್ಲಿ ಅಥವಾ ಮನೆಯಲ್ಲೇ ಶುಶ್ರೂಷಾ ನೆರವಿನೊಂದಿಗೆ.",
    "hero.caption": "ಸಂಪದ ಹೆಲ್ತ್ ಕೇರ್, GVSu ಆರ್ಕೇಡ್, ಶ್ರೀರಾಂಪುರ",
    "cta.talk": "ನಮ್ಮ ಆರೈಕೆ ತಂಡದೊಂದಿಗೆ ಮಾತನಾಡಿ",
    "cta.visit": "ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ಯೋಜಿಸಿ",
    "cta.planVisit": "ಭೇಟಿ ಯೋಜಿಸಿ",
    "cta.directions": "ದಾರಿ ತಿಳಿಯಿರಿ",
    "meta.address": "ರಿಂಗ್ ರಸ್ತೆ, ಶ್ರೀರಾಂಪುರ, ಮೈಸೂರು",
    "meta.hours": "ಎಲ್ಲಾ ದಿನಗಳು, 24 ಗಂಟೆ ತೆರೆದಿರುತ್ತದೆ",
    "re1.t": "24/7 ವೈದ್ಯರು ಮತ್ತು ದಾದಿಯರು",
    "re1.d": "ಹಗಲು ರಾತ್ರಿ ಕೇಂದ್ರದಲ್ಲೇ ವೈದ್ಯಕೀಯ ಮತ್ತು ಶುಶ್ರೂಷಾ ಸಿಬ್ಬಂದಿ.",
    "re2.t": "ಪ್ರತ್ಯೇಕ ಆರೈಕೆ ಸಮಾಲೋಚನೆ",
    "re2.d": "ಯೋಜನೆ ಸೂಚಿಸುವ ಮೊದಲು ನಿಮ್ಮ ಕುಟುಂಬದ ಸದಸ್ಯರ ಸ್ಥಿತಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತೇವೆ.",
    "re3.t": "ನಿರ್ಧರಿಸುವ ಮೊದಲು ಭೇಟಿ ನೀಡಿ",
    "re3.d": "ಕೋಣೆಗಳು, ನರ್ಸಿಂಗ್ ಸ್ಟೇಷನ್ ಮತ್ತು ಥೆರಪಿ ಪ್ರದೇಶವನ್ನು ಖುದ್ದಾಗಿ ನೋಡಿ.",

    "svc.eyebrow": "ಆರೈಕೆ ಸೇವೆಗಳು",
    "svc.title": "ಸಂಪದ, ಮೈಸೂರಿನ ಆರೈಕೆ ಸೇವೆಗಳು",
    "svc.intro": "ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಗೆ ಹತ್ತಿರವಾದದ್ದನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಖಚಿತವಿಲ್ಲದಿದ್ದರೆ ನಮಗೆ ಕರೆ ಮಾಡಿ — ಏನಾಗುತ್ತಿದೆ ಎಂದು ವಿವರಿಸಲು ವೈದ್ಯಕೀಯ ಪದಗಳ ಅಗತ್ಯವಿಲ್ಲ.",
    "svc.palliative.d": "ಕ್ಯಾನ್ಸರ್ ಸೇರಿದಂತೆ ಗಂಭೀರ ಕಾಯಿಲೆಗಳಲ್ಲಿ ನೋವು ಮತ್ತು ಲಕ್ಷಣಗಳ ನಿವಾರಣೆ, ಸಾಂತ್ವನ ಮತ್ತು ಕುಟುಂಬಕ್ಕೆ ಬೆಂಬಲ.",
    "svc.bedridden.d": "ಆಹಾರ, ಸ್ವಚ್ಛತೆ, ಮಗ್ಗುಲು ಬದಲಿಸುವುದು ಮತ್ತು ಚಲನೆಗೆ ಸಹಾಯ ಬೇಕಾದ ರೋಗಿಗಳಿಗೆ ದಿನವಿಡೀ ಶುಶ್ರೂಷೆ.",
    "svc.recovery.d": "ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಥವಾ ಡಿಸ್ಚಾರ್ಜ್ ನಂತರ, ಮನೆಗೆ ಹೋಗುವುದು ಸುರಕ್ಷಿತವಾಗುವವರೆಗೆ ವೈದ್ಯಕೀಯ ಮತ್ತು ಶುಶ್ರೂಷಾ ಆರೈಕೆ.",
    "svc.stroke.d": "ಚಲನೆ, ಸಮತೋಲನ ಮತ್ತು ಸ್ವಾವಲಂಬನೆಯನ್ನು ಮರಳಿ ಪಡೆಯಲು ಫಿಸಿಯೋಥೆರಪಿ ಮತ್ತು ದೈನಂದಿನ ಬೆಂಬಲ.",
    "svc.trach.d": "ಟ್ರೇಕಿಯೊಸ್ಟೊಮಿ ಆರೈಕೆ, ಟ್ಯೂಬ್ ಮೂಲಕ ಆಹಾರ, ಕ್ಯಾತಿಟರ್ ಆರೈಕೆ ಮತ್ತು ಆಮ್ಲಜನಕ ಬೆಂಬಲಕ್ಕೆ ನುರಿತ ಶುಶ್ರೂಷೆ.",
    "svc.home.d": "ಮೈಸೂರಿನಲ್ಲಿ ಮನೆಯಲ್ಲೇ ಆರೈಕೆ ಪಡೆಯುತ್ತಿರುವ ರೋಗಿಗಳಿಗೆ ತರಬೇತಿ ಪಡೆದ ದಾದಿಯರು ಮತ್ತು ವೈದ್ಯರ ಭೇಟಿ.",
    "svc.physio.d": "ಚೇತರಿಕೆ, ಚಲನೆ, ಶಕ್ತಿ ಮತ್ತು ನೋವಿಗಾಗಿ ಮೌಲ್ಯಮಾಪನ ಆಧಾರಿತ ಫಿಸಿಯೋಥೆರಪಿ.",
    "svc.nri.d": "ಮೈಸೂರಿನಿಂದ ದೂರದಲ್ಲಿರುವ ಕುಟುಂಬಗಳಿಗೆ ವಿಶ್ವಾಸಾರ್ಹ ಆರೈಕೆ ಮತ್ತು ನಿಯಮಿತ ಮಾಹಿತಿ.",
    "view": "ಸೇವೆ ನೋಡಿ",
    "band.t": "ಎಲ್ಲಾ ಸೇವೆಗಳಿಗೆ ಬೆಂಬಲ:",
    "band.pharmacy": "ಕೇಂದ್ರದಲ್ಲೇ ಔಷಧಾಲಯ",
    "band.lab": "ರೋಗನಿರ್ಣಯ ಮತ್ತು ಪ್ರಯೋಗಾಲಯ ಸೇವೆಗಳು",
    "band.visits": "ಮನೆಗೆ ವೈದ್ಯರ ಭೇಟಿ",

    "why.eyebrow": "ಸಂಪದ ಏಕೆ",
    "why.title": "ಕುಟುಂಬಗಳು ಸಂಪದವನ್ನು ಏಕೆ ಆಯ್ಕೆ ಮಾಡುತ್ತವೆ",
    "why.intro": "ನಮ್ಮಿಂದ ನೀವು ಏನನ್ನು ನಿರೀಕ್ಷಿಸಬಹುದು — ಮತ್ತು ಭೇಟಿ ನೀಡಿದಾಗ ನೀವೇ ಏನನ್ನು ಪರಿಶೀಲಿಸಬಹುದು.",
    "w1.t": "24/7 ವೈದ್ಯರು ಮತ್ತು ದಾದಿಯರ ಲಭ್ಯತೆ",
    "w1.d": "ಎಲ್ಲಾ ಸಮಯದಲ್ಲೂ ಕೇಂದ್ರದಲ್ಲಿ ವೈದ್ಯರು ಮತ್ತು ಶುಶ್ರೂಷಾ ತಂಡ ಇರುತ್ತಾರೆ.",
    "w1.c": "ಭೇಟಿಯ ವೇಳೆ: ಕರ್ತವ್ಯದಲ್ಲಿರುವ ವೈದ್ಯರು ಮತ್ತು ದಾದಿಯನ್ನು ಭೇಟಿಯಾಗಲು ಕೇಳಿ.",
    "w2.t": "ಪ್ರತಿ ರೋಗಿಗೂ ಪ್ರತ್ಯೇಕ ಗಮನ",
    "w2.d": "ಪ್ರತಿ ರೋಗಿಯ ಸ್ಥಿತಿ, ದಿನಚರಿ ಮತ್ತು ಕುಟುಂಬದ ಆಶಯಗಳಿಗೆ ತಕ್ಕಂತೆ ಆರೈಕೆ ಯೋಜಿಸಲಾಗುತ್ತದೆ.",
    "w2.c": "ಭೇಟಿಯ ವೇಳೆ: ಆರೈಕೆ ಯೋಜನೆ ಹೇಗೆ ರೂಪಿಸಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ ಎಂದು ಕೇಳಿ.",
    "w3.t": "ಫಿಸಿಯೋಥೆರಪಿ ಮತ್ತು ಪುನರ್ವಸತಿ",
    "w3.d": "ಚೇತರಿಕೆ, ಚಲನೆ ಮತ್ತು ಆರಾಮಕ್ಕಾಗಿ ಫಿಸಿಯೋಥೆರಪಿ ದೈನಂದಿನ ಆರೈಕೆಯ ಭಾಗ.",
    "w3.c": "ಭೇಟಿಯ ವೇಳೆ: ಥೆರಪಿ ಎಲ್ಲಿ ನಡೆಯುತ್ತದೆ ಎಂದು ನೋಡಿ.",
    "w4.t": "ಕೇಂದ್ರದಲ್ಲೇ ಪ್ರಯೋಗಾಲಯ ಸೇವೆಗಳು",
    "w4.d": "ಔಷಧಗಳು ಮತ್ತು ಸಾಮಾನ್ಯ ಪರೀಕ್ಷೆಗಳು ಕೇಂದ್ರದೊಳಗೇ — ಹೊರಗೆ ಓಡಾಟ ಕಡಿಮೆ.",
    "w4.c": "ಭೇಟಿಯ ವೇಳೆ: ಯಾವ ಪರೀಕ್ಷೆಗಳು ಇಲ್ಲೇ ನಡೆಯುತ್ತವೆ ಎಂದು ಕೇಳಿ.",
    "w5.t": "ಮನೆಯಲ್ಲೇ ಶುಶ್ರೂಷೆ ಮತ್ತು ವೈದ್ಯರ ಭೇಟಿ",
    "w5.d": "ಮನೆಯಲ್ಲಿರುವ ರೋಗಿಗಳಿಗೆ ಶುಶ್ರೂಷಾ ನೆರವು ಮತ್ತು ವೈದ್ಯರ ಭೇಟಿಯ ಬಗ್ಗೆ ಚರ್ಚಿಸಬಹುದು.",
    "w5.c": "ನಮ್ಮನ್ನು ಕೇಳಿ: ಮೈಸೂರಿನ ಯಾವ ಪ್ರದೇಶಗಳಿಗೆ ಸೇವೆ ಲಭ್ಯ.",
    "w6.t": "ಕುಟುಂಬಗಳಿಗೆ ನಿಯಮಿತ ಮಾಹಿತಿ",
    "w6.d": "ನಿಮ್ಮ ಪ್ರೀತಿಪಾತ್ರರ ಸ್ಥಿತಿ ಮತ್ತು ಆರೈಕೆಯ ಬಗ್ಗೆ ಕುಟುಂಬಕ್ಕೆ ತಿಳಿಸುತ್ತಿರುತ್ತೇವೆ.",
    "w6.c": "ನಮ್ಮನ್ನು ಕೇಳಿ: ಮಾಹಿತಿಯನ್ನು ಹೇಗೆ ಮತ್ತು ಎಷ್ಟು ಬಾರಿ ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ.",

    "fac.eyebrow": "ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ",
    "fac.title": "ನಿರ್ಧರಿಸುವ ಮೊದಲು ಭೇಟಿ ನೀಡಿ",
    "fac.intro": "ಪೋಷಕರ ಆರೈಕೆಯನ್ನು ಯಾರಿಗಾದರೂ ವಹಿಸುವ ಮೊದಲು ಆ ಸ್ಥಳವನ್ನು ನೋಡಬೇಕು. ಸ್ವಾಗತ ವಿಭಾಗ, ಲಿಫ್ಟ್ ಮತ್ತು ಆರೈಕೆ ಪ್ರದೇಶಗಳನ್ನು ನೋಡಿ, ನಮ್ಮ ತಂಡವನ್ನು ಏನು ಬೇಕಾದರೂ ಕೇಳಿ.",
    "g.reception": "ಸ್ವಾಗತ ಮತ್ತು ಒಪಿಡಿ",
    "g.lift": "ಲಿಫ್ಟ್ ಸೌಲಭ್ಯ",
    "g.liftIn": "ಲಿಫ್ಟ್ ಒಳಭಾಗ",
    "g.stairs": "ಕೈಹಿಡಿಯಿರುವ ಮೆಟ್ಟಿಲು",
    "g.entrance": "ಪ್ರವೇಶ ಮತ್ತು ಸಂದರ್ಶಕರ ಪ್ರದೇಶ",
    "fac.see": "ಭೇಟಿಯ ವೇಳೆ ನೀವು ನೋಡಬಹುದು",
    "see1": "ರೋಗಿಗಳ ಕೋಣೆಗಳು ಮತ್ತು ಶೌಚಾಲಯಗಳು",
    "see2": "ನರ್ಸಿಂಗ್ ಸ್ಟೇಷನ್",
    "see3": "ಫಿಸಿಯೋಥೆರಪಿ ನಡೆಯುವ ಸ್ಥಳ",
    "see4": "ಔಷಧಾಲಯ ಮತ್ತು ಪ್ರಯೋಗಾಲಯ",
    "see5": "ಕುಟುಂಬಗಳು ಹೇಗೆ ಜೊತೆಗಿರಬಹುದು",
    "see6": "ಲಿಫ್ಟ್ ಮತ್ತು ಮೆಟ್ಟಿಲು ಸೌಲಭ್ಯ",

    "rev.eyebrow": "ಗೂಗಲ್ ವಿಮರ್ಶೆಗಳು",
    "rev.title": "ಸಂಪದದ ಬಗ್ಗೆ ಕುಟುಂಬಗಳು ಏನು ಹೇಳುತ್ತವೆ",
    "rev.intro": "ಕುಟುಂಬಗಳು ಗೂಗಲ್‌ನಲ್ಲಿ ಹಂಚಿಕೊಂಡಿರುವುದು, ಬರೆದಂತೆಯೇ.",
    "rev.empty": "ನಮ್ಮ ಗೂಗಲ್ ಬಿಸಿನೆಸ್ ಪ್ರೊಫೈಲ್‌ನಲ್ಲಿ ಕುಟುಂಬಗಳ ವಿಮರ್ಶೆಗಳನ್ನು ಓದಿ, ಅಥವಾ ನಿಮ್ಮ ಅನುಭವ ಹಂಚಿಕೊಳ್ಳಿ.",
    "rev.cta": "ಗೂಗಲ್‌ನಲ್ಲಿ ವಿಮರ್ಶೆಗಳನ್ನು ಓದಿ",
    "rev.source": "ಗೂಗಲ್ ವಿಮರ್ಶೆ",
    "rev.all": "ಎಲ್ಲಾ ವಿಮರ್ಶೆಗಳನ್ನು ಗೂಗಲ್‌ನಲ್ಲಿ ನೋಡಿ",

    "con.eyebrow": "ದಾಖಲಾತಿ ಮತ್ತು ವಿಚಾರಣೆ",
    "con.title": "ನಮ್ಮ ಆರೈಕೆ ತಂಡದೊಂದಿಗೆ ಮಾತನಾಡಿ",
    "con.intro": "ಏನಾಗುತ್ತಿದೆ ಎಂದು ತಿಳಿಸಿ. ನಿಮ್ಮ ಕುಟುಂಬದ ಸದಸ್ಯರ ಅಗತ್ಯಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಂಡು ಆಯ್ಕೆಗಳನ್ನು ವಿವರಿಸಲು ನಮ್ಮ ತಂಡದವರು ನಿಮಗೆ ಮರಳಿ ಕರೆ ಮಾಡುತ್ತಾರೆ.",
    "con.phone": "ದೂರವಾಣಿ, 24 ಗಂಟೆ",
    "con.location": "ವಿಳಾಸ",
    "em.t": "ವೈದ್ಯಕೀಯ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯೇ?",
    "em.d": "108 ಅಥವಾ 112ಕ್ಕೆ ಕರೆ ಮಾಡಿ, ಅಥವಾ ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಯ ತುರ್ತು ವಿಭಾಗಕ್ಕೆ ಹೋಗಿ. ಈ ಫಾರ್ಮ್ ತುರ್ತು ಸಂದರ್ಭಗಳಿಗಲ್ಲ.",
    "form.title": "ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
    "form.intro": "ಕೆಲವು ವಿವರಗಳು ಸರಿಯಾದ ಮಾಹಿತಿಯೊಂದಿಗೆ ನಿಮಗೆ ಕರೆ ಮಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ.",
    "form.name": "ನಿಮ್ಮ ಹೆಸರು",
    "form.phone": "ದೂರವಾಣಿ ಸಂಖ್ಯೆ",
    "form.phoneHint": "ಭಾರತೀಯ ಅಥವಾ ಅಂತರರಾಷ್ಟ್ರೀಯ ಸಂಖ್ಯೆ",
    "form.for": "ಯಾರಿಗೆ ಆರೈಕೆ ಬೇಕು?",
    "form.care": "ಆರೈಕೆಯ ವಿಧ",
    "form.where": "ಆರೈಕೆ ಎಲ್ಲಿ ಬೇಕು?",
    "form.note": "ನಾವು ತಿಳಿದುಕೊಳ್ಳಬೇಕಾದದ್ದು ಏನಾದರೂ ಇದೆಯೇ?",
    "form.optional": "(ಐಚ್ಛಿಕ)",
    "form.noteHint": "ಚಿಕ್ಕ ವಿವರಣೆ ಸಾಕು. ದಯವಿಟ್ಟು ವೈದ್ಯಕೀಯ ವರದಿಗಳು ಅಥವಾ ದಾಖಲೆಗಳನ್ನು ಇಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
    "form.consent": "ಈ ವಿಚಾರಣೆಯ ಬಗ್ಗೆ ಸಂಪದ ಹೆಲ್ತ್ ಕೇರ್ ನನ್ನನ್ನು ಸಂಪರ್ಕಿಸಲು ಒಪ್ಪುತ್ತೇನೆ. ನೋಡಿ:",
    "form.privacy": "ಗೌಪ್ಯತಾ ನೀತಿ",
    "form.submit": "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
    "form.how": "ನಿಮ್ಮ ಸಂದೇಶ ಸಿದ್ಧವಾಗಿರುವ ವಾಟ್ಸಾಪ್ ತೆರೆಯುತ್ತದೆ. ಮಾತನಾಡಲು ಬಯಸುವಿರಾ? 99029\u00a069702ಕ್ಕೆ ಕರೆ ಮಾಡಿ.",
    "opt.parent": "ನನ್ನ ತಂದೆ/ತಾಯಿ",
    "opt.spouse": "ನನ್ನ ಪತಿ/ಪತ್ನಿ",
    "opt.relative": "ಇತರ ಸಂಬಂಧಿ",
    "opt.self": "ನನಗೇ",
    "opt.other": "ಬೇರೆಯವರು",
    "opt.unsure": "ಇನ್ನೂ ಖಚಿತವಿಲ್ಲ",
    "opt.visit": "ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ಯೋಜಿಸಿ",
    "opt.centre": "ಸಂಪದ ಕೇಂದ್ರದಲ್ಲಿ",
    "opt.home": "ಮೈಸೂರಿನಲ್ಲಿ ಮನೆಯಲ್ಲೇ",
    "err.name": "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು ನಮೂದಿಸಿ.",
    "err.phone": "ದಯವಿಟ್ಟು ಸರಿಯಾದ ದೂರವಾಣಿ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",
    "err.consent": "ಮುಂದುವರಿಯಲು ದಯವಿಟ್ಟು ಒಪ್ಪಿಗೆ ನೀಡಿ.",
    "ok.sent": "ವಾಟ್ಸಾಪ್ ತೆರೆಯಲಾಗಿದೆ. ನಿಮ್ಮ ವಿನಂತಿ ನಮಗೆ ತಲುಪಲು 'ಕಳುಹಿಸಿ' ಒತ್ತಿರಿ. ವಾಟ್ಸಾಪ್ ತೆರೆಯದಿದ್ದರೆ 99029 69702ಕ್ಕೆ ಕರೆ ಮಾಡಿ.",

    "f.more": "ಇನ್ನಷ್ಟು ಆರೈಕೆ",
    "f.areas": "ನಾವು ಸೇವೆ ನೀಡುವ ಪ್ರದೇಶಗಳು",
    "f.areasList": "ಶ್ರೀರಾಂಪುರ, ಕುವೆಂಪುನಗರ, ವಿಜಯನಗರ, ಗೋಕುಲಂ, ಜೆ.ಪಿ. ನಗರ, ಸರಸ್ವತಿಪುರಂ, ವಿದ್ಯಾರಣ್ಯಪುರಂ, ಶಾರದಾದೇವಿ ನಗರ ಮತ್ತು ಜಯಲಕ್ಷ್ಮೀಪುರಂ, ಮೈಸೂರು.",
    "f.emergency": "ವೈದ್ಯಕೀಯ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ 108 ಅಥವಾ 112ಕ್ಕೆ ಕರೆ ಮಾಡಿ.",

    "pg.home": "ಮುಖಪುಟ",

    "hero.tag": "ಶ್ರೀರಾಂಪುರ, ಮೈಸೂರು · 24 ಗಂಟೆ ತೆರೆದಿರುತ್ತದೆ",
    "hero.t1": "ಮೈಸೂರಿನಲ್ಲಿ ಉಪಶಾಮಕ, ವೃದ್ಧರ ಮತ್ತು ಹಾಸಿಗೆ ಹಿಡಿದ ರೋಗಿಗಳ",
    "hero.t2": "ಆರೈಕೆ",
    "hero.t3": ".",
    "band.homecare": "ಮನೆಯಲ್ಲೇ ಶುಶ್ರೂಷೆ ಲಭ್ಯ",
    "svc.title3": "ನಾವು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು",
    "svc.intro3": "ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಗೆ ಹತ್ತಿರವಾದದ್ದನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಖಚಿತವಿಲ್ಲವೇ? ಕರೆ ಮಾಡಿ, ನಾವು ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತೇವೆ.",
    "svc.palliative.s": "ಕ್ಯಾನ್ಸರ್ ಸೇರಿದಂತೆ ಗಂಭೀರ ಕಾಯಿಲೆಗಳಲ್ಲಿ ನೋವು ಮತ್ತು ಲಕ್ಷಣಗಳ ನಿವಾರಣೆ.",
    "svc.bedridden.s": "ದಿನವಿಡೀ ಶುಶ್ರೂಷೆ ಮತ್ತು ದೈನಂದಿನ ಆರೈಕೆಗೆ ಸಹಾಯ.",
    "svc.recovery.s": "ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಥವಾ ಡಿಸ್ಚಾರ್ಜ್ ನಂತರ, ಮನೆಗೆ ಹೋಗುವುದು ಸುರಕ್ಷಿತವಾಗುವವರೆಗೆ ಆರೈಕೆ.",
    "svc.stroke.s": "ಚಲನೆ, ಸಮತೋಲನ ಮತ್ತು ಸ್ವಾವಲಂಬನೆ ಮರಳಿ ಪಡೆಯಲು ಥೆರಪಿ.",
    "svc.trach.s": "ಟ್ರೇಕಿಯೊಸ್ಟೊಮಿ ಆರೈಕೆ, ಟ್ಯೂಬ್ ಆಹಾರ, ಕ್ಯಾತಿಟರ್ ಮತ್ತು ಆಮ್ಲಜನಕ ಬೆಂಬಲ.",
    "svc.home.s": "ಮೈಸೂರಿನಲ್ಲಿ ಮನೆಗೇ ದಾದಿಯರು ಮತ್ತು ವೈದ್ಯರ ಭೇಟಿ.",
    "svc.physio.s": "ಚೇತರಿಕೆ, ಚಲನೆ, ಶಕ್ತಿ ಮತ್ತು ನೋವಿಗಾಗಿ.",
    "svc.nri.s": "ದೂರದಲ್ಲಿರುವ ಕುಟುಂಬಗಳಿಗೆ ವಿಶ್ವಾಸಾರ್ಹ ಆರೈಕೆ ಮತ್ತು ನಿಯಮಿತ ಮಾಹಿತಿ.",
    "fac.intro2": "ಕೋಣೆಗಳು, ನರ್ಸಿಂಗ್ ಸ್ಟೇಷನ್ ಮತ್ತು ಥೆರಪಿ ಪ್ರದೇಶವನ್ನು ನೋಡಿ, ತಂಡವನ್ನು ಭೇಟಿಯಾಗಿ. ಹೆಚ್ಚಿನ ಕುಟುಂಬಗಳು ನಿರ್ಧರಿಸುವ ಮೊದಲು ಭೇಟಿ ನೀಡುತ್ತಾರೆ.",
    "ad.s1.m": "ಹಗಲು ಅಥವಾ ರಾತ್ರಿ, ಯಾವಾಗ ಬೇಕಾದರೂ.",
    "ad.s2.m": "ಅಗತ್ಯಗಳು, ಆಯ್ಕೆಗಳು ಮತ್ತು ವೆಚ್ಚ.",
    "ad.s3.m": "ನಿರ್ಧರಿಸುವ ಮೊದಲು ನೋಡಿ.",
    "ad.s4.m": "ಡಿಸ್ಚಾರ್ಜ್ ದಾಖಲೆಗಳು ಮತ್ತು ಔಷಧಗಳನ್ನು ತನ್ನಿ.",
    "rev.empty2": "ಕುಟುಂಬಗಳು ಸಂಪದದ ಬಗ್ಗೆ ತಮ್ಮ ಅನುಭವವನ್ನು ಗೂಗಲ್‌ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ.",
    "con.title2": "ನಮ್ಮಿಂದ ಕರೆ ಪಡೆಯಿರಿ",
    "con.intro2": "ನಿಮ್ಮ ಸಂಖ್ಯೆ ನೀಡಿ, ನಿಮ್ಮ ಕುಟುಂಬದ ಸದಸ್ಯರಿಗೆ ಏನು ಬೇಕು ಎಂದು ತಿಳಿಯಲು ನಮ್ಮ ಆರೈಕೆ ತಂಡ ಕರೆ ಮಾಡುತ್ತದೆ.",
    "form.submit2": "ಮರಳಿ ಕರೆಗೆ ವಿನಂತಿಸಿ",
    "form.how2": "ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ವಾಟ್ಸಾಪ್ ಮೂಲಕ ನಮಗೆ ಕಳುಹಿಸುತ್ತದೆ. ದಯವಿಟ್ಟು ವೈದ್ಯಕೀಯ ದಾಖಲೆಗಳನ್ನು ಇಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
    "hero.finder": "ಯಾವ ಆರೈಕೆ ಸೂಕ್ತ ಎಂದು ಖಚಿತವಿಲ್ಲವೇ? ಆರೈಕೆ ಹುಡುಕಾಟ ಬಳಸಿ",
    "fd.eyebrow": "ಆರೈಕೆ ಹುಡುಕಾಟ",
    "fd.title": "ಯಾವ ಆರೈಕೆ ಸೂಕ್ತ ಎಂದು ಖಚಿತವಿಲ್ಲವೇ?",
    "fd.intro": "ಎರಡು ಚಿಕ್ಕ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ, ಎಲ್ಲಿಂದ ಆರಂಭಿಸಬಹುದು ಎಂದು ನಾವು ಸೂಚಿಸುತ್ತೇವೆ. ನಿಮ್ಮೊಂದಿಗೆ ಮಾತನಾಡಿದ ನಂತರ ಏನು ಸೂಕ್ತ ಎಂದು ನಮ್ಮ ತಂಡ ಖಚಿತಪಡಿಸುತ್ತದೆ.",
    "fd.p1": "ಪರಿಸ್ಥಿತಿ",
    "fd.p2": "ಆರೈಕೆ ಎಲ್ಲಿ ಬೇಕು",
    "fd.p3": "ಸೂಚಿತ ಆರೈಕೆ",
    "fd.step1": "ಹಂತ 1 / 2",
    "fd.step2": "ಹಂತ 2 / 2",
    "fd.q1": "ಪರಿಸ್ಥಿತಿಯನ್ನು ಯಾವುದು ಉತ್ತಮವಾಗಿ ವಿವರಿಸುತ್ತದೆ?",
    "fd.q2": "ಆರೈಕೆ ಎಲ್ಲಿ ಬೇಕು?",
    "fd.s.recovery": "ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಥವಾ ಆಸ್ಪತ್ರೆ ವಾಸದ ನಂತರ ಮನೆಗೆ ಬರುತ್ತಿದ್ದಾರೆ",
    "fd.s.stroke": "ಪಾರ್ಶ್ವವಾಯು ಆಗಿದೆ, ಅಥವಾ ಪಾರ್ಕಿನ್ಸನ್ಸ್ ಇದೆ",
    "fd.s.palliative": "ನೋವು ಮತ್ತು ಲಕ್ಷಣಗಳ ನಿವಾರಣೆ ಬೇಕಾದ ಗಂಭೀರ ಕಾಯಿಲೆ, ಕ್ಯಾನ್ಸರ್ ಸೇರಿದಂತೆ",
    "fd.s.bedridden": "ಹಾಸಿಗೆ ಹಿಡಿದಿದ್ದಾರೆ, ಅಥವಾ ದೈನಂದಿನ ಆರೈಕೆಗೆ ಸಹಾಯ ಬೇಕು",
    "fd.s.trach": "ಟ್ರೇಕಿಯೊಸ್ಟೊಮಿ, ಆಹಾರದ ಟ್ಯೂಬ್ ಇದೆ ಅಥವಾ ಆಮ್ಲಜನಕ ಬೇಕು",
    "fd.s.physio": "ಚಲನೆ, ಶಕ್ತಿ ಅಥವಾ ನೋವಿಗೆ ಸಹಾಯ ಬೇಕು",
    "fd.w.abroad": "ನಾನು ಮೈಸೂರಿನ ಹೊರಗಿದ್ದೇನೆ; ಆರೈಕೆ ಇಲ್ಲಿರುವ ಪೋಷಕರಿಗೆ",
    "fd.back": "ಹಿಂದೆ",
    "fd.suggested": "ಸೂಚಿತ ಆರಂಭ",
    "fd.next": "ಮುಂದೆ: ನಿಮ್ಮ ಕುಟುಂಬದ ಸದಸ್ಯರ ಅಗತ್ಯಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ನಮ್ಮ ತಂಡದೊಂದಿಗೆ ಚಿಕ್ಕ ಕರೆ. ಯಾವುದೇ ಬದ್ಧತೆ ಇಲ್ಲ.",
    "fd.talk": "ಇದರ ಬಗ್ಗೆ ನಮ್ಮೊಂದಿಗೆ ಮಾತನಾಡಿ",
    "fd.restart": "ಮತ್ತೆ ಆರಂಭಿಸಿ",
    "fd.noscript": "99029 69702ಕ್ಕೆ ಕರೆ ಮಾಡಿ, ಸರಿಯಾದ ಆರೈಕೆ ಆಯ್ಕೆಗೆ ನಾವು ಸಹಾಯ ಮಾಡುತ್ತೇವೆ.",
    "fx.home.a": "ಮನೆಯಲ್ಲೇ ಆರೈಕೆಯೂ ಸಾಧ್ಯವಿರಬಹುದು:",
    "fx.home.b": "— ನಿಮ್ಮ ಕುಟುಂಬದ ಸದಸ್ಯರಿಗೆ ಯಾವುದು ಸುರಕ್ಷಿತ ಎಂದು ಚರ್ಚಿಸುತ್ತೇವೆ.",
    "fx.abroad.a": "ಮೈಸೂರಿನಿಂದ ದೂರದಲ್ಲಿದ್ದೀರಾ? ನೋಡಿ:",
    "fx.abroad.b": "— ಕುಟುಂಬಗಳಿಗೆ ನಾವು ಹೇಗೆ ಮಾಹಿತಿ ನೀಡುತ್ತೇವೆ ಎಂದು ತಿಳಿಯಿರಿ.",
    "fd.live1": "ಹಂತ 2: ಆರೈಕೆ ಎಲ್ಲಿ ಬೇಕು?",
    "fd.live3": "ಸೂಚಿತ ಆರೈಕೆ:",

    "ad.eyebrow": "ದಾಖಲಾತಿ",
    "ad.title": "ದಾಖಲಾತಿ ಹೇಗೆ ನಡೆಯುತ್ತದೆ",
    "ad.intro": "ನಿಮ್ಮ ಅನುಕೂಲದಂತೆ ನಾಲ್ಕು ಸರಳ ಹಂತಗಳು. ಹೆಚ್ಚಿನ ಕುಟುಂಬಗಳು ನಮ್ಮೊಂದಿಗೆ ಮಾತನಾಡಿ, ಭೇಟಿ ನೀಡಿ, ನಂತರ ನಿರ್ಧರಿಸುತ್ತಾರೆ.",
    "ad.s1.t": "ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಿ",
    "ad.s1.d": "ಏನಾಗುತ್ತಿದೆ ಎಂದು ದಿನದ ಯಾವುದೇ ಸಮಯದಲ್ಲಿ ತಿಳಿಸಿ. ವೈದ್ಯಕೀಯ ಪದಗಳ ಅಗತ್ಯವಿಲ್ಲ.",
    "ad.s2.t": "ಆರೈಕೆ ಸಮಾಲೋಚನೆ",
    "ad.s2.d": "ರೋಗನಿರ್ಣಯ, ಈಗಿನ ಔಷಧಗಳು ಮತ್ತು ದೈನಂದಿನ ಅಗತ್ಯಗಳ ಬಗ್ಗೆ ಕೇಳಿ, ಆಯ್ಕೆಗಳು ಮತ್ತು ವೆಚ್ಚವನ್ನು ವಿವರಿಸುತ್ತೇವೆ.",
    "ad.s3.t": "ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ",
    "ad.s3.d": "ನಿರ್ಧರಿಸುವ ಮೊದಲು ಕೋಣೆಗಳನ್ನು ನೋಡಿ, ತಂಡವನ್ನು ಭೇಟಿಯಾಗಿ. ಕುಟುಂಬದವರನ್ನೂ ಕರೆತನ್ನಿ.",
    "ad.s4.t": "ದಾಖಲಾತಿ ಮತ್ತು ಆರೈಕೆ ಯೋಜನೆ",
    "ad.s4.d": "ಡಿಸ್ಚಾರ್ಜ್ ಸಾರಾಂಶ, ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಮತ್ತು ಈಗಿನ ಔಷಧಗಳನ್ನು ತನ್ನಿ. ನಿಮ್ಮೊಂದಿಗೆ ಆರೈಕೆ ಯೋಜನೆ ರೂಪಿಸಿ, ನಿಮಗೆ ಮಾಹಿತಿ ನೀಡುತ್ತಿರುತ್ತೇವೆ."
  };

  var EN_MSG = {
    "err.name": "Please enter your name.",
    "err.phone": "Please enter a valid phone number.",
    "err.consent": "Please tick the box to agree to be contacted.",
    "ok.sent": "WhatsApp has opened with your request. Tap Send and we will call you back. If WhatsApp did not open, please call 99029 69702.",
    "rev.source": "Google review",
    "rev.all": "See all reviews on Google",
    "fx.home.a": "Care at home may also be possible:",
    "fx.home.b": "— we will discuss what is safe for your family member.",
    "fx.abroad.a": "Living away from Mysuru? See",
    "fx.abroad.b": "— how we keep families updated.",
    "fd.live1": "Step 2: Where would care be needed?",
    "fd.live3": "Suggested care:"
  };

  var currentLang = "en";
  function t(key) {
    if (currentLang === "kn" && KN[key]) return KN[key];
    if (EN_MSG[key]) return EN_MSG[key];
    /* fall back to the English text already in the page */
    var el = document.querySelector('[data-i18n="' + key + '"]');
    return el ? (el.getAttribute("data-en") || el.textContent) : key;
  }

  /* ---------- Language toggle ---------- */
  var i18nNodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  i18nNodes.forEach(function (el) { el.setAttribute("data-en", el.textContent); });

  function applyLang(lang) {
    currentLang = lang === "kn" ? "kn" : "en";
    root.setAttribute("lang", currentLang);
    i18nNodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      el.textContent = currentLang === "kn" && Object.prototype.hasOwnProperty.call(KN, key) ? KN[key] : el.getAttribute("data-en");
    });
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === currentLang));
    });
    renderReviews();
    if (typeof finderRender === "function") finderRender();
    updateHeaderHeight();
    window.dispatchEvent(new Event("resize")); /* re-measure the service strip */
  }

  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-lang");
      store("sampada-lang", lang);
      applyLang(lang);
    });
  });

  /* ---------- Logo + photo fallbacks ---------- */
  document.querySelectorAll("img[data-logo]").forEach(function (img) {
    function fail() {
      var brand = img.closest(".brand, .footer-brand");
      if (brand) brand.classList.add("no-logo");
      img.style.display = "none";
    }
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener("error", fail);
  });

  document.querySelectorAll("img[data-photo]").forEach(function (img) {
    var fig = img.closest(".photo");
    function fail() { if (fig) fig.classList.add("is-missing"); }
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener("error", fail);
    img.addEventListener("load", function () { if (fig) fig.classList.remove("is-missing"); });
  });

  /* ---------- Sticky header height → anchor offset ---------- */
  var header = document.getElementById("site-header");
  function updateHeaderHeight() {
    if (!header) return;
    root.style.setProperty("--header-h", header.offsetHeight + "px");
  }
  window.addEventListener("resize", updateHeaderHeight);
  window.addEventListener("load", updateHeaderHeight);
  updateHeaderHeight();

  var lastScrolled = null;
  function onScroll() {
    var scrolled = window.scrollY > 4;
    if (scrolled !== lastScrolled && header) {
      header.classList.toggle("is-scrolled", scrolled);
      lastScrolled = scrolled;
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
    if (open) {
      var first = menu.querySelector("a");
      if (first) first.focus();
    }
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 1025px)").addEventListener("change", function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  /* ---------- Active section in main nav ---------- */
  var spyLinks = document.querySelectorAll(".main-nav a[data-spy]");
  if (spyLinks.length && "IntersectionObserver" in window) {
    var sections = [];
    spyLinks.forEach(function (a) {
      var s = document.getElementById(a.getAttribute("data-spy"));
      if (s) sections.push(s);
    });
    var visible = {};
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting; });
      var active = null;
      for (var i = 0; i < sections.length; i++) { if (visible[sections[i].id]) { active = sections[i].id; break; } }
      spyLinks.forEach(function (a) {
        if (a.getAttribute("data-spy") === active) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Service strip: current item + desktop scroll buttons ---------- */
  var strip = document.querySelector(".service-strip");
  if (strip) {
    var currentSvc = strip.querySelector('a[aria-current="page"]');
    if (currentSvc) strip.scrollLeft = currentSvc.offsetLeft - 16;

    var holder = strip.parentNode;
    function makeBtn(dir, label) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "strip-btn";
      b.setAttribute("data-dir", dir);
      b.setAttribute("aria-label", label);
      b.setAttribute("tabindex", "-1"); /* links stay reachable by Tab; buttons are a mouse aid */
      b.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>';
      b.addEventListener("click", function () {
        strip.scrollBy({ left: (dir === "next" ? 1 : -1) * Math.max(240, strip.clientWidth * 0.6), behavior: reduceMotion ? "auto" : "smooth" });
      });
      holder.appendChild(b);
      return b;
    }
    var prevBtn = makeBtn("prev", "Previous services");
    var nextBtn = makeBtn("next", "More services");
    function syncStrip() {
      var max = strip.scrollWidth - strip.clientWidth;
      prevBtn.hidden = strip.scrollLeft <= 4;
      nextBtn.hidden = strip.scrollLeft >= max - 4;
    }
    strip.addEventListener("scroll", syncStrip, { passive: true });
    window.addEventListener("resize", syncStrip);
    strip.addEventListener("focusin", function (e) {
      var a = e.target.closest("a");
      if (a) a.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
    syncStrip();
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window && reveals.length) {
    root.classList.add("js-reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Reviews (real Google reviews only, from #reviews-data) ---------- */
  function renderReviews() {
    var dataEl = document.getElementById("reviews-data");
    var grid = document.getElementById("review-grid");
    var empty = document.getElementById("reviews-empty");
    if (!dataEl || !grid) return;
    var reviews = [];
    try { reviews = JSON.parse(dataEl.textContent || "[]"); } catch (e) { reviews = []; }
    reviews = reviews.filter(function (r) { return r && r.quote && r.name; });
    var intro = document.getElementById("reviews-intro");
    if (intro) intro.hidden = !reviews.length;
    if (!reviews.length) { grid.hidden = true; if (empty) empty.hidden = false; return; }

    grid.textContent = "";
    reviews.forEach(function (r) {
      var li = document.createElement("li");
      var fig = document.createElement("figure");
      fig.className = "review-card";
      var q = document.createElement("blockquote");
      q.textContent = r.quote;
      var cap = document.createElement("figcaption");
      var name = document.createElement("strong");
      name.textContent = r.name;
      var src = document.createElement("span");
      src.textContent = t("rev.source") + (r.date ? " · " + r.date : "");
      cap.appendChild(name);
      cap.appendChild(src);
      fig.appendChild(q);
      fig.appendChild(cap);
      li.appendChild(fig);
      grid.appendChild(li);
    });
    grid.hidden = false;
    if (empty) {
      empty.hidden = false;
      var p = empty.querySelector("p");
      if (p) p.hidden = true;
      var link = empty.querySelector("[data-review-link]");
      if (link) link.textContent = t("rev.all");
      empty.style.border = "0";
      empty.style.background = "none";
      empty.style.padding = "1.25rem 0 0";
    }
  }

  /* ---------- Care finder: two questions → suggested service ---------- */
  var finder = document.getElementById("finder");
  var finderRender = null;
  if (finder) {
    var SERVICES = {
      recovery:   { key: "svc.recovery",   href: "post-hospital-recovery-mysore/",           icon: "#i-clipboard", form: "Post-hospital recovery" },
      stroke:     { key: "svc.stroke",     href: "stroke-parkinsons-rehabilitation-mysore/", icon: "#i-pulse",     form: "Stroke & Parkinson's rehabilitation" },
      palliative: { key: "svc.palliative", href: "palliative-care-mysore/",                  icon: "#i-heart",     form: "Palliative care" },
      bedridden:  { key: "svc.bedridden",  href: "bedridden-elderly-care-mysore/",           icon: "#i-bed",       form: "Bedridden & elderly care" },
      trach:      { key: "svc.trach",      href: "tracheostomy-long-term-nursing-mysore/",   icon: "#i-wind",      form: "Tracheostomy & long-term nursing" },
      physio:     { key: "svc.physio",     href: "physiotherapy-mysore/",                    icon: "#i-walk",      form: "Physiotherapy" }
    };
    var WHERE_FORM = { centre: "At the Sampada centre", home: "At home in Mysuru", abroad: "Not sure yet", unsure: "Not sure yet" };
    var state = { step: 1, situation: null, where: null };
    var steps = finder.querySelectorAll(".finder-step");
    var progress = document.querySelectorAll(".finder-progress li");
    var live = document.getElementById("finder-live");

    function showStep(n, backwards) {
      state.step = n;
      steps.forEach(function (s) {
        var on = Number(s.getAttribute("data-step")) === n;
        s.hidden = !on;
        s.classList.remove("is-entering", "is-entering-back");
        if (on) {
          void s.offsetWidth; /* restart the entry animation */
          s.classList.add(backwards ? "is-entering-back" : "is-entering");
        }
      });
      progress.forEach(function (li, i) {
        li.classList.toggle("is-current", i + 1 === n);
        li.classList.toggle("is-done", i + 1 < n);
      });
    }

    function focusStep(n) {
      var target = n === 3 ? document.getElementById("result-title") : finder.querySelector('[data-step="' + n + '"] .finder-q');
      if (target) target.focus({ preventScroll: true });
      var rect = finder.getBoundingClientRect();
      var headerH = header ? header.offsetHeight : 0;
      if (rect.top < headerH + 8) {
        finder.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" });
      }
    }

    function linkLine(textA, linkText, href, textB) {
      var frag = document.createDocumentFragment();
      frag.appendChild(document.createTextNode(textA + " "));
      var a = document.createElement("a");
      a.href = href;
      a.textContent = linkText;
      frag.appendChild(a);
      frag.appendChild(document.createTextNode(" " + textB));
      return frag;
    }

    finderRender = function () {
      if (!state.situation) return;
      var svc = SERVICES[state.situation];
      document.getElementById("result-title").textContent = t(svc.key);
      document.getElementById("result-desc").textContent = t(svc.key + ".d");
      document.getElementById("result-icon").setAttribute("href", svc.icon);
      document.getElementById("result-link").setAttribute("href", svc.href);

      var extra = document.getElementById("result-extra");
      extra.textContent = "";
      if (state.where === "home") {
        extra.appendChild(linkLine(t("fx.home.a"), t("svc.home"), "home-nursing-mysore/", t("fx.home.b")));
      } else if (state.where === "abroad") {
        extra.appendChild(linkLine(t("fx.abroad.a"), t("svc.nri"), "care-for-parents-nri/", t("fx.abroad.b")));
      }
      extra.hidden = !extra.childNodes.length;
    };

    finder.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (chip) {
        var group = chip.parentNode;
        group.querySelectorAll(".chip").forEach(function (c) {
          c.classList.toggle("is-selected", c === chip);
          c.setAttribute("aria-pressed", String(c === chip));
        });
        if (chip.hasAttribute("data-situation")) {
          state.situation = chip.getAttribute("data-situation");
          showStep(2);
          if (live) live.textContent = t("fd.live1");
          focusStep(2);
        } else {
          state.where = chip.getAttribute("data-where");
          finderRender();
          showStep(3);
          if (live) live.textContent = t("fd.live3") + " " + t(SERVICES[state.situation].key);
          focusStep(3);
        }
        return;
      }
      if (e.target.closest("[data-back]")) { showStep(1, true); focusStep(1); return; }
      if (e.target.closest("[data-restart]")) {
        state.situation = null; state.where = null;
        finder.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("is-selected"); c.setAttribute("aria-pressed", "false"); });
        showStep(1, true); focusStep(1);
      }
    });

    /* "Talk to us about this" pre-fills the enquiry form */
    document.getElementById("result-talk").addEventListener("click", function () {
      var care = document.getElementById("f-care");
      var where = document.getElementById("f-where");
      var who = document.getElementById("f-for");
      if (care && state.situation) care.value = SERVICES[state.situation].form;
      if (where && state.where) where.value = WHERE_FORM[state.where];
      if (who && state.where === "abroad") who.value = "Parent";
      setTimeout(function () { var n = document.getElementById("f-name"); if (n) n.focus({ preventScroll: true }); }, reduceMotion ? 0 : 450);
    });

    finder.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
    showStep(1);
    steps.forEach(function (s) { s.classList.remove("is-entering"); });
  }

  /* ---------- Admission timeline: line fills as the section scrolls into view ---------- */
  var tlWrap = document.getElementById("timeline");
  if (tlWrap) {
    var tlTrack = tlWrap.querySelector(".timeline-track");
    var tlSteps = tlWrap.querySelectorAll(".tl-step");
    var tlNodes = tlWrap.querySelectorAll(".tl-node");

    var placeTrack = function () {
      if (!tlTrack || tlNodes.length < 2) return;
      var base = tlWrap.getBoundingClientRect();
      var a = tlNodes[0].getBoundingClientRect();
      var b = tlNodes[tlNodes.length - 1].getBoundingClientRect();
      var vertical = Math.abs(b.left - a.left) < 4;
      var s = tlTrack.style;
      s.right = "auto"; s.bottom = "auto";
      if (vertical) {
        s.left = (a.left - base.left + a.width / 2 - 1) + "px";
        s.top = (a.top - base.top + a.height / 2) + "px";
        s.width = "2px";
        s.height = (b.top - a.top) + "px";
      } else {
        s.left = (a.left - base.left + a.width / 2) + "px";
        s.top = (a.top - base.top + a.height / 2 - 1) + "px";
        s.width = (b.left - a.left) + "px";
        s.height = "2px";
      }
    };

    if (!reduceMotion) {
      tlWrap.classList.add("is-live");
      var ticking = false;
      var updateTimeline = function () {
        ticking = false;
        var r = tlWrap.getBoundingClientRect();
        var vh = window.innerHeight || document.documentElement.clientHeight;
        var p = (vh * 0.85 - r.top) / (r.height + vh * 0.3);
        p = Math.max(0, Math.min(1, p));
        tlWrap.style.setProperty("--p", p.toFixed(3));
        var n = tlSteps.length;
        tlSteps.forEach(function (st, i) {
          st.classList.toggle("is-active", p >= i / (n - 1) - 0.001 && p > 0);
        });
      };
      var requestTick = function () { if (!ticking) { ticking = true; window.requestAnimationFrame(updateTimeline); } };
      window.addEventListener("scroll", requestTick, { passive: true });
      window.addEventListener("resize", function () { placeTrack(); requestTick(); });
      updateTimeline();
    } else {
      window.addEventListener("resize", placeTrack);
    }
    placeTrack();
    window.addEventListener("load", placeTrack);
  }

  /* ---------- Animated scene: pause when off-screen (saves battery) ---------- */
  var animated = document.querySelectorAll(".scene, .anim");
  if (animated.length && "IntersectionObserver" in window) {
    var animIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.classList.toggle("is-paused", !en.isIntersecting); });
    });
    animated.forEach(function (el) { animIO.observe(el); });
  }

  /* ---------- Prefill care type from links (e.g. "Plan a visit") ---------- */
  var careSelect = document.getElementById("f-care");
  document.querySelectorAll("[data-care]").forEach(function (a) {
    a.addEventListener("click", function () {
      if (careSelect && a.getAttribute("data-care") === "visit") careSelect.value = "Facility visit";
    });
  });

  /* ---------- Enquiry form → WhatsApp ---------- */
  var form = document.getElementById("enquiry-form");
  if (form) {
    var statusEl = document.getElementById("form-status");
    function setError(input, errId, key) {
      var err = document.getElementById(errId);
      if (key) {
        input.setAttribute("aria-invalid", "true");
        if (err) err.textContent = t(key);
      } else {
        input.removeAttribute("aria-invalid");
        if (err) err.textContent = "";
      }
      return !key;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name;
      var phone = form.elements.phone;
      var consent = form.elements.consent;
      var digits = phone.value.replace(/[^\d]/g, "");

      var ok = true;
      ok = setError(name, "e-name", name.value.trim().length < 2 ? "err.name" : null) && ok;
      ok = setError(phone, "e-phone", (digits.length < 10 || digits.length > 15) ? "err.phone" : null) && ok;
      ok = setError(consent, "e-consent", consent.checked ? null : "err.consent") && ok;
      if (!ok) {
        var firstBad = form.querySelector('[aria-invalid="true"]');
        if (firstBad) firstBad.focus();
        return;
      }

      var lines = [
        "Hello Sampada Health Care, please call me back about care.",
        "Name: " + name.value.trim(),
        "Phone: " + phone.value.trim(),
        "Type of care: " + (form.elements.care ? form.elements.care.value : "Not sure yet")
      ];
      if (form.elements["for"]) lines.push("Care needed for: " + form.elements["for"].value);
      if (form.elements.where) lines.push("Where: " + form.elements.where.value);
      var note = form.elements.note ? form.elements.note.value.trim() : "";
      if (note) lines.push("Note: " + note.slice(0, 500));

      var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
      if (statusEl) statusEl.textContent = t("ok.sent");
    });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  /* ---------- Initial language ---------- */
  applyLang(store("sampada-lang") === "kn" ? "kn" : "en");
})();
