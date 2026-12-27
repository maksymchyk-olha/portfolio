// Режим власника зберігається лише в цьому браузері. Це приховування інтерфейсу, не авторизація.
(function(){
  try { if (localStorage.getItem('portfolio-owner-mode') === 'enabled') {
    document.querySelectorAll('.owner-edit-link').forEach(function(el){el.hidden=false;});
  }} catch(e) {}
})();
