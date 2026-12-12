export function Picture({
  name,
  alt = "",
  mobile = true,
  eager = false,
}: {
  name: string;
  alt?: string;
  mobile?: boolean;
  eager?: boolean;
}) {
  return (
    <picture className="landing-photo">
      {mobile && <source media="(max-width: 760px)" srcSet={`/landing/${name}-mobile.png`} />}
      <img src={`/landing/${name}-desktop.png`} alt={alt} loading={eager ? "eager" : "lazy"} />
    </picture>
  );
}

export function Arrow() {
  return <span aria-hidden="true"> →</span>;
}
