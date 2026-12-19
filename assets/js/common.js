// Keep paper controls usable even if a third-party script fails to load.
document.addEventListener("click", (event) => {
  const button = event.target.closest(".publication-row button[aria-controls]");
  if (!button) return;
  const expanding = button.getAttribute("aria-expanded") !== "true";

  if (button.classList.contains("more-authors")) {
    document.getElementById(button.getAttribute("aria-controls")).hidden = !expanding;
    button.setAttribute("aria-expanded", String(expanding));
    button.firstElementChild.hidden = expanding;
    button.lastElementChild.hidden = !expanding;
    return;
  }

  button
    .closest(".links")
    .querySelectorAll("button[aria-controls]")
    .forEach((control) => {
      const open = control === button && expanding;
      const panel = document.getElementById(control.getAttribute("aria-controls"));
      panel.hidden = !open;
      panel.classList.toggle("open", open);
      control.setAttribute("aria-expanded", String(open));
    });
});

$(document).ready(function () {
  $("a").removeClass("waves-effect waves-light");

  // bootstrap-toc
  if ($("#toc-sidebar").length) {
    // remove related publications years from the TOC
    $(".publications h2").each(function () {
      $(this).attr("data-toc-skip", "");
    });
    var navSelector = "#toc-sidebar";
    var $myNav = $(navSelector);
    Toc.init($myNav);
    $("body").scrollspy({
      target: navSelector,
      offset: 100,
    });
  }

  // add css to jupyter notebooks
  const cssLink = document.createElement("link");
  cssLink.href = "../css/jupyter.css";
  cssLink.rel = "stylesheet";
  cssLink.type = "text/css";

  let jupyterTheme = determineComputedTheme();

  $(".jupyter-notebook-iframe-container iframe").each(function () {
    $(this).contents().find("head").append(cssLink);

    if (jupyterTheme == "dark") {
      $(this).bind("load", function () {
        $(this).contents().find("body").attr({
          "data-jp-theme-light": "false",
          "data-jp-theme-name": "JupyterLab Dark",
        });
      });
    }
  });

  // trigger popovers
  $('[data-toggle="popover"]').popover({
    trigger: "hover",
  });
});
