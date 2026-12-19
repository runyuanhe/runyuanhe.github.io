document.querySelectorAll(".publication-row .links").forEach((links) => {
  const controls = links.querySelectorAll("button[aria-controls]");
  links.addEventListener("click", (event) => {
    const clicked = event.target.closest("button[aria-controls]");
    if (!clicked) return;
    controls.forEach((control) => {
      const panel = document.getElementById(control.getAttribute("aria-controls"));
      const open = control === clicked && panel.hidden;
      panel.hidden = !open;
      panel.classList.toggle("open", open);
      control.setAttribute("aria-expanded", String(open));
    });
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
