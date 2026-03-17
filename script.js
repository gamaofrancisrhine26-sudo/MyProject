
// Hide all pages
function hidePages() {
  const pages = document.querySelectorAll(".page");
  pages.forEach(function(page) {
    page.style.display = "none";
  });
}

// Show selected page
function showPage(pageId) {
  hidePages();
  document.getElementById(pageId).style.display = "block";
}

// Navigation link click events
document.querySelectorAll(".page-link").forEach(function(link) {
  link.addEventListener("click", function() {
    const page = this.getAttribute("data-page");
    showPage(page);
  });
});

// Show Home page on load
document.addEventListener("DOMContentLoaded", function() {
  showPage("home");
});
