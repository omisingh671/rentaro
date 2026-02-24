import { useFormContext } from "react-hook-form";

type InputControlProps = React.InputHTMLAttributes<HTMLInputElement> & {
  name: string;
};

export function InputControl({ name, className, ...props }: InputControlProps) {
  const { register } = useFormContext();

  return (
    <input
      {...register(name)}
      {...props}
      className={`form-input ${className ?? ""}`}
    />
  );
}
