// Where the study app runs. Change this one line when the app moves to its own domain.
window.RL_APP_URL = 'https://recoverylens.duckdns.org';

// Every link marked data-app="/path" points into the study app.
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-app]').forEach(function (a) {
    a.href = window.RL_APP_URL + a.getAttribute('data-app');
  });
});
