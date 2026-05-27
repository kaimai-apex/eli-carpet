"use client";

import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from "react-compare-slider";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = "Before",
  afterLabel = "After",
  className = "",
}: BeforeAfterSliderProps) {
  return (
    <div className={`relative rounded-2xl overflow-hidden ${className}`}>
      <ReactCompareSlider
        itemOne={
          <ReactCompareSliderImage
            src={beforeSrc}
            alt={beforeLabel}
            style={{ objectFit: "cover" }}
          />
        }
        itemTwo={
          <ReactCompareSliderImage
            src={afterSrc}
            alt={afterLabel}
            style={{ objectFit: "cover" }}
          />
        }
        className="aspect-[4/3]"
      />
      <div className="absolute bottom-3 left-3 bg-black/60 text-white text-xs font-semibold px-3 py-1 rounded-full">
        {beforeLabel}
      </div>
      <div className="absolute bottom-3 right-3 bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full">
        {afterLabel}
      </div>
    </div>
  );
}
