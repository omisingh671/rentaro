import { Field } from "../Field";
import { InputControl } from "./InputControl";

type InputFieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  name: string;
  label?: string;
};

export function InputField({ name, label, ...props }: InputFieldProps) {
  return (
    <Field name={name} label={label}>
      <InputControl name={name} {...props} />
    </Field>
  );
}
