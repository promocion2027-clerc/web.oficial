(function () {
  const installButton = document.getElementById("install-button");
  const installHelp = document.getElementById("install-help");
  const closeHelp = document.getElementById("close-install-help");
  const status = document.getElementById("pwa-status");
  if (typeof window.ClercAndroid !== "undefined" || window.location.protocol === "file:") {
    installButton.hidden = true;
    return;
  }

  let installPrompt = null;

  function isInstalled() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }

  function updateInstallButton() {
    installButton.hidden = isInstalled();
  }

  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    installPrompt = event;
  });

  window.addEventListener("appinstalled", function () {
    installPrompt = null;
    installButton.hidden = true;
    status.textContent = "CLERC Recuerdos quedó instalada en este dispositivo.";
  });

  installButton.addEventListener("click", async function () {
    if (!installPrompt) {
      if (typeof installHelp.showModal === "function") {
        installHelp.showModal();
      } else {
        status.textContent = "Abre el menú del navegador y selecciona la opción para instalar o añadir esta página a la pantalla de inicio.";
      }
      return;
    }

    const prompt = installPrompt;
    installPrompt = null;
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      status.textContent = choice.outcome === "accepted"
        ? "Se aceptó la instalación de CLERC Recuerdos."
        : "La instalación no se completó.";
    } catch (error) {
      console.error("No se pudo completar la solicitud de instalación.", error);
      status.textContent = "No se pudo abrir la instalación. Usa el menú del navegador para añadir la app.";
    }
  });

  closeHelp.addEventListener("click", function () {
    installHelp.close();
  });

  updateInstallButton();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(function (error) {
        console.error("No se pudo registrar el modo sin conexión.", error);
        status.textContent = "No se pudo habilitar el uso sin conexión en este navegador.";
      });
    });
  } else {
    status.textContent = "Este navegador no admite el modo sin conexión; la versión web sigue disponible.";
  }
}());
