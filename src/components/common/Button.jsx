import { Link } from 'react-router-dom';

const VARIANTS = {
  primary: 'bg-accent text-navy-deep shadow-lg shadow-accent/30 hover:bg-accent-light',
  navy: 'bg-navy text-white shadow-lg shadow-navy/30 hover:bg-navy-2',
  ghost: 'border border-white/60 bg-transparent text-white hover:bg-white/10',
};

export default function Button({ to, href, variant = 'primary', className = '', children, ...rest }) {
  const classes = `btn-shine relative inline-flex items-center gap-2 overflow-hidden rounded-full px-7 py-3 font-semibold transition duration-300 hover:-translate-y-0.5 ${VARIANTS[variant]} ${className}`;
  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
