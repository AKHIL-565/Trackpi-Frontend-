import { useState, useEffect } from 'react';
import '../../CSS/sidebar.css';
import { NavLink } from 'react-router-dom';
import { SiMedium } from 'react-icons/si';

function Sidebar() {
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const sidebar = document.querySelector('.sidebar');
      const footer = document.querySelector('footer');

      if (!sidebar || !footer) return;

      const footerRect = footer.getBoundingClientRect();

      if (footerRect.top <= window.innerHeight) {
        setIsSidebarVisible(false); 
      } else {
        setIsSidebarVisible(true); 
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className={`sidebar ${isSidebarVisible ? '' : 'hidden'}`}>
      <nav>
        <ul>
          <li>
          <a
              href="https://www.instagram.com/trackpi_official"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Instagram page"
              
            >
              <i className="fab fa-instagram" aria-hidden="true"></i><span>Instagram</span>
            </a>
          </li>
          <li>
          <a
              href="https://www.facebook.com/profile.php?id=61565947096778"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Facebook page"
              
            >
              <i className="fab fa-facebook-f" aria-hidden="true"></i> <span>Facebook</span>
            </a>
          </li>
          <li>
          <a
              href="https://www.youtube.com/@trackpi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our YouTube channel"
              
            >
              <i className="fab fa-youtube" aria-hidden="true"></i> 
           
            <span>YouTube</span>
            </a>
          </li>
          <li>
          <a
              href="https://www.linkedin.com/company/trackpi-private-limited/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our LinkedIn"
             
            >
              <i className="fab fa-linkedin-in" aria-hidden="true"></i>
            <span>LinkedIn</span>
            </a>
          </li>
          <li>
            
          
           <a
           href="https://www.quora.com/profile/Trackpi-Private-Limited?q=trackpi"
           target="_blank"
           rel="noopener noreferrer"
           aria-label="Visit our Quora"
          
         >
           <i className="fab fa-quora" aria-hidden="true"></i>
            <span>Quora</span>
            </a>
          </li>
          <li>
          <a
              href="https://trackpi.blogspot.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Blogger"
             
            >
              <i className="fab fa-blogger-b" aria-hidden="true"></i>
            <span>Blogger</span>
            </a>
          </li>
          <li>
          <NavLink
             aria-label="Visit our Medium"
            onClick={() => window.open('https://medium.com/@trackpi', '_blank')}>
              <i>
                <SiMedium style={{ color: 'black', background: 'white', borderRadius: '50px', border: 'none', scale: '1.3' }} />
              </i>
              <span>Medium</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar;
