import CurrencyVolume from "./CurrencyVolume/CurrencyVolume";
import Requisites from "./Requisites/Requisites";
import WindrawalMethods from "./WindrawalMethods/WindrawalMethods";

const ChangeCrypto = () => {
  return (
    <>
      <WindrawalMethods />
      <CurrencyVolume />
      <Requisites />
    </>
  );
};
export default ChangeCrypto;
