import { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, select, textarea, label, summary, article';

/**
 * Smooth 60fps glowing light trail following the desktop mouse cursor
 * in Yunify brand colors (cyan, blue, purple, magenta).
 */
export const CursorGlow = () => {
  const containerRef = useRef(null);
  const auraRef = useRef(null);
  const ringRef = useRef(null);
  const coreRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return undefined;

    const container = containerRef.current;
    const aura = auraRef.current;
    const ring = ringRef.current;
    const core = coreRef.current;
    if (!container || !aura || !ring || !core) return undefined;

    const target = { x: -200, y: -200 };
    const auraPos = { x: -200, y: -200 };
    const ringPos = { x: -200, y: -200 };

    let visible = false;
    let isHovering = false;
    let isPressed = false;
    let rafId = null;

    const setVisible = (next) => {
      if (visible === next) return;
      visible = next;
      container.style.opacity = next ? '1' : '0';
    };

    const renderFrame = () => {
      auraPos.x += (target.x - auraPos.x) * 0.12;
      auraPos.y += (target.y - auraPos.y) * 0.12;
      ringPos.x += (target.x - ringPos.x) * 0.28;
      ringPos.y += (target.y - ringPos.y) * 0.28;

      const ringScale = isPressed ? 0.82 : isHovering ? 1.45 : 1;

      aura.style.transform = `translate3d(${auraPos.x}px, ${auraPos.y}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      core.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%) scale(${
        isPressed ? 1.35 : 1
      })`;

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const handleMove = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) {
        auraPos.x = target.x;
        auraPos.y = target.y;
        ringPos.x = target.x;
        ringPos.y = target.y;
        setVisible(true);
      }

      const hovered = event.target instanceof Element && Boolean(event.target.closest(INTERACTIVE_SELECTOR));
      if (hovered !== isHovering) {
        isHovering = hovered;
        ring.style.borderColor = hovered ? 'rgba(195, 43, 155, 0.78)' : 'rgba(32, 188, 224, 0.65)';
      }
    };

    const handleDown = () => {
      isPressed = true;
    };

    const handleUp = () => {
      isPressed = false;
    };

    const handleLeave = () => {
      setVisible(false);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    window.addEventListener('mouseup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('blur', handleLeave);

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden opacity-0 transition-opacity duration-300"
    >
      {/* Wide ambient gradient light aura */}
      <div
        ref={auraRef}
        className="absolute left-0 top-0 h-64 w-64 rounded-full blur-2xl will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(32, 188, 224, 0.24) 0%, rgba(121, 40, 181, 0.16) 42%, rgba(195, 43, 155, 0.08) 70%, transparent 100%)',
        }}
      />

      {/* Smooth trailing glowing halo ring */}
      <div
        ref={ringRef}
        className="absolute left-0 top-0 h-9 w-9 rounded-full border-2 will-change-transform transition-[border-color] duration-200"
        style={{
          borderColor: 'rgba(32, 188, 224, 0.65)',
          boxShadow:
            '0 0 18px rgba(32, 188, 224, 0.45), 0 0 32px rgba(121, 40, 181, 0.28)',
        }}
      />

      {/* Crisp bright center light spark */}
      <div
        ref={coreRef}
        className="absolute left-0 top-0 h-2.5 w-2.5 rounded-full will-change-transform"
        style={{
          background: 'linear-gradient(135deg, #20BCE0 0%, #C32B9B 100%)',
          boxShadow: '0 0 12px rgba(32, 188, 224, 0.9), 0 0 22px rgba(195, 43, 155, 0.6)',
        }}
      />
    </div>
  );
};
