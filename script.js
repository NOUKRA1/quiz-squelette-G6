const questions = [
  {q:"1. Combien d’os contient le squelette humain adulte ?", options:["150","206","250"], answer:1},
  {q:"2. Quel est l’os le plus long du corps humain ?", options:["Fémur","Humérus","Tibia"], answer:0},
  {q:"3. Quel os protège le cerveau ?", options:["Crâne","Sternum","Bassin"], answer:0},
  {q:"4. Combien de vertèbres composent la colonne vertébrale ?", options:["26","33","40"], answer:1},
  {q:"5. Quel est l’os situé dans la poitrine et attaché aux côtes ?", options:["Clavicule","Sternum","Radius"], answer:1},
  {q:"6. Quels os constituent l’avant-bras ?", options:["Fémur & Tibia","Radius & Ulna","Humérus & Scapula"], answer:1},
  {q:"7. Quelle partie du squelette soutient le tronc ?", options:["Cage thoracique","Colonne vertébrale","Bassin"], answer:1},
  {q:"8. Où se situe la rotule ?", options:["Coude","Genou","Cheville"], answer:1},
  {q:"9. Quelle structure protège les poumons et le cœur ?", options:["Bassin","Crâne","Cage thoracique"], answer:2},
  {q:"10. L’articulation de l’épaule est formée par :", options:["Humérus & Scapula","Tibia & Fibula","Radius & Ulna"], answer:0},
  {q:"11. Combien de côtes a l’être humain ?", options:["10 paires","12 paires","14 paires"], answer:1},
  {q:"12. Quel os se trouve dans la cuisse ?", options:["Fémur","Tibia","Fibula"], answer:0},
  {q:"13. Quel os forme la mâchoire inférieure ?", options:["Maxillaire","Mandibule","Zygomatique"], answer:1},
  {q:"14. Comment s’appelle l’os du bras ?", options:["Humérus","Radius","Sternum"], answer:0},
  {q:"15. Quel est l’os le plus petit du corps ?", options:["Étrier","Phalange","Scaphoïde"], answer:0},
  {q:"16. Le squelette axial comprend :", options:["Membres","Crâne+Colonne+Thorax","Ceintures scapulaire et pelvienne"], answer:1},
  {q:"17. Le bassin est composé de :", options:["Deux os iliaques","Deux fémurs","Deux humérus"], answer:0},
  {q:"18. Les phalanges se trouvent dans :", options:["Doigts et orteils","Crâne","Sternum"], answer:0},
  {q:"19. Quelle articulation relie le crâne à la colonne ?", options:["Genou","Atlanto-occipitale","Sterno-claviculaire"], answer:1},
  {q:"20. Fonction principale du squelette ?", options:["Produire de l’oxygène","Soutenir et protéger","Contrôler les émotions"], answer:1}
];

const container = document.getElementById('quiz-container');
let userAnswers = JSON.parse(localStorage.getItem('quizAnswers')) || [];

// عرض الأسئلة
function renderQuiz(){
  container.innerHTML='';
  questions.forEach((q,i)=>{
    const qDiv = document.createElement('div');
    qDiv.className='question';
    qDiv.innerHTML=`<p>${q.q}</p>`;
    q.options.forEach((opt,j)=>{
      const label=document.createElement('label');
      label.className='choice';
      label.innerHTML=`<input type="radio" name="q${i}" value="${j}"> ${opt}`;
      if(userAnswers[i]==j) label.querySelector('input').checked=true;
      label.querySelector('input').addEventListener('change',()=>{
        userAnswers[i]=j;
        localStorage.setItem('quizAnswers',JSON.stringify(userAnswers));
      });
      qDiv.appendChild(label);
    });
    container.appendChild(qDiv);
  });
}

renderQuiz();

document.getElementById('resume-btn').onclick=renderQuiz;

// التصحيح
function corrigerQuiz(){
  let score=0;
  const labels=container.querySelectorAll('.choice');
  labels.forEach(l=>{
    l.classList.remove('correct','wrong');
    const inp=l.querySelector('input');
    const idx=parseInt(inp.value);
    const qIdx=parseInt(inp.name.replace('q',''));
    if(idx===questions[qIdx].answer) l.classList.add('correct');
    if(inp.checked && idx!==questions[qIdx].answer) l.classList.add('wrong');
    if(inp.checked && idx===questions[qIdx].answer) score++;
  });
  document.getElementById('resultat').innerHTML=`Votre score: ${score}/20`;
}

const corrigerBtn = document.createElement('button');
corrigerBtn.textContent='Corriger le quiz';
corrigerBtn.addEventListener('click',corrigerQuiz);
container.parentElement.appendChild(corrigerBtn);
