interface Props {
  artifactId: string | null;
}

export default function ArtifactRunner({ artifactId }: Props) {
  if (!artifactId) {
    return (
      <div className="flex flex-1 items-center justify-center text-sm text-shell-dim">
        Select an artifact from the sidebar.
      </div>
    );
  }

  return (
    <div className="flex flex-1 items-center justify-center text-sm text-shell-dim">
      {artifactId}
    </div>
  );
}
