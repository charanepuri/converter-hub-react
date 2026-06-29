const BASE_URL = "https://open.er-api.com/v6/latest";

export async function fetchExchangeRates(baseCurrency) {

    const response = await fetch(
        `${BASE_URL}/${baseCurrency}`
    );

    if (!response.ok) {
        throw new Error("Unable to fetch exchange rates.");
    }

    const data = await response.json();

    return data;

}