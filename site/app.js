"use strict";

// Release v1 service data
const services = [
  {
    name: "Employee Portal",
    status: "Operational",
    update: "Sign-in and navigation are working normally."
  },
  {
    name: "Payments API",
    status: "Degraded",
    update: "Payment confirmations may take longer than usual."
  },
  {
    name: "Notification Service",
    status: "Outage",
    update: "Email notifications are temporarily unavailable."
  }
];

const statusFilter = document.getElementById("status-filter");
const serviceList = document.getElementById("service-list");

const form = document.getElementById("incident-form");
const serviceSelect = document.getElementById("service-select");
const incidentSummary = document.getElementById("incident-summary");

const serviceError = document.getElementById("service-error");
const summaryError = document.getElementById("summary-error");
const formMessage = document.getElementById("form-message");

// Display summary counts for ALL services
function updateCounts() {
  const statuses = ["Operational", "Degraded", "Outage"];

  statuses.forEach((status) => {
    const count = services.filter(
      (service) => service.status === status
    ).length;

    document.getElementById(
      `${status.toLowerCase()}-count`
    ).textContent = count;
  });
}

// Render services according to selected filter
function renderServices() {
  const selectedStatus = statusFilter.value;

  const filteredServices = services.filter((service) => {
    return selectedStatus === "All" ||
           service.status === selectedStatus;
  });

  serviceList.replaceChildren();

  if (filteredServices.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 3;
    cell.className = "empty-state";
    cell.textContent = "No services match this status.";

    row.appendChild(cell);
    serviceList.appendChild(row);
    return;
  }

  filteredServices.forEach((service) => {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = service.name;

    const statusCell = document.createElement("td");
    const badge = document.createElement("span");

    badge.className = `badge ${service.status}`;
    badge.textContent = service.status;

    statusCell.appendChild(badge);

    const updateCell = document.createElement("td");
    updateCell.textContent = service.update;

    row.append(nameCell, statusCell, updateCell);
    serviceList.appendChild(row);
  });
}

// Show or clear field errors
function setError(input, errorElement, message) {
  errorElement.textContent = message;

  if (message) {
    input.setAttribute("aria-invalid", "true");
  } else {
    input.removeAttribute("aria-invalid");
  }
}

// Validate the demo incident form
function validateForm() {
  const selectedService = serviceSelect.value;
  const summary = incidentSummary.value.trim();

  let isValid = true;

  setError(serviceSelect, serviceError, "");
  setError(incidentSummary, summaryError, "");

  const validService = services.some(
    (service) => service.name === selectedService
  );

  if (!validService) {
    setError(
      serviceSelect,
      serviceError,
      "Please select a service."
    );
    isValid = false;
  }

  if (summary.length === 0) {
    setError(
      incidentSummary,
      summaryError,
      "Incident summary is required."
    );
    isValid = false;
  } else if (summary.length < 10 || summary.length > 120) {
    setError(
      incidentSummary,
      summaryError,
      "Incident summary must contain 10–120 characters."
    );
    isValid = false;
  }

  return isValid;
}

// Handle form submission entirely in browser
form.addEventListener("submit", (event) => {
  event.preventDefault();

  formMessage.textContent = "";

  if (!validateForm()) {
    return;
  }

  formMessage.textContent =
    `Demo report accepted for ${serviceSelect.value}.`;

  // Keep successful confirmation visible
  // and reset the form fields.
  form.reset();
});

// Clear individual errors when corrected
serviceSelect.addEventListener("change", () => {
  setError(serviceSelect, serviceError, "");
  formMessage.textContent = "";
});

incidentSummary.addEventListener("input", () => {
  setError(incidentSummary, summaryError, "");
  formMessage.textContent = "";
});

// Filter services without changing overall counts
statusFilter.addEventListener("change", renderServices);

// Initialize dashboard
updateCounts();
renderServices();