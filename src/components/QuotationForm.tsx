import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/facilityData';

interface QuotationFormProps {
  defaultCategory?: string;
}

interface FormState {
  customerName: string;
  companyName: string;
  contactNumber: string;
  customerEmail: string;
  productCategory: string;
  requiredTemperature: string;
  palletQuantity: string;
  storageDuration: string;
  additionalRequirements: string;
}

interface SubmissionSuccess {
  referenceId: string;
  recipientEmail: string;
  mailtoHref: string;
  whatsappHref: string;
}

const PRODUCT_OPTIONS = [
  'Dry Fruits',
  'Nuts and Kernels',
  'Chocolates and Confectionery',
  'Packaged Food Products',
  'Other Chilled Food Goods (-2°C to +5°C)',
];

const TEMPERATURE_OPTIONS = [
  '-2°C to 0°C',
  '0°C to +2°C',
  '+2°C to +5°C',
  'Flexible within -2°C to +5°C',
];

const DURATION_OPTIONS = [
  'Short-Term (Under 1 Month — Subject to Management Approval)',
  '1 to 3 Months',
  '3 to 6 Months',
  '6 to 12 Months',
  'Long-Term / Ongoing Agreement (Subject to Management Approval)',
];

export function QuotationForm({ defaultCategory }: QuotationFormProps) {
  const [form, setForm] = useState<FormState>({
    customerName: '',
    companyName: '',
    contactNumber: '',
    customerEmail: '',
    productCategory: defaultCategory || 'Dry Fruits',
    requiredTemperature: '+2°C to +5°C',
    palletQuantity: '',
    storageDuration: '1 to 3 Months',
    additionalRequirements: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<SubmissionSuccess | null>(null);

  const buildEmailHref = (referenceId: string) => {
    const subject = encodeURIComponent(
      `Storage Quotation Request [${referenceId}] — ${form.companyName}`
    );
    const bodyLines = [
      `To: AZAZ Trading LLC Management (${BUSINESS_INFO.email})`,
      `Reference ID: ${referenceId}`,
      '',
      `Customer Name: ${form.customerName}`,
      `Company Name: ${form.companyName}`,
      `Contact Number: ${form.contactNumber}`,
      form.customerEmail ? `Reply Email: ${form.customerEmail}` : null,
      `Product Category: ${form.productCategory}`,
      `Required Storage Temperature: ${form.requiredTemperature}`,
      `Estimated Pallet Quantity: ${form.palletQuantity}`,
      `Expected Storage Duration: ${form.storageDuration}`,
      `Additional Requirements: ${form.additionalRequirements || 'None specified'}`,
      '',
      `Facility: ${BUSINESS_INFO.address}`,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    return `mailto:${BUSINESS_INFO.email}?subject=${subject}&body=${encodeURIComponent(bodyLines)}`;
  };

  const buildWhatsAppSummaryHref = (referenceId: string) => {
    const msg = [
      `Hello AZAZ Trading LLC, I have submitted a storage quotation request (${referenceId}):`,
      `Name: ${form.customerName} (${form.companyName})`,
      `Contact: ${form.contactNumber}`,
      `Product: ${form.productCategory}`,
      `Temp: ${form.requiredTemperature}`,
      `Pallets: ${form.palletQuantity}`,
      `Duration: ${form.storageDuration}`,
      form.additionalRequirements ? `Notes: ${form.additionalRequirements}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return buildWhatsAppUrl(msg);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (
      !form.customerName.trim() ||
      !form.companyName.trim() ||
      !form.contactNumber.trim() ||
      !form.palletQuantity.trim()
    ) {
      setErrorMessage('Please fill in all required fields marked with *.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(data.error || 'Unable to submit enquiry. Please try again.');
        setSubmitting(false);
        return;
      }

      const refId = data.referenceId || `AZAZ-${Date.now().toString().slice(-6)}`;
      setSuccessInfo({
        referenceId: refId,
        recipientEmail: BUSINESS_INFO.email,
        mailtoHref: buildEmailHref(refId),
        whatsappHref: buildWhatsAppSummaryHref(refId),
      });
    } catch {
      const fallbackRef = `AZAZ-${Date.now().toString().slice(-6)}`;
      setSuccessInfo({
        referenceId: fallbackRef,
        recipientEmail: BUSINESS_INFO.email,
        mailtoHref: buildEmailHref(fallbackRef),
        whatsappHref: buildWhatsAppSummaryHref(fallbackRef),
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (successInfo) {
    return (
      <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-sky-700" aria-hidden="true" />
          <div className="space-y-1">
            <p className="text-xs font-medium text-sky-800">
              Quotation Request Logged &middot; Reference{' '}
              <span className="font-mono tabular-nums font-semibold">{successInfo.referenceId}</span>
            </p>
            <h3 className="font-display text-xl font-bold text-[#0A2240]">
              Thank you, {form.customerName}. Your storage enquiry is ready.
            </h3>
            <p className="text-sm leading-relaxed text-slate-700">
              All quotation requests are directed to our management team at{' '}
              <span className="font-semibold text-[#0A2240]">{successInfo.recipientEmail}</span>.
              Use the buttons below to send the formatted request directly from your email client
              or message us on WhatsApp for immediate follow-up.
            </p>
          </div>
        </div>

        <div className="rounded-md border border-slate-200 bg-white p-4 text-sm text-slate-700 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div>
            <span className="text-slate-500">Company:</span>{' '}
            <span className="font-medium text-slate-900">{form.companyName}</span>
          </div>
          <div>
            <span className="text-slate-500">Product:</span>{' '}
            <span className="font-medium text-slate-900">{form.productCategory}</span>
          </div>
          <div>
            <span className="text-slate-500">Temperature:</span>{' '}
            <span className="font-mono tabular-nums font-medium text-slate-900">
              {form.requiredTemperature}
            </span>
          </div>
          <div>
            <span className="text-slate-500">Estimated Pallets:</span>{' '}
            <span className="font-mono tabular-nums font-medium text-slate-900">
              {form.palletQuantity}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={successInfo.mailtoHref}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0A2240] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#13355F]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Send Email to {BUSINESS_INFO.email}</span>
          </a>

          <a
            href={successInfo.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2240] transition-colors hover:bg-slate-50"
          >
            <MessageCircle className="h-4 w-4 text-sky-700" aria-hidden="true" />
            <span>Send via WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setSuccessInfo(null)}
            className="inline-flex min-h-[44px] items-center justify-center px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {errorMessage && (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {errorMessage}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="customerName" className="block text-sm font-medium text-slate-800">
            Customer Name <span className="text-red-600">*</span>
          </label>
          <input
            id="customerName"
            name="customerName"
            type="text"
            required
            value={form.customerName}
            onChange={(e) => setForm({ ...form, customerName: e.target.value })}
            placeholder="Full name"
            className="mt-1.5 w-full min-h-[44px] rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-1 focus:ring-sky-600"
          />
        </div>

        <div>
          <label htmlFor="companyName" className="block text-sm font-medium text-slate-800">
            Company Name <span className="text-red-600">*</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            required
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            placeholder="Registered business name"
            className="mt-1.5 w-full min-h-[44px] rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-1 focus:ring-sky-600"
          />
        </div>

        <div>
          <label htmlFor="contactNumber" className="block text-sm font-medium text-slate-800">
            Contact Number <span className="text-red-600">*</span>
          </label>
          <input
            id="contactNumber"
            name="contactNumber"
            type="tel"
            required
            value={form.contactNumber}
            onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
            placeholder="+971 50 000 0000"
            className="mt-1.5 w-full min-h-[44px] rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-1 focus:ring-sky-600"
          />
        </div>

        <div>
          <label htmlFor="customerEmail" className="block text-sm font-medium text-slate-800">
            Business Email (Optional)
          </label>
          <input
            id="customerEmail"
            name="customerEmail"
            type="email"
            value={form.customerEmail}
            onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
            placeholder="you@company.ae"
            className="mt-1.5 w-full min-h-[44px] rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-1 focus:ring-sky-600"
          />
        </div>

        <div>
          <label htmlFor="productCategory" className="block text-sm font-medium text-slate-800">
            Product Category <span className="text-red-600">*</span>
          </label>
          <select
            id="productCategory"
            name="productCategory"
            value={form.productCategory}
            onChange={(e) => setForm({ ...form, productCategory: e.target.value })}
            className="mt-1.5 w-full min-h-[44px] rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-1 focus:ring-sky-600"
          >
            {PRODUCT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="requiredTemperature" className="block text-sm font-medium text-slate-800">
            Required Storage Temperature <span className="text-red-600">*</span>
          </label>
          <select
            id="requiredTemperature"
            name="requiredTemperature"
            value={form.requiredTemperature}
            onChange={(e) => setForm({ ...form, requiredTemperature: e.target.value })}
            className="mt-1.5 w-full min-h-[44px] rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-1 focus:ring-sky-600"
          >
            {TEMPERATURE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="palletQuantity" className="block text-sm font-medium text-slate-800">
            Estimated Pallet Quantity <span className="text-red-600">*</span>
          </label>
          <input
            id="palletQuantity"
            name="palletQuantity"
            type="text"
            required
            value={form.palletQuantity}
            onChange={(e) => setForm({ ...form, palletQuantity: e.target.value })}
            placeholder="e.g., 25 pallets or 1 full room"
            className="mt-1.5 w-full min-h-[44px] rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-1 focus:ring-sky-600"
          />
        </div>

        <div>
          <label htmlFor="storageDuration" className="block text-sm font-medium text-slate-800">
            Expected Storage Duration <span className="text-red-600">*</span>
          </label>
          <select
            id="storageDuration"
            name="storageDuration"
            value={form.storageDuration}
            onChange={(e) => setForm({ ...form, storageDuration: e.target.value })}
            className="mt-1.5 w-full min-h-[44px] rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-1 focus:ring-sky-600"
          >
            {DURATION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="additionalRequirements" className="block text-sm font-medium text-slate-800">
          Additional Requirements
        </label>
        <textarea
          id="additionalRequirements"
          name="additionalRequirements"
          rows={4}
          value={form.additionalRequirements}
          onChange={(e) => setForm({ ...form, additionalRequirements: e.target.value })}
          placeholder="Specify packaging format (cartons, sacks, pallets), target move-in date, or handling questions for management."
          className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-1 focus:ring-sky-600"
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          Enquiries are directed to{' '}
          <span className="font-medium text-slate-700">{BUSINESS_INFO.email}</span>. Note: Chilled
          storage operates strictly between -2°C and +5°C.
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#0A2240] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#13355F] disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{submitting ? 'Submitting Request...' : 'Submit Quotation Request'}</span>
        </button>
      </div>
    </form>
  );
}
