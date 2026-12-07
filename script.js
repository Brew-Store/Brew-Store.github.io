// BrewStore site: point the Download button at the latest release IPA.
(function () {
  var btn = document.getElementById("download-btn");
  var label = document.getElementById("version-label");
  var fallback = "https://github.com/Brew-Store/BrewStore/releases/latest";

  fetch("https://api.github.com/repos/Brew-Store/BrewStore/releases/latest")
    .then(function (res) {
      if (!res.ok) throw new Error("release lookup failed: " + res.status);
      return res.json();
    })
    .then(function (rel) {
      var assets = rel.assets || [];
      var ipa = null;
      for (var i = 0; i < assets.length; i++) {
        if (/\.ipa$/i.test(assets[i].name || "")) { ipa = assets[i]; break; }
      }
      if (ipa && ipa.browser_download_url) {
        btn.href = ipa.browser_download_url;
      } else {
        btn.href = rel.html_url || fallback;
      }
      if (rel.tag_name) {
        label.textContent = "Latest release: " + rel.tag_name;
      }
    })
    .catch(function () {
      btn.href = fallback;
    });
})();
