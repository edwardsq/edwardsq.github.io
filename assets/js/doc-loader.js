// Hides the .doc-loader splash screen once the page's hero image or video is
// ready, so a slow asset doesn't leave a blank flash before it. Reads the
// image to wait for from data-splash on .doc-loader itself; if the page has
// a .topic-video hero instead, waits on that. Always reveals after 6s
// regardless, in case the asset or DOMContentLoaded itself never fire.
document.addEventListener("DOMContentLoaded", function () {
    var loader = document.querySelector(".doc-loader");

    function hideLoader() {
        if (!loader) return;
        loader.style.opacity = "0";
        setTimeout(function () { loader.style.display = "none"; }, 300);
    }

    var video = document.querySelector(".topic-video");
    if (video) {
        video.addEventListener("loadeddata", hideLoader);
        video.addEventListener("error", hideLoader);
        if (video.readyState >= 2) { hideLoader(); }
        return;
    }

    var splashSrc = loader ? loader.getAttribute("data-splash") : null;
    if (splashSrc) {
        var splash = new Image();
        splash.onload = hideLoader;
        splash.onerror = hideLoader;
        splash.src = splashSrc;
        if (splash.complete) { hideLoader(); }
    } else {
        hideLoader();
    }
});

setTimeout(function () {
    var loader = document.querySelector(".doc-loader");
    if (loader) {
        loader.style.opacity = "0";
        loader.style.display = "none";
    }
}, 6000);
