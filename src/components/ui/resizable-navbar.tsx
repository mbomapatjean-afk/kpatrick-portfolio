"use client";
import { cn } from "@/lib/utils";
import { IconMenu2, IconX } from "@tabler/icons-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";

import React, { useEffect, useRef, useState } from "react";


interface NavbarProps {
  children: React.ReactNode;
  className?: string;
}

interface NavBodyProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface NavItemsProps {
  items: {
    name: string;
    link: string;
  }[];
  className?: string;
  onItemClick?: () => void;
  activeLink?: string;
}

interface MobileNavProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface MobileNavHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface MobileNavMenuProps {
  children: React.ReactNode;
  className?: string;
  isOpen: boolean;
  onClose: () => void;
}

const glassBackground =
  "bg-[linear-gradient(140deg,rgba(255,255,255,0.86),rgba(232,236,255,0.8))]";

const glassShadow = {
  resting: "0 16px 36px rgb(45 50 120 / 0.1), inset 0 1px 0 #fff",
  scrolled: "0 20px 46px rgb(45 50 120 / 0.18), inset 0 1px 0 #fff",
};

export const Navbar = ({ children, className }: NavbarProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const [visible, setVisible] = useState<boolean>(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 100) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  });

  return (
    <motion.div
      ref={ref}
      role="banner"
      // IMPORTANT: Change this to class of `fixed` if you want the navbar to be fixed
      className={cn("sticky inset-x-0 top-3 z-[100] w-full", className)}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(
              child as React.ReactElement<{ visible?: boolean }>,
              { visible },
            )
          : child,
      )}
    </motion.div>
  );
};

export const NavBody = ({ children, className, visible }: NavBodyProps) => {
  return (
    <motion.div
      animate={{
        backdropFilter: "blur(18px) saturate(115%)",
        boxShadow: visible ? glassShadow.scrolled : glassShadow.resting,
        width: visible ? "60%" : "100%",
        y: visible ? 10 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 50,
      }}
      style={{
        minWidth: "860px",
      }}
      className={cn(
        "relative z-[60] mx-auto hidden w-full max-w-[min(1160px,calc(100vw-32px))] flex-row items-center justify-between self-start rounded-full border border-[color:var(--glass-line)] px-3 py-2 lg:flex",
        glassBackground,
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

export const NavItems = ({ items, className, onItemClick, activeLink }: NavItemsProps) => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <motion.div
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "pointer-events-none absolute inset-0 hidden flex-1 flex-row items-center justify-center gap-1 text-sm font-medium lg:flex",
        className,
      )}
    >
      {items.map((item, idx) => {
        const isActive = activeLink === item.link;

        return (
          <a
            onMouseEnter={() => setHovered(idx)}
            onClick={onItemClick}
            className={cn(
              "pointer-events-auto relative rounded-full px-4 py-2 text-[0.95rem] font-medium text-[color:var(--text)] no-underline transition-colors duration-300 hover:text-[color:var(--cobalt)]",
              isActive && "text-[color:var(--cobalt)]",
            )}
            key={`link-${idx}`}
            href={item.link}
            aria-current={isActive ? "location" : undefined}
          >
            {hovered === idx && (
              <motion.div
                layoutId="nav-hovered"
                className="absolute inset-0 h-full w-full rounded-full bg-[rgb(56_71_188/0.1)]"
              />
            )}
            <span className="relative z-20">{item.name}</span>
            {isActive && (
              <motion.span
                layoutId="nav-active"
                className="absolute bottom-0.5 left-1/2 z-20 h-1 w-1 -translate-x-1/2 rounded-full bg-[color:var(--cobalt)]"
              />
            )}
          </a>
        );
      })}
    </motion.div>
  );
};

export const MobileNav = ({ children, className, visible }: MobileNavProps) => {
  return (
    <motion.div
      animate={{
        backdropFilter: "blur(18px) saturate(115%)",
        boxShadow: visible ? glassShadow.scrolled : glassShadow.resting,
        width: visible ? "90%" : "100%",
        paddingRight: visible ? "12px" : "0px",
        paddingLeft: visible ? "12px" : "0px",
        borderRadius: visible ? "22px" : "9999px",
        y: visible ? 10 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 50,
      }}
      className={cn(
        "relative z-50 mx-auto flex w-full max-w-[calc(100vw-2rem)] flex-col items-center justify-between rounded-full border border-[color:var(--glass-line)] px-3 py-2 lg:hidden",
        glassBackground,
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

export const MobileNavHeader = ({
  children,
  className,
}: MobileNavHeaderProps) => {
  return (
    <div
      className={cn(
        "flex w-full flex-row items-center justify-between gap-3",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const MobileNavMenu = ({
  children,
  className,
  isOpen,
  onClose,
}: MobileNavMenuProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.98 }}
          transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
          className={cn(
            "absolute inset-x-0 top-[calc(100%+10px)] z-50 flex max-h-[calc(100vh-7rem)] w-full flex-col items-start justify-start gap-1 overflow-y-auto rounded-[22px] border border-[color:var(--glass-line)] bg-[linear-gradient(140deg,rgba(255,255,255,0.95),rgba(236,240,255,0.92))] px-4 py-5 shadow-[0_16px_36px_rgb(45_50_120/0.1),inset_0_1px_0_#fff] backdrop-blur-[18px] backdrop-saturate-[1.15]",
            className,
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const MobileNavToggle = ({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={isOpen}
      className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[color:var(--glass-line)] bg-white/70 p-0 text-[color:var(--text)] transition-colors duration-300 hover:bg-white hover:text-[color:var(--cobalt)]"
    >
      {isOpen ? <IconX size={20} stroke={2} /> : <IconMenu2 size={20} stroke={2} />}
    </button>
  );
};

export const NavbarLogo = ({ className }: { className?: string }) => {
  return (
    <a
      href="#home"
      aria-label="K. Patrick Konan — Home"
      className={cn(
        "relative z-20 mr-2 flex shrink-0 items-center gap-2.5 rounded-xl px-1.5 py-1 text-left text-[color:var(--text)] no-underline hover:text-[color:var(--text)]",
        className,
      )}
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[linear-gradient(140deg,var(--indigo),var(--cobalt)_58%,var(--royal))] text-[0.72rem] font-black tracking-[-0.06em] text-white shadow-[0_6px_14px_rgb(45_50_120/0.28)]">
        KP
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-[0.95rem] font-bold text-[color:var(--text)]">
          K. Patrick Konan
        </span>
        <span className="text-[0.64rem] font-medium uppercase tracking-[0.13em] text-[color:var(--text-soft)]">
          Full-Stack Developer
        </span>
      </span>
    </a>
  );
};

export const NavbarButton = ({
  href,
  as: Tag = "a",
  children,
  className,
  variant = "primary",
  ...props
}: {
  href?: string;
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "dark" | "gradient";
} & (
  | React.ComponentPropsWithoutRef<"a">
  | React.ComponentPropsWithoutRef<"button">
)) => {
  const baseStyles =
    "relative inline-block cursor-pointer whitespace-nowrap rounded-[12px] border px-4 py-2.5 text-center text-sm font-bold no-underline transition duration-300 hover:-translate-y-0.5 active:scale-[0.97]";

  const variantStyles = {
    primary:
      "border-transparent bg-[color:var(--cobalt)] text-white shadow-[0_8px_20px_rgb(45_50_120/0.22)] hover:bg-[color:var(--navy)] hover:text-white",
    secondary:
      "border-[color:var(--glass-line)] bg-white/70 text-[color:var(--cobalt)] hover:bg-white hover:text-[color:var(--navy)]",
    dark: "border-transparent bg-[color:var(--navy)] text-white shadow-[0_8px_20px_rgb(45_50_120/0.22)] hover:bg-[color:var(--indigo)] hover:text-white",
    gradient:
      "border-transparent bg-[linear-gradient(135deg,var(--cobalt),var(--indigo))] text-white shadow-[0_8px_20px_rgb(45_50_120/0.22)] hover:text-white",
  };

  return (
    <Tag
      href={href || undefined}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </Tag>
  );
};
