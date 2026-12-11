
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // 1. AUTO-UPDATE COPYRIGHT YEAR
  // =====================================

  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }


  // =====================================
  // 2. SERVICE SEARCH ELEMENTS
  // =====================================

  const searchInput = document.getElementById("service-search");
  const serviceButtons = document.querySelectorAll(".service-btn");
  const serviceCount = document.getElementById("service-count");
  const noResults = document.getElementById("no-results");

  if (!searchInput || !serviceCount || !noResults) {
    console.warn("Some service search elements are missing.");
    return;
  }


  // =====================================
  // 3. UPDATE SERVICE COUNT
  // =====================================

  const updateServiceCount = (count) => {
    serviceCount.textContent =
      `${count} ${count === 1 ? "service" : "services"} available`;
  };


  // =====================================
  // 4. INITIAL SERVICE COUNT
  // =====================================

  updateServiceCount(serviceButtons.length);


  // =====================================
  // 5. LIVE SERVICE SEARCH
  // =====================================

  searchInput.addEventListener("input", (event) => {

    const query = event.target.value
      .toLowerCase()
      .trim();

    let visibleCount = 0;

    serviceButtons.forEach((button) => {

      const title =
        button.querySelector("h3")?.textContent.toLowerCase() || "";

      const description =
        button.querySelector("p")?.textContent.toLowerCase() || "";

      const keywords =
        button.getAttribute("data-keywords")?.toLowerCase() || "";

      const searchableText =
        `${title} ${description} ${keywords}`;

      const matches = searchableText.includes(query);

      button.style.display = matches ? "flex" : "none";

      if (matches) {
        visibleCount++;
      }

    });


    // Update available services

    updateServiceCount(visibleCount);


    // Show or hide empty search message

    if (visibleCount === 0) {
      noResults.classList.remove("hidden");
    } else {
      noResults.classList.add("hidden");
    }

  });


  // =====================================
  // 6. SEARCH KEYBOARD SUPPORT
  // =====================================

  searchInput.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

      searchInput.value = "";
      searchInput.dispatchEvent(new Event("input"));

      searchInput.blur();

    }

  });


  // =====================================
  // 7. INITIAL EMPTY STATE
  // =====================================

  noResults.classList.add("hidden");

  console.log("TS Digital Services initialized successfully.");

});
