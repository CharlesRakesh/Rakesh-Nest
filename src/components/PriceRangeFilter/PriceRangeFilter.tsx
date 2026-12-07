import { useCallback, useEffect, useRef, useState } from "react";

interface PriceRangeFilterProps {
    min?: number;
    max?: number;
    step?: number;
    initialMin?: number;
    initialMax?: number;
    currencySymbol?: string;
    onChange?: (min: number, max: number) => void;
}

/**
 * Fully functional dual-handle price range slider.
 * Drag either handle (mouse or touch) to update the "From" / "To" values live.
 */
const PriceRangeFilter = ({
    min = 0,
    max = 2000,
    step = 10,
    initialMin = 500,
    initialMax = 1000,
    currencySymbol = "₹",
    onChange,
}: PriceRangeFilterProps) => {
    const trackRef = useRef<HTMLDivElement>(null);
    const [minVal, setMinVal] = useState(initialMin);
    const [maxVal, setMaxVal] = useState(initialMax);
    const draggingHandle = useRef<"min" | "max" | null>(null);

    const clampAndSnap = useCallback(
        (value: number) => {
            const snapped = Math.round((value - min) / step) * step + min;
            return Math.min(Math.max(snapped, min), max);
        },
        [min, max, step]
    );

    const percentFor = (value: number) => ((value - min) / (max - min)) * 100;

    const valueFromClientX = useCallback(
        (clientX: number) => {
            const track = trackRef.current;
            if (!track) return min;
            const rect = track.getBoundingClientRect();
            const ratio = (clientX - rect.left) / rect.width;
            const raw = min + ratio * (max - min);
            return clampAndSnap(raw);
        },
        [min, max, clampAndSnap]
    );

    const handlePointerMove = useCallback(
        (clientX: number) => {
            if (!draggingHandle.current) return;
            const value = valueFromClientX(clientX);

            if (draggingHandle.current === "min") {
                setMinVal(Math.min(value, maxVal - step));
            } else {
                setMaxVal(Math.max(value, minVal + step));
            }
        },
        [valueFromClientX, minVal, maxVal, step]
    );

    useEffect(() => {
        const onMouseMove = (e: MouseEvent) => handlePointerMove(e.clientX);
        const onTouchMove = (e: TouchEvent) => {
            if (e.touches[0]) handlePointerMove(e.touches[0].clientX);
        };
        const stopDragging = () => {
            draggingHandle.current = null;
        };

        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("mouseup", stopDragging);
        window.addEventListener("touchmove", onTouchMove);
        window.addEventListener("touchend", stopDragging);

        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("mouseup", stopDragging);
            window.removeEventListener("touchmove", onTouchMove);
            window.removeEventListener("touchend", stopDragging);
        };
    }, [handlePointerMove]);

    useEffect(() => {
        onChange?.(minVal, maxVal);
    }, [minVal, maxVal, onChange]);

    const startDrag = (handle: "min" | "max") => (
        e: React.MouseEvent | React.TouchEvent
    ) => {
        e.preventDefault();
        draggingHandle.current = handle;
    };

    // Click anywhere on the track: move the nearest handle to that point
    const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (draggingHandle.current) return;
        const value = valueFromClientX(e.clientX);
        const distToMin = Math.abs(value - minVal);
        const distToMax = Math.abs(value - maxVal);
        if (distToMin <= distToMax) {
            setMinVal(Math.min(value, maxVal - step));
        } else {
            setMaxVal(Math.max(value, minVal + step));
        }
    };

    const minPercent = percentFor(minVal);
    const maxPercent = percentFor(maxVal);

    return (
        <div className="price-filter">
            <div className="price-filter-inner">
                <div
                    ref={trackRef}
                    className="price-slider-track"
                    onClick={handleTrackClick}
                >
                    <div className="price-slider-rail" />
                    <div
                        className="price-slider-connect"
                        style={{
                            left: `${minPercent}%`,
                            width: `${maxPercent - minPercent}%`,
                        }}
                    />
                    <div
                        className="price-slider-handle"
                        role="slider"
                        tabIndex={0}
                        aria-label="Minimum price"
                        aria-valuemin={min}
                        aria-valuemax={max}
                        aria-valuenow={minVal}
                        style={{ left: `${minPercent}%` }}
                        onMouseDown={startDrag("min")}
                        onTouchStart={startDrag("min")}
                        onKeyDown={(e) => {
                            if (e.key === "ArrowLeft")
                                setMinVal((v) => clampAndSnap(v - step));
                            if (e.key === "ArrowRight")
                                setMinVal((v) => Math.min(clampAndSnap(v + step), maxVal - step));
                        }}
                    />
                    <div
                        className="price-slider-handle"
                        role="slider"
                        tabIndex={0}
                        aria-label="Maximum price"
                        aria-valuemin={min}
                        aria-valuemax={max}
                        aria-valuenow={maxVal}
                        style={{ left: `${maxPercent}%` }}
                        onMouseDown={startDrag("max")}
                        onTouchStart={startDrag("max")}
                        onKeyDown={(e) => {
                            if (e.key === "ArrowLeft")
                                setMaxVal((v) => Math.max(clampAndSnap(v - step), minVal + step));
                            if (e.key === "ArrowRight")
                                setMaxVal((v) => clampAndSnap(v + step));
                        }}
                    />
                </div>
                <div className="d-flex justify-content-between mt-20">
                    <div className="caption">
                        From: <strong className="text-brand">{currencySymbol}{minVal.toLocaleString("en-IN")}</strong>
                    </div>
                    <div className="caption">
                        To: <strong className="text-brand">{currencySymbol}{maxVal.toLocaleString("en-IN")}</strong>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PriceRangeFilter;