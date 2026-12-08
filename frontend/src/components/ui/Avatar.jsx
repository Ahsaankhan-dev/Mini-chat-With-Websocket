const AVATAR_COLORS = [
  "avatar-terracotta",
  "avatar-sage",
  "avatar-blue",
  "avatar-plum",
];

export default function Avatar({ name = "?", size = "md", online = false }) {
  const initial = name.trim().charAt(0).toUpperCase() || "?";
  const colorIndex = name.split("").reduce((total, char) => total + char.charCodeAt(0), 0) % AVATAR_COLORS.length;

  return (
    <span className={`avatar avatar-${size} ${AVATAR_COLORS[colorIndex]}`} aria-label={name}>
      {initial}
      {online && <span className="avatar-presence" aria-label="Online" />}
    </span>
  );
}
