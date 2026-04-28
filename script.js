const form = document.getElementById('attendance-form');
const daySel = form.elements['day'];
const monthSel = form.elements['month'];
const yearSel = form.elements['year'];

// populate date selects
for(let d=1;d<=31;d++){ const o=document.createElement('option'); o.value=d; o.textContent=d; daySel.appendChild(o)}
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
months.forEach((m,i)=>{const o=document.createElement('option');o.value=i+1;o.textContent=m;monthSel.appendChild(o)})
const yearNow = new Date().getFullYear();
for(let y=yearNow; y>=yearNow-5; y--){const o=document.createElement('option'); o.value=y; o.textContent=y; yearSel.appendChild(o)}

const booklet = document.getElementById('booklet');
const formSection = document.getElementById('form-section');
const attendeeNameEl = document.getElementById('attendee-name');
const attendeeDateEl = document.getElementById('attendee-date');
const stationsList = document.getElementById('stations-list');
const stationsContainer = document.getElementById('stations-container');
const backBtn = document.getElementById('back-btn');

const stationsData = [
  {id:1,name:'Entrance Plaza',x:100,y:500,desc:'Meetup at the plaza.'},
  {id:2,name:'Aqua Carousel',x:240,y:420,desc:'Ride the carousel.'},
  {id:3,name:'Mermaid Lagoon',x:360,y:480,desc:'Show and photo op.'},
  {id:4,name:'Port Harbor Eatery',x:520,y:340,desc:'Lunch and rest.'},
  {id:5,name:'Skyline Watch',x:680,y:200,desc:'Sunset viewing.'}
];

form.addEventListener('submit', e=>{
  e.preventDefault();
  const data = new FormData(form);
  const last = data.get('last').trim();
  const first = data.get('first').trim();
  const middle = data.get('middle').trim();
  const day = data.get('day');
  const month = data.get('month');
  const year = data.get('year');
  const fullName = `${last}, ${first}${middle? ' '+middle:''}`;

  attendeeNameEl.textContent = fullName;
  attendeeDateEl.textContent = `${day}/${month}/${year}`;

  // build stations list
  stationsList.innerHTML = '';
  stationsContainer.innerHTML = '';
  stationsData.forEach(s=>{
    const li = document.createElement('li');
    li.textContent = s.name;
    li.onclick = ()=>highlightStation(s.id);
    stationsList.appendChild(li);

    // create pin element positioned using viewBox coordinates
    const pin = document.createElement('div');
    pin.className = 'station-pin';
    pin.style.left = (s.x/800*100) + '%';
    pin.style.top = (s.y/600*100) + '%';
    pin.innerHTML = `<div class="pin">${s.id}</div><div class="label">${s.name}</div>`;
    pin.onclick = ()=>highlightStation(s.id);
    stationsContainer.appendChild(pin);
  });

  formSection.classList.add('hidden');
  booklet.classList.remove('hidden');
});

function highlightStation(id){
  const idx = stationsData.findIndex(s=>s.id===id);
  if(idx<0) return;
  // simple highlight: scroll the map area to relative position
  const s = stationsData[idx];
  const mapArea = document.getElementById('map-area');
  const targetX = s.x/800*mapArea.scrollWidth - mapArea.clientWidth/2;
  const targetY = s.y/600*mapArea.scrollHeight - mapArea.clientHeight/2;
  mapArea.scrollTo({left:Math.max(0,targetX),top:Math.max(0,targetY),behavior:'smooth'});
}

backBtn.addEventListener('click', ()=>{
  booklet.classList.add('hidden');
  formSection.classList.remove('hidden');
});
