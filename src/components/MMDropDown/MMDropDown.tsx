import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import clsx from 'clsx';

interface DropDownProps {
  listOptions: string[];
  dropdownLabel: string;
  selectedValue: string;
  className?: string;
  handleChanges: (event: SelectChangeEvent) => void;
  name?: string; // Nueva prop opcional
}

export default function MMDropdown({ 
  listOptions, 
  dropdownLabel, 
  selectedValue, 
  handleChanges,
  className,
  name = "" // Valor por defecto vacío
}: DropDownProps) {

  return (
    <div className={clsx("w-full mb-2", className)}>
      <FormControl fullWidth size="small">
        <InputLabel id="demo-simple-select-label">
          { dropdownLabel }
        </InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={selectedValue}
          label={dropdownLabel}
          name={name} // Prop name añadida aquí
          MenuProps={{            
            PaperProps: {
              elevation: 0,
              style: {boxShadow: "0px 1px 5px rgba(0,0,0,0.3)", color: ""},
              sx: {
                maxHeight: "200px",    
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "green",         
                },         
                "& .MuiMenuItem-root": {           
                  fontSize: "14px",
                  padding: "8px 16px",
                },
              },
            },
          }}
          onChange={handleChanges}
        >
          {listOptions.map((elem, i) => (
            <MenuItem key={`menu-item${i}`} value={i}>
              { elem }
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}