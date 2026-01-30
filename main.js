// HERO SLIDER
const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".right");
const prevBtn = document.querySelector(".left");
let index = 0;

function showSlide(i){
  slides.forEach(s=>s.classList.remove("active"));
  slides[i].classList.add("active");
}
function nextSlide(){
  index = (index + 1) % slides.length;
  showSlide(index);
}
function prevSlide(){
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}
setInterval(nextSlide, 3500);
nextBtn.onclick = nextSlide;
prevBtn.onclick = prevSlide;

// MOBILE MENU
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.getElementById("closeMenu");

hamburger.onclick = () => mobileMenu.style.transform = "translateX(0)";
closeMenu.onclick = () => mobileMenu.style.transform = "translateX(100%)";

// MOBILE DROPDOWNS
document.querySelectorAll(".mobile-toggle").forEach(btn=>{
  btn.onclick=()=>{
    const parent = btn.parentElement;
    parent.classList.toggle("open");
    const sub = btn.nextElementSibling;
    sub.style.display = sub.style.display==="flex"?"none":"flex";
  };
});












  const reveals = document.querySelectorAll(".reveal");

  function revealOnScroll() {
    reveals.forEach(el => {
      const top = el.getBoundingClientRect().top;
      const winHeight = window.innerHeight;
      if (top < winHeight - 100) {
        el.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();





const tickerMessages = [
  "Shaking off the working week! What’s on the agenda for the weekend?",
  "Admissions are open now — apply to Aruzo University today.",
  "Explore campus life, events, and student opportunities."
];

let tickerIndex = 0; // ✅ renamed (no conflict)

const tickerTextEl = document.getElementById("tickerText");

document.getElementById("next").onclick = () => changeTicker(1);
document.getElementById("prev").onclick = () => changeTicker(-1);

function changeTicker(step) {
  tickerIndex = (tickerIndex + step + tickerMessages.length) % tickerMessages.length;

  tickerTextEl.style.opacity = 0;
  tickerTextEl.style.transform = "translateY(6px)";

  setTimeout(() => {
    tickerTextEl.textContent = tickerMessages[tickerIndex];
    tickerTextEl.style.opacity = 1;
    tickerTextEl.style.transform = "translateY(0)";
  }, 250);
}




const tabData = {
  benefits: {
    img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f",
    title: "Why Choose Aruzo University?",
    text: "Aruzo University provides students with a future-ready education built on academic excellence and innovation. Our programs combine theoretical knowledge with practical application through modern classrooms and digital learning resources. Experienced faculty guide students using interactive teaching methods and real-world case studies. Career-focused learning prepares graduates for global opportunities. Strong academic support encourages confidence and leadership. Industry exposure enhances employability and skills. Students develop critical thinking and creativity. Ethical values are integrated into learning. A collaborative campus culture supports growth. Personalized mentoring strengthens academic success. Graduates are career-ready. Education here leads to lifelong achievement."
  },

  development: {
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    title: "Self Development & Leadership",
    text: "Self development is central to student life at Aruzo University. Education extends beyond textbooks into personal growth and leadership building. Students enhance communication and decision-making skills through workshops and seminars. Mentorship programs help identify strengths and areas of improvement. Team projects encourage collaboration and confidence. Career guidance supports long-term planning. Internship exposure builds professionalism and adaptability. Students learn time management and resilience. Personal reflection improves clarity and focus. Leadership values are cultivated consistently. Growth is holistic and continuous. Graduates emerge confident and capable."
  },

  spirituality: {
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7",
    title: "Spirituality & Core Values",
    text: "Aruzo University supports spiritual awareness as part of holistic education. Students are encouraged to maintain balance between academic and personal life. Ethical principles guide daily interactions and learning. Cultural diversity is respected and celebrated. Mindfulness practices enhance emotional stability. Community initiatives promote compassion and service. Students develop empathy and social responsibility. Reflection encourages purposeful living. A calm environment supports inner growth. Values-based education strengthens integrity. Personal awareness improves decision-making. Character development remains a priority."
  },

  alumni: {
    img: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b",
    title: "Strong Alumni Network",
    text: "The alumni network of Aruzo University connects graduates across industries worldwide. Alumni actively mentor and support current students. Networking events build professional relationships. Career talks share real-world experience. Alumni collaboration opens opportunities for growth. Graduates contribute knowledge back to the university. Lifelong learning keeps alumni engaged. Strong bonds continue after graduation. Industry guidance enhances career readiness. Alumni success reflects academic strength. Relationships remain meaningful and lasting. Together they build a strong legacy."
  }
};

const imgEl = document.getElementById("tabImage");
const titleEl = document.getElementById("tabTitle");
const textEl = document.getElementById("tabText");
const contentEl = document.getElementById("tabContent");
const buttons = document.querySelectorAll(".tab-btn");

/* load default */
textEl.textContent = tabData.benefits.text;

buttons.forEach(btn => {
  btn.addEventListener("click", () => {

    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    imgEl.classList.remove("active");
    contentEl.classList.remove("active");

    setTimeout(() => {
      const data = tabData[btn.dataset.tab];
      imgEl.src = data.img;
      titleEl.textContent = data.title;
      textEl.textContent = data.text;

      imgEl.classList.add("active");
      contentEl.classList.add("active");
    }, 200);
  });
});





  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll(".animate-on-scroll").forEach(el => {
    observer.observe(el);
  });
