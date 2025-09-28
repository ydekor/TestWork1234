import style from './ErrorAlert.module.scss';

interface Props {
  message: string;
}

export const ErrorAlert = ({ message }: Props) => {
  if (!message) return null;

  return <div className={style.errorAlert}>{message}</div>;
};
