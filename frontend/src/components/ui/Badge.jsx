export default function Badge({ children, className = "", ...props }) {
  return <span className={`badge ${className}`} {...props}>{children}</span>;
}
