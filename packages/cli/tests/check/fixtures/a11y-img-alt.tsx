export function Pictures({ src, props }: { src: string; props: object }) {
  return (
    <div>
      <img src={src} />
      <img src={src} alt="Team photo" />
      <img src={src} alt="" />
      <img src={src} role="presentation" />
      <img {...props} />
    </div>
  );
}
