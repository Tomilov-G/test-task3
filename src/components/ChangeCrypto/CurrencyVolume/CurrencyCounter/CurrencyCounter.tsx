import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

interface CurrencyCounterProps {
  currencyName: string;
  amount: number;
  onAmountChange: (amount: number) => void;
  step?: number;
  decimalPlaces?: number;
  whatToDoWithCurrency: string;
  alignText?: "left" | "right";
}

const CurrencyCounter: React.FC<CurrencyCounterProps> = ({
  currencyName,
  amount,
  onAmountChange,
  step = 1,
  decimalPlaces = 0,
  whatToDoWithCurrency,
  alignText = "left",
}) => {
  const [active, setActive] = useState(false);

  const handleIncrement = () => {
    const newAmount = parseFloat((amount + step).toFixed(10));
    onAmountChange(newAmount);
  };

  const handleDecrement = () => {
    if (amount - step >= 0) {
      const newAmount = parseFloat((amount - step).toFixed(10));
      onAmountChange(newAmount);
    }
  };

  const buttonStyles = {
    minWidth: "24px",
    width: "28px",
    height: "28px",
    mx: 1,
    borderRadius: "50%",
    backgroundColor: "rgba(0, 0, 0, 0.08)",
    color: "#000",
    "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.12)" },
    "&:active": { backgroundColor: "rgba(0, 0, 0, 0.16)" },
    "&.Mui-disabled": {
      backgroundColor: "rgba(0, 0, 0, 0.04)",
      color: "rgba(0, 0, 0, 0.26)",
    },
  };

  const formatAmount = (value: number): string => value.toFixed(decimalPlaces);

  return (
    <Box height="100%">
      <Typography
        variant="caption"
        color="text.secondary"
        noWrap
        component="div"
        sx={{ lineHeight: 1, fontSize: 14, mb: 1.5, textAlign: alignText }}
      >
        {whatToDoWithCurrency}
      </Typography>

      <Box
        display="flex"
        alignItems="center"
        flexDirection="column"
        width="100%"
        py={1}
        border={active ? 2 : 0}
        borderColor={active ? "primary.main" : "grey.400"}
        borderRadius={active ? 0 : 3}
        sx={{ backgroundColor: "background.paper", cursor: "pointer" }}
        onMouseDown={() => setActive(true)}
        onMouseUp={() => setActive(false)}
        onMouseLeave={() => setActive(false)}
      >
        <Typography
          variant="caption"
          noWrap
          display="block"
          sx={{ fontSize: 12, color: "text.secondary" }}
        >
          {currencyName}
        </Typography>

        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          width="100%"
        >
          <Button
            variant="text"
            sx={buttonStyles}
            onClick={handleDecrement}
            disabled={amount - step < 0}
          >
            <RemoveIcon fontSize="medium" />
          </Button>
          <Typography variant="body1" sx={{ fontSize: 14 }}>
            {formatAmount(amount)}
          </Typography>
          <Button variant="text" sx={buttonStyles} onClick={handleIncrement}>
            <AddIcon fontSize="medium" />
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default CurrencyCounter;
