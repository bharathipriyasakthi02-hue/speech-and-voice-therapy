export const businessConfig = {
  name: 'Dr. Bharathi Priya',
  businessName: 'Dr. Bharathi Priya – Speech & Voice Therapy',
  tagline: 'Helping Every Voice Find Its Way.',
  location: 'Chennai, Tamil Nadu, India',
  languages: ['Tamil', 'English'],
  whatsappNumber: '919363340056',
  whatsappUrl: 'https://wa.me/919363340056',
  experience: '2 years of total medical experience',
  qualification: 'MBBS',
  professionalQualification: 'BASLP/MASLP qualification details to be verified before publishing.',
  registration: 'RCI registration details to be verified before publishing.',
  onlinePrice: 1500,
  homePrice: 2000,
  duration: 45,
  onlineAvailability: 'Across India, subject to clinical suitability and applicable professional requirements.',
  homeAvailability: 'Chennai',
  colors: { purple: '#713B91', teal: '#159D9A', lavender: '#F2ECF8', white: '#FFFFFF', text: '#292536' },
} as const;
export const rupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;
export function whatsappLink(message: string) { return `${businessConfig.whatsappUrl}?text=${encodeURIComponent(message)}`; }
