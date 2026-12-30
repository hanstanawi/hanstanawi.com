import { cn } from 'lib/utils.lib';
import Image from 'next/image';
import Link from 'next/link';
import { Project } from 'types/projects.type';

type ProjectImageProps = {
  isOdd: boolean;
  project: Project;
};

type OverlayProps = {
  isOdd: boolean;
};

const Overlay = ({ isOdd }: OverlayProps) => {
  return (
    <div
      className={cn(
        'absolute left-0 top-0 z-10 hidden h-full w-full rounded-md from-black to-transparent opacity-20 transition duration-500 md:block md:hover:opacity-0',
        isOdd ? 'bg-gradient-to-l' : 'bg-gradient-to-r',
      )}
    ></div>
  );
};

const ProjectImage = ({ project }: ProjectImageProps) => {
  return (
    <Link
      href={project.demoUrl}
      className="relative flex h-full w-full cursor-pointer items-center md:w-11/12 lg:w-9/12 xl:w-8/12"
      target={'_blank'}
    >
      <Image
        src={project.imageSrc}
        alt={project.id}
        width={1450}
        height={770}
        className="aspect-[1450/770] h-auto w-full rounded-md"
        placeholder="blur"
        sizes="(min-width: 1280px) 567px, (min-width: 1024px) 414px, (min-width: 768px) 616px, (min-width: 640px) 512px, (min-width: 384px) 336px, calc(100vw - 48px)"
      />
    </Link>
  );
};

export default ProjectImage;
