
/*export const COURSES = [
  {
  

  "id": 1,
  "slug": "skin-fundamentals",
  "title": "Skin Fundamentals",
  "subtitle": "Master the basics of dermatology",
  "icon": "🔬",
  "image": {
    "banner": "https://medicalglobalacademy.in/assets/images/programs/fellowship-in-aesthetic-dermatology/banner.jpg",
    "thumbnail": "https://medicalglobalacademy.in/assets/images/programs/fellowship-in-aesthetic-dermatology/thumb.jpg",
    "alt": "Fellowship in Aesthetic Dermatology course banner"
  },
  "color": "#4F8EF7",
  "colorSoft": "rgba(79,142,247,0.12)",
  "level": "Beginner",
  "lessons": 12,
  "students": 8420,
  "rating": 4.9,
  "description": "Start your dermatology journey by mastering the science behind skin structure, function, and the biology that drives every skincare decision.",
  "topics": [
    "Skin anatomy & layers",
    "Cell biology basics",
    "Barrier function",
    "The microbiome",
    "Skin pH science",
    "Hydration mechanisms"
  ],
  "modules": [
    {
      "id": "m1",
      "title": "Skin Architecture",
      "lessons": [
        { "id": "l1", "title": "The 3 Layers of Skin", "duration": "12 min", "type": "video", "free": true },
        { "id": "l2", "title": "Cellular Structure Deep Dive", "duration": "18 min", "type": "video", "free": false },
        { "id": "l3", "title": "Layer Functions Quiz", "duration": "8 min", "type": "quiz", "free": false }
      ]
    },
    {
      "id": "m2",
      "title": "Skin Barrier Science",
      "lessons": [
        { "id": "l4", "title": "What Is the Skin Barrier?", "duration": "15 min", "type": "video", "free": true },
        { "id": "l5", "title": "Ceramides & Lipids", "duration": "20 min", "type": "video", "free": false },
        { "id": "l6", "title": "Barrier Damage & Repair", "duration": "22 min", "type": "video", "free": false }
      ]
    },
    {
      "id": "m3",
      "title": "The Microbiome",
      "lessons": [
        { "id": "l7", "title": "Your Skin's Ecosystem", "duration": "16 min", "type": "video", "free": false },
        { "id": "l8", "title": "Good vs Bad Bacteria", "duration": "19 min", "type": "video", "free": false },
        { "id": "l9", "title": "Module Assessment", "duration": "10 min", "type": "quiz", "free": false }
      ]
    }
  ]
},

  {
    id: 2,
    slug: "skin-conditions",
    title: "Skin Conditions A–Z",
    subtitle: "Clinical understanding of dermatology",
    icon: "💊",
    color: "#F76B8A",
    colorSoft: "rgba(247,107,138,0.12)",
    level: "Intermediate",
    duration: "6.5 hrs",
    lessons: 18,
    students: 5210,
    rating: 4.8,
    badge: "Popular",
    description:
      "Deep dive into the most common skin conditions — from acne to rosacea. Understand pathophysiology, triggers, and treatment approaches.",
    topics: [
      "Acne pathogenesis",
      "Eczema & atopic dermatitis",
      "Rosacea triggers",
      "Psoriasis biology",
      "Hyperpigmentation",
      "Contact dermatitis",
    ],
    modules: [
      {
        id: "m4",
        title: "Acne & Oily Skin",
        lessons: [
          { id: "l10", title: "How Acne Forms",         duration: "14 min", type: "video", free: true  },
          { id: "l11", title: "Types of Acne Lesions",  duration: "20 min", type: "video", free: false },
          { id: "l12", title: "Treatment Strategies",   duration: "25 min", type: "video", free: false },
        ],
      },
      {
        id: "m5",
        title: "Inflammatory Conditions",
        lessons: [
          { id: "l13", title: "Eczema Pathophysiology",   duration: "18 min", type: "video", free: false },
          { id: "l14", title: "Rosacea Types & Triggers", duration: "22 min", type: "video", free: false },
          { id: "l15", title: "Psoriasis Deep Dive",      duration: "28 min", type: "video", free: false },
        ],
      },
    ],
  },

  {
    id: 3,
    slug: "skincare-ingredients",
    title: "Ingredient Science",
    subtitle: "The chemistry of skincare",
    icon: "⚗️",
    color: "#F5C842",
    colorSoft: "rgba(245,200,66,0.12)",
    level: "Intermediate",
    duration: "5.5 hrs",
    lessons: 15,
    students: 11200,
    rating: 4.9,
    badge: "Top Rated",
    description:
      "Decode ingredient labels and understand how actives work at a molecular level. Make evidence-based product choices.",
    topics: [
      "Retinoids & vitamin A",
      "Vitamin C chemistry",
      "AHA/BHA exfoliants",
      "Niacinamide science",
      "Peptides & proteins",
      "Sunscreen filters",
    ],
    modules: [
      {
        id: "m6",
        title: "Vitamin A & Retinoids",
        lessons: [
          { id: "l16", title: "Retinol vs Tretinoin", duration: "18 min", type: "video", free: true  },
          { id: "l17", title: "How Retinoids Work",   duration: "24 min", type: "video", free: false },
          { id: "l18", title: "Building Tolerance",   duration: "16 min", type: "video", free: false },
        ],
      },
      {
        id: "m7",
        title: "Acids & Exfoliants",
        lessons: [
          { id: "l19", title: "AHA vs BHA Explained",         duration: "20 min", type: "video", free: false },
          { id: "l20", title: "Glycolic, Lactic & Salicylic", duration: "26 min", type: "video", free: false },
        ],
      },
    ],
  },

  {
    id: 4,
    slug: "anti-aging",
    title: "Anti-Aging Science",
    subtitle: "Evidence-based longevity for skin",
    icon: "⏳",
    color: "#3DD68C",
    colorSoft: "rgba(61,214,140,0.12)",
    level: "Advanced",
    duration: "7 hrs",
    lessons: 20,
    students: 6730,
    rating: 4.7,
    badge: "New",
    description:
      "Understand the biology of skin aging — intrinsic vs extrinsic factors — and learn the treatments with real scientific backing.",
    topics: [
      "Collagen biology",
      "Photoaging mechanisms",
      "Free radical theory",
      "Telomere science",
      "Biologic treatments",
      "Prevention strategies",
    ],
    modules: [
      {
        id: "m8",
        title: "Biology of Aging",
        lessons: [
          { id: "l21", title: "Why Skin Ages",                   duration: "15 min", type: "video", free: true  },
          { id: "l22", title: "Collagen Loss Timeline",          duration: "20 min", type: "video", free: false },
          { id: "l23", title: "Photoaging vs Chronological",     duration: "18 min", type: "video", free: false },
        ],
      },
      {
        id: "m9",
        title: "Treatment Strategies",
        lessons: [
          { id: "l24", title: "Retinoids for Anti-Aging", duration: "22 min", type: "video", free: false },
          { id: "l25", title: "Peptides & Growth Factors", duration: "24 min", type: "video", free: false },
          { id: "l26", title: "Final Assessment",          duration: "12 min", type: "quiz",  free: false },
        ],
      },
    ],
  },
];

export const INSTRUCTORS = [
  {
    name:      "Dr. Sarah Chen",
    role:      "Board-Certified Dermatologist",
    specialty: "Clinical Dermatology",
    bio:       "Dr. Chen has 15+ years of clinical experience and specializes in inflammatory skin conditions. She has published over 40 peer-reviewed papers.",
    courses:   3,
    students:  "24k",
    rating:    4.9,
    img:       "👩‍⚕️",
    courseIds: [1, 2],
  },
  {
    name:      "Prof. James Malik",
    role:      "PhD Skin Biology, MIT",
    specialty: "Biochemistry",
    bio:       "Professor Malik leads the Skin Biology Lab at MIT. His research on the skin microbiome has been cited over 2,000 times worldwide.",
    courses:   2,
    students:  "18k",
    rating:    4.8,
    img:       "👨‍🔬",
    courseIds: [3],
  },
  {
    name:      "Dr. Amara Osei",
    role:      "Cosmetic Dermatology MD",
    specialty: "Aesthetic Medicine",
    bio:       "Dr. Osei is a leading voice in evidence-based cosmetic dermatology. She runs her own practice and teaches at Johns Hopkins.",
    courses:   2,
    students:  "15k",
    rating:    4.9,
    img:       "👩‍💼",
    courseIds: [4],
  },
];

export const TESTIMONIALS = [
  {
    name:   "Priya S.",
    course: "Skin Fundamentals",
    text:   "Finally understand why my skin behaves the way it does. The barrier science module was mind-blowing!",
    stars:  5,
    avatar: "🧑‍💻",
  },
  {
    name:   "Marcus T.",
    course: "Ingredient Science",
    text:   "Worth every penny. I've saved so much money by knowing exactly what ingredients I actually need.",
    stars:  5,
    avatar: "👨‍🎓",
  },
  {
    name:   "Elena R.",
    course: "Skin Conditions A–Z",
    text:   "My eczema management has completely changed. The pathophysiology section helped me understand my triggers.",
    stars:  5,
    avatar: "👩",
  },
];



/* =========================
   DATA
========================= */
/*const COURSES = [
  {
    id:1, title:"Skin Fundamentals", subtitle:"Master the basics of dermatology",
    icon:"🔬", color:"#4F8EF7", colorSoft:"rgba(79,142,247,0.15)",
    level:"Beginner", duration:"4.5 hrs", lessons:12, students:8420, rating:4.9,
    badge:"Best Seller", badgeClass:"blue",
    description:"Start your dermatology journey by mastering skin structure, function, and the biology that drives every skincare decision.",
    topics:["Skin anatomy & layers","Cell biology basics","Barrier function","The microbiome","Skin pH science","Hydration mechanisms"],
    instructor:{name:"Dr. Sarah Chen", role:"Board-Certified Dermatologist", avatar:"👩‍⚕️"},
  },
  {
    id:2, title:"Skin Conditions A–Z", subtitle:"Clinical understanding of dermatology",
    icon:"💊", color:"#F76B8A", colorSoft:"rgba(247,107,138,0.15)",
    level:"Intermediate", duration:"6.5 hrs", lessons:18, students:5210, rating:4.8,
    badge:"Popular", badgeClass:"teal",
    description:"Deep dive into the most common skin conditions — acne to rosacea. Understand pathophysiology, triggers, and treatment approaches.",
    topics:["Acne pathogenesis","Eczema & atopic dermatitis","Rosacea triggers","Psoriasis biology","Hyperpigmentation","Contact dermatitis"],
    instructor:{name:"Dr. Sarah Chen", role:"Board-Certified Dermatologist", avatar:"👩‍⚕️"},
  },
  {
    id:3, title:"Ingredient Science", subtitle:"The chemistry of skincare",
    icon:"⚗️", color:"#F5C842", colorSoft:"rgba(245,200,66,0.15)",
    level:"Intermediate", duration:"5.5 hrs", lessons:15, students:11200, rating:4.9,
    badge:"Top Rated", badgeClass:"",
    description:"Decode ingredient labels and understand how actives work at a molecular level. Make evidence-based product choices.",
    topics:["Retinoids & vitamin A","Vitamin C chemistry","AHA/BHA exfoliants","Niacinamide science","Peptides & proteins","Sunscreen filters"],
    instructor:{name:"Prof. James Malik", role:"PhD Skin Biology, MIT", avatar:"👨‍🔬"},
  },
  {
    id:4, title:"Anti-Aging Science", subtitle:"Evidence-based longevity for skin",
    icon:"⏳", color:"#3DD68C", colorSoft:"rgba(61,214,140,0.15)",
    level:"Advanced", duration:"7 hrs", lessons:20, students:6730, rating:4.7,
    badge:"New", badgeClass:"green",
    description:"Understand the biology of skin aging — intrinsic vs extrinsic factors — and learn treatments with real scientific backing.",
    topics:["Collagen biology","Photoaging mechanisms","Free radical theory","Telomere science","Biologic treatments","Prevention strategies"],
    instructor:{name:"Dr. Amara Osei", role:"Cosmetic Dermatology MD", avatar:"👩‍💼"},
  },
];

let query = "der", currentLevel = "All", currentSort = "relevance", currentView = "grid";

function fmt(n){ return n>=1000 ? (n/1000).toFixed(1)+'k' : n; }
function hl(text, q){
  if(!q) return text;
  const safe = q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  return text.replace(new RegExp(`(${safe})`,'gi'),'<mark>$1</mark>');
}
function levelTagClass(l){
  if(l==='Beginner') return 'ctag-beg';
  if(l==='Intermediate') return 'ctag-int';
  return 'ctag-adv';
}
function starStr(r){ return '★'.repeat(Math.floor(r)) + (r%1>=0.5?'½':'') + '☆'.repeat(5-Math.floor(r)-(r%1>=0.5?1:0)); }

function gridCard(c){
  return `
  <div class="course-card">
    <div class="card-thumb" style="background:${c.colorSoft}">
      <span>${c.icon}</span>
      ${c.badge ? `<span class="card-ribbon ${c.badgeClass}">${c.badge}</span>` : ''}
      <button class="card-wishlist" title="Add to wishlist">♡</button>
    </div>
    <div class="card-body">
      <div class="card-tags-row">
        <span class="ctag ${levelTagClass(c.level)}">${c.level}</span>
        <span class="ctag ctag-cme">CME</span>
      </div>
      <div class="card-title">${hl(c.title, query)}</div>
      <div class="card-instructor">
        <span class="ci-ava">${c.instructor.avatar}</span>
        ${c.instructor.name}
      </div>
      <div class="card-rating">
        <span class="rating-num">${c.rating}</span>
        <span class="rating-stars">${'★'.repeat(Math.floor(c.rating))}</span>
        <span class="rating-vol">(${fmt(c.students)})</span>
      </div>
      <div class="card-meta">
        <div class="meta-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
          ${c.duration}
        </div>
        <div class="meta-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          ${c.lessons} lessons
        </div>
      </div>
    </div>
    <div class="card-footer">
      <div class="card-price">
        <div class="price-free">Free Preview</div>
        <div class="price-pro">Pro Access</div>
      </div>
      <button class="price-enroll">Enroll Now</button>
    </div>
    <div class="hover-card">
      <div class="hc-title">${c.title}</div>
      <div class="hc-desc">${c.description}</div>
      <div class="hc-topics">
        ${c.topics.slice(0,4).map(t=>`<div class="hc-topic">${t}</div>`).join('')}
      </div>
      <button class="hc-btn">Enroll Now →</button>
    </div>
  </div>`;
}

function listCard(c){
  return `
  <div class="course-card-list">
    <div class="list-thumb" style="background:${c.colorSoft}; font-size:2.8rem;">
      <span>${c.icon}</span>
      ${c.badge ? `<span class="card-ribbon ${c.badgeClass}" style="position:absolute;top:10px;left:0">${c.badge}</span>` : ''}
    </div>
    <div class="list-body">
      <div class="card-tags-row">
        <span class="ctag ${levelTagClass(c.level)}">${c.level}</span>
        <span class="ctag ctag-cme">CME Accredited</span>
      </div>
      <div class="list-title">${hl(c.title, query)}</div>
      <div class="list-subtitle">${hl(c.subtitle, query)}</div>
      <div class="list-instructor">By <strong>${c.instructor.name}</strong> · ${c.instructor.role}</div>
      <div class="list-desc">${c.description}</div>
      <div class="card-rating" style="margin-top:4px">
        <span class="rating-num">${c.rating}</span>
        <span class="rating-stars">${'★'.repeat(Math.floor(c.rating))}</span>
        <span class="rating-vol">(${fmt(c.students)} students)</span>
        <span style="margin-left:10px" class="meta-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
          ${c.duration}
        </span>
        <span class="meta-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          ${c.lessons} lessons
        </span>
      </div>
    </div>
    <div class="list-right">
      <div class="list-price">
        <div class="price-free" style="font-size:0.88rem">Free Preview</div>
        <div class="price-pro" style="font-size:0.82rem">Pro Plan</div>
      </div>
      <div>
        <button class="list-enroll">Enroll Now →</button>
        <a class="list-preview">Watch preview</a>
      </div>
    </div>
  </div>`;
}

function render(){
  let data = [...COURSES];
  if(currentLevel !== 'All' && currentLevel !== 'Instructors')
    data = data.filter(c => c.level === currentLevel);
  if(currentSort === 'rating')   data.sort((a,b) => b.rating-a.rating);
  if(currentSort === 'popular')  data.sort((a,b) => b.students-a.students);

  // update counts
  const count = data.length;
  document.getElementById('rCount').textContent = count;
  document.getElementById('countInline').textContent = `${count} course${count!==1?'s':''}`;
  document.getElementById('rQuery').textContent = query || '…';
  document.getElementById('queryDisplay').textContent = query || '…';
  document.getElementById('allCnt').textContent = COURSES.length;

  // instructor section
  document.getElementById('instSection').style.display =
    (currentLevel === 'All' || currentLevel === 'Instructors') ? '' : 'none';

  const container = document.getElementById('cardsContainer');
  if(!data.length){
    container.innerHTML = `<div class="no-results"><h2>No courses match your search</h2><p>Try adjusting filters or searching with different terms.</p></div>`;
    return;
  }

  if(currentView === 'grid'){
    container.innerHTML = `<div class="card-grid">${data.map(gridCard).join('')}</div>`;
  } else {
    container.innerHTML = `<div class="card-list">${data.map(listCard).join('')}</div>`;
  }
}

function filterLevel(level, el){
  // tab highlight
  document.querySelectorAll('.ftab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  currentLevel = level;
  // sidebar checkboxes sync
  ['cb-all','cb-beg','cb-int','cb-adv'].forEach(id => {
    const cb = document.getElementById(id);
    if(cb) cb.checked = false;
  });
  const map = {'All':'cb-all','Beginner':'cb-beg','Intermediate':'cb-int','Advanced':'cb-adv'};
  if(map[level]){ const cb = document.getElementById(map[level]); if(cb) cb.checked = true; }
  // level tag
  const lt = document.getElementById('levelTag');
  if(level === 'All' || level === 'Instructors'){ lt.style.display='none'; }
  else { lt.style.display=''; lt.innerHTML=`${level} <button onclick="resetLevel()">×</button>`; }
  render();
}

function cbLevel(level, el){
  if(!el.checked){ resetLevel(); return; }
  ['cb-all','cb-beg','cb-int','cb-adv'].forEach(id => {
    const cb = document.getElementById(id);
    if(cb && cb.id !== el.id) cb.checked = false;
  });
  currentLevel = level;
  document.querySelectorAll('.ftab').forEach(t => t.classList.remove('active'));
  const ftabs = document.querySelectorAll('.ftab');
  const map2 = {'All':0,'Beginner':1,'Intermediate':2,'Advanced':3};
  if(map2[level] !== undefined) ftabs[map2[level]].classList.add('active');
  const lt = document.getElementById('levelTag');
  if(level === 'All'){ lt.style.display='none'; } else { lt.style.display=''; lt.innerHTML=`${level} <button onclick="resetLevel()">×</button>`; }
  render();
}

function resetLevel(){
  currentLevel='All';
  ['cb-all','cb-beg','cb-int','cb-adv'].forEach(id=>{
    const cb=document.getElementById(id); if(cb) cb.checked=(id==='cb-all');
  });
  document.querySelectorAll('.ftab').forEach((t,i)=>t.classList.toggle('active',i===0));
  document.getElementById('levelTag').style.display='none';
  render();
}

function setSort(v){ currentSort=v; render(); }

function setView(v){
  currentView=v;
  document.getElementById('vgrid').classList.toggle('active', v==='grid');
  document.getElementById('vlist').classList.toggle('active', v==='list');
  render();
}

function doSearch(){
  query = document.getElementById('searchInput').value.trim();
  render();
}
document.getElementById('searchInput').addEventListener('keydown', e => { if(e.key==='Enter') doSearch(); });

render();*/

import { useState, useRef, useEffect } from "react";

const programs = [
  {
    id: 1,
    image: "https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Dermatology",
    badge: "Popular",
    title: "PG Diploma in Dermatology",
    subtitle: "Advanced Clinical Training",
    duration: "12 Months",
    lectures: "120+",
    mode: "Online",
    level: "Postgraduate",
    rating: 4.9,
    students: 1240,
    price: "Contact Us",
  },
  {
    id: 2,
    image: "https://images.pexels.com/photos/3997989/pexels-photo-3997989.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Dermatology",
    badge: "New",
    title: "Diploma in Aesthetic & Cosmetic Dermatology",
    subtitle: "Aesthetic Medicine",
    duration: "6 Months",
    lectures: "80+",
    mode: "Online",
    level: "Certificate",
    rating: 4.8,
    students: 870,
    price: "Contact Us",
  },
  {
    id: 3,
    image: "https://images.pexels.com/photos/8460157/pexels-photo-8460157.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Dermatology",
    title: "Fellowship in Clinical Dermatology",
    subtitle: "Clinical Expertise",
    duration: "18 Months",
    lectures: "200+",
    mode: "Hybrid",
    level: "Fellowship",
    rating: 4.7,
    students: 530,
    price: "Contact Us",
  },
  {
    id: 4,
    image: "https://images.pexels.com/photos/5207082/pexels-photo-5207082.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Dermatology",
    title: "Certificate in Pediatric Dermatology",
    subtitle: "Pediatric Specialization",
    duration: "4 Months",
    lectures: "50+",
    mode: "Online",
    level: "Certificate",
    rating: 4.6,
    students: 320,
    price: "Contact Us",
  },
  {
    id: 5,
    image: "https://images.pexels.com/photos/159211/headache-pain-pills-medication-159211.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Dermatology",
    badge: "Trending",
    title: "Advanced Dermatopharmacology",
    subtitle: "Pharmacology & Therapeutics",
    duration: "3 Months",
    lectures: "40+",
    mode: "Online",
    level: "Advanced",
    rating: 4.8,
    students: 410,
    price: "Contact Us",
  },
  {
    id: 6,
    image: "https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Dermatology",
    title: "Research in Dermatology",
    subtitle: "Clinical Research",
    duration: "6 Months",
    lectures: "60+",
    mode: "Online",
    level: "Research",
    rating: 4.5,
    students: 190,
    price: "Contact Us",
  },
  {
    id: 7,
    image: "https://images.pexels.com/photos/4226119/pexels-photo-4226119.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Dermatology",
    title: "Dermoscopy and Skin Imaging",
    subtitle: "Diagnostic Skills",
    duration: "2 Months",
    lectures: "30+",
    mode: "Online",
    level: "Certificate",
    rating: 4.7,
    students: 275,
    price: "Contact Us",
  },
  {
    id: 8,
    image: "https://images.pexels.com/photos/7659564/pexels-photo-7659564.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Dermatology",
    badge: "New",
    title: "Trichology and Hair Disorders",
    subtitle: "Hair and Scalp Medicine",
    duration: "3 Months",
    lectures: "45+",
    mode: "Online",
    level: "Certificate",
    rating: 4.6,
    students: 340,
    price: "Contact Us",
  },
  {
    id: 9,
    image: "https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Dermatology",
    title: "Wound Care and Dermatological Surgery",
    subtitle: "Surgical Dermatology",
    duration: "5 Months",
    lectures: "70+",
    mode: "Hybrid",
    level: "Advanced",
    rating: 4.8,
    students: 215,
    price: "Contact Us",
  },
];

const badgeColor = {
  Popular: { bg: "#fff3e0", color: "#e65100" },
  New: { bg: "#e8f5e9", color: "#2e7d32" },
  Trending: { bg: "#fce4ec", color: "#c62828" },
};

const levelColor = {
  Postgraduate: { bg: "#ede7f6", color: "#4527a0" },
  Certificate: { bg: "#e3f2fd", color: "#1565c0" },
  Fellowship: { bg: "#e8f5e9", color: "#2e7d32" },
  Advanced: { bg: "#fce4ec", color: "#c62828" },
  Research: { bg: "#fff8e1", color: "#f57f17" },
};

function StarRating({ rating }) {
  return (
    <span style={{ display: "flex", alignItems: "center", gap: 3 }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} width="11" height="11" viewBox="0 0 24 24"
          fill={s <= Math.round(rating) ? "#f59e0b" : "#e5e7eb"}
          stroke={s <= Math.round(rating) ? "#f59e0b" : "#d1d5db"}
          strokeWidth="1">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
      <span style={{ fontSize: 11.5, color: "#6b7280", fontWeight: 600, marginLeft: 2 }}>{rating}</span>
    </span>
  );
}

function ProgramCard({ prog, delay }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [hov, setHov] = useState(false);
  const [imgHov, setImgHov] = useState(false);
  const [btnHov, setBtnHov] = useState(false);
  const [wishHov, setWishHov] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const lc = levelColor[prog.level] || levelColor.Certificate;
  const bc = prog.badge ? badgeColor[prog.badge] : null;

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: "#fff",
        borderRadius: 14,
        overflow: "hidden",
        border: hov ? "1px solid #c7d2fe" : "1px solid #e9e5de",
        cursor: "pointer",
        opacity: visible ? 1 : 0,
        transform: visible
          ? hov ? "translateY(-5px)" : "translateY(0)"
          : "translateY(24px)",
        boxShadow: hov
          ? "0 16px 40px rgba(10,22,40,0.13)"
          : "0 2px 8px rgba(10,22,40,0.05)",
        transition: `opacity 0.55s ease ${delay}s, transform 0.28s ease, box-shadow 0.28s ease, border-color 0.2s ease`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Image */}
      <div
        onMouseEnter={() => setImgHov(true)}
        onMouseLeave={() => setImgHov(false)}
        style={{ position: "relative", overflow: "hidden", height: 190 }}
      >
        <img
          src={prog.image}
          alt={prog.title}
          style={{
            width: "100%", height: "100%", objectFit: "cover", display: "block",
            transform: imgHov ? "scale(1.06)" : "scale(1)",
            transition: "transform 0.45s ease",
          }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(10,22,40,0.45) 0%, transparent 50%)",
        }} />

        {/* Mode chip on image */}
        <div style={{
          position: "absolute", bottom: 12, left: 12,
          background: "rgba(255,255,255,0.95)",
          borderRadius: 20, padding: "3px 10px",
          fontSize: 11, fontWeight: 700, color: "#0a1628",
          display: "flex", alignItems: "center", gap: 4,
          backdropFilter: "blur(4px)",
        }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="2.5">
            <circle cx="12" cy="12" r="10"/>
            <line x1="2" y1="12" x2="22" y2="12"/>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
          </svg>
          {prog.mode}
        </div>

        {/* Badge */}
        {bc && (
          <div style={{
            position: "absolute", top: 12, left: 12,
            background: bc.bg, color: bc.color,
            fontSize: 10, fontWeight: 700, letterSpacing: "0.8px",
            textTransform: "uppercase", padding: "4px 10px", borderRadius: 20,
          }}>
            {prog.badge}
          </div>
        )}

        {/* Wishlist */}
        <button
          onMouseEnter={() => setWishHov(true)}
          onMouseLeave={() => setWishHov(false)}
          style={{
            position: "absolute", top: 10, right: 10,
            background: wishHov ? "#fee2e2" : "rgba(255,255,255,0.9)",
            border: "none", borderRadius: "50%",
            width: 32, height: 32, display: "flex", alignItems: "center",
            justifyContent: "center", cursor: "pointer",
            transition: "background 0.2s",
            backdropFilter: "blur(4px)",
          }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill={wishHov ? "#ef4444" : "none"} stroke={wishHov ? "#ef4444" : "#6b7280"} strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>

      {/* Body */}
      <div style={{ padding: "18px 20px 20px", display: "flex", flexDirection: "column", flex: 1 }}>

        {/* Top row: category + level */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: "#0d9488", letterSpacing: "0.8px", textTransform: "uppercase" }}>
            {prog.category}
          </span>
          <span style={{
            ...lc, fontSize: 10, fontWeight: 700, letterSpacing: "0.6px",
            textTransform: "uppercase", padding: "3px 9px", borderRadius: 20,
          }}>
            {prog.level}
          </span>
        </div>

        {/* Title */}
        <h3 style={{
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: "1rem", color: "#0a1628",
          lineHeight: 1.4, marginBottom: 4, fontWeight: 700,
        }}>
          {prog.title}
        </h3>
        <p style={{ fontSize: 12, color: "#9ca3af", fontWeight: 400, marginBottom: 14 }}>
          {prog.subtitle}
        </p>

        {/* Stats row */}
        <div style={{
          display: "flex", gap: 0,
          background: "#f8f7f4", borderRadius: 10,
          overflow: "hidden", marginBottom: 14,
        }}>
          {[
            { icon: (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
            ), label: prog.duration },
            { icon: (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="2.5">
                <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>
              </svg>
            ), label: prog.lectures },
            { icon: (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="2.5">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            ), label: prog.students.toLocaleString() },
          ].map((item, i) => (
            <div key={i} style={{
              flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
              gap: 5, padding: "8px 4px",
              borderRight: i < 2 ? "1px solid #ede9e0" : "none",
            }}>
              {item.icon}
              <span style={{ fontSize: 11.5, color: "#374151", fontWeight: 600 }}>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Rating */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <StarRating rating={prog.rating} />
          <span style={{ fontSize: 11, color: "#9ca3af" }}>{prog.students.toLocaleString()} enrolled</span>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "#f0ece4", marginBottom: 16 }} />

        {/* CTA */}
        <div style={{ display: "flex", gap: 8, marginTop: "auto" }}>
          <button
            onMouseEnter={() => setBtnHov(true)}
            onMouseLeave={() => setBtnHov(false)}
            style={{
              flex: 1, background: btnHov ? "#0b7a70" : "#0d9488",
              color: "#fff", border: "none", padding: "10px 0",
              borderRadius: 8, fontSize: 13, fontWeight: 700,
              cursor: "pointer", fontFamily: "inherit",
              transform: btnHov ? "scale(1.01)" : "scale(1)",
              transition: "background 0.2s, transform 0.15s",
            }}
          >
            Enroll Now
          </button>
          <button style={{
            background: "#f3f4f6", color: "#374151", border: "none",
            padding: "10px 14px", borderRadius: 8, fontSize: 12,
            fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
            transition: "background 0.2s",
          }}
            onMouseEnter={(e) => e.currentTarget.style.background = "#e5e7eb"}
            onMouseLeave={(e) => e.currentTarget.style.background = "#f3f4f6"}
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [search, setSearch] = useState("der");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("Popular");
  const [inputFocus, setInputFocus] = useState(false);

  const filters = ["All", "Certificate", "Postgraduate", "Fellowship", "Advanced"];
  const sorts = ["Popular", "Newest", "Rating", "Duration"];

  const filtered = programs.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || p.level === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div style={{ background: "#f5f4f0", minHeight: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>

      {/* Search bar + filter bar */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e9e5de", padding: "20px 32px 0" }}>

        {/* Search input row */}
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18, flexWrap: "wrap" }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 10,
              background: inputFocus ? "#fff" : "#f8f7f4",
              border: inputFocus ? "1.5px solid #0d9488" : "1.5px solid #e9e5de",
              borderRadius: 10, padding: "10px 16px", flex: "1 1 260px",
              maxWidth: 440, transition: "border-color 0.2s, background 0.2s",
              boxShadow: inputFocus ? "0 0 0 3px rgba(13,148,136,0.1)" : "none",
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onFocus={() => setInputFocus(true)}
                onBlur={() => setInputFocus(false)}
                placeholder="Search programs..."
                style={{
                  border: "none", outline: "none", fontSize: 14, color: "#0a1628",
                  background: "transparent", fontFamily: "inherit", width: "100%",
                }}
              />
              {search && (
                <button onClick={() => setSearch("")} style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af", padding: 0, lineHeight: 1 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              )}
            </div>

            <span style={{ fontSize: 13.5, color: "#6b7280", fontWeight: 500, whiteSpace: "nowrap" }}>
              <span style={{ color: "#0a1628", fontWeight: 700 }}>{filtered.length}</span> programs found
            </span>

            {/* Sort */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: "auto" }}>
              <span style={{ fontSize: 12, color: "#9ca3af", fontWeight: 500 }}>Sort by:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                style={{
                  border: "1.5px solid #e9e5de", borderRadius: 8, padding: "7px 12px",
                  fontSize: 13, color: "#374151", fontFamily: "inherit",
                  background: "#fff", cursor: "pointer", outline: "none",
                }}
              >
                {sorts.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {/* Filter tabs */}
          <div style={{ display: "flex", gap: 4, overflowX: "auto", paddingBottom: 0 }}>
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: "9px 18px",
                  borderRadius: "8px 8px 0 0",
                  border: "none",
                  background: filter === f ? "#0d9488" : "transparent",
                  color: filter === f ? "#fff" : "#6b7280",
                  fontSize: 13, fontWeight: filter === f ? 700 : 500,
                  cursor: "pointer", fontFamily: "inherit",
                  whiteSpace: "nowrap",
                  borderBottom: filter === f ? "2px solid #0d9488" : "2px solid transparent",
                  transition: "all 0.18s ease",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results grid */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 24px 60px" }}>

        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px", color: "#9ca3af" }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="1.5" style={{ marginBottom: 16 }}>
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <p style={{ fontSize: 16, fontWeight: 600, color: "#6b7280", marginBottom: 6 }}>No programs found</p>
            <p style={{ fontSize: 13 }}>Try adjusting your search or filter</p>
          </div>
        ) : (
          <>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
              gap: 24,
            }}>
              {filtered.map((prog, i) => (
                <ProgramCard key={prog.id} prog={prog} delay={i * 0.06} />
              ))}
            </div>

            {/* Load more */}
            <div style={{ textAlign: "center", marginTop: 48 }}>
              <button style={{
                background: "#fff", border: "1.5px solid #e9e5de",
                color: "#374151", padding: "12px 36px", borderRadius: 10,
                fontSize: 14, fontWeight: 600, cursor: "pointer",
                fontFamily: "inherit", transition: "border-color 0.2s, color 0.2s",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#0d9488"; e.currentTarget.style.color = "#0d9488"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#e9e5de"; e.currentTarget.style.color = "#374151"; }}
              >
                Load More Programs
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}