export default function IconImage({ src, className = '', alt = '' }) {
  return <img className={className} src={src} alt={alt} />;
}
