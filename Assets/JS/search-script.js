$(document).ready(function () {
  // Live Search Logic
  $("#searchInput").on("keyup", function () {
    let value = $(this).val().toLowerCase();
    let visibleCount = 0;

    $(".search-item").each(function () {
      let title = $(this).data("title").toLowerCase();
      if (title.indexOf(value) > -1) {
        $(this).fadeIn(200);
        visibleCount++;
      } else {
        $(this).hide();
      }
    });

    // Update search count and no-results message
    if (value === "") {
      $("#searchCount").text("Showing all products");
    } else {
      $("#searchCount").text(
        "Found " + visibleCount + ' result(s) for "' + value + '"'
      );
    }

    if (visibleCount === 0) {
      $("#noResults").removeClass("d-none");
    } else {
      $("#noResults").addClass("d-none");
    }
  });

  // Common Scroll to top
  $(window).scroll(function () {
    if ($(this).scrollTop() > 100) $("#scrollToTopBtn").fadeIn();
    else $("#scrollToTopBtn").fadeOut();
  });
  $("#scrollToTopBtn").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 500);
  });
});
