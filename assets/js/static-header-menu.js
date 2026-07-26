// About Me and Contact are the only two pages without a tall splash hero, so
// they skip fadeandtypingscript.js (which also drives the scroll-linked
// header state and typing rotator these pages don't have) and instead keep
// the header permanently in its "scrolled" compact state here. They also
// load the full jQuery build rather than the slim one, so fadeToggle is safe
// to use for the menu, unlike the shared toggle in fadeandtypingscript.js.
$(document).ready(function () {
    $(".hamburger").addClass("scrolled-m");
    $(".header-background").addClass("scrolled");

    var $hamburger = $(".hamburger");
    var $menu = $(".menu");
    var $alreadyhere = $(".already-here");

    function toggleMenu() {
        $hamburger.toggleClass("is-active");
        $menu.fadeToggle().css("display", "flex");
    }

    $hamburger.on("click", toggleMenu);
    $alreadyhere.on("click", toggleMenu);
});
