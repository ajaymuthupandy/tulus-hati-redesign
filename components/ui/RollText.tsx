/** A label that rolls up to its twin on hover. Put `roll-host` on the hovered parent. */
export default function RollText({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
  );
}
