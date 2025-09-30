
document.addEventListener('DOMContentLoaded', () => {
  const COLLAGE_ID = 'collage';
  const NEW_SIZE = 120; 
  const collage = document.getElementById(COLLAGE_ID);

  if (!collage) {
    console.error(`No se encontró #${COLLAGE_ID}. Agregá <div id="collage"></div> en tu HTML.`);
    return;
  }

  
  const sideImages = document.querySelectorAll('.side-column img, .recorte-inicial, .recorte-side');

  sideImages.forEach(img => {
    img.draggable = true;
    img.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', img.src);
      try { e.dataTransfer.setDragImage(img, img.width / 2, img.height / 2); } catch (err) {}
    });
  });


  collage.addEventListener('dragover', (e) => { e.preventDefault(); });

  collage.addEventListener('drop', (e) => {
    e.preventDefault();
    const src = e.dataTransfer.getData('text/plain');
    if (!src) return;

    
    const newImg = new Image();
    newImg.src = src;
    newImg.className = 'recorte-collage';
    newImg.style.position = 'absolute';
    newImg.style.width = NEW_SIZE + 'px';
    newImg.style.cursor = 'grab';
    newImg.style.userSelect = 'none';
    newImg.style.touchAction = 'none';

   
    const rect = collage.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    newImg.style.left = (x - NEW_SIZE / 2) + 'px';
    newImg.style.top = (y - NEW_SIZE / 2) + 'px';
    newImg.style.transform = `rotate(${Math.random() * 40 - 20}deg)`;

    collage.appendChild(newImg);

   
    newImg.addEventListener('load', () => keepInside(newImg));

    
    makePointerDraggable(newImg);

    
    newImg.addEventListener('dblclick', () => newImg.remove());
  });

  // FUNCIONES AUXILIARES

  function keepInside(el) {
    const rectC = collage.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    let left = parseFloat(el.style.left) || 0;
    let top = parseFloat(el.style.top) || 0;
    const maxLeft = Math.max(rectC.width - r.width, 0);
    const maxTop = Math.max(rectC.height - r.height, 0);

    if (left < 0) left = 0;
    if (top < 0) top = 0;
    if (left > maxLeft) left = maxLeft;
    if (top > maxTop) top = maxTop;

    el.style.left = left + 'px';
    el.style.top = top + 'px';
  }

  function makePointerDraggable(el) {
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      el.style.cursor = 'grabbing';

      
      const rectCol = collage.getBoundingClientRect();
      const imgRect = el.getBoundingClientRect();
      const offsetX = e.clientX - imgRect.left;
      const offsetY = e.clientY - imgRect.top;

      function onPointerMove(ev) {
        const newLeft = ev.clientX - rectCol.left - offsetX;
        const newTop = ev.clientY - rectCol.top - offsetY;

        
        const elRect = el.getBoundingClientRect();
        const maxLeft = rectCol.width - elRect.width;
        const maxTop = rectCol.height - elRect.height;

        el.style.left = Math.min(Math.max(newLeft, 0), Math.max(maxLeft, 0)) + 'px';
        el.style.top  = Math.min(Math.max(newTop, 0), Math.max(maxTop, 0)) + 'px';
      }

      function onPointerUp(ev) {
        try { el.releasePointerCapture(e.pointerId); } catch (err) {}
        el.style.cursor = 'grab';
        document.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('pointerup', onPointerUp);
        keepInside(el);
      }

      document.addEventListener('pointermove', onPointerMove);
      document.addEventListener('pointerup', onPointerUp);
    });
  }
  



});




