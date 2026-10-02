

// Selects the hamburger button and the nav links list
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

// When the hamburger button is clicked, toggle the 'open' class
hamburger.addEventListener('click', function () {
  navLinks.classList.toggle('open');
});

// ---- 2. CLOSE MOBILE MENU WHEN A LINK IS CLICKED ----

const allNavLinks = document.querySelectorAll('.nav-link');

allNavLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    // Remove the 'open' class so the menu closes
    navLinks.classList.remove('open');
  });
});



// Add a slight shadow to the navbar when the user scrolls down
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', function () {
  if (window.scrollY > 30) {
    navbar.style.boxShadow = '0 4px 20px rgba(176, 125, 107, 0.1)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});


// ==========================
// CONTACT FORM
// ==========================

// Load saved form data when page opens
window.addEventListener('load', function () {

  const savedName = localStorage.getItem('contactName');
  const savedEmail = localStorage.getItem('contactEmail');
  const savedMessage = localStorage.getItem('contactMessage');

  if (savedName) {
    document.getElementById('name').value = savedName;
  }

  if (savedEmail) {
    document.getElementById('email').value = savedEmail;
  }

  if (savedMessage) {
    document.getElementById('message').value = savedMessage;
  }
});


// Runs when Send Message button is clicked
function handleFormSubmit() {

  // Get input values
  var name = document.getElementById('name').value.trim();
  var email = document.getElementById('email').value.trim();
  var message = document.getElementById('message').value.trim();

  var note = document.getElementById('form-note');

  // Save data in localStorage
  localStorage.setItem('contactName', name);
  localStorage.setItem('contactEmail', email);
  localStorage.setItem('contactMessage', message);

  // Validation
  if (name === '' || email === '' || message === '') {

    note.textContent = '⚠️ Please fill in all fields before sending.';
    note.style.color = '#c06050';

    return;
  }

  // Success message
  note.textContent =
    '✓ Thank you, ' + name + '! Your message was received.';

  note.style.color = '#5a9e6f';

  // Remove saved data after successful send
 

  // Clear inputs
  document.getElementById('name').value = '';
  document.getElementById('email').value = '';
  document.getElementById('message').value = '';
}


// The CSS already has scroll-behavior: smooth set on html.
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    var targetId  = this.getAttribute('href');
    var targetEl  = document.querySelector(targetId);

    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Highlights the correct nav link as the user scrolls through sections
var sections = document.querySelectorAll('section');

window.addEventListener('scroll', function () {
  var scrollPosition = window.scrollY + 100; // offset for navbar height

  sections.forEach(function (section) {
    var sectionTop    = section.offsetTop;
    var sectionHeight = section.offsetHeight;
    var sectionId     = section.getAttribute('id');

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      // Remove active styling from all links
      allNavLinks.forEach(function (link) {
        link.style.color = '';
      });
      // Add active styling to the matching link
      var activeLink = document.querySelector('.nav-link[href="#' + sectionId + '"]');
      if (activeLink) {
        activeLink.style.color = '#b07d6b'; // warm accent color
      }
    }
  });
});

