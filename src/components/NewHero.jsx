import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
gsap.registerPlugin(TextPlugin);

export default function Hero() {
  const starRefs = useRef([]);
  const techRefs = useRef([]);
  const textRef = useRef(null);

  const stars = [
    'assets/big-dipper-svgrepo-com.svg',
    'assets/black-sharpstar.png',
    'assets/star-svgrepo-com.svg',
    'assets/star.png',
  ];

  const techImages = [
    'tech-images/code-svgrepo-com.svg',
    'tech-images/django-svgrepo-com.svg',
    'tech-images/js-svgrepo-com.svg',
    'tech-images/nextjs-fill-svgrepo-com.svg',
    'tech-images/node-svgrepo-com.svg',
    'tech-images/react-router-svgrepo-com.svg',
    'tech-images/react-svgrepo-com.svg',
    'tech-images/tailwind-svgrepo-com.svg',
  ];

  useEffect(() => {
    // Tiny white dot stars (kept)
    document.querySelectorAll('.tiny-star').forEach((star) => {
      gsap.to(star, {
        x: () => gsap.utils.random(-80, 80),
        y: () => gsap.utils.random(-80, 80),
        duration: gsap.utils.random(4, 9),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });

    // Image stars random shimmering + movement
    starRefs.current.forEach((el) => {
      gsap.to(el, {
        filter: 'brightness(2)',
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });

      gsap.to(el, {
        x: () => gsap.utils.random(-200, 200),
        y: () => gsap.utils.random(-200, 200),
        duration: gsap.utils.random(6, 12),
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    });

    // Text split characters
    const text = textRef.current;
    const chars = text.innerText.split('');
    text.innerHTML = chars
      .map((c) => `<span class='char inline-block opacity-0'>${c}</span>`)
      .join('');

    gsap.to('.char', {
      opacity: 1,
      y: -12,
      delay: 0.1,
      stagger: 0.04,
      duration: 0.35,
      ease: 'power2.out',
    });

    // Tech slow float + sprint
    techRefs.current.forEach((el) => {
      // slow floating
      gsap.to(el, {
        y: () => gsap.utils.random(-20, 20),
        x: () => gsap.utils.random(-20, 20),
        duration: gsap.utils.random(3, 6),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // sprint effect every 10 seconds random
      setInterval(() => {
        gsap.fromTo(
          el,
          {
            x: gsap.utils.random(-500, 500),
            y: gsap.utils.random(-500, 500),
          },
          {
            x: 0,
            y: 0,
            duration: gsap.utils.random(0.3, 0.8),
            ease: 'power4.out',
          }
        );
      }, 10000);
    });
  }, []);

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-black text-white p-4">
      {/* Tiny original stars */}
      {Array.from({ length: 60 }).map((_, i) => (
        <div
          key={i}
          className="tiny-star w-1 h-1 bg-white rounded-full absolute"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        />
      ))}

      {/* Image Stars */}
      {stars.map((src, i) => (
        <img
          key={i}
          ref={(el) => (starRefs.current[i] = el)}
          src={src}
          className="absolute w-8 h-8 opacity-80 drop-shadow-[0_0_8px_#fff]"
          style={{
            top: `${Math.random() * 90}%`,
            left: `${Math.random() * 90}%`,
          }}
        />
      ))}

      {/* Text */}
      <div className="text-center max-w-3xl">
        <h1
          ref={textRef}
          className="text-4xl md:text-6xl font-extrabold leading-tight"
        >
          Hi, I am Mindahun 👋 I help founders turn ideas into seamless digital
          experiences
        </h1>
      </div>

      {/* Tech images */}
      <div className="absolute bottom-10 flex gap-6">
        {techImages.map((src, i) => (
          <img
            key={i}
            ref={(el) => (techRefs.current[i] = el)}
            src={src}
            className="w-10 h-10 md:w-14 md:h-14 opacity-90 drop-shadow-[0_0_6px_#00eaff]"
          />
        ))}
      </div>
    </div>
  );
}
