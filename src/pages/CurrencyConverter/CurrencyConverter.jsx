import { useState } from "react";

import Select from "react-select";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";

import useCurrencyRates from "../../hooks/useCurrencyRates";

import popularCurrencies from "../../data/popularCurrencies";

import { formatCurrency } from "../../utils/currencyFormatter";

import "./CurrencyConverter.css";

function CurrencyConverter() {

    const [amount, setAmount] = useState(1);

    const [from, setFrom] = useState("USD");

    const [to, setTo] = useState("INR");

    const {

        rates,

        loading,

        error,

        lastUpdated,

    } = useCurrencyRates(from);

    const currencyOptions =
        popularCurrencies.map(currency => ({

            value: currency,

            label: currency,

        }));

    const result =
        rates[to]
            ? amount * rates[to]
            : 0;

    function swapCurrencies() {

        const temp = from;

        setFrom(to);

        setTo(temp);

    }

    return (

        <ConverterLayout
            title="Currency Converter"
        >

            <div className="currency-group">

                <label>

                    Amount

                </label>

                <input
                    type="number"
                    value={amount}
                    onChange={(e)=>
                        setAmount(
                            e.target.value
                        )
                    }
                />

            </div>

            <div className="currency-group">

                <label>

                    From

                </label>

                <Select
                    options={currencyOptions}
                    value={{
                        value: from,
                        label: from,
                    }}
                    onChange={(option)=>
                        setFrom(option.value)
                    }
                />

            </div>

            <button
                className="swap-btn"
                onClick={swapCurrencies}
            >
                ⇅
            </button>

            <div className="currency-group">

                <label>

                    To

                </label>

                <Select
                    options={currencyOptions}
                    value={{
                        value: to,
                        label: to,
                    }}
                    onChange={(option)=>
                        setTo(option.value)
                    }
                />

            </div>

            {

                loading ?

                    <h2>

                        Loading...

                    </h2>

                :

                error ?

                    <h2>

                        {error}

                    </h2>

                :

                <div className="currency-result">

                    <h2>

                        {

                            formatCurrency(
                                result,
                                to
                            )

                        }

                    </h2>

                    <p>

                        1 {from}

                        {" = "}

                        {

                            rates[to]

                        }

                        {" "}

                        {to}

                    </p>

                    <small>

                        Updated

                        {" "}

                        {lastUpdated}

                    </small>

                </div>

            }

        </ConverterLayout>

    );

}

export default CurrencyConverter;