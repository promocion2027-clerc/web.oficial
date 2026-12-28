(function () {
  const memories = [
    {
      title: "Promoción CLERC 2027",
      description: "Ilustración de graduación creada para nuestra promoción.",
      category: "promotion",
      categoryLabel: "Promoción",
      image: "../assets/images/promocion-2027.svg",
      alt: "Ilustración de graduación de la promoción CLERC 2027"
    },
    {
      title: "Nuestro emblema",
      description: "La pantera y los tonos dorados que identifican a CLERC.",
      category: "promotion",
      categoryLabel: "Promoción",
      image: "../assets/images/logo-ilustrativo.webp",
      alt: "Logotipo de CLERC con una pantera y detalles dorados"
    },
    {
      title: "5.º de secundaria",
      description: "Nuestro último año escolar como promoción 2027.",
      category: "grade",
      categoryLabel: "5.º",
      image: "../assets/images/quinto-secundaria.svg",
      alt: "Gráfico de quinto de secundaria de CLERC 2027"
    },
    {
      title: "Nuestra institución",
      description: "El escudo de la comunidad escolar donde compartimos esta etapa.",
      category: "school",
      categoryLabel: "Institución",
      image: "../assets/images/logo-institucional.webp",
      alt: "Escudo institucional de la I.E. Túpac Amaru, Cusco"
    }
  ];

  const events = [
    {
      date: "2027-03-08",
      title: "Inicio de clases",
      description: "Inicio programado de clases de 5.º de secundaria."
    },
    {
      date: "2027-12-17",
      title: "Fin de clases",
      description: "Último día de clases indicado para la promoción."
    }
  ];

  const gallery = document.getElementById("gallery-grid");
  const filterButtons = document.querySelectorAll(".filter-chip");
  const monthTitle = document.getElementById("month-title");
  const calendarDays = document.getElementById("calendar-days");
  const selectedEventTitle = document.getElementById("selected-event-title");
  const selectedEventDescription = document.getElementById("selected-event-description");
  const monthFormatter = new Intl.DateTimeFormat("es-PE", {
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  });
  const dateFormatter = new Intl.DateTimeFormat("es-PE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  });

  let visibleMonth = new Date(Date.UTC(2027, 2, 1));
  let selectedDate = "2027-03-08";

  function renderGallery(category) {
    gallery.replaceChildren();

    memories
      .filter((memory) => category === "all" || memory.category === category)
      .forEach((memory) => {
        const card = document.createElement("article");
        card.className = "memory-card";

        const imageFrame = document.createElement("div");
        imageFrame.className = "memory-image";

        const image = document.createElement("img");
        image.src = memory.image;
        image.alt = memory.alt;
        image.loading = "lazy";
        imageFrame.append(image);

        const copy = document.createElement("div");
        copy.className = "memory-copy";

        const tag = document.createElement("span");
        tag.className = "memory-tag";
        tag.textContent = memory.categoryLabel;

        const title = document.createElement("h3");
        title.textContent = memory.title;

        const description = document.createElement("p");
        description.textContent = memory.description;

        copy.append(tag, title, description);
        card.append(imageFrame, copy);
        gallery.append(card);
      });
  }

  function dateFromIso(isoDate) {
    const parts = isoDate.split("-").map(Number);
    return new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  }

  function renderSelectedEvent() {
    const date = dateFromIso(selectedDate);
    const event = events.find((item) => item.date === selectedDate);

    selectedEventTitle.textContent = dateFormatter.format(date);
    selectedEventTitle.classList.toggle("has-event", Boolean(event));
    selectedEventDescription.textContent = event
      ? event.title + ": " + event.description
      : "No hay actividades confirmadas para esta fecha.";
  }

  function renderCalendar() {
    const year = visibleMonth.getUTCFullYear();
    const month = visibleMonth.getUTCMonth();
    const firstOfMonth = new Date(Date.UTC(year, month, 1));
    const mondayOffset = (firstOfMonth.getUTCDay() + 6) % 7;
    const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

    monthTitle.textContent = monthFormatter.format(firstOfMonth);
    calendarDays.replaceChildren();

    for (let blank = 0; blank < mondayOffset; blank += 1) {
      const empty = document.createElement("span");
      empty.className = "calendar-empty";
      empty.setAttribute("aria-hidden", "true");
      calendarDays.append(empty);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(Date.UTC(year, month, day));
      const isoDate = date.toISOString().slice(0, 10);
      const event = events.find((item) => item.date === isoDate);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "calendar-day";
      button.textContent = String(day);
      button.setAttribute("aria-label", dateFormatter.format(date) + (event ? ". " + event.title : ""));
      button.setAttribute("aria-pressed", String(isoDate === selectedDate));

      if (event) {
        button.classList.add("has-event");
      }

      button.addEventListener("click", function () {
        selectedDate = isoDate;
        renderCalendar();
        renderSelectedEvent();
      });

      calendarDays.append(button);
    }
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      filterButtons.forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
      renderGallery(button.dataset.filter);
    });
  });

  document.getElementById("previous-month").addEventListener("click", function () {
    visibleMonth = new Date(Date.UTC(visibleMonth.getUTCFullYear(), visibleMonth.getUTCMonth() - 1, 1));
    renderCalendar();
  });

  document.getElementById("next-month").addEventListener("click", function () {
    visibleMonth = new Date(Date.UTC(visibleMonth.getUTCFullYear(), visibleMonth.getUTCMonth() + 1, 1));
    renderCalendar();
  });

  document.querySelectorAll(".event-link").forEach((button) => {
    button.addEventListener("click", function () {
      selectedDate = button.dataset.eventDate;
      visibleMonth = dateFromIso(selectedDate);
      visibleMonth.setUTCDate(1);
      renderCalendar();
      renderSelectedEvent();
    });
  });

  renderGallery("all");
  renderCalendar();
  renderSelectedEvent();
}());
