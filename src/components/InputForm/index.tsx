type InputProps = {
  type: string;
  id: string;
  placeholder?: string;
  className?: string;
} & React.HTMLAttributes<HTMLInputElement>;

export const InputForm = ({ type, id, placeholder, className, ...rest }: InputProps) => {
  return (
    <input
      {...rest}
      type={type}
      id={id}
      placeholder={placeholder}
      className={`w-[300px] h-5 mb-2.5 bg-[#ffff] rounded-sm p-3 ${className}`}
    />
  );
};