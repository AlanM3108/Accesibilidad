(function () {
  "use strict";

  // Table filtering by player name or team
  const filterInput = document.getElementById("filter");
  const playersTbody = document.getElementById("players-tbody");

  function normalize(text) {
    return (text || "")
      .toString()
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .trim();
  }

  function handleFilter() {
    const term = normalize(filterInput.value);
    const rows = playersTbody.querySelectorAll("tr");

    rows.forEach((row) => {
      const name = normalize(row.getAttribute("data-name"));
      const team = normalize(row.getAttribute("data-team"));
      const matches = !term || name.includes(term) || team.includes(term);
      row.style.display = matches ? "table-row" : "none";
    });
  }

  if (filterInput && playersTbody) {
    filterInput.addEventListener("input", handleFilter);
  }

  // Contact form validation (client-side only)
  const form = document.getElementById("contact-form");
  const successEl = document.getElementById("form-success");

  function setError(id, message) {
    const el = document.getElementById(id);
    if (el) el.textContent = message || "";
  }

  function validateEmail(email) {
    // Minimal email pattern for UX, not security-critical
    return /\S+@\S+\.\S+/.test(email);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre");
    const email = document.getElementById("email");
    const mensaje = document.getElementById("mensaje");
    const acepto = document.getElementById("acepto");

    let isValid = true;

    if (!nombre.value.trim()) {
      setError("error-nombre", "Ingresa tu nombre.");
      isValid = false;
    } else {
      setError("error-nombre", "");
    }

    if (!validateEmail(email.value)) {
      setError("error-email", "Ingresa un correo válido.");
      isValid = false;
    } else {
      setError("error-email", "");
    }

    if (!mensaje.value.trim()) {
      setError("error-mensaje", "Escribe un mensaje.");
      isValid = false;
    } else {
      setError("error-mensaje", "");
    }

    if (!acepto.checked) {
      setError("error-acepto", "Debes aceptar el tratamiento de datos.");
      isValid = false;
    } else {
      setError("error-acepto", "");
    }

    if (isValid) {
      successEl.hidden = false;
      form.reset();
      // Keep the success message visible after reset
      setTimeout(() => {
        successEl.hidden = true;
      }, 4000);
    }
  }

  if (form) {
    form.addEventListener("submit", handleSubmit);
  }
})();


