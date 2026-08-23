import Icon from "./Icon";

interface SectionTitleProps {
  icon: string;
  title: string;
  action?: { label: string; href: string };
}

export default function SectionTitle({ icon, title, action }: SectionTitleProps) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
        <Icon name={icon} size={19} className="text-accent-light" />
        {title}
      </h2>
      {action && (
        <a
          href={action.href}
          className="flex items-center gap-1 text-sm font-medium text-accent-light transition-colors hover:text-white"
        >
          {action.label}
          <Icon name="ArrowRight" size={15} />
        </a>
      )}
    </div>
  );
}
