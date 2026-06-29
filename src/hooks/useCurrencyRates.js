import { useEffect, useState } from "react";

import {
    fetchExchangeRates,
} from "../services/currencyApi";

function useCurrencyRates(baseCurrency) {

    const [rates, setRates] = useState({});

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [lastUpdated, setLastUpdated] =
        useState("");

    useEffect(() => {

        async function loadRates() {

            try {

                setLoading(true);

                const data =
                    await fetchExchangeRates(
                        baseCurrency
                    );

                setRates(data.rates);

                setLastUpdated(data.time_last_update_utc);

                setError("");

            }

            catch (err) {

                setError(err.message);

            }

            finally {

                setLoading(false);

            }

        }

        loadRates();

    }, [baseCurrency]);

    return {

        rates,

        loading,

        error,

        lastUpdated,

    };

}

export default useCurrencyRates;