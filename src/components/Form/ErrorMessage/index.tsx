type ErrorMessageProps = {
  message?: string;
} & React.HTMLAttributes<HTMLParagraphElement>;

export const ErrorMessage = ({ message }:ErrorMessageProps) => {
  if (!message) return null;
    
    return <p className="text-red-300 text-[12px]">{message}</p>
  }