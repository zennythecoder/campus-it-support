(function () {
  "use strict";

  const form = document.getElementById("support-form");
  const formShell = document.getElementById("form-shell");
  const formStatus = document.getElementById("form-status");
  const confirmation = document.getElementById("confirmation");
  const confirmationTitle = document.getElementById("confirmation-title");
  const confirmationFirstName = document.getElementById("confirmation-first-name");
  const newRequestButton = document.getElementById("new-request");
  const submitButton = document.getElementById("submit-button");
  const submitLabel = document.getElementById("submit-label");
  const buttonSpinner = document.getElementById("button-spinner");

  const lastName = document.getElementById("lastName");
  const firstName = document.getElementById("firstName");
  const middleInitial = document.getElementById("middleInitial");
  const studentId = document.getElementById("studentId");
  const email = document.getElementById("email");
  const userType = document.getElementById("userType");
  const problemCategory = document.getElementById("problemCategory");
  const deviceName = document.getElementById("deviceName");
  const preferredDate = document.getElementById("preferredDate");
  const description = document.getElementById("description");

  const summaryName = document.getElementById("summary-name");
  const summaryId = document.getElementById("summary-id");
  const summaryEmail = document.getElementById("summary-email");
  const summaryUserType = document.getElementById("summary-user-type");
  const summaryCategory = document.getElementById("summary-category");
  const summaryDevice = document.getElementById("summary-device");
  const summaryDate = document.getElementById("summary-date");
  const summaryDescription = document.getElementById("summary-description");
  const ticketReference = document.getElementById("ticket-reference");
  const currentYear = document.getElementById("current-year");

  const fields = [
    lastName,
    firstName,
    studentId,
    email,
    userType,
    problemCategory,
    deviceName,
    preferredDate,
    description
  ];

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  let isSubmitting = false;

  function todayISO() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return now.getFullYear() + "-" + month + "-" + day;
  }

  function formatDate(value) {
    const parts = value.split("-");
    if (parts.length !== 3) {
      return value;
    }

    const date = new Date(
      Number(parts[0]),
      Number(parts[1]) - 1,
      Number(parts[2])
    );

    if (Number.isNaN(date.getTime())) {
      return value;
    }

    return date.toLocaleDateString("en-PH", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }

  function setDateMinimum() {
    preferredDate.min = todayISO();
  }

  function getErrorElement(field) {
    return document.getElementById(field.id + "-error");
  }

  function showFieldError(field, message) {
    const errorElement = getErrorElement(field);
    if (!errorElement) {
      return;
    }

    errorElement.textContent = message;
    errorElement.hidden = false;
    field.classList.add("is-invalid");
    field.setAttribute("aria-invalid", "true");
  }

  function clearFieldError(field) {
    const errorElement = getErrorElement(field);
    if (errorElement) {
      errorElement.textContent = "";
      errorElement.hidden = true;
    }

    field.classList.remove("is-invalid");
    field.removeAttribute("aria-invalid");
  }

  function clearAllErrors() {
    fields.forEach(clearFieldError);
    clearFieldError(middleInitial);
  }

  function hideFormStatus() {
    formStatus.textContent = "";
    formStatus.hidden = true;
  }

  function showFormStatus(message) {
    formStatus.textContent = message;
    formStatus.hidden = false;
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function setLoading(isLoading) {
    isSubmitting = isLoading;
    submitButton.disabled = isLoading;
    submitButton.setAttribute("aria-busy", String(isLoading));
    buttonSpinner.hidden = !isLoading;
    submitLabel.textContent = isLoading
      ? "Preparing summary..."
      : "Submit Support Request";
  }

  function displayName(first, middle, last) {
    const parts = [first.trim()];
    const initial = middle.trim();

    if (initial) {
      parts.push(initial.toUpperCase() + ".");
    }

    parts.push(last.trim());
    return parts.join(" ");
  }

  function createReference() {
    const year = new Date().getFullYear();
    let sequence = 1;

    try {
      const key = "nufv-it-support-reference";
      const saved = Number(window.localStorage.getItem(key));
      sequence = Number.isInteger(saved) && saved > 0 ? saved + 1 : 1;
      window.localStorage.setItem(key, String(sequence));
    } catch (error) {
      sequence = Math.floor(1000 + Math.random() * 9000);
    }

    return "ITS-" + year + "-" + String(sequence).padStart(4, "0");
  }

  function validateForm() {
    clearAllErrors();

    const invalidFields = [];
    const last = lastName.value.trim();
    const first = firstName.value.trim();
    const middle = middleInitial.value.trim();
    const id = studentId.value.trim();
    const emailValue = email.value.trim();
    const device = deviceName.value.trim();
    const problem = description.value.trim();
    const dateValue = preferredDate.value;

    function addError(field, message) {
      showFieldError(field, message);
      invalidFields.push(field);
    }

    if (!last) {
      addError(lastName, "Enter your last name.");
    }

    if (!first) {
      addError(firstName, "Enter your first name.");
    }

    if (!id) {
      addError(studentId, "Enter your student or employee ID.");
    }

    if (!emailValue) {
      addError(email, "Enter your email address.");
    } else if (!isValidEmail(emailValue)) {
      addError(email, "Enter a valid email address, such as name@example.com.");
    }

    if (!userType.value) {
      addError(userType, "Select your user type.");
    }

    if (!problemCategory.value) {
      addError(problemCategory, "Select a problem category.");
    }

    if (!device) {
      addError(deviceName, "Enter the name of the device.");
    }

    if (!dateValue) {
      addError(preferredDate, "Choose a preferred support date.");
    } else if (dateValue < todayISO()) {
      addError(preferredDate, "Choose today or a future date.");
    } else {
      const parts = dateValue.split("-");
      const chosenDate = new Date(
        Number(parts[0]),
        Number(parts[1]) - 1,
        Number(parts[2])
      );

      if (chosenDate.getDay() === 0) {
        addError(
          preferredDate,
          "IT support is closed on Sundays. Please choose another day."
        );
      }
    }

    if (!problem) {
      addError(description, "Describe the problem you need help with.");
    } else if (problem.length < 20) {
      addError(
        description,
        "Please write at least 20 characters so the problem is clear."
      );
    }

    if (invalidFields.length > 0) {
      showFormStatus(
        invalidFields.length === 1
          ? "Please review the highlighted field."
          : "Please review the highlighted fields."
      );

      invalidFields[0].focus();
      return null;
    }

    return {
      firstName: first,
      fullName: displayName(first, middle, last),
      studentId: id,
      email: emailValue,
      userType: userType.value,
      problemCategory: problemCategory.value,
      deviceName: device,
      preferredDate: formatDate(dateValue),
      description: problem
    };
  }

  function showConfirmation(data) {
    confirmationFirstName.textContent = data.firstName;
    summaryName.textContent = data.fullName;
    summaryId.textContent = data.studentId;
    summaryEmail.textContent = data.email;
    summaryUserType.textContent = data.userType;
    summaryCategory.textContent = data.problemCategory;
    summaryDevice.textContent = data.deviceName;
    summaryDate.textContent = data.preferredDate;
    summaryDescription.textContent = data.description;
    ticketReference.textContent = createReference();

    setLoading(false);
    hideFormStatus();
    formShell.hidden = true;
    confirmation.hidden = false;

    confirmation.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start"
    });
    confirmationTitle.focus({ preventScroll: true });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const request = validateForm();
    if (!request) {
      return;
    }

    setLoading(true);

    window.setTimeout(function () {
      showConfirmation(request);
    }, 600);
  }

  function startNewRequest() {
    if (isSubmitting) {
      return;
    }

    setLoading(false);
    form.reset();
    clearAllErrors();
    hideFormStatus();
    setDateMinimum();
    confirmation.hidden = true;
    formShell.hidden = false;

    document.getElementById("request").scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start"
    });
    lastName.focus({ preventScroll: true });
  }

  fields.forEach(function (field) {
    field.addEventListener("input", function () {
      clearFieldError(field);
      hideFormStatus();
    });

    field.addEventListener("change", function () {
      clearFieldError(field);
      hideFormStatus();
    });
  });

  middleInitial.addEventListener("input", function () {
    middleInitial.value = middleInitial.value.toUpperCase();
    clearFieldError(middleInitial);
    hideFormStatus();
  });

  form.addEventListener("submit", handleSubmit);
  newRequestButton.addEventListener("click", startNewRequest);

  setDateMinimum();
  currentYear.textContent = new Date().getFullYear();
})();
