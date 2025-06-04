import React from "react";

type LinksProps = {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  href?: string;
  onClick?: () => void;
};

export default function Links({
  children,
  className,
  style,
  href,
}: LinksProps) {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (href && href.startsWith("#")) {
      event.preventDefault();
      const sectionId = href.substring(1);
      const section = document.getElementById(sectionId);
      section?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <a className={className} style={style} href={href} onClick={handleClick}>
      {children}
    </a>
  );
}
