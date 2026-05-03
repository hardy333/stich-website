import type { FormEvent } from 'react'

export function ContactFormSection() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
  }

  return (
    <section className="border border-outline-variant bg-surface-container-lowest p-8 shadow-sm lg:col-span-7">
      <h3 className="mb-8 font-headline-md text-headline-md text-primary">Technical Inquiry Form</h3>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label className="font-label-bold text-label-bold text-on-surface" htmlFor="contact-name">
              Full Name
            </label>
            <input
              className="w-full border border-outline bg-surface p-3 outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container"
              id="contact-name"
              name="name"
              placeholder="John Doe"
              type="text"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-label-bold text-label-bold text-on-surface" htmlFor="contact-email">
              Corporate Email
            </label>
            <input
              className="w-full border border-outline bg-surface p-3 outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container"
              id="contact-email"
              name="email"
              placeholder="j.doe@company.com"
              type="email"
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-label-bold text-label-bold text-on-surface" htmlFor="contact-department">
            Target Department
          </label>
          <select
            className="w-full border border-outline bg-surface p-3 outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container"
            id="contact-department"
            name="department"
          >
            <option>Procurement &amp; Logistics</option>
            <option>Structural Engineering</option>
            <option>Quality Assurance</option>
            <option>Sustainability Compliance</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-label-bold text-label-bold text-on-surface" htmlFor="contact-message">
            Inquiry Details
          </label>
          <textarea
            className="w-full border border-outline bg-surface p-3 outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container"
            id="contact-message"
            name="message"
            placeholder="Please describe your project requirements and technical specifications..."
            rows={6}
          />
        </div>
        <div className="flex items-center gap-3">
          <input className="h-4 w-4 rounded-none border-outline text-primary-container" id="contact-terms" type="checkbox" />
          <label className="font-label-bold text-label-bold text-on-surface-variant" htmlFor="contact-terms">
            I agree to the industrial data handling and privacy policy.
          </label>
        </div>
        <button
          className="w-full bg-primary-container px-10 py-4 font-['Inter'] text-sm font-bold uppercase text-on-primary transition-all hover:bg-primary md:w-auto"
          type="submit"
        >
          Submit Inquiry
        </button>
      </form>
    </section>
  )
}
