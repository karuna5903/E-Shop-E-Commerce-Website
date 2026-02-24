$(document).ready(function () {
  // Function to calculate totals
  function updateCartTotals() {
    let grandTotal = 0;

    $(".cart-item").each(function () {
      const price = parseFloat($(this).data("price"));
      const qty = parseInt($(this).find(".qty-input").val());
      const subtotal = price * qty;

      $(this)
        .find(".item-subtotal")
        .text("$" + subtotal.toFixed(2));
      grandTotal += subtotal;
    });

    $("#summary-subtotal").text("$" + grandTotal.toFixed(2));
    $("#summary-total").text("$" + grandTotal.toFixed(2));
  }

  // Handle Quantity Change
  $(".qty-input").on("change input", function () {
    if ($(this).val() < 1) $(this).val(1);
    updateCartTotals();
  });

  // Handle Remove Item
  $(".remove-btn").click(function () {
    if (confirm("Remove this item from cart?")) {
      $(this)
        .closest("tr")
        .fadeOut(300, function () {
          $(this).remove();
          updateCartTotals();
          if ($(".cart-item").length === 0) {
            $("#cart-items").html(
              '<tr><td colspan="5" class="text-center py-4">Your cart is empty!</td></tr>'
            );
          }
        });
    }
  });

  // Initial Calculation
  updateCartTotals();

  // Scroll to top common logic
  $(window).scroll(function () {
    if ($(this).scrollTop() > 100) $("#scrollToTopBtn").fadeIn();
    else $("#scrollToTopBtn").fadeOut();
  });
  $("#scrollToTopBtn").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 500);
  });
});
