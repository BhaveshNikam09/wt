$(document).ready(function() {
    // Hide wrapper initially and fade it in
    $('.cv-wrapper').css('opacity', 0).animate({ opacity: 1 }, 1200);

    // Animate skill bars
    setTimeout(function() {
        $('.progress-bar').each(function() {
            let targetWidth = $(this).attr('data-width');
            $(this).animate({
                width: targetWidth
            }, 1500, 'swing');
        });
    }, 500);

    // Add subtle reveal effect for right column sections
    $('.fade-in-section').css({
        'opacity': 0,
        'transform': 'translateY(20px)'
    });

    let delay = 300;
    $('.fade-in-section').each(function(index) {
        $(this).delay(delay * index).animate({
            opacity: 1
        }, {
            duration: 800,
            step: function(now, fx) {
                if (fx.prop === "opacity") {
                    let yPos = 20 * (1 - now);
                    $(this).css('transform', 'translateY(' + yPos + 'px)');
                }
            }
        });
    });
});
