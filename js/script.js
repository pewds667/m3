$(function() { // Same as $(document).ready(function() {

  // Function to show/hide content sections
  // Make it globally available
  window.showContent = function(category) {
    // Hide all content boxes
    $(".content-box").addClass("hidden-content");

    // Show the selected category's content box
    var contentId = "#" + category + "-content";
    $(contentId).removeClass("hidden-content");
  };

  // Collapses the navbar on mobile after a click on a nav item
  $("#nav-list li a").on("click", function(event) {
    var toggle = $(".navbar-toggle");
    if (toggle.is(":visible")) {
      toggle.trigger("click");
    }
  });

});
