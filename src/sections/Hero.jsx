import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import HackerRoom from '../components/HackerRoom';
import CanvasLoader from '../components/CanvasLoader';
import { useMediaQuery } from 'react-responsive';
import { calculateSizes } from '../constants/index';
import Target from '../components/Target';
import ReactLogo from '../components/ReactLogo';
import Cube from '../components/Cube';
import Rings from '../components/Rings';
import HeroCamera from '../components/HeroCamera';
import Button from '../components/Button';

const Hero = () => {
  const isSmall = useMediaQuery({ maxWidth: 440 });
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 });

  const sizes = calculateSizes(isSmall, isMobile, isTablet);

  return (
    <section className="min-h-screen w-full flex flex-col relatie">
      <div className="w-full mx-auto flex flex-col sm:mt-36 mt-20 c-space gap-3 justify-center">
        <p className="sm:text-3xl text-xl font-medium text-white text-center font-generalsans ">
          Hi, I am Mindahun <span className="waving-hand">👋</span>
        </p>
        <div className="flex items-center justify-center gap-2">
          <p className="hero_tag text-gray_gradient line-clamp-2 leading-0 ">
            I help founders turn ideas into seamless digital experiences
          </p>
        </div>
      </div>
      <div className="w-full h-full absolute inset-0">
        <Canvas camera={{ position: [3, 2, 5], fov: 50 }}>
          <Suspense fallback={<CanvasLoader />}>
            <ambientLight intensity={0.4} />
            <directionalLight position={[10, 10, 10]} intensity={1} />

            <HeroCamera isMobile={isMobile}>
              <HackerRoom
                position={sizes.deskPosition}
                rotation={[0.3, -3.0, 0.0]}
                scale={sizes.deskScale}
              />
            </HeroCamera>

            <group>
              <Target position={sizes.targetPosition} />
              <ReactLogo position={sizes.reactLogoPosition} />
              <Cube position={sizes.cubePosition} />
              <Rings position={sizes.ringPosition} />
            </group>
          </Suspense>
        </Canvas>
      </div>
      <div className="absolute bottom-7 left-0 right-0 w-full z-10 c-space">
        <a href="#about" className="w-fit">
          <Button
            name="let's work together"
            isBeam
            containerClass="sm:w-fit w-full sm:min-w-96"
          />
        </a>
      </div>
    </section>
  );
};

export default Hero;
