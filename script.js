$(function () {
  $("#year").text(new Date().getFullYear());

  // Mobile menu
  $("#menu-btn").on("click", function () {
    $("#nav").toggleClass("open");
    $(this).attr("aria-expanded", $("#nav").hasClass("open"));
  });

  // Click a resume heading to show or hide its section
  $(".toggle").on("click", function () {
    $(this).next().slideToggle();
  });

  $("#print-btn").on("click", function () {
    $(".toggle").next().show();
    window.print();
  });

  // Contact form check, then open the visitor's email app
  $("#contact-form").on("submit", function (e) {
    e.preventDefault();
    const name = $("#name").val().trim();
    const email = $("#email").val().trim();
    const message = $("#message").val().trim();

    if (!name || !email || !message) {
      $("#status").text("Please fill in all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      $("#status").text("Please enter a valid email address.");
      return;
    }
    const body = message + "\n\nFrom: " + name + " (" + email + ")";
    window.location.href = "mailto:yourname@example.com?subject=" +
      encodeURIComponent("Website message from " + name) +
      "&body=" + encodeURIComponent(body);
    $("#status").text("Send the message from your email app.");
  });
});