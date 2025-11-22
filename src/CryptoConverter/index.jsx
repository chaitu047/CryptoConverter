import { useState, useEffect, useMemo } from "react";
export default function CryptoConverter() {
  const API_ENDPOINT = "https://api.frontendeval.com/fake/crypto";
  const currencyOptions = ["PKR", "USD", "GBP", "INR"];
  const [amount, setAmount] = useState(0);
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [preConvertedAmount, setPreConvertedAmount] = useState(0);
  const [currency, setCurrency] = useState(currencyOptions[0]);
  const [conversionRate, setConversionRate] = useState(0);
  useEffect(() => {
    const fetchConversionRate = async () => {
      try {
        const resp = await fetch(`${API_ENDPOINT}/${currency}`);
        const data = await resp.json();
        setConversionRate(data.value);
      } catch (err) {
        console.log(err);
      }
    };
    fetchConversionRate();
    const timer = setInterval(() => fetchConversionRate(), 1000);
    return () => {
      clearInterval(timer);
    };
  }, [currency]);

  useEffect(() => {
    setPreConvertedAmount(convertedAmount);
    setConvertedAmount(amount * conversionRate);
  }, [conversionRate]);

  const priceChange = useMemo(() => {
    return convertedAmount - preConvertedAmount;
  }, [preConvertedAmount, convertedAmount]);
  return (
    <div>
      <label htmlFor="AmountToConvert">Amount to Convert: </label>
      <input
        type="number"
        value={amount}
        id="AmountToConvert"
        onChange={(e) => setAmount(e.target.value)}
      />
      <label htmlFor="currency">Currency: </label>
      <select id="currency" onChange={(e) => setCurrency(e.target.value)}>
        {currencyOptions.map((val, index) => {
          return (
            <option key={`${val}-${index}`} value={val}>
              {val}
            </option>
          );
        })}
      </select>
      <p>WUC Crypto Equivalent: {convertedAmount}</p>
      <p>Price Change: {priceChange}</p>
    </div>
  );
}
