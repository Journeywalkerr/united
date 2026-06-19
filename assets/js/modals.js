/* modals.js — Accessible dialog management (powered by a11y-dialog) */

"use strict";

/* ------------------------------------------------------------------
   createDialog
   Instantiates an A11yDialog instance for the element with the
   given id and attaches body class toggling for scroll-lock.
------------------------------------------------------------------ */
function createDialog(id) {
  const element = document.getElementById(id);
  const dialog  = new A11yDialog(element);

  dialog.on("show", function () {
    document.body.classList.add("modal-open");
  });

  dialog.on("hide", function () {
    document.body.classList.remove("modal-open");
  });

  return dialog;
}


/* ------------------------------------------------------------------
   Dialog instances
   Created at parse time so they are ready before DOMContentLoaded.
------------------------------------------------------------------ */
const acceptableUse      = createDialog("acceptable-use");
const loginIssuesDialog  = createDialog("login-issues");


/* ------------------------------------------------------------------
   DOMContentLoaded — wire anchor triggers
   Any <a data-dialog-open="dialog-id"> will open the matching dialog
   instead of following its href.
------------------------------------------------------------------ */
document.addEventListener("DOMContentLoaded", function () {

  const dialogs = {
    "acceptable-use": acceptableUse,
    "login-issues":   loginIssuesDialog
  };

  document.querySelectorAll("a[data-dialog-open]").forEach(function (anchor) {
    anchor.addEventListener("click", function (event) {
      event.preventDefault();

      const dialogId = anchor.getAttribute("data-dialog-open");
      const dialog   = dialogs[dialogId];

      if (dialog && dialog.show) {
        dialog.show();
      }
    });
  });
});
