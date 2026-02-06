import AmountField from "../../../../components/ui/AmountField/AmountField";
import SelectField from "../../../../components/ui/SelectField/SelectField";
import Button from "../../../../components/ui/Button/Button";
import { CRYPTO_CURRENCIES } from "../../../../data/currencies/cryptoCurrencies";
import { FIAT_CURRENCIES } from "../../../../data/currencies/fiatCurrencies";
import { PAY_FROM_OPTIONS } from "../../../../data/payments/payFromOptions";
import { PAY_TO_OPTIONS } from "../../../../data/payments/payToOptions";


function ConversionStep({
    formData,
    setFormData,
    onContinue,
}) {
    const {
        payAmount,
        receiveAmount,
        payCurrency,
        receiveCurrency,
        payFrom,
        payTo,
    } = formData;

    const updateField = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value
        }));
    }

    return (
        <>
        <div className="conversion-form__card">
            <div>
                <AmountField 
                label='You pay'
                value={payAmount}
                onChange={(val) => updateField('payAmount', val)}
                currency={payCurrency}
                onCurrencyChange={(val) => updateField('payCurrency', val)}
                currencyOptions={CRYPTO_CURRENCIES}
                />

                <AmountField 
                label='You receive'
                value={receiveAmount}
                onChange={(val) => updateField('receiveAmount', val)}
                currency={receiveCurrency}
                onCurrencyChange={(val) => updateField('receiveCurrency', val)}
                currencyOptions={FIAT_CURRENCIES}
                />
            </div>

            <div>
                <SelectField
                label='Pay from'
                value={payFrom}
                options={PAY_FROM_OPTIONS}
                onChange={(val) => updateField('payFrom', val)}
                 />

                 <SelectField
                 label='Pay to'
                 value={payTo}
                 options={PAY_TO_OPTIONS}
                 onChange={(val) => updateField('payTo', val)}
                 />
            </div>
        </div>

        <Button disabled={!payFrom || !payTo} onClick={onContinue}>
            Convert now
        </Button>
        </>
    )
}

export default ConversionStep;