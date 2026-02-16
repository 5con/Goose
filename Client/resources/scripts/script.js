/**
 * GooseSecurity – Main entry and app bootstrap
 * Responsibilities: init nav, carousel, and any shared behavior. Kept DRY; page-specific logic can live in separate modules.
 */
(function ($) {
    'use strict';

    /** @namespace GooseSecurity */
    const GooseSecurity = {
        /**
         * Initialize all components. Call once on DOM ready.
         */
        init() {
            this.Nav.init();
            this.Carousel.init();
        },

        Nav: {
            init() {
                // Fixed navbar is present on every page; no extra behavior required unless we add active-state or dropdowns.
                // Active link can be set server-side or by a small helper:
                this.setActiveLink();
            },
            setActiveLink() {
                const path = window.location.pathname.split('/').pop() || 'index.html';
                $(`.navbar a[href="${path}"]`).addClass('active');
            }
        },

        Carousel: {
            init() {
                /* Hero is static image (Goose_carousel.png); no carousel logic. */
            }
        }
    };

    $(function () {
        GooseSecurity.init();
    });
})(jQuery);
