import { useState } from "react";
import { Box, Typography } from "@mui/material";
import CurrencyCounter from "./CurrencyCounter/CurrencyCounter";

const CurrencyVolume: React.FC = () => {
  const [amountETH, setAmountETH] = useState(1300.0);
  const rate = 1200 / 1300;

  const formatRUB = (value: number): number => {
    return parseFloat(value.toFixed(2));
  };

  return (
    <>
      <Typography variant="h6" fontWeight={500} mt={2.5} mb={1.5}>
        Объемы
      </Typography>
      <Box
        flex={1}
        display="flex"
        justifyContent="space-between"
        width="100%"
        gap={1}
      >
        <Box width="50%">
          <CurrencyCounter
            currencyName="Ethereum, ETH"
            amount={amountETH}
            onAmountChange={setAmountETH}
            step={0.00001}
            decimalPlaces={5}
            whatToDoWithCurrency="Отдаете (лот 1000)"
            alignText="left"
          />
        </Box>

        <Box width="50%">
          <CurrencyCounter
            currencyName="Рубль, RUB"
            amount={formatRUB(amountETH * rate)}
            onAmountChange={(newAmountRUB) => {
              const newETH = newAmountRUB / rate;
              setAmountETH(parseFloat(newETH.toFixed(5)));
            }}
            step={0.01}
            decimalPlaces={2}
            whatToDoWithCurrency="Получаете (лот 1000)"
            alignText="right" 
          />
        </Box>
      </Box>
    </>
  );
};

export default CurrencyVolume;
