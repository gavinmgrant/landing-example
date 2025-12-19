import clsx from "clsx";

interface TitleProps {
  children: React.ReactNode;
  className?: string;
}

export default function Title({ children, className }: TitleProps) {
  return (
    <h1
      className={clsx(
        "text-fluid-md lg:text-fluid-lg leading-[0.98em] font-medium tracking-tight",
        className,
      )}
    >
      {children}
    </h1>
  );
}
