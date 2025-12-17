import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";

interface Method {
  id: number;
  type: string;
}

const WindrawalMethods: React.FC = () => {
  const methods: Method[] = [
    { id: 1, type: "Банки" },
    { id: 2, type: "Наличные" },
    { id: 3, type: "Курьер" },
  ];

  const [activeId, setActiveId] = useState<number>(1);

  const handleClick = (id: number) => {
    setActiveId(id);
  };

  return (
    <>
      <Typography variant="h6" fontWeight={500}>
        Способ вывода
      </Typography>
      <Box display="flex" gap={1} mt={2}>
        {methods.map((method) => (
          <Button
            key={method.id}
            onClick={() => handleClick(method.id)}
            variant="text"
            sx={{
              textTransform: "none",
              px: 1.5,
              py: 1,
              borderRadius: 6,
              bgcolor: activeId === method.id ? "black" : "white",
              color: activeId === method.id ? "white" : "inherit",
              border: "none",
              "&:hover": {
                bgcolor: activeId === method.id ? "black" : "rgba(0,0,0,0.04)",
              },
            }}
          >
            {method.type}
          </Button>
        ))}
      </Box>
    </>
  );
};

export default WindrawalMethods;
