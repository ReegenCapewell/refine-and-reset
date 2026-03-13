import { contactEmail, whatsappNumber, phoneNumber } from '@/data/content'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#1A1A1A] border-t border-[#F9F5F0]/10 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-heading text-lg font-semibold text-[#F9F5F0]">Refine & Reset</p>
          <p className="font-body text-xs text-[#F9F5F0]/40 mt-1">Professional Cleaning Services</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 text-center">
          <a
            href={`mailto:${contactEmail}`}
            className="font-body text-xs text-[#F9F5F0]/50 hover:text-[#C9B99A] transition-colors tracking-wide"
          >
            {contactEmail}
          </a>
          <a
            href={`tel:${phoneNumber.replace(/\s/g, '')}`}
            className="font-body text-xs text-[#F9F5F0]/50 hover:text-[#C9B99A] transition-colors tracking-wide"
          >
            {phoneNumber}
          </a>
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs text-[#F9F5F0]/50 hover:text-[#C9B99A] transition-colors tracking-wide"
          >
            WhatsApp Us
          </a>
        </div>

        <p className="font-body text-xs text-[#F9F5F0]/30 tracking-wide">
          © {year} Refine & Reset
        </p>
      </div>
    </footer>
  )
}
