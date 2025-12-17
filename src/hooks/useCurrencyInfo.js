import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    if (!currency) return;

    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("API failed");
        }
        return res.json();
      })
      .then((res) => {
        setData(res[currency]);
      })
      .catch((err) => {
        console.error("Currency API error:", err);
        setData({});
      });

  }, [currency]);

  return data;
}

export default useCurrencyInfo;
