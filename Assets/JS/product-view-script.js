$(document).ready(function () {
  // Switch main image when a thumbnail is clicked
  $(".thumb-img").click(function () {
    const newSrc = $(this).attr("src");
    $("#mainProductImg").fadeOut(200, function () {
      $(this).attr("src", newSrc).fadeIn(200);
    });
  });

  // Add to Cart Alert
  $("#addToCartBtn").click(function () {
    const qty = $("#quantity").val();
    alert("Success! " + qty + " item(s) added to your cart.");
  });

  // Common Scroll to Top
  $(window).scroll(function () {
    if ($(this).scrollTop() > 100) {
      $("#scrollToTopBtn").fadeIn();
    } else {
      $("#scrollToTopBtn").fadeOut();
    }
  });

  $("#scrollToTopBtn").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 500);
  });
});
