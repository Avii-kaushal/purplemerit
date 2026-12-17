import iconWarning from '../../assets/icons/icon-warning.svg';

export function ErrorRow({ message, className = '' }) {
  if (!message) return null;
  return (
    <div className={`flex items-center gap-[6px] w-full ${className}`}>
      <img src={iconWarning} alt="" className="size-[14px] shrink-0" />
      <p className="text-[12px] leading-normal text-[#db332e] font-normal">
        {message}
      </p>
    </div>
  );
}
