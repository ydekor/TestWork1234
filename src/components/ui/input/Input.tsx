import style from './input.module.scss';

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
}

export const Input = ({ value, onChange, placeholder, type }: Props) => {
  return (
    <input
      className={style.input}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      type={type}
    />
  );
};
