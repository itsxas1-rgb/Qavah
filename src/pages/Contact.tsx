import PageHero from '../components/PageHero';
import SafeImage from '../components/SafeImage';
import { Mail, Phone, MapPin, GraduationCap, BookOpen, Handshake, Wrench, Camera, Eye } from 'lucide-react';

const areasOfInquiry = [
  { icon: GraduationCap, label: 'Student enrolment' },
  { icon: BookOpen, label: 'Training and capacity building' },
  { icon: Handshake, label: 'Partnership opportunities' },
  { icon: Wrench, label: 'Technical consultancy' },
  { icon: Camera, label: 'Media and communications' },
  { icon: Eye, label: 'Site visits and demonstrations' },
];

export default function Contact() {
  return (
    <div>
      <PageHero
        title="Get in Touch"
        subtitle="We would love to hear from you. Reach out to Qavah Institute to learn more about our programmes, partnerships, training opportunities, student enrolment, technical support or community initiatives ."
        breadcrumb="Home / Contact"
        image="https://drive.google.com/file/d/12x-xiP-b2GgW5XbO25u959Sdk6tdEQ-R/view?usp=share_link"
      />

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Contact Information</h2>
              <div className="space-y-6 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 mb-1">Location</p>
                    <p className="text-gray-600">West Nile, Uganda, Nebbi Municipality
Pawong Pida 
Jukia hill</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 mb-1">Email</p>
                    <a href="mailto:qavahinstitute@gmail.com" className="text-primary-600 hover:text-primary-700 transition-colors">
                      qavahinstitute@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 mb-2">Phone</p>
                    <p className="text-gray-600 text-base mb-4">+256 783 031 112</p>
                    <a href="https://forms.gle/qcQFGCggk2kKNGvi7" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-2.5 w-full sm:w-auto bg-primary-600 text-white text-sm font-semibold rounded-lg hover:bg-primary-700 transition-colors shadow-sm hover:shadow-md">
                      Apply for Opportunities
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-gray-50 border border-gray-100 mb-12">
                <p className="text-xs text-gray-500 mb-1">Registration Number</p>
                <p className="text-sm font-mono font-semibold text-gray-800">80030850056179</p>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-5">Areas of Inquiry</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {areasOfInquiry.map((area, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
                    <area.icon className="w-4 h-4 text-primary-500 shrink-0" />
                    <span className="text-sm text-gray-700">{area.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="rounded-2xl overflow-hidden bg-primary-50 h-80 lg:h-full min-h-[400px] relative">
                <SafeImage
                  src="https://drive.google.com/file/d/17KhMrm5CmXNXbhVb9ZuIdqXQNf-dP2Li/view?usp=drive_link"
                  alt="Qavah Institute field site"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <p className="text-white text-lg font-semibold mb-1">Qavah Institute</p>
                  <p className="text-primary-200 text-sm">West Nile, Uganda, Nebbi Municipality
Pawong Pida 
Jukia hill</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
