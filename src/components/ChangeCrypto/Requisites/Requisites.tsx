import React from "react";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import ListOfField from "./ListOfFields/ListOfField";
import { Typography, Box, SvgIcon } from "@mui/material";

const Requisites: React.FC = () => {
  return (
    <>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        mb={2}
        mt={2}
      >
        <Typography variant="h6" fontWeight={500}>
          Реквизиты
        </Typography>
        <FormControlLabel
          label="Сохранить реквизиты"
          labelPlacement="start"
          sx={{
            "& .MuiFormControlLabel-label": {
              color: "text.secondary",
              fontSize: "14px",
            },
          }}
          control={
            <Checkbox
              checkedIcon={
                <SvgIcon>
                  <path
                    fill="#FFD600"
                    d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2z"
                  />
                  <path
                    fill="#000000"
                    d="M10 17l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                  />
                </SvgIcon>
              }
            />
          }
        />
      </Box>
      <ListOfField />
    </>
  );
};

export default Requisites;
