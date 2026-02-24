$(document).ready(function () {
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();

    // Reset errors
    $(".error-msg").text("");
    $(".form-control").removeClass("is-invalid");

    let isValid = true;

    // Name Validation
    const name = $("#userName").val().trim();
    if (name === "") {
      $("#nameError").text("Name is required.");
      $("#userName").addClass("is-invalid");
      isValid = false;
    }

    // Email Validation (Regex)
    const email = $("#userEmail").val().trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      $("#emailError").text("Please enter a valid email address.");
      $("#userEmail").addClass("is-invalid");
      isValid = false;
    }

    // Subject Validation
    if ($("#subject").val().trim() === "") {
      $("#subjectError").text("Subject cannot be empty.");
      $("#subject").addClass("is-invalid");
      isValid = false;
    }

    // Message Validation
    if ($("#message").val().trim().length < 10) {
      $("#messageError").text("Message must be at least 10 characters long.");
      $("#message").addClass("is-invalid");
      isValid = false;
    }

    if (isValid) {
      // Show Success Message
      $("#contactForm").fadeOut(300, function () {
        $("#formSuccess").removeClass("d-none");
      });
    }
  });

  // Scroll to top logic
  $(window).scroll(function () {
    if ($(this).scrollTop() > 100) $("#scrollToTopBtn").fadeIn();
    else $("#scrollToTopBtn").fadeOut();
  });
  $("#scrollToTopBtn").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 500);
  });
});
