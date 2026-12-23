window.Graphics = (function () {
  function symbol(name) {
    switch (name) {
      case "crown":
        return '<path d="M26 78 L20 34 L38 50 L50 24 L62 50 L80 34 L74 78 Z" fill="url(#gGold)" stroke="#fff0c0" stroke-width="2" stroke-linejoin="round"/>' +
          '<rect x="24" y="78" width="52" height="10" rx="3" fill="url(#gGold)"/>' +
          '<circle cx="50" cy="20" r="5" fill="#fff2c4"/><circle cx="19" cy="30" r="4" fill="#fff2c4"/><circle cx="81" cy="30" r="4" fill="#fff2c4"/>' +
          '<circle cx="50" cy="62" r="6" fill="#b8323a" stroke="#ffe6a8" stroke-width="2"/>';
      case "shield":
        return '<path d="M50 14 L82 26 V56 C82 76 68 88 50 94 C32 88 18 76 18 56 V26 Z" fill="url(#gAzure)" stroke="#ffe6a8" stroke-width="3"/>' +
          '<path d="M50 22 V86 M26 40 H74" stroke="#ffe6a8" stroke-width="3" opacity=".8"/>' +
          '<circle cx="50" cy="52" r="11" fill="url(#gGold)" stroke="#7a4a1c" stroke-width="2"/>';
      case "sword":
        return '<path d="M50 12 L58 28 L55 66 L45 66 L42 28 Z" fill="url(#gSteel)" stroke="#fff" stroke-width="1.5"/>' +
          '<path d="M28 66 H72" stroke="url(#gGold)" stroke-width="8" stroke-linecap="round"/>' +
          '<rect x="46" y="70" width="8" height="20" rx="2" fill="#8b4c2a"/><circle cx="50" cy="92" r="6" fill="url(#gGold)"/>';
      case "cross":
        return '<path d="M44 14 H56 V42 H82 V54 H56 V92 H44 V54 H18 V42 H44 Z" fill="url(#gGold)" stroke="#fff5d2" stroke-width="2" stroke-linejoin="round"/>' +
          '<circle cx="50" cy="48" r="40" fill="none" stroke="#ffe6a8" stroke-width="2" opacity=".45"/>';
      case "book":
        return '<path d="M14 26 C30 20 42 22 50 30 C58 22 70 20 86 26 V80 C70 74 58 76 50 84 C42 76 30 74 14 80 Z" fill="url(#gParch)" stroke="#a8763e" stroke-width="2"/>' +
          '<path d="M50 30 V84 M24 40 H42 M24 50 H42 M24 60 H42 M58 40 H76 M58 50 H76 M58 60 H76" stroke="#8a5a2b" stroke-width="2.5" stroke-linecap="round"/>';
      case "balance":
        return '<path d="M50 18 V86 M30 88 H70" stroke="url(#gGold)" stroke-width="5" stroke-linecap="round"/>' +
          '<path d="M20 36 H80" stroke="url(#gGold)" stroke-width="5" stroke-linecap="round"/>' +
          '<path d="M22 36 L12 58 H32 Z M78 36 L68 58 H88 Z" fill="url(#gGold)" stroke="#fff0c0" stroke-width="1.5"/>' +
          '<circle cx="50" cy="24" r="6" fill="#fff2c4"/>';
      case "council":
        return '<ellipse cx="50" cy="72" rx="34" ry="10" fill="url(#gWood)" stroke="#ffe6a8" stroke-width="2"/>' +
          '<path d="M34 68 V44 C34 38 42 36 44 44 V68 M66 68 V44 C66 38 58 36 56 44 V68" stroke="url(#gGold)" stroke-width="4" fill="none"/>' +
          '<circle cx="50" cy="30" r="8" fill="url(#gGold)"/><path d="M22 78 L30 40 L40 54 M78 78 L70 40 L60 54" stroke="#ffe6a8" stroke-width="2" fill="none"/>';
      case "ship":
        return '<path d="M12 62 H88 L76 84 H24 Z" fill="url(#gWood)" stroke="#ffe6a8" stroke-width="2"/>' +
          '<path d="M50 16 V62" stroke="#ffe6a8" stroke-width="3"/>' +
          '<path d="M52 20 C74 28 74 48 52 56 Z" fill="url(#gCrimson)" stroke="#ffe6a8" stroke-width="2"/>' +
          '<path d="M10 90 Q30 82 50 90 T90 90" stroke="#6fd3f0" stroke-width="3" fill="none" opacity=".8"/>';
      case "merge":
        return '<circle cx="32" cy="44" r="18" fill="url(#gAzure)" stroke="#ffe6a8" stroke-width="2"/>' +
          '<circle cx="68" cy="44" r="18" fill="url(#gGold)" stroke="#fff0c0" stroke-width="2"/>' +
          '<path d="M50 22 V66 M38 44 H62" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>' +
          '<path d="M50 70 C40 82 60 82 50 94" stroke="#ffe6a8" stroke-width="3" fill="none"/>';
      case "tsargrad":
        return '<path d="M20 82 V52 H32 V40 H44 V52 H56 V40 H68 V52 H80 V82 Z" fill="url(#gParch)" stroke="#ffe6a8" stroke-width="2"/>' +
          '<path d="M24 52 Q32 34 40 52 M48 52 Q56 34 64 52 M68 52 Q76 34 84 52" fill="url(#gGold)" stroke="#fff0c0" stroke-width="1.5"/>' +
          '<path d="M46 82 V64 Q50 56 54 64 V82 Z" fill="#8b4c2a"/>';
      case "arrows":
        return '<path d="M18 84 L76 26 M30 88 L86 32 M14 60 L66 14" stroke="url(#gGold)" stroke-width="3" stroke-linecap="round"/>' +
          '<path d="M76 26 L66 26 L76 36 M86 32 L76 32 L86 42 M66 14 L56 14 L66 24" fill="none" stroke="#ffe6a8" stroke-width="3"/>';
      case "scroll":
        return '<path d="M24 22 H76 C82 22 84 28 80 32 C84 38 84 42 80 46 V80 H24 C18 80 16 74 20 70 C16 64 16 60 20 56 V26 C20 23 22 22 24 22 Z" fill="url(#gParch)" stroke="#a8763e" stroke-width="2"/>' +
          '<path d="M32 38 H68 M32 50 H68 M32 62 H58" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round"/>' +
          '<circle cx="68" cy="72" r="9" fill="#c9463c" stroke="#ffe6a8" stroke-width="2"/>';
      case "fire":
        return '<path d="M50 12 C58 30 78 38 72 62 C68 80 58 90 50 90 C36 90 26 78 28 60 C30 46 40 42 40 30 C46 36 48 40 50 42 C52 32 50 20 50 12 Z" fill="url(#gFire)" stroke="#ffe6a8" stroke-width="2"/>' +
          '<path d="M50 52 C56 62 60 68 56 78 C53 84 46 84 43 78 C40 70 46 62 50 52 Z" fill="#ffe6a8"/>';
      case "steppe":
        return '<path d="M10 76 Q35 62 60 74 T92 70 V90 H10 Z" fill="url(#gGold)" opacity=".85"/>' +
          '<path d="M24 70 L30 34 L36 70 M54 70 L60 28 L66 70 M50 30 H74" stroke="url(#gWood)" stroke-width="3" fill="none"/>' +
          '<path d="M74 30 L88 40 L74 50" fill="url(#gCrimson)" stroke="#ffe6a8" stroke-width="1.5"/>';
      case "fortress":
        return '<path d="M14 84 V48 H24 V38 H34 V48 H44 V34 H56 V48 H66 V38 H76 V48 H86 V84 Z" fill="url(#gStone)" stroke="#ffe6a8" stroke-width="2"/>' +
          '<path d="M42 84 V64 Q50 56 58 64 V84 Z" fill="#4b2e1e"/>' +
          '<path d="M20 56 H34 M66 56 H80" stroke="#ffe6a8" stroke-width="2" opacity=".7"/>';
      case "split":
        return '<path d="M50 14 L60 34 L50 44 L40 34 Z" fill="url(#gGold)" stroke="#fff0c0" stroke-width="2"/>' +
          '<path d="M24 56 L32 44 L40 56 M60 56 L68 44 L76 56" fill="url(#gGold)" stroke="#fff0c0" stroke-width="2"/>' +
          '<path d="M50 48 L34 78 M50 48 L66 78 M34 78 H66" stroke="#e27a62" stroke-width="3" stroke-dasharray="5 4" fill="none"/>';
      default:
        return '<circle cx="50" cy="50" r="30" fill="url(#gGold)"/>';
    }
  }

  var emblemCounter = 0;
  function emblem(name, accent) {
    var gradId = "emBg" + (++emblemCounter);
    return '<svg class="emblem-svg" viewBox="0 0 160 160" aria-hidden="true">' +
      '<defs><radialGradient id="' + gradId + '"><stop offset="0%" stop-color="' + accent + '" stop-opacity=".35"/>' +
      '<stop offset="70%" stop-color="' + accent + '" stop-opacity=".06"/>' +
      '<stop offset="100%" stop-color="' + accent + '" stop-opacity="0"/></radialGradient></defs>' +
      '<circle cx="80" cy="80" r="76" fill="url(#' + gradId + ')"/>' +
      '<circle cx="80" cy="80" r="62" fill="rgba(24,20,32,.65)" stroke="' + accent + '" stroke-width="2" opacity=".9"/>' +
      '<circle cx="80" cy="80" r="70" fill="none" stroke="' + accent + '" stroke-width="1" stroke-dasharray="3 7" opacity=".6"/>' +
      '<g transform="translate(30,30) scale(1)">' + symbol(name) + '</g>' +
      '</svg>';
  }

  function icon(name) {
    return '<svg class="event-icon" viewBox="0 0 100 100" aria-hidden="true">' + symbol(name) + '</svg>';
  }

  return { emblem: emblem, icon: icon };
})();
