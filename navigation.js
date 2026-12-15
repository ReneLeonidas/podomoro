'use strict';
(() => {
 const views={timer:['Temporizador','Concéntrate en una actividad a la vez.'],tasks:['Mis tareas','Organiza tus actividades y elige tu próximo objetivo.'],stats:['Estadísticas','Consulta tu progreso y tus sesiones completadas.'],settings:['Configuración','Personaliza FocusTime según tu ritmo de trabajo.']};
 const byId=id=>document.getElementById(id);
 function navigate(){
  const hash=location.hash.slice(1); const view=Object.hasOwn(views,hash)?hash:'timer';
  document.body.dataset.view=view;
  document.querySelectorAll('[data-page]').forEach(el=>el.hidden=el.dataset.page!==view);
  document.querySelectorAll('[data-view]').forEach(el=>{if(el.tagName==='A'){if(el.dataset.view===view)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')}});
  byId('view-title').textContent=views[view][0];byId('view-description').textContent=views[view][1];
  if(view==='stats')stats();window.scrollTo(0,0);
 }
 function update(){byId('mini-time').textContent=byId('time').textContent;byId('mini-status').textContent=byId('status').textContent;byId('mini-toggle').textContent=byId('start').textContent;byId('empty-tasks').hidden=byId('tasks').childElementCount>0;}
 byId('mini-toggle').onclick=()=>{byId('start').click();update()};
 window.addEventListener('hashchange',navigate);navigate();update();
 const observer=new MutationObserver(update);for(const id of ['time','status','start','tasks'])observer.observe(byId(id),{childList:true,subtree:true,characterData:true});
})();
