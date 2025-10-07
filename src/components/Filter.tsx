interface FilterProps {
  id: string;
  label: string;
  count: number;
  isActive: boolean;
  onClick: (id: string) => void;
}

export const Filter = ({
  id,
  label,
  count,
  isActive,
  onClick,
}: FilterProps) => {
  return (
    <div
      className={`filter ${isActive ? "active-filter" : ""}`}
      id={id}
      onClick={() => onClick(id)}
    >
      <a>{label}</a>
      <p className="badge rounded-pill">{count}</p>
    </div>
  );
};
