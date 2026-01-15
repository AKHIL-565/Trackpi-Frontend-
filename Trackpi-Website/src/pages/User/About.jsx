import OurTeam from './OurTeam';
import PopUp from '../../components/User/PopUp';
import ConnectButtons from '../../components/ConnectButtons';
import HeaderBanner from '../../components/User/HeaderBanner';
import { Helmet } from 'react-helmet-async';
import Breadcrumbs from '../../components/Breadcrumbs';

function About() {
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     if (document.title !== 'Trackpi') {
  //       document.title = 'Trackpi';
  //     }
  //   }, 1000); // Check every 1 second

  //   return () => clearInterval(interval);
  // }, []);
  return (
    <>
    {/* helmet */}
      <Helmet>
      <title> Best Business Consultants in Kerala | Why Choose Trackpi</title>
     
      <meta
        name="description"
        content="Trackpi, one of the Business Consultants in Kerala, offers expert guidance, customized strategies, and sustainable growth solutions. Get in touch today!"
      />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.trackpi.in/about-trackpi" />
        <meta httpEquiv="Content-Language" content="en" />

        {/* Open Graph for social sharing */}
        <meta property="og:title" content="About Us | Trackpi - Business Consulting Firm in Kerala" />
        <meta
          property="og:description"
          content="Trackpi is one of Kerala's top consulting firms, helping businesses grow and offering freelance opportunities. Discover our story."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.trackpi.in/about-trackpi" />

      </Helmet>
      {/* helmet */}


      <div style={{ marginBottom: '-25px' }}>
        <Breadcrumbs />
      </div>{' '}
      <h1 className="hidden">About us</h1>

      <PopUp pageName={"aboutPage"}/>
      <HeaderBanner
        title="About Us"
        description="Trackpi is one of the best business consulting companies in Kerala, based in Kochi. We help businesses succeed by providing a strategic advantage over competitors with expert guidance. Trackpi also offers opportunities for freelance associates to earn and grow, becoming part of its organic and boundless freelance community."
        classname="bgTwo"
        brochureMain={true}
        noButton={true}
        class123={'headerbannerCenterContentOther'}
      />
      <section>
        <OurTeam />
      </section>
      <section className="mb-5"></section>
      <ConnectButtons />
    </>
  );
}

export default About;
