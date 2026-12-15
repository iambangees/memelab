/* MemeLab icon registry — custom SVG icons, zero emoji UI (UMD). */
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) module.exports = factory();
  else root.MemeLabIcons = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  /* Bangees icon system: 24px grid, 1.8 stroke, rounded caps/joins,
     currentColor. Same system as the hub / CutLab. Brand marks filled. */
  var F = ' fill="currentColor" stroke="none"';
  var ICONS = {
    laugh: '<circle cx="12" cy="12" r="9"/><path d="M7.6 10.2c.8-1 2-1 2.8 0M13.6 10.2c.8-1 2-1 2.8 0"/><path d="M7.4 14.6c1.2 2 2.8 3 4.6 3s3.4-1 4.6-3"/>',
    sticker: '<path d="M5 4h9l5 5v6a5 5 0 0 1-5 5H9a4 4 0 0 1-4-4Z"/><path d="M14 4v5h5"/><path d="m12 10.2 1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2L8.8 12.5 11 12.2Z"/>',
    image: '<rect x="3.5" y="5" width="17" height="14" rx="2.4"/><circle cx="8.6" cy="10" r="1.7"/><path d="m4.5 17.5 4.8-4.8 3.2 3.2 3-3 4 4"/>',
    download: '<path d="M12 4v11M7 11l5 5 5-5"/><path d="M4.5 19.5h15"/>',
    camera: '<path d="M4 8h2.5l1.8-2.8h7.4L17.5 8H20a1.5 1.5 0 0 1 1.5 1.5V18A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18V9.5A1.5 1.5 0 0 1 4 8Z"/><circle cx="12" cy="13.2" r="3.4"/>',
    check: '<path d="m4.5 12.5 5 5L19.5 6.5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8.2 12.4 2.6 2.6 5-5.4"/>',
    star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8Z"/>',
    starFill: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8Z"'+F+'/> ',
    whatsapp: '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.884 9.884 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413"'+F+'/> ',
    type: '<path d="M5 6V4.5h14V6M12 4.5V19M9 19.5h6"/>',
    sliders: '<path d="M5 7h9M18 7h1M5 12h3M12 12h7M5 17h11M20 17h-1"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="17" r="2"/>',
    palette: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-.9 2-1.9 0-.8-.6-1.3-.6-2.1 0-1 .8-1.7 1.9-1.7H17a4.5 4.5 0 0 0 4.5-4.4C21.3 6.2 17.1 3.5 12 3.5Z"/><circle cx="7.8" cy="10" r="1.1"'+F+'/><circle cx="11.5" cy="7" r="1.1"'+F+'/><circle cx="15.8" cy="9.5" r="1.1"'+F+'/> ',
    arrowRight: '<path d="M4 12h15M13.5 6l6 6-6 6"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6M20 3.8v4h-4"/>',
    layers: '<path d="m12 3 9 4.8-9 4.8-9-4.8Z"/><path d="m3.8 12.6 8.2 4.4 8.2-4.4M3.8 16.8l8.2 4.4 8.2-4.4"/>',
    sparkles: '<path d="M11 3.5l1.7 5 5 1.7-5 1.7L11 17l-1.7-5.1-5-1.7 5-1.7Z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.8h.01" stroke-width="2.6"/>'
  };

  function icon(name, size, cls) {
    var body = ICONS[name] || ICONS.info;
    size = size || 20;
    return '<svg class="ic' + (cls ? " " + cls : "") + '" width="' + size +
      '" height="' + size + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      body + "</svg>";
  }

  /* Replace every [data-icon] placeholder with its SVG. Optional
     data-icon-size sets the pixel size (default 20). */
  function hydrate(scope) {
    var els = (scope || document).querySelectorAll("[data-icon]");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      el.innerHTML = icon(el.getAttribute("data-icon"),
        parseInt(el.getAttribute("data-icon-size") || "20", 10));
      el.classList.add("ic-wrap");
    }
  }

  return { ICONS: ICONS, icon: icon, hydrate: hydrate };
});
