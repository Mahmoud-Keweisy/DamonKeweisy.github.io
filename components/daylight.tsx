/**
 * Sun through a sash window: the one light source for the page, always from the upper left.
 * It brightens the wall itself.
 */
export function Daylight() {
  return (
    <div className="daylight" aria-hidden="true">
      <div />
    </div>
  );
}
