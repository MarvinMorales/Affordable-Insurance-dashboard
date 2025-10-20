import Button, { ButtonProps } from "@mui/material/Button";

interface IButtonProps extends ButtonProps {}

export default function MMButton({ ...props }: IButtonProps) {
  return <Button {...props} />;
}
