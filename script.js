(function(){
  const toast = document.getElementById('toast');
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.style.display = 'block';
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { toast.style.display = 'none'; }, 2600);
  };

  const modal = document.getElementById('modal');
  const open = document.getElementById('openModal');
  const close = document.getElementById('closeModal');
  const ok = document.getElementById('okModal');

  const openModal = () => { modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; };
  const closeModal = () => { modal.setAttribute('aria-hidden','true'); document.body.style.overflow=''; };

  open?.addEventListener('click', openModal);
  close?.addEventListener('click', closeModal);
  ok?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e)=>{ if(e.target===modal) closeModal(); });
  window.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeModal(); });

  document.getElementById('leadForm')?.addEventListener('submit', (e)=>{
    e.preventDefault();
    showToast('Демо: отправка отключена. В реальном проекте подключу Telegram/почту.');
    e.target.reset();
  });
})();