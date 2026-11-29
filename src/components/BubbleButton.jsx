export default function BubbleButton({ 
    children, 
    variant = "primary", 
    className = "", 
    onClick,
    type = "button",
    ...props 
}) {
  return (
      <button type={type} className={`pill-btn pill-btn-${variant} ${className}`} onClick={onClick} {...props}>
          <span>{children}</span>
          <span className="pill-btn-fill" />
      </button>
  );
}
