import WebsiteSubmissionForm from "../components/WebsiteSubmissionForm";

export const metadata = {
  title: "Customer registration | Ziprus Chemicals",
  description: "Register your company details with Ziprus Chemicals.",
  alternates: { canonical: "/customer-registration" },
  robots: { index: false, follow: true },
};

export default function CustomerRegistrationPage() {
  return (
    <main className="min-h-screen bg-[#f5f8f6] px-4 pb-14 pt-36 sm:px-6 sm:pt-40">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-t-2xl bg-base_color px-5 py-6 text-white sm:px-8 sm:py-7">
          <h1 className="text-2xl font-bold leading-tight sm:text-3xl">Customer registration</h1>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-emerald-50">
            Tell us a little about your business so we can assist you with your mineral requirements.
          </p>
        </div>
        <div className="rounded-b-2xl bg-white p-5 shadow-lg sm:p-8">
          <p className="mb-5 text-xs text-slate-500">Fields marked * are required.</p>
          <WebsiteSubmissionForm type="registration" compact />
          <p className="mt-5 text-center text-sm text-slate-600">
            Need help? <a href="https://wa.me/2347055552429" className="font-semibold text-base_two underline">Return to WhatsApp</a>
          </p>
        </div>
      </div>
    </main>
  );
}
