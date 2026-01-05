class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    background-color: #1a1a1a;
                    color: #a1a1aa;
                }
                
                footer {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 3rem 2rem;
                }
                
                .footer-content {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 2rem;
                    margin-bottom: 2rem;
                }
                
                .footer-section h3 {
                    color: #f59e0b;
                    font-size: 1.25rem;
                    margin-bottom: 1rem;
                    font-weight: 600;
                }
                
                .footer-section ul {
                    list-style: none;
                    padding: 0;
                }
                
                .footer-section li {
                    margin-bottom: 0.5rem;
                }
                
                .footer-section a {
                    color: inherit;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                
                .footer-section a:hover {
                    color: #f59e0b;
                }
                
                .social-links {
                    display: flex;
                    gap: 1rem;
                }
                
                .social-links a {
                    color: #a1a1aa;
                    transition: all 0.3s ease;
                    padding: 0.5rem;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                .social-links a:hover {
                    color: #f59e0b;
                    background-color: rgba(245, 158, 11, 0.1);
                    transform: translateY(-2px);
                }
                
                .copyright {
                    text-align: center;
                    padding-top: 2rem;
                    border-top: 1px solid #2d2d2d;
                    font-size: 0.875rem;
                }
                
                @media (max-width: 768px) {
                    .footer-content {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
            <footer>
                <div class="footer-content">
                    <div class="footer-section">
                        <h3>Al-Barakah</h3>
                <p>Where culinary dreams become reality. Experience the art of fine dining with us.</p>
                    </div>
                    <div class="footer-section">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#menu">Our Menu</a></li>
                            <li><a href="#reservation">Reservations</a></li>
                            <li><a href="#contact">Contact</a></li>
</ul>
                    </div>
                    <div class="footer-section">
                        <h3>Contact</h3>
                        <ul>
                            <li>Al-Barakah Street</li>
                            <li>Dubai Marina, Dubai, UAE</li>
                            <li>+971 4 123-4567</li>
                            <li>info@albarakah.com</li>
                        </ul>
                    </div>
                    <div class="footer-section">
                        <h3>Follow Us</h3>
                        <div class="social-links">
                            <a href="https://instagram.com/albarakah_restaurant" target="_blank" rel="noopener noreferrer" title="Follow us on Instagram">
                                <i data-feather="instagram"></i>
                            </a>
                            <a href="https://facebook.com/albarakah.restaurant" target="_blank" rel="noopener noreferrer" title="Like us on Facebook">
                                <i data-feather="facebook"></i>
                            </a>
                            <a href="https://twitter.com/albarakah_rest" target="_blank" rel="noopener noreferrer" title="Follow us on Twitter">
                                <i data-feather="twitter"></i>
                            </a>
                            <a href="https://wa.me/971412345678" target="_blank" rel="noopener noreferrer" title="Contact us on WhatsApp">
                                <i data-feather="message-circle"></i>
                            </a>
                        </div>
                    </div>
                </div>
                <div class="copyright">
                    <p>&copy; ${new Date().getFullYear()} Al-Barakah. All rights reserved.</p>
                </div>
            </footer>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);