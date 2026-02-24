$(document).ready(function () {
  // --- Scroll to Top Button (jQuery implementation) ---

  const $scrollToTopBtn = $("#scrollToTopBtn");

  // Show or hide the button based on scroll position
  $(window).scroll(function () {
    // If the user scrolls down more than 100px from the top, show the button
    if ($(this).scrollTop() > 100) {
      $scrollToTopBtn.fadeIn();
    } else {
      $scrollToTopBtn.fadeOut();
    }
  });

  // When the button is clicked, animate the scroll to the top
  $scrollToTopBtn.click(function () {
    $("html, body").animate({ scrollTop: 0 }, 600);
    return false;
  });
});
