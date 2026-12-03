// Reusable action Button/Link component; omits rendering if neither href nor onClick is supplied.
// Edit variants (primary, secondary, ghost) here; magnetic hover will be layered in Phase 3.
import styles from './Button.module.scss';

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  external = false,
  className = '',
  type = 'button',
  ...rest
}) {
  if (!href && !onClick) {
    return null;
  }

  const classes = [styles.button, styles[variant], className].filter(Boolean).join(' ');

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  );
}
