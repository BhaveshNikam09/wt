$(document).ready(function() {
    // Attach click event to the three theme buttons
    $('.theme-btn').on('click', function() {
        // 1. Retrieve the target theme from the button's data attribute
        const selectedTheme = $(this).data('theme');
        
        // 2. Remove all possible theme classes from the body element
        $('body').removeClass('theme-light theme-dark theme-rose');
        
        // 3. Add the selected theme class to the body element
        // Since all styles are based on CSS variables mapped to these classes,
        // this single action updates the style of all controls instantly.
        $('body').addClass(selectedTheme);
        
        // Quick visual feedback (small bounce effect on button press)
        const $btn = $(this);
        $btn.css('transform', 'scale(0.95)');
        setTimeout(() => {
            $btn.css('transform', 'scale(1)');
        }, 150);
    });
});
