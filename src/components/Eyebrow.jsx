export default function Eyebrow({ children, center = false }) {
  return <p className={`eyebrow${center ? ' eyebrow--center' : ''}`}>{children}</p>;
}
