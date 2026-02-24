$(document).ready(function () {
  // Update Price Label as slider moves
  $("#priceRange").on("input", function () {
    $("#priceValue").text("$" + $(this).val());
    filterProducts();
  });

  // Listen for category changes
  $("#categoryFilter").on("change", function () {
    filterProducts();
  });

  // Reset Filters
  $("#resetFilters").click(function () {
    $("#categoryFilter").val("all");
    $("#priceRange").val(500);
    $("#priceValue").text("$500");
    filterProducts();
  });

  // Filtering Logic
  function filterProducts() {
    const selectedCat = $("#categoryFilter").val();
    const maxPrice = parseInt($("#priceRange").val());

    $(".product-item").each(function () {
      const itemCat = $(this).data("category");
      const itemPrice = parseInt($(this).data("price"));

      const catMatch = selectedCat === "all" || itemCat === selectedCat;
      const priceMatch = itemPrice <= maxPrice;

      if (catMatch && priceMatch) {
        $(this).fadeIn();
      } else {
        $(this).fadeOut();
      }
    });
  }

  // Common Scroll to Top Functionality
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
