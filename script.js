(function () {
  var language = "fr";
  var toggle = document.getElementById("language-toggle");
  var languageStatus = document.getElementById("language-status");
  var translatable = Array.prototype.slice.call(document.querySelectorAll("[data-fr][data-en]"));

  function setLanguage(nextLanguage) {
    language = nextLanguage;
    document.documentElement.lang = language;

    translatable.forEach(function (element) {
      element.textContent = element.getAttribute("data-" + language);
    });

    var isFrench = language === "fr";
    toggle.firstChild.textContent = isFrench ? "EN " : "FR ";
    toggle.setAttribute("aria-label", isFrench ? "Switch to English" : "Passer en français");
    document.getElementById("main-navigation").setAttribute("aria-label", isFrench ? "Navigation principale" : "Main navigation");
    languageStatus.textContent = isFrench ? "Langue : français" : "Language: English";
  }

  toggle.addEventListener("click", function () {
    setLanguage(language === "fr" ? "en" : "fr");
  });

  document.getElementById("current-year").textContent = new Date().getFullYear();
})();
