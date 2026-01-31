class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        .navbar {
          transition: all 0.3s ease;
        }
        .navbar.scrolled {
          background-color: rgba(255, 255, 255, 0.95);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        .nav-link {
          position: relative;
          padding: 0.5rem 0;
          margin: 0 1rem;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: 0;
          left: 0;
          background-color: #4CAF50;
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .mobile-menu {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease-out;
        }
        .mobile-menu.open {
          max-height: 500px;
        }
        #mobile-menu-button {
          padding: 0.5rem;
          border-radius: 0.25rem;
          transition: all 0.3s ease;
        }
        #mobile-menu-button:hover {
          background-color: rgba(255,255,255,0.1);
        }
        @media (max-width: 768px) {
          .navbar {
            background-color: white;
            color: #1f2937;
          }
        }
</style>
      <nav class="navbar fixed w-full z-50 bg-white md:bg-transparent text-gray-800 md:text-white">
        <div class="container mx-auto px-4 py-4">
          <div class="flex justify-between items-center">
            <div class="flex items-center space-x-8">
                <a href="index.html" class="flex items-center space-x-2">
                    <i data-feather="sun" class="w-8 h-8 text-green-600"></i>
                    <span class="text-2xl font-bold">FarmConnect</span>
                </a>
                
                <!-- Desktop Navigation -->
                <div class="hidden md:flex space-x-8">
                    <a href="index.html" class="nav-link font-medium">Home</a>
                    <a href="marketplace.html" class="nav-link font-medium">Marketplace</a>
                    <a href="market.html" class="nav-link font-medium">Market Prices</a>
                    <a href="weather.html" class="nav-link font-medium">Weather</a>
                    <a href="experts.html" class="nav-link font-medium">Experts</a>
                    <a href="about.html" class="nav-link font-medium">About</a>
</div>
                </div>
            </div>
            
            <div class="hidden md:flex items-center space-x-4">
                <a href="login.html" class="px-4 py-2 rounded-lg font-medium hover:bg-white hover:text-green-800 transition duration-300">Login</a>
                <a href="register.html" class="bg-white text-green-800 px-6 py-2 rounded-lg font-medium hover:bg-green-100 transition duration-300">Register</a>
            </div>
<!-- Mobile menu button -->
            <button id="mobile-menu-button" class="md:hidden focus:outline-none p-2 rounded-md hover:bg-gray-100">
              <i data-feather="menu" class="w-6 h-6"></i>
            </button>
</div>
          
          <!-- Mobile Navigation -->
          <div id="mobile-menu" class="mobile-menu md:hidden mt-4">
            <div class="flex flex-col space-y-4 py-4">
                    <a href="index.html" class="nav-link font-medium">Home</a>
                    <a href="marketplace.html" class="nav-link font-medium">Marketplace</a>
                    <a href="market.html" class="nav-link font-medium">Market Prices</a>
                    <a href="weather.html" class="nav-link font-medium">Weather</a>
                    <a href="experts.html" class="nav-link font-medium">Experts</a>
                    <a href="about.html" class="nav-link font-medium">About</a>
<div class="pt-4 border-t border-gray-200">
                <a href="login.html" class="block w-full text-center px-4 py-2 rounded-lg font-medium bg-white text-green-800 mb-2">Login</a>
                <a href="register.html" class="block w-full text-center px-4 py-2 rounded-lg font-medium bg-green-600 text-white">Register</a>
              </div>
            </div>
          </div>
        </div>
      </nav>
      
      <script>
        // Handle mobile menu toggle
        const menuButton = this.shadowRoot.getElementById('mobile-menu-button');
        const mobileMenu = this.shadowRoot.getElementById('mobile-menu');
        
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
            const icon = menuButton.querySelector('i');
            if (mobileMenu.classList.contains('open')) {
                icon.setAttribute('data-feather', 'x');
            } else {
                icon.setAttribute('data-feather', 'menu');
            }
            feather.replace();
        });
// Change navbar style on scroll
          const navbar = this.shadowRoot.querySelector('.navbar');
          window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
              navbar.classList.add('scrolled');
              navbar.classList.remove('text-white');
              navbar.classList.add('text-gray-800');
            } else {
              navbar.classList.remove('scrolled');
              if (window.innerWidth > 768) {
                navbar.classList.remove('text-gray-800');
                navbar.classList.add('text-white');
              }
            }
          });
          
          // Initialize feather icons
          feather.replace();
        });
      </script>
    `;
  }
}

customElements.define('custom-navbar', CustomNavbar);