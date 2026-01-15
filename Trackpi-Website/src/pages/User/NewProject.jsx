import { useEffect } from 'react';
import HeaderBanner from '../../components/User/HeaderBanner';
import { Container } from 'react-bootstrap';
import FormNewProject from '../../components/User/FormNewProject';
import ConnectButtons from '../../components/ConnectButtons';
import { Helmet } from 'react-helmet-async';
import Breadcrumbs from '../../components/Breadcrumbs';

const NewProject = () => {
  useEffect(() => {
    const interval = setInterval(() => {
      if (document.title !== 'Trackpi') {
        document.title = 'Trackpi';
      }
    }, 1000); // Check every 1 second

    return () => clearInterval(interval);
  }, []);
  return (
    <>
      <Helmet>
        <title>Business Consultant | New Project Submission - Trackpi</title>
        <meta
          name="description"
          content=" Got a business idea but unsure how to execute it? Submit your business idea to Trackpi and get expert guidance from management consultants in Kerala. Turn your vision into a successful business today!"
        />
        <meta name="robots" content="index, follow" />
      </Helmet>
      <div style={{ marginBottom: '-25px' }}>
        <Breadcrumbs />
      </div>{' '}
      <h1 className="hidden">Project Submission </h1>
      <div>
        <HeaderBanner
          title="Submit Your Business Idea, Let's Make It Happen!"
          description="Welcome to Trackpi's Project Submission page. We’re excited to collaborate with you and help bring your ideas to life. Please submit your project details below, and our team will get started on providing tailored solutions to drive your business forward"
          classname="bgSix"
          noButton={true}
          class123={'headerbannerCenterContentOther'}
        />
        <section className=" w-full px-2 sm:px-4 lg:px-20 xl:px-24 2xl:px-32 pb-8 mx-auto ">
          <Container className="flex flex-col ">
            <div className="w-full rounded ">
              <div>
                <h1 className="text-center mb-4  font-bold text-[#FFC100] text-[22px] md:text-3xl lg:text-4xl xl:text-[subHeading] 2xl:text-5xl">
                  Enter the Details
                </h1>
              </div>
              <FormNewProject />
            </div>
          </Container>
        </section>{' '}
        <ConnectButtons />
      </div>
    </>
  );
};

export default NewProject;
