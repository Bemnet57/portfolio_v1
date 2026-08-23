import { icons, type LucideProps } from "lucide-react";

interface IconProps extends LucideProps {
  name: string;
}

/**
 * Renders a lucide-react icon by its string name so data files can stay
 * plain data (e.g. { icon: "Atom" }) instead of importing components.
 */
export default function Icon({ name, ...props }: IconProps) {
  const Component = icons[name as keyof typeof icons];
  if (!Component) return null;
  return <Component {...props} />;
}
