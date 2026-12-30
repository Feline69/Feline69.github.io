// El correo no va escrito en la página, para que no lo recojan los programas de correo basura.
document.querySelectorAll('.correo').forEach(b => {
  b.hidden = false;
  b.addEventListener('click', () => {
    const m = ['moc.liamg', 'exe.nekuoyr'].map(s => [...s].reverse().join('')).reverse().join('@');
    const a = document.createElement('a'); a.href = 'mailto:' + m + ''; a.textContent = m; b.replaceWith(a); a.focus();
  });
});
document.querySelectorAll('.correo').forEach(b => b.click()); document.activeElement.blur(); scrollTo(0, 0);
