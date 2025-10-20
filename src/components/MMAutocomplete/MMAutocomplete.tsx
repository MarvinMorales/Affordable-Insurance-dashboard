import Autocomplete from '@mui/material/Autocomplete';
import { MMTextFieldProps } from "../MMTextField/MMTextField";
import MMTextField from '../MMTextField';

interface MMAutocompleteProps {
    name: string;
    options: string[];
    MMTextFieldProps?: MMTextFieldProps;
}

export default function MMAutocomplete({ name, options, MMTextFieldProps }: MMAutocompleteProps) {
  return (
    <Autocomplete
        multiple
        id="tags-outlined"
        options={options}
        getOptionLabel={(option: string) => option}
        defaultValue={[options[0]]}
        filterSelectedOptions
        renderInput={(params) => (
        <MMTextField
            {...params}
            name={name}
            label={MMTextFieldProps?.label}
            placeholder="Favorites"
        />
        )}
    />
  );
}
