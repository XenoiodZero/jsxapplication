interface Props {
  selected: string | null;
  onSelect: (id: string | null) => void;
}

export default function Sidebar({ selected: _selected, onSelect: _onSelect }: Props) {
  return (
    <aside className="flex w-60 flex-col border-r border-shell-border bg-shell-panel">
      <div className="border-b border-shell-border px-3 py-2 text-xs uppercase tracking-wider text-shell-dim">
        Artifacts
      </div>
      <div className="flex-1 overflow-y-auto px-1 py-1 text-sm text-shell-dim">
        <div className="px-2 py-2 text-shell-dim">No artifacts yet.</div>
      </div>
    </aside>
  );
}
