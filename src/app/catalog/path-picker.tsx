import { ChevronDownIcon } from "@heroicons/react/24/outline";

type PathPickerProps = {
  titles: string[];
  phases: number;
  selected: number;
  onSelect: (index: number) => void;
};

export function PathPicker({ titles, phases, selected, onSelect }: PathPickerProps) {
  const options = titles.map((title, index) => (
    <option key={title} value={index}>
      {title}
    </option>
  ));
  const specializations = options.slice(phases + 1);

  return (
    <aside aria-label="Learning path">
      <div className="catalog-panel catalog-desktop">
        <h2>Learning path ↓</h2>
        <button className="catalog-node" aria-pressed={selected === -1} onClick={() => onSelect(-1)}>
          All playgrounds
        </button>
        <div className="catalog-flow">
          <button className="catalog-found" aria-pressed={selected === 0} onClick={() => onSelect(0)}>
            {titles[0]}
          </button>
          {titles.slice(1, phases + 1).map((title, i) => (
            <div key={title}>
              <svg className="catalog-wire" viewBox="0 0 13 16" aria-hidden="true">
                <path d="M6.5 0v15M3 10l3.5 5 3.5-5" />
              </svg>
              <button
                className="catalog-node"
                aria-pressed={selected === i + 1}
                onClick={() => onSelect(i + 1)}
              >
                <b>{i + 1}</b> {title.replace(/^\d+\. /, "")}
              </button>
            </div>
          ))}
        </div>
        <label className="catalog-path">
          <select
            aria-label="Specializations"
            value={selected > phases ? selected : -1}
            onChange={(event) => onSelect(Number(event.target.value))}
          >
            <option value={-1} disabled>
              Specializations
            </option>
            {specializations}
          </select>
          <ChevronDownIcon width={15} />
        </label>
      </div>
      <label className="catalog-path catalog-mobile">
        <select
          aria-label="Learning path"
          value={selected}
          onChange={(event) => onSelect(Number(event.target.value))}
        >
          <option value={-1}>All playgrounds</option>
          {options[0]}
          <optgroup label="Foundation phases">{options.slice(1, phases + 1)}</optgroup>
          <optgroup label="Specializations">{specializations}</optgroup>
        </select>
        <ChevronDownIcon width={15} />
      </label>
    </aside>
  );
}
