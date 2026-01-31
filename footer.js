class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        .footer-link {
          transition: all 0.2s ease;
        }
        .footer-link:hover {
          color: #4CAF50;
          transform: translateX(3px);
        }
        .social-icon {
          transition: all 0.3s ease;
        }
        .social-icon:hover {
          transform: translateY(-3px);
          color: #4CAF50;
        }
      </style>
      <footer class="bg-gray-800 text-white py-12 px-4">
        <div class="container mx-auto">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div class="flex items-center space-x-2 mb-4">
                <i data-feather="sun" class="w-8 h-8 text-green-400"></i>
                <span class="text-2xl font-bold">FarmConnect</span>
              </div>
              <p class="text-gray-400 mb-4">Connecting farmers directly with buyers for a fairer agricultural ecosystem.</p>
              <div class="flex space-x-4">
                <a href="#" class="social-icon text-gray-400 hover:text-green-400">
                  <i data-feather="facebook" class="w-5 h-5"></i>
                </a>
                <a href="#" class="social-icon text-gray-400 hover:text-green-400">
                  <i data-feather="twitter" class="w-5 h-5"></i>
                </a>
                <a href="#" class="social-icon text-gray-400 hover:text-green-400">
                  <i data-feather="instagram" class="w-5 h-5"></i>
                </a>
                <a href="#" class="social-icon text-gray-400 hover:text-green-400">
                  <i data-feather="linkedin" class="w-5 h-5"></i>
                </a>
              </div>
            </div>
            
            <div>
              <h3 class="text-lg font-semibold mb-4">Quick Links</h3>
              <ul class="space-y-2">
                            <li><a href="index.html" class="footer-link text-gray-400 hover:text-green-400 flex items-center"><i data-feather="chevron-right" class="w-4 h-4 mr-2"></i> Home</a></li>
                            <li><a href="marketplace.html" class="footer-link text-gray-400 hover:text-green-400 flex items-center"><i data-feather="chevron-right" class="w-4 h-4 mr-2"></i> Marketplace</a></li>
                            <li><a href="market.html" class="footer-link text-gray-400 hover:text-green-400 flex items-center"><i data-feather="chevron-right" class="w-4 h-4 mr-2"></i> Market Prices</a></li>
                            <li><a href="weather.html" class="footer-link text-gray-400 hover:text-green-400 flex items-center"><i data-feather="chevron-right" class="w-4 h-4 mr-2"></i> Weather</a></li>
                            <li><a href="experts.html" class="footer-link text-gray-400 hover:text-green-400 flex items-center"><i data-feather="chevron-right" class="w-4 h-4 mr-2"></i> Experts</a></li>
</ul>
            </div>
            
            <div>
              <h3 class="text-lg font-semibold mb-4">Resources</h3>
              <ul class="space-y-2">
                <li><a href="blog.html" class="footer-link text-gray-400 hover:text-green-400 flex items-center"><i data-feather="chevron-right" class="w-4 h-4 mr-2"></i> Farming Blog</a></li>
                <li><a href="guides.html" class="footer-link text-gray-400 hover:text-green-400 flex items-center"><i data-feather="chevron-right" class="w-4 h-4 mr-2"></i> Growing Guides</a></li>
                <li><a href="faq.html" class="footer-link text-gray-400 hover:text-green-400 flex items-center"><i data-feather="chevron-right" class="w-4 h-4 mr-2"></i> FAQ</a></li>
                <li><a href="contact.html" class="footer-link text-gray-400 hover:text-green-400 flex items-center"><i data-feather="chevron-right" class="w-4 h-4 mr-2"></i> Contact Us</a></li>
              </ul>
            </div>
            
            <div>
              <h3 class="text-lg font-semibold mb-4">Newsletter</h3>
              <p class="text-gray-400 mb-4">Subscribe to get updates on market trends and farming tips.</p>
              <form id="newsletter-form" class="flex flex-col sm:flex-row gap-2">
                <input type="email" placeholder="Your email address" required
                  class="px-4 py-3 rounded-lg focus:outline-none text-gray-800 w-full sm:rounded-r-none">
                <button type="submit" class="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg sm:rounded-l-none font-medium whitespace-nowrap">
                  <span class="flex items-center justify-center gap-2">
                    <i data-feather="send" class="w-5 h-5"></i> Subscribe
                  </span>
                </button>
              </form>
<script>
                const form = this.shadowRoot.getElementById('newsletter-form');
                form.addEventListener('submit', (e) => {
                  e.preventDefault();
                  const email = form.querySelector('input').value;
                  showToast('Thanks for subscribing!', 'success');
                  form.reset();
                });
              </script>
</div>
          </div>
          
          <div class="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; ${new Date().getFullYear()} FarmConnect. All rights reserved.</p>
          </div>
        </div>
        
        <script>
          feather.replace();
        </script>
      </footer>
    `;
  }
}

customElements.define('custom-footer', CustomFooter);