
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export default function AnaPathCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const target = event.target as HTMLElement;

      setIsHovering(
        !!target.closest(
          'button, a, input, select, textarea, [role="button"]'
        )
      );
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return createPortal(
    <div
      className={`anapath-cursor ${isHovering ? "is-hovering" : ""}`}
      style={{
        left: position.x,
        top: position.y,
      }}
    />,
    document.body
  );
}
