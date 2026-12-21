import { BiDollar } from 'react-icons/bi';
import AdComponent from '../../components/GeneralComponents/AdComponent';
import { useAuth } from '../../utils/useAuth';
import { Link } from 'react-router-dom';
import { ActionType } from '../../types/ActionType';
import ContentButtonCard from '../../components/GeneralComponents/ContentButtonCard';
import browseHouses from '../../assets/browseHouses.jpg';
import sellHouse from '../../assets/sellHouse.jpg';
import Button from '../../components/GeneralComponents/Button';
import heroSection from '../../assets/heroSection.png';
import darkHeroSection from '../../assets/darkHeroSection.png';
import landingPageBackground from '../../assets/landingPageBackgroundImage.jpg';
import darkLandingPageBackground from '../../assets/darkLandingPageBackgroundImage.jpg';
import { useEffect } from 'react';

const HomePage = () => {
  const { user } = useAuth();

  useEffect(() => {
    if (typeof fetch !== 'undefined') {
      if (!sessionStorage.getItem('serverWarmed')) {
        fetch(`${import.meta.env.VITE_API_BASE_URL}/ping`).catch(() => {});
        sessionStorage.setItem('serverWarmed', 'true');
      }
    }
  }, []);

  return (
    <main className='relative flex flex-col justify-center items-center min-h-screen [&>*:nth-child(n+3)]:relative'>
      {/* Light mode background layer: sized to the screen, not the page */}
      <div
        className='fixed inset-0 bg-cover bg-[center_50%] block dark:hidden'
        style={{ backgroundImage: `url(${landingPageBackground})` }}
        aria-hidden='true'
      ></div>

      {/* Dark mode background layer */}
      <div
        className='fixed inset-0 bg-cover bg-[center_50%] hidden dark:block'
        style={{ backgroundImage: `url(${darkLandingPageBackground})` }}
        aria-hidden='true'
      ></div>

      {/* Descriptive slogan to lure users attraction */}
      <div className='w-1/2 md:w-1/3 lg:w-1/4 flex items-center justify-center mt-4 mb-12 lg:mt-6 lg:mb-8'>
        <img
          src={heroSection}
          alt='Hero section'
          className='block dark:hidden'
        />
        <img
          src={darkHeroSection}
          alt='Hero section for dark mode'
          className='hidden dark:block'
        />
      </div>
      {/* Render different main content if there is logged in user or not */}
      {user ? (
        <div className='flex flex-col lg:flex-row w-5/6 md:w-4/6 lg:w-5/6 xl:w-4/6 min-w-48 gap-6'>
          <ContentButtonCard
            link='browseProperties'
            buttonText='Browse properties'
            backgroundImage={browseHouses}
            addToClassName='left-10 !bg-blue-300 dark:!bg-sky-700'
          />
          <ContentButtonCard
            link={'/addProperty'}
            buttonText='Sell properties'
            backgroundImage={sellHouse}
            addToClassName='right-10 !bg-blue-950 dark:!bg-blue-900 text-gray-50'
          />
        </div>
      ) : (
        <div className='flex flex-col lg:flex-row w-5/6 md:w-4/6 lg:w-5/6 xl:w-4/6 min-w-48 gap-6'>
          <ContentButtonCard
            link='browseProperties'
            buttonText='Browse properties'
            backgroundImage={browseHouses}
            addToClassName='left-10 !bg-blue-300 dark:!bg-sky-700'
          />
          <Link
            to={'login'}
            state={{ action: ActionType.SignUp }}
            className={`relative transition duration-300 hover:scale-[1.02] min-h-[12rem] lg:min-h-[24rem] shadow-md shadow-slate-500 dark:shadow-slate-700 flex flex-1 justify-center items-center rounded-lg bg-[url('./assets/registerFront.png')] bg-cover bg-center `}
          >
            <Button ClassName='absolute -top-8 sm:-top-8 md:-top-10 lg:-top-11 right-10 !rounded-b-none !bg-blue-950 text-gray-50'>
              Register
            </Button>
          </Link>
        </div>
      )}
      {/* Render ad */}
      <AdComponent
        title='Mortgage Masters'
        message='Short on liquid assets? Mortgage Masters can solve your problems!'
        buttonText='Apply for loan'
        icon={BiDollar}
        addToClassName='mt-6 w-5/6 md:w-4/6 lg:w-5/6 xl:w-4/6'
      />
    </main>
  );
};

export default HomePage;
