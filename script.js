const groups = ['All','3D models','Sheet metal','Kitchens','MEP'];
const projects = [
 [1,'piston-crankshaft-assembly','Four-cylinder assembly','Four pistons, connecting rods and a crankshaft in one assembly.'],
 [2,'round-bar-counter-flat-patterns','Curved bar counter','Flat patterns for perforated panels, strips and a curved section with five cutouts.'],
 [3,'qsr-kitchen-seating','52-seat restaurant','Kitchen stations, storage, dining tables and dimensioned circulation paths.'],
 [1,'pulley-mount-assembly','Pulley mount','A V-groove pulley, angle brackets and fasteners on a shared base.'],
 [3,'full-kitchen-equipment-schedule','Kitchen equipment schedule','Tagged equipment and utility routing for a commercial kitchen.'],
 [4,'ducting-layout','Bar ductwork','Duct routes coordinated with the bar equipment layout.'],
 [4,'bar-equipment-layout','Bar equipment','Equipment positions used to coordinate power and plumbing connections.'],
 [4,'electrical-layout','Electrical plan','Electrical points mapped to the bar equipment positions.'],
 [4,'plumbing-layout','Plumbing plan','Plumbing connections coordinated with the same bar floor plan.'],
 [3,'kitchen-layout-option-5','Kitchen and dining plan','Cold storage, counters, food preparation and dishwashing zones.'],
 [1,'mounting-bracket','Mounting bracket','A slotted bracket with a folded profile and a reinforcing gusset.'],
 [1,'pillow-block-flange-bracket','Flange bracket','Mechanical part with bored supports and a circular mounting flange.'],
 [1,'stepped-base-block','Stepped base block','Machined block with stepped faces and mounting holes.'],
 [1,'product-surface-model','Shuttlecock surface model','Repeated tapered surfaces around a rounded base.'],
 [1,'industrial-bottle-model','Industrial bottle','Contoured bottle body with an angled neck.']
];
const $ = selector => document.querySelector(selector);
const gallery=$('.gallery'), modal=$('dialog'), viewer=$('.viewer');
let visible=projects, index=0;
function filter(group){
 visible=projects.filter(p=>!group||p[0]===group);
 document.querySelectorAll('.filters button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)));
 gallery.replaceChildren();
 visible.forEach(([cat,file,title,desc],i)=>{
  const card=document.createElement('button');
  card.className='card';
  card.innerHTML=`<span class="frame"><img loading="lazy" src="assets/${file}.jpg" alt=""><b aria-hidden="true">↗</b></span><small>${cat===1?'SolidWorks':'AutoCAD'} / ${groups[cat]}</small><strong>${title}</strong><span>${desc}</span>`;
  card.onclick=()=>inspect(i);
  gallery.append(card);
 });
}
groups.forEach((name,i)=>{
 const button=document.createElement('button');
 button.textContent=i?name:'All projects';
 button.onclick=()=>filter(i);
 $('.filters').append(button);
});
filter(0);
function zoom(on){
 viewer.classList.toggle('zoom',on);
 $('#zoom').textContent=on?'Fit drawing':'Zoom +';
 viewer.scrollTo(0,0);
}
function inspect(i){
 index=(i+visible.length)%visible.length;
 const [,file,title,desc]=visible[index];
 $('.viewer img').src='assets/'+file+'.jpg';
 $('.viewer img').alt=desc;
 $('#caption').textContent=title;
 zoom(false);
 if(!modal.open)modal.showModal();
}
$('.featured').onclick=()=>{filter(0);inspect(0)};
$('#zoom').onclick=()=>zoom(!viewer.classList.contains('zoom'));
$('#close').onclick=()=>modal.close();
$('#prev').onclick=()=>inspect(index-1);
$('#next').onclick=()=>inspect(index+1);
modal.onkeydown=e=>{
 if(viewer.classList.contains('zoom'))return;
 if(e.key==='ArrowLeft')inspect(index-1);
 if(e.key==='ArrowRight')inspect(index+1);
};
modal.onclick=e=>{if(e.target===modal)modal.close()};
