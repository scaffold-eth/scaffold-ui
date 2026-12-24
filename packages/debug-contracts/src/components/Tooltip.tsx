import React, { ReactNode } from "react";

export type TooltipPosition = "top" | "top-end" | "bottom" | "bottom-end" | "left" | "right";

export type TooltipProps = {
  children: ReactNode;
  content: ReactNode;
  position?: TooltipPosition;
  show?: boolean;
  className?: string;
  contentClassName?: string;
};

const TOOLTIP_POSITION_CLASSES: Record<TooltipPosition, { content: string; arrow: string }> = {
  top: {
    content: "bottom-full left-1/2 transform -translate-x-1/2 mb-2",
    arrow: "absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-sui-primary",
  },
  "top-end": {
    content: "bottom-full right-0 mb-2",
    arrow: "absolute top-full right-4 border-4 border-transparent border-t-sui-primary",
  },
  bottom: {
    content: "top-full left-1/2 transform -translate-x-1/2 mt-2",
    arrow: "absolute bottom-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-b-sui-primary",
  },
  "bottom-end": {
    content: "top-full right-0 mt-2",
    arrow: "absolute bottom-full right-4 border-4 border-transparent border-b-sui-primary",
  },
  left: {
    content: "right-full top-1/2 transform -translate-y-1/2 mr-2",
    arrow: "absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-sui-primary",
  },
  right: {
    content: "left-full top-1/2 transform -translate-y-1/2 ml-2",
    arrow: "absolute right-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-r-sui-primary",
  },
};

export const Tooltip: React.FC<TooltipProps> = ({
  children,
  content,
  position = "top",
  show = true,
  className = "",
  contentClassName = "",
}) => {
  if (!show || !content) {
    return <>{children}</>;
  }

  const { content: positionClasses, arrow: arrowClasses } =
    TOOLTIP_POSITION_CLASSES[position] ?? TOOLTIP_POSITION_CLASSES.top;
  const wrapClass = contentClassName.includes("whitespace-") ? "" : "whitespace-nowrap";

  return (
    <div className={`relative group inline-block ${className}`}>
      {children}
      <div
        className={`absolute ${positionClasses} px-2 py-1 text-sm ${wrapClass} opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10 bg-sui-primary text-sui-primary-content ${contentClassName}`}
      >
        {content}
        <div className={arrowClasses}></div>
      </div>
    </div>
  );
};
