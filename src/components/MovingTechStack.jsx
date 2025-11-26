import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { gsap } from 'gsap';

const MovingTechStack = ({
  items,
  speed = 'medium',
  gap = 24,
  direction = 'right',
}) => {
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);

  // Speed settings (seconds to complete one loop)
  const speedMap = {
    slow: 60,
    medium: 2,
    fast: 20,
  };

  useEffect(() => {
    const container = containerRef.current;
    const wrapper = wrapperRef.current;

    if (!container || !wrapper) return;

    // Calculate total width needed
    let itemsWidth = 0;
    const children = Array.from(wrapper.children);

    children.forEach((child) => {
      itemsWidth += child.offsetWidth + gap;
    });

    // Duplicate content for seamless looping
    const clones = [];
    children.forEach((child) => clones.push(child.cloneNode(true)));
    children.forEach((child) => clones.push(child.cloneNode(true)));
    wrapper.innerHTML = '';
    clones.forEach((clone) => wrapper.appendChild(clone));
    wrapper.style.width = `${itemsWidth * 2}px`;

    // Set initial position
    const initialX = direction === 'left' ? 0 : -itemsWidth;
    gsap.set(wrapper, { x: initialX });

    // Create animation timeline
    const tl = gsap.timeline({
      repeat: -1,
      defaults: { ease: 'none' },
    });

    const duration = speedMap[speed];
    const movement = direction === 'left' ? -itemsWidth : itemsWidth;

    tl.to(wrapper, {
      x: movement,
      duration: duration,
      modifiers: {
        x: gsap.utils.unitize((x) => parseFloat(x) % itemsWidth),
      },
    });

    return () => {
      tl.kill();
    };
  }, [items, speed, gap, direction]);

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden py-4">
      <div
        ref={wrapperRef}
        className="flex items-center"
        style={{ gap: `${gap}px` }}
      >
        {items.map((item, index) => (
          <div
            key={`${item.name}-${index}`}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg backdrop-blur-sm flex-shrink-0"
          >
            <img
              src={item.icon}
              alt={item.name}
              className="w-6 h-6 object-contain"
            />
            <span className="text-sm font-medium text-white whitespace-nowrap">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

MovingTechStack.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
    })
  ).isRequired,
  speed: PropTypes.oneOf(['slow', 'medium', 'fast']),
  gap: PropTypes.number,
  direction: PropTypes.oneOf(['left', 'right']),
};

MovingTechStack.defaultProps = {
  speed: 'medium',
  gap: 24,
  direction: 'left',
};

export default MovingTechStack;
