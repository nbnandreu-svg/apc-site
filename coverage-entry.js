(() => {
  const block = document.getElementById('scale');
  if (!block || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (block.getBoundingClientRect().top < innerHeight * .82 || location.hash === '#scale') return;
  const enter = () => {
    observer.disconnect();
    block.classList.replace('entrance-wait','entrance-on');
  };
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) enter();
  }, {rootMargin:'0px 0px -48px 0px'});
  block.classList.add('entrance-wait');
  block.addEventListener('focusin', enter, {once:true});
  observer.observe(block);
})();
