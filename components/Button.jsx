import Link from 'next/link';

/**
 * Button or link styled as a button.
 * variant: primary (silver shine on hover) | secondary | ghost
 */
export default function Button({ href, variant = 'primary', size = 'md', className = '', children, ...props }) {
  const classes = ['btn', `btn--${variant}`, `btn--${size}`, className].filter(Boolean).join(' ');
  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        <span className="btn__label">{children}</span>
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      <span className="btn__label">{children}</span>
    </button>
  );
}
