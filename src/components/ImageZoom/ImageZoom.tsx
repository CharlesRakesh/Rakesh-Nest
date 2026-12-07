import { useRef, useState, type MouseEvent } from "react";

interface ImageZoomProps {
    src: string;
    alt?: string;
    /** How much to magnify the image on hover */
    zoomLevel?: number;
    className?: string;
}

/**
 * Hover-to-zoom product image (inline pan-zoom).
 * On hover, the image scales up and pans to follow the cursor,
 * clipped inside its own container - no separate lens or side panel.
 */
const ImageZoom = ({
    src,
    alt = "",
    zoomLevel = 2,
    className = "",
}: ImageZoomProps) => {
    const wrapRef = useRef<HTMLDivElement>(null);
    const [isZoomed, setIsZoomed] = useState(false);
    const [origin, setOrigin] = useState({ x: 50, y: 50 });

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const wrap = wrapRef.current;
        if (!wrap) return;

        const rect = wrap.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        setOrigin({
            x: Math.max(0, Math.min(100, x)),
            y: Math.max(0, Math.min(100, y)),
        });
    };

    return (
        <div
            ref={wrapRef}
            className={`image-zoom-wrap ${className}`}
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
            onMouseMove={handleMouseMove}
        >
            <img
                src={src}
                alt={alt}
                className="image-zoom-main"
                draggable={false}
                style={{
                    transform: isZoomed ? `scale(${zoomLevel})` : "scale(1)",
                    transformOrigin: `${origin.x}% ${origin.y}%`,
                }}
            />
        </div>
    );
};

export default ImageZoom;