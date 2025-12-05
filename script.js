document.addEventListener("DOMContentLoaded", () => {
  const bookingForm = document.getElementById("booking-form");
  const feedbackMessage = document.getElementById("feedback-message");

  /**
   * Handles the booking form submission to simulate a search request.
   * This function demonstrates basic event handling, form data extraction,
   * and updating the UI without leaving the page.
   * @param {Event} event - The form submission event.
   */
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Stop the default form submission

    const destination = document.getElementById("destination").value.trim();
    const checkInDate = document.getElementById("check-in").value;
    const travelers = document.getElementById("travelers").value;

    if (!destination || !checkInDate) {
      showMessage(
        "Please fill out both the Destination and Check-in Date fields.",
        "bg-red-100 border-red-200 text-red-800"
      );
      return;
    }

    // Simulate an API call delay
    const searchButton = bookingForm.querySelector('button[type="submit"]');
    const originalText = searchButton.textContent;
    searchButton.textContent = "Searching...";
    searchButton.disabled = true;

    setTimeout(() => {
      searchButton.textContent = originalText;
      searchButton.disabled = false;

      // Display success message with extracted data
      const message = `Search successful for <strong>${destination}</strong>.
                                     Check-in on <strong>${checkInDate}</strong> for <strong>${travelers}</strong>.
                                     Simulating navigation to search results page.`;

      showMessage(message, "bg-green-100 border-green-200 text-green-800");

      // Optional: Clear the form after a successful simulated search
      // bookingForm.reset();
    }, 1500); // 1.5 second delay
  });

  /**
   * Displays a formatted message in the feedback area.
   * @param {string} message - The message content.
   * @param {string} className - Tailwind classes for styling (e.g., color).
   */
  function showMessage(message, className) {
    // Reset classes and content
    feedbackMessage.className = `mt-4 p-3 rounded-lg hidden`;

    // Apply new classes and content
    feedbackMessage.className = `mt-4 p-3 rounded-lg ${className}`;
    feedbackMessage.innerHTML = message;
    feedbackMessage.classList.remove("hidden");

    // Auto-hide the message after 5 seconds
    setTimeout(() => {
      feedbackMessage.classList.add("hidden");
    }, 5000);
  }

  // Simple active state observer (Optional: for showing active link on scroll)
  // IntersectionObserver for active navigation links could be added here for a complete SPA feel.
});
