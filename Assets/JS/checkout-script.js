$(document).ready(function () {
  // Form Validation and Redirect
  $("#checkoutForm").on("submit", function (e) {
    if (!this.checkValidity()) {
      e.preventDefault();
      e.stopPropagation();
    } else {
      e.preventDefault();
      // On successful "validation", redirect to Step 7
      window.location.href = "order-confirmation.html";
    }
    $(this).addClass("was-validated");
  });

  // Scroll to top
  $(window).scroll(function () {
    if ($(this).scrollTop() > 100) $("#scrollToTopBtn").fadeIn();
    else $("#scrollToTopBtn").fadeOut();
  });
  $("#scrollToTopBtn").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 500);
  });
});
