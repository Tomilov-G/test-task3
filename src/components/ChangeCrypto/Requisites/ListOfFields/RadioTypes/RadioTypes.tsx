import React from "react";
import {
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
} from "@mui/material";

interface RadioOption {
  id: number;
  value: string;
  label: string;
}

interface RadioTypesProps {
  selectedType: string;
  onTypeChange: (value: string) => void;
}

const RadioTypes: React.FC<RadioTypesProps> = ({
  selectedType,
  onTypeChange,
}) => {
  const labels: RadioOption[] = [
    { id: 1, value: "card", label: "Номер карты" },
    { id: 2, value: "contract", label: "Номер договора" },
  ];

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onTypeChange(event.target.value);
  };

  return (
    <FormControl>
      <RadioGroup
        row
        name="requisite-type"
        value={selectedType}
        onChange={handleChange}
        sx={{ pl: 2 }}
      >
        {labels.map((item) => (
          <FormControlLabel
            key={item.id}
            value={item.value}
            control={
              <Radio
                sx={{
                  "& .MuiSvgIcon-root": {
                    width: 15,
                    height: 15,
                    border: "2px solid #000", 
                    borderRadius: "50%",
                    color: "#fff",
                  },
                  "&.Mui-checked": {
                    color: "#000",
                    "& .MuiSvgIcon-root": {
                      width: 10,
                      height: 10,
                      color: "black", 
                      border: "6px solid #FFD600", 
                      borderRadius: "50%",
                      backgroundColor: "#000",
                    },
                  },
                }}
              />
            }
            label={item.label}
          />
        ))}
      </RadioGroup>
    </FormControl>
  );
};

export default RadioTypes;
