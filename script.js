// Scroll to top button
document.querySelector('.scroll-up').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Toggle mobile menu
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
}

// Testimonial slider logic
const testimonials = [
  {
    name: "Aarav Gupta",
    quote: "KJain.com has transformed my life. The coaching sessions helped me find clarity and purpose in my career.",
    img: "testimonial1.jpg",
  },
  {
    name: "Sara Mehta",
    quote: "Thanks to the compassionate coaching at KJain.com, I’ve regained control of my emotions and built a more positive mindset.",
    img: "testimonial2.jpg",
  },
  {
    name: "Rohan Singh",
    quote: "The sessions provided deep insights into my personal growth journey. Highly recommended!",
    img: "testimonial3.jpg",
  },
];

let currentIndex = 0;

function nextTestimonial() {
  currentIndex = (currentIndex + 1) % testimonials.length;
  const t = testimonials[currentIndex];

  document.getElementById("testimonial-img").src = t.img;
  document.getElementById("testimonial-name").textContent = t.name;
  document.getElementById("testimonial-quote").textContent = t.quote;

  // Update dots
  for (let i = 0; i < testimonials.length; i++) {
    document.getElementById(`dot-${i}`).classList.remove("active");
  }
  document.getElementById(`dot-${currentIndex}`).classList.add("active");
}
