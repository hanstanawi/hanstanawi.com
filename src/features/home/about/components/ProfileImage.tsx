import Image from 'next/image';
import Circles from 'public/assets/circles-2.svg';
import profileImage from 'public/images/profile.jpg';

const ProfileImage = () => {
  return (
    <div className="relative w-full pt-2.5 md:w-9/12 lg:w-1/2">
      <Image
        src={profileImage}
        alt="profile"
        height={500}
        width={600}
        placeholder="blur"
        sizes="(min-width: 1280px) 544px, (min-width: 1024px) 416px, (min-width: 768px) 504px, (min-width: 640px) 512px, (min-width: 384px) 336px, calc(100vw - 48px)"
        className="aspect-[6/5] h-auto w-full object-cover"
      />
      <div className="absolute -bottom-20 -right-8 hidden opacity-50 dark:hidden lg:block">
        <Circles />
      </div>
    </div>
  );
};

export default ProfileImage;
