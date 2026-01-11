import clsx from "clsx";
import React from "react";

type BadgeVariant =
    | "brand-filled"
    | "success-filled"
    | "error-filled"
    | "warning-filled"
    | "gray-filled"
    | "brand-soft"
    | "success-soft"
    | "error-soft"
    | "warning-soft"
    | "gray-soft"
    | "brand-outline"
    | "success-outline"
    | "error-outline"
    | "warning-outline";

type BadgeSize = "sm" | "md" | "lg";
type BadgeShape = "rounded" | "pill" | "square";

export interface BadgeProps
    extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: BadgeVariant;
    size?: BadgeSize;
    shape?: BadgeShape;
    /** Hiển thị dạng chấm (dot) */
    dot?: boolean;
    /** Icon bên trái */
    leadingIcon?: React.ReactNode;
    /** Icon bên phải */
    trailingIcon?: React.ReactNode;
}

/** Badge – dùng hiển thị trạng thái, label, số lượng (tĩnh, không tương tác) */
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
    (
        {
            variant = "brand-soft",
            size = "md",
            shape = "rounded",
            dot = false,
            leadingIcon,
            trailingIcon,
            className,
            children,
            ...rest
        },
        ref
    ) => {
        const variantClasses: Record<BadgeVariant, string> = {
            // filled
            "brand-filled": "bg-brand-500 text-white",
            "success-filled": "bg-success-500 text-white",
            "error-filled": "bg-error-500 text-white",
            "warning-filled": "bg-warning-500 text-white",
            "gray-filled": "bg-gray-200 text-gray-800",
            // soft
            "brand-soft": "bg-brand-50 text-brand-700",
            "success-soft": "bg-success-50 text-success-700",
            "error-soft": "bg-error-50 text-error-700",
            "warning-soft": "bg-warning-50 text-warning-700",
            "gray-soft": "bg-gray-100 text-gray-700",
            // outline
            "brand-outline": "border border-brand-200 text-brand-700",
            "success-outline": "border border-success-200 text-success-700",
            "error-outline": "border border-error-200 text-error-700",
            "warning-outline": "border border-warning-200 text-warning-700",
        };

        const sizeClasses: Record<BadgeSize, string> = {
            sm: "text-xs px-2 py-0.5",
            md: "text-xs px-2.5 py-0.5",
            lg: "text-sm px-3 py-1",
        };

        const shapeClasses: Record<BadgeShape, string> = {
            rounded: "rounded-full",
            pill: "rounded-2xl",
            square: "rounded-md",
        };

        return (
            <span
                ref={ref}
                className={clsx(
                    "inline-flex items-center justify-center font-medium",
                    variantClasses[variant],
                    sizeClasses[size],
                    shapeClasses[shape],
                    className
                )}
                {...rest}
            >
                {dot ? (
                    <span className="w-2 h-2 rounded-full bg-current" />
                ) : (
                    <>
                        {leadingIcon && (
                            <span className="mr-1 flex items-center">{leadingIcon}</span>
                        )}
                        {children}
                        {trailingIcon && (
                            <span className="ml-1 flex items-center">{trailingIcon}</span>
                        )}
                    </>
                )}
            </span>
        );
    }
);

Badge.displayName = "Badge";

export default Badge;
