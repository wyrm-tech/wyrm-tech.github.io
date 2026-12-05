/*
  WyrmTech AI Concierge design system: behaviour.
  - [data-wt-tabs]     a .wt-segmented tablist; options are role="tab" with aria-controls.
  - [data-wt-compare]  a compare table with collapsible groups and an optional feature search.
  Everything works without this file: tabs fall back to showing the first panel, and tables stay open.
*/
(function () {
  "use strict";

  function initTabs(list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    var indicator = list.querySelector(".wt-segmented__indicator");
    if (!indicator) {
      indicator = document.createElement("span");
      indicator.className = "wt-segmented__indicator";
      indicator.setAttribute("aria-hidden", "true");
      list.prepend(indicator);
    }

    function current() {
      return tabs.find(function (t) { return t.getAttribute("aria-selected") === "true"; }) || tabs[0];
    }

    function place(instant) {
      var tab = current();
      if (instant) indicator.style.transition = "none";
      list.style.setProperty("--wt-seg-x", tab.offsetLeft + "px");
      list.style.setProperty("--wt-seg-w", tab.offsetWidth + "px");
      if (instant) {
        indicator.getBoundingClientRect();
        indicator.style.transition = "";
      }
    }

    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (!panel) return;
        if (on && panel.hidden) {
          panel.hidden = false;
          panel.classList.remove("is-entering");
          panel.getBoundingClientRect();
          panel.classList.add("is-entering");
        } else if (!on) {
          panel.hidden = true;
        }
      });
      if (focus) tab.focus();
      place(false);
    }

    tabs.forEach(function (tab, i) {
      var panel = document.getElementById(tab.getAttribute("aria-controls"));
      if (panel) {
        panel.addEventListener("animationend", function () { panel.classList.remove("is-entering"); });
      }
      tab.addEventListener("click", function (event) {
        event.preventDefault();
        select(tab, false);
      });
      tab.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") next = tabs[(i + 1) % tabs.length];
        if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (event.key === "Home") next = tabs[0];
        if (event.key === "End") next = tabs[tabs.length - 1];
        if ((event.key === " " || event.key === "Enter") && tab.tagName === "A") next = tab;
        if (next) {
          event.preventDefault();
          select(next, true);
        }
      });
    });

    tabs.forEach(function (t) { t.tabIndex = t === current() ? 0 : -1; });
    place(true);
    list.setAttribute("data-ready", "");

    if ("ResizeObserver" in window) {
      new ResizeObserver(function () { place(true); }).observe(list);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { place(true); });
    }
  }

  function initCompare(root) {
    var table = root.querySelector("table");
    if (!table) return;
    var groups = Array.prototype.slice.call(table.tBodies).filter(function (b) {
      return b.querySelector(".wt-table__group");
    });
    var search = root.querySelector("[data-wt-compare-search]");
    var status = root.querySelector("[data-wt-compare-status]");
    var empty = table.querySelector(".wt-table__empty");

    function rows(body) {
      return Array.prototype.slice.call(body.rows).filter(function (r) {
        return !r.classList.contains("wt-table__group");
      });
    }

    function apply() {
      var query = search ? search.value.trim().toLowerCase() : "";
      var matches = 0;
      groups.forEach(function (body) {
        var toggle = body.querySelector(".wt-table__toggle");
        var open = !toggle || toggle.getAttribute("aria-expanded") === "true";
        var visible = 0;
        rows(body).forEach(function (row) {
          var label = (row.cells[0] && row.cells[0].textContent || "").toLowerCase();
          var hit = !query || label.indexOf(query) !== -1;
          if (hit) visible += 1;
          row.hidden = !hit || (!query && !open);
        });
        matches += visible;
        body.hidden = Boolean(query) && visible === 0;
      });
      if (empty) {
        empty.hidden = !(query && matches === 0);
        var slot = empty.querySelector("[data-wt-compare-query]");
        if (slot) slot.textContent = search.value.trim();
      }
      if (status) {
        status.textContent = query
          ? matches === 0 ? "No features match." : matches === 1 ? "1 feature matches." : matches + " features match."
          : "";
      }
    }

    groups.forEach(function (body) {
      var toggle = body.querySelector(".wt-table__toggle");
      if (!toggle) return;
      toggle.addEventListener("click", function () {
        var open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", open ? "false" : "true");
        apply();
      });
    });
    if (search) search.addEventListener("input", apply);
    apply();
  }

  function init() {
    document.querySelectorAll("[data-wt-tabs]").forEach(initTabs);
    document.querySelectorAll("[data-wt-compare]").forEach(initCompare);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
