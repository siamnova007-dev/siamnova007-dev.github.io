/* Small pure helpers. Works in the browser (window.Lib) and in Node (require). */
(function (root, factory) {
  const lib = factory();
  if (typeof module === "object" && module.exports) module.exports = lib;
  else root.Lib = lib;
})(typeof self !== "undefined" ? self : this, function () {
  const ID = /^[A-Za-z0-9_-]{11}$/;

  /** Accepts a YouTube ID or any common YouTube URL; returns the 11-char ID or null. */
  function youtubeId(input) {
    if (typeof input !== "string") return null;
    const s = input.trim();
    if (ID.test(s)) return s;
    let url;
    try {
      url = new URL(/^[a-z]+:\/\//i.test(s) ? s : "https://" + s);
    } catch {
      return null;
    }
    const host = url.hostname.replace(/^(www|m|music)\./, "");
    let candidate = null;
    if (host === "youtu.be") {
      candidate = url.pathname.slice(1).split("/")[0];
    } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      candidate = url.searchParams.get("v");
      if (!candidate) {
        const m = url.pathname.match(/^\/(shorts|embed|live|v)\/([^/?#]+)/);
        if (m) candidate = m[2];
      }
    }
    return candidate && ID.test(candidate) ? candidate : null;
  }

  /** WhatsApp click-to-chat link; keeps digits only. Number must include the country code. */
  function waLink(number) {
    return "https://wa.me/" + String(number || "").replace(/\D/g, "").replace(/^00/, "");
  }

  function mailLink(email) {
    return "mailto:" + String(email || "").trim();
  }

  function hasItems(list) {
    return Array.isArray(list) && list.length > 0;
  }

  function ytThumb(id) {
    return "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
  }

  function ytEmbed(id) {
    return "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
  }

  return { youtubeId, waLink, mailLink, hasItems, ytThumb, ytEmbed };
});
