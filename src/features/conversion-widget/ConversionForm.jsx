import { useState, useEffect } from "react";
import "./ConversionForm.css";
import Tabs from "../../components/ui/Tabs/Tabs";
import ComingSoon from "../../components/ui/ComingSoon/ComingSoon";
import PaymentStep from "./steps/payment-step/PaymentStep";
import ConversionStep from "./steps/conversion-step/ConversionStep";
import RecipientBankStep from "./steps/recipient-step/RecipientBankStep";
import SuccessStep from "./steps/success-step/SuccessStep";
import RecipientContactStep from "./steps/recipient-step/RecipientContactStep";

const TAB_OPTIONS = [
  { id: "crypto-cash", label: "Crypto to cash" },
  { id: "cash-crypto", label: "Cash to crypto" },
  { id: "crypto-loan", label: "Crypto to fiat loan" },
];

const STEPS = {
  CONVERSION: "conversion",
  RECIPIENT_BANK: "recipient_bank",
  RECIPIENT_CONTACT: "recipient_contact",
  PAYMENT: "payment",
  PROCESSING: "processing",
  SUCCESS: "success",
};

const initialFormData = {
  payAmount: "",
  receiveAmount: "",
  payCurrency: "ETH",
  receiveCurrency: "NGN",
  payFrom: "",
  payTo: "",
  // recipient - bank
  bank: "",
  accountNumber: "",
  accountName: "",
  // recipient - contact
  recipientEmail: "",
  recipientPhone: "",
  countryCode: '+234',
};

function ConversionForm() {
  const [activeTab, setActiveTab] = useState("crypto-cash");
  const [currentStep, setCurrentStep] = useState(STEPS.CONVERSION);
  const [formData, setFormData] = useState(initialFormData);

  // function to update formData
  const updateForm = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // useEffect to handle processing step so it automatically moves onto success step
  useEffect(() => {
    if (currentStep === STEPS.PROCESSING) {
      const timer = setTimeout(() => {
        setCurrentStep(STEPS.SUCCESS);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  const renderTabContent = () => {
    if (activeTab === "crypto-cash") {
      if (currentStep === STEPS.CONVERSION) {
        return (
          <ConversionStep
            formData={formData}
            setFormData={setFormData}
            onContinue={() => setCurrentStep(STEPS.RECIPIENT_BANK)}
          />
        );
      }

      if (currentStep === STEPS.RECIPIENT_BANK) {
        return (
          <RecipientBankStep
            bank={formData.bank}
            accountNumber={formData.accountNumber}
            accountName={formData.accountName}
            onBankChange={(bank) => setFormData((prev) => ({ ...prev, bank }))}
            onAccountChange={(accountNumber) =>
              setFormData((prev) => ({ ...prev, accountNumber }))
            }
            onBack={() => setCurrentStep(STEPS.CONVERSION)}
            onNext={() => setCurrentStep(STEPS.RECIPIENT_CONTACT)}
          />
        );
      }

      if (currentStep === STEPS.RECIPIENT_CONTACT) {
        return (
          <>
            <RecipientContactStep
              recipientEmail={formData.recipientEmail}
              recipientPhone={formData.recipientPhone}
              countryCode={formData.countryCode || '+234'}
              onEmailChange={(val) => updateForm("recipientEmail", val)}
              onPhoneChange={(val) => updateForm("recipientPhone", val)}
              onCountryCodeChange={(val) => updateForm("countryCode", val)}
              onBack={() => setCurrentStep(STEPS.RECIPIENT_BANK)}
              onNext={() => setCurrentStep(STEPS.PAYMENT)}
            />
          </>
        );
      }

      if (currentStep === STEPS.PAYMENT) {
        return (
          <>
            <PaymentStep
              payAmount={formData.payAmount}
              payCurrency={formData.payCurrency}
              receiveCurrency={formData.receiveCurrency}
              payFrom={formData.payFrom}
              walletAddress="4Liv4YjbxsL6739MKghUd"
              onBack={() => setCurrentStep(STEPS.RECIPIENT_CONTACT)}
              onConfirm={() => setCurrentStep(STEPS.PROCESSING)}
            />
          </>
        );
      }

      if (currentStep === STEPS.PROCESSING) {
        return (
          <div className="processing-step">
            <div className="spinner"/>
            <p>Processing your transaction...</p>
          </div>
        );
      }

      if (currentStep === STEPS.SUCCESS) {
        return (
          <SuccessStep
            transactionId="NC123456789"
            onGoHome={() => {
              setCurrentStep(STEPS.CONVERSION);
              setFormData(initialFormData);
            }}
          />
        );
      }
    }

    if (activeTab === "cash-crypto") {
      return <ComingSoon title="Cash to Crypto" />;
    }

    if (activeTab === "crypto-loan") {
      return <ComingSoon title="Crypto to Fiat Loan" />;
    }
  };

  return (
    <>
      <form>
        <Tabs
          tabs={TAB_OPTIONS}
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        <div className="conversion-form__content" key={activeTab}>
          {renderTabContent()}
        </div>
      </form>
    </>
  );
}

export default ConversionForm;
