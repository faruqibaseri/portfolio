$(document).ready(function() {
    
    // 1. Initialize Isotope
    var $grid = $('.gallery-list').isotope({
        itemSelector: '.gallery-grid',
        layoutMode: 'fitRows' // Use 'masonry' if images have different heights
    });

    // Re-calculate the grid once pictures have loaded, otherwise Isotope
    // positions items before it knows their real height and they overlap.
    // main.js bundles the old Isotope v1 (method "reLayout"), which overrides
    // isotope.min.js v3 (method "layout"), so use whichever one is active.
    var layoutMethod = ($.Isotope && $.Isotope.prototype.reLayout) ? 'reLayout' : 'layout';
    var layoutTimer;
    function relayout() {
        clearTimeout(layoutTimer);
        layoutTimer = setTimeout(function() { $grid.isotope(layoutMethod); }, 50);
    }
    $grid.find('img').each(function() {
        if (!this.complete) $(this).one('load error', relayout);
    });
    $(window).on('load resize', relayout);

    // 2. Bind filter button click
    $('.filter-button-group').on( 'click', 'button', function() {
        var filterValue = $(this).attr('data-filter');
        $grid.isotope({ filter: filterValue });
    });

    // 3. Change 'active' class on buttons
    $('.button-group').each( function( i, buttonGroup ) {
        var $buttonGroup = $( buttonGroup );
        $buttonGroup.on( 'click', 'button', function() {
            $buttonGroup.find('.active').removeClass('active');
            $( this ).addClass('active');
        });
    });

    // 4. Website galleries: build dots, sync them with swipes, make them clickable
    $('.web-slider').each(function() {
        var track = $(this).find('.web-slider-track')[0];
        var $dots = $(this).find('.web-slider-dots');
        var count = $(track).children('img').length;
        if (count < 2) return; // single image: no dots

        for (var i = 0; i < count; i++) {
            $('<button type="button" aria-label="Show page ' + (i + 1) + '"></button>')
                .data('index', i)
                .appendTo($dots);
        }
        var $buttons = $dots.children('button');
        $buttons.eq(0).addClass('active');

        $dots.on('click', 'button', function(e) {
            e.preventDefault();
            e.stopPropagation();
            track.scrollTo({ left: $(this).data('index') * track.clientWidth, behavior: 'smooth' });
        });

        $(track).on('scroll', function() {
            var index = Math.round(track.scrollLeft / track.clientWidth);
            $buttons.removeClass('active').eq(index).addClass('active');
        });
    });
    
});
