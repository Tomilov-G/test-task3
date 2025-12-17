import React, { useState } from "react";
import { Box, TextField, InputAdornment } from "@mui/material";
import RadioTypes from "./RadioTypes/RadioTypes";
import DriveFileRenameOutlineIcon from "@mui/icons-material/DriveFileRenameOutline";

interface FieldItem {
  id: number;
  field: string;
}

const ListOfField: React.FC = () => {
  const [selectedType, setSelectedType] = useState<string>("card");

  const getFirstFieldPlaceholder = (): string => {
    return selectedType === "card" ? "Номер карты" : "Номер договора";
  };

  const fieldsForCard: FieldItem[] = [
    { id: 1, field: getFirstFieldPlaceholder() },
    { id: 2, field: "ФИО владельца" },
    { id: 3, field: "Адрес" },
  ];

  const textFieldStyles = {
    backgroundColor: "white",
    borderRadius: 2,
    "& .MuiInputLabel-root": {
      color: "#000",
      fontSize: "18px",
    },
    "& .MuiOutlinedInput-input": {
      color: "#000",
      fontSize: "18px",
    },
    "& .MuiOutlinedInput-input::placeholder": {
      color: "#000",
      fontSize: "18px",
      opacity: 1,
    },
  };

  return (
    <>
      {fieldsForCard.map(({ id, field }) => (
        <Box key={id} mb={1}>
          {id === 1 ? (
            <Box
              sx={{
                border: "2px solid #D3D3D3",
                borderRadius: 1,
                backgroundColor: "white",
              }}
            >
              <RadioTypes
                selectedType={selectedType}
                onTypeChange={setSelectedType}
              />

              <TextField
                placeholder={field}
                fullWidth
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <DriveFileRenameOutlineIcon sx={{ color: "#000" }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  ...textFieldStyles,
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "none",
                  },
                }}
              />
            </Box>
          ) : (
            <TextField
              placeholder={field}
              fullWidth
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <DriveFileRenameOutlineIcon sx={{ color: "#000" }} />
                  </InputAdornment>
                ),
              }}
              sx={textFieldStyles}
            />
          )}
        </Box>
      ))}
    </>
  );
};

export default ListOfField;
