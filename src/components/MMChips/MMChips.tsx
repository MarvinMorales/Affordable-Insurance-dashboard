import Chip, { ChipProps } from '@mui/material/Chip';
import clsx from 'clsx';

interface MMChipsProps extends Omit<ChipProps, "className"> {
    className?: string;
} 

export default function MMChips(props: MMChipsProps) {

  return (
    <Chip 
        {...props} 
        className={clsx("px-4", props.className)}
    />
  );
}