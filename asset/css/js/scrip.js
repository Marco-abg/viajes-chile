
$("a.nav-link").click(function (e) {
    e.preventDefault();
    let seccion = $(this).attr("href");
    $("html, body").animate({
        scrollTop: $(seccion).offset().top - 70
    }, 800);
});

$(window).scroll(function () {
    if ($(this).scrollTop() > 50) {
        $(".navbar").addClass("scrolled");
    } else {
        $(".navbar").removeClass("scrolled");
    }
});
