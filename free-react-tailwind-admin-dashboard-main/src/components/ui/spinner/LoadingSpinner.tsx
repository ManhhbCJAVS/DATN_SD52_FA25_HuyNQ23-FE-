import React, { useEffect, useMemo, useState } from "react";

// LoadingSpinner.tsx
// A small, robust loading spinner component with multiple modes (MUI, CSS, SVG, custom)
// - dynamic-imports MUI only when requested (avoids hard dependency)
// - provides ARIA role and accessible text
// - supports overlay / centered / inline / full-screen
// - typed to avoid `any` and satisfy ESLint + TS rules

// Props for the component
export type LoadingSpinnerProps = {
  // if true, center the spinner in a container with minHeight
  center?: boolean;
  // optional text shown next to spinner
  text?: string;
  // spinner size in px (maps to CircularProgress size or fallback size)./kích thước spinner (px).
  size?: number;
  // border thickness for fallback CSS spinner/độ dày border cho fallback spinner.
  thickness?: number;
  // color for spinner (CSS color string) or MUI color prop/màu spinner CSS hoặc MUI.
  color?: string;
  // use MUI spinner if available/installed. If set to 'prefer', will try MUI and fallback if not installed/ có dùng MUI CircularProgress hay không. "prefer" = thử MUI, fallback nếu không có.
  useMUI?: boolean | "prefer";
  // show a translucent backdrop overlay behind the spinner/ hiển thị nền mờ phía sau spinner.
  showOverlay?: boolean;
  // make the overlay/fullscreen mode/chiếm toàn màn hình.
  fullScreen?: boolean;
  // render inline (no wrapper centering styles)/hiển thị inline, không căn giữa.
  inline?: boolean;
  // custom React node to render instead of built-in ones//React node tự định nghĩa, ưu tiên render thay vì spinner mặc định.
  custom?: React.ReactNode;
  // additional className for outer wrapper
  className?: string;
  // additional inline style for outer wrapper/tùy chỉnh wrapper.
  style?: React.CSSProperties;
  // if true, render spinner only (no text) for screenreaders; text will be put in aria-label/spinner chỉ hiển thị cho screen reader, text hiển thị trong aria-label.
  a11yOnly?: boolean;
};

// --- Mục đích: dynamic import MUI nếu người dùng đã cài, tránh lỗi runtime
// Nếu không có MUI, component vẫn render fallback spinner bình thường.
type MUIType = typeof import("@mui/material");

export default function LoadingSpinner({
  center = true, 
  text,         
  size = 36, 
  thickness = 4,
  color = "#111827", 
  useMUI = "prefer",
  showOverlay = false,
  fullScreen = false,
  inline = false,
  custom,
  className,
  style,
  a11yOnly = false,
}: LoadingSpinnerProps) {
  //MUI lưu module MUI nếu import thành công.
  const [MUI, setMUI] = useState<MUIType | null>(null);

  //shouldTryMUI quyết định có import MUI hay không (tối ưu với useMemo).
  const shouldTryMUI = useMemo(() => useMUI === true || useMUI === "prefer", [useMUI]);

  useEffect(() => {
    // only attempt dynamic import in browser environment and when asked
    if (!shouldTryMUI || typeof window === "undefined") return;

    let alive = true;
    import("@mui/material")
      .then((mod) => {
        if (alive) setMUI(mod);
      })
      .catch(() => {
        // if MUI not installed or import fails, we silently fallback to CSS spinner
        // do not log noisy errors in production
        if (import.meta.env.MODE === "development") console.info("Fallback spinner");
        if (alive) setMUI(null);
      });

    return () => {
      alive = false;
    };
  }, [shouldTryMUI]);

  // accessible label for screen readers: prefer visible text, fallback to generic label
  const ariaLabel = a11yOnly ? text ?? "Loading" : undefined;

  // wrapper styles — change based on props
  const wrapperStyle: React.CSSProperties = {
    display: inline ? "inline-flex" : "flex",
    alignItems: "center",
    justifyContent: inline ? "flex-start" : center ? "center" : "flex-start",
    width: fullScreen ? "100vw" : "100%",
    minHeight: center && !inline && !fullScreen ? 200 : undefined,
    position: showOverlay || fullScreen ? "fixed" : "relative",
    top: showOverlay || fullScreen ? 0 : undefined,
    left: showOverlay || fullScreen ? 0 : undefined,
    right: showOverlay || fullScreen ? 0 : undefined,
    bottom: showOverlay || fullScreen ? 0 : undefined,
    zIndex: showOverlay || fullScreen ? 9999 : undefined,
    ...style,
  };

  // overlay backdrop if requested
  const overlayNode = showOverlay ? (
    <div
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        background: "rgba(0,0,0,0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    />
  ) : null;

  // Fallback CSS spinner (pure, no external deps)
  const fallbackSpinner = (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <div
        role="img"
        aria-hidden
        style={{
          width: size,
          height: size,
          border: `${thickness}px solid #e5e7eb`,
          borderTopColor: color,
          borderRadius: "50%",
          animation: "__ls_spin 1s linear infinite",
        }}
      />
      {text && !a11yOnly ? <span>{text}</span> : null}
      {/* local keyframes inlined to avoid global CSS dependency */}
      <style>{`@keyframes __ls_spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  // SVG spinner alternative (nice crisp visuals)
//   const svgSpinner = (
//     <svg width={size} height={size} viewBox="0 0 50 50" aria-hidden>
//       <circle
//         cx="25"
//         cy="25"
//         r="20"
//         fill="none"
//         stroke="#e5e7eb"
//         strokeWidth={(thickness * 50) / size}
//       />
//       <path
//         d="M45 25a20 20 0 00-6-14"
//         stroke={color}
//         strokeWidth={(thickness * 50) / size}
//         strokeLinecap="round"
//         fill="none"
//         style={{ transformOrigin: "center", animation: "__ls_spin 1s linear infinite" }}
//       />
//     </svg>
//   );

  // If user provided a custom node, use it directly (highest priority)
  if (custom) {
    return (
      <div className={className} style={wrapperStyle} role="status" aria-label={ariaLabel}>
        {overlayNode}
        {custom}
      </div>
    );
  }

  // If MUI exists and useMUI is requested or prefer, render MUI CircularProgress
  if (MUI && shouldTryMUI) {
    // MUI's CircularProgress props: size, thickness, color
    // We render inside same wrapper so overlay and alignment apply
    return (
      <div className={className} style={wrapperStyle} role="status" aria-label={ariaLabel}>
        {overlayNode}
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {/* Note: TS knows MUI type from dynamic import, so access is typed */}
          <MUI.CircularProgress size={size} thickness={thickness} />
          {text && !a11yOnly ? <span>{text}</span> : null}
        </div>
      </div>
    );
  }

  // Default fallback behavior: show CSS spinner, and if prefer forced MUI but not found, we still fallback silently
  return (
    <div className={className} style={wrapperStyle} role="status" aria-label={ariaLabel}>
      {overlayNode}
      {fallbackSpinner}
    </div>
  );
}
