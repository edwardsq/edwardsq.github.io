// Plays the <video> inside a .hover-video-target only while it's hovered
// (CSS handles showing/hiding it - see .hover-video-target in style.css), so
// the clip only downloads and decodes when someone is actually looking at it.
document.querySelectorAll(".hover-video-target").forEach(function (el) {
    var video = el.querySelector("video");
    if (!video) return;

    el.addEventListener("mouseenter", function () {
        video.play();
    });
    el.addEventListener("mouseleave", function () {
        video.pause();
        video.currentTime = 0;
    });
});
