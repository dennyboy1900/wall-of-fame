/**
 * @file
 * Wall of Fame JavaScript functionality.
 */

(function ($, Drupal) {
  'use strict';

  /**
   * Wall of Fame behavior.
   */
  Drupal.behaviors.wallOfFame = {
    attach: function (context, settings) {
      
      // Initialize Wall of Fame components
      $('.wall-of-fame-container', context).once('wall-of-fame').each(function () {
        var $container = $(this);
        
        // Add animation classes when in viewport
        if (typeof IntersectionObserver !== 'undefined') {
          var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Animate winners with staggered delay
                var winners = entry.target.querySelectorAll('.winner-item');
                winners.forEach(function(winner, index) {
                  setTimeout(function() {
                    winner.classList.add('animate-winner');
                  }, index * 200);
                });
              }
            });
          }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
          });
          
          observer.observe(this);
        }
        
        // Handle image loading
        $container.find('.winner-image img').on('load', function() {
          $(this).closest('.winner-image').addClass('image-loaded');
        });
        
        // Handle error cases for images
        $container.find('.winner-image img').on('error', function() {
          $(this).closest('.winner-image').addClass('image-error');
        });
        
        // Add hover effects for winner cards
        $container.find('.winner-item').hover(
          function() {
            $(this).addClass('winner-hover');
          },
          function() {
            $(this).removeClass('winner-hover');
          }
        );
        
        // Responsive grid adjustments
        function adjustGrid() {
          var windowWidth = $(window).width();
          var winnersGrid = $container.find('.winners-grid');
          
          if (windowWidth <= 768) {
            winnersGrid.removeClass('winners-grid--2 winners-grid--3').addClass('winners-grid--mobile');
          } else {
            winnersGrid.removeClass('winners-grid--mobile');
            var winnersCount = winnersGrid.find('.winner-item').length;
            winnersGrid.addClass('winners-grid--' + winnersCount);
          }
        }
        
        // Initial grid adjustment
        adjustGrid();
        
        // Adjust grid on window resize
        $(window).on('resize', Drupal.debounce(adjustGrid, 250));
      });
      
      // Handle admin form interactions
      if ($('body').hasClass('user-logged-in')) {
        $('.field--name-field-wof-winners .paragraphs-subform', context).once('wall-of-fame-admin').each(function() {
          var $subform = $(this);
          var position = $subform.closest('tr').index() + 1;
          
          // Add position indicator
          if (!$subform.find('.winner-position-indicator').length) {
            var positionLabel = '';
            switch(position) {
              case 1:
                positionLabel = Drupal.t('Winner (1st Place)');
                break;
              case 2:
                positionLabel = Drupal.t('Second Place');
                break;
              case 3:
                positionLabel = Drupal.t('Third Place');
                break;
            }
            
            if (positionLabel) {
              $subform.prepend('<div class="winner-position-indicator"><strong>' + positionLabel + '</strong></div>');
            }
          }
        });
      }
    }
  };

  /**
   * Utility function for smooth animations.
   */
  Drupal.wallOfFame = {
    animateElement: function(element, animationClass) {
      element.classList.add(animationClass);
      
      // Remove animation class after completion to allow re-triggering
      element.addEventListener('animationend', function() {
        element.classList.remove(animationClass);
      }, {once: true});
    }
  };

})(jQuery, Drupal);