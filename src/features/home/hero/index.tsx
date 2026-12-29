import SectionLayout from 'components/layouts/SectionLayout';
import SocialLinks from 'components/links/SocialLinks';
import Button from 'components/ui/Button';
import Link from 'next/link';
import Circles from 'public/assets/circles.svg';

const SUBTITLE = `I'm a full stack engineer specializing building things for web
and based in Rotterdam, Netherlands`;

const Hero = () => {
  const firstTitle = (
    <p className="pb-2 text-lg font-light text-gray-500 dark:text-tealGreen md:text-xl">
      Hi, my name is
    </p>
  );

  const secondTitle = (
    <h1 className="text-5xl text-black dark:text-gray-300 md:text-6xl lg:text-7xl">
      Hans Tanawi.
    </h1>
  );

  const subtitle = (
    <h2 className="w-11/12 pb-1 text-xl font-light text-black dark:text-gray-400 md:w-9/12 md:pb-4 md:text-2xl lg:text-3xl xl:w-2/3">
      {SUBTITLE}
    </h2>
  );

  const cta = (
    <div className="flex flex-col gap-y-2">
      <SocialLinks />
      <Link href={'/#featured'}>
        <Button sizeClasses="md:px-8 px-7 md:py-4 py-3 md:text-base text-sm">
          Check out my projects
        </Button>
      </Link>
    </div>
  );

  const items = [firstTitle, secondTitle, subtitle, cta];

  return (
    <SectionLayout id="hero">
      <div className="flex h-[100vh] flex-col items-start justify-center gap-y-2 pt-14">
        {items.map((item, i) => (
          <div key={i} className="z-10">
            {item}
          </div>
        ))}
      </div>
      <div className="absolute -right-32 top-0 hidden opacity-50 dark:hidden lg:block">
        <Circles />
      </div>
    </SectionLayout>
  );
};

export default Hero;
