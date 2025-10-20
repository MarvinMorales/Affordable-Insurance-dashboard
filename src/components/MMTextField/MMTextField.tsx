import TextField, { TextFieldProps } from '@mui/material/TextField';
import clsx from 'clsx';

export interface MMTextFieldProps extends Omit<TextFieldProps, "className"> {
    className?: string;
    container?: {
      className: string;
    }
}

export default function MMTextField({ ...props }: MMTextFieldProps) {
  return (
    <div className={clsx("mb-4", props?.container?.className)}>
        <TextField 
            id="outlined-basic" 
            size='small' 
            className={clsx("w-full h-10", props.className)}
            { ...props } 
        />
    </div>
  );
}