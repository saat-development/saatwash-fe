import { useLanguage } from '@/context/LanguageContext';

const content = {
  en: {
    eyebrow: 'SAAT Wash',
    title: 'Terms of Service',
    intro: 'Read the rules and usage terms for the SAAT Wash website and services.',

    sections: [
      {
        heading: 'Using Our Site',
        body: [
          'By browsing this website or placing an order through it, you agree to use it only for lawful purposes and in a way that does not interfere with other visitors or our systems.',
          'The content, product listings, and pricing shown are provided for general information and are subject to change without prior notice.',
        ],
      },
      {
        heading: 'Products and Availability',
        body: [
          'Product details, images, and prices are provided by our merchant partners and are shown as accurately as possible, but availability and specifications may change between the time you view a product and the time your order is confirmed.',
          'We reserve the right to limit quantities or decline an order if a product becomes unavailable or if we suspect fraudulent activity.',
        ],
      },
      {
        heading: 'Orders and Payment',
        body: [
          'When you place an order, our team will contact you using the details you provide to confirm delivery and any remaining steps.',
          'Prices are shown in the listed currency and do not include additional fees (such as delivery or installation) unless stated otherwise.',
        ],
      },
      {
        heading: 'Cancellations and Changes',
        body: [
          'If you need to change or cancel an order, please contact our team as soon as possible. We will do our best to accommodate the request, but changes may not be possible once an order has been processed with our merchant partner.',
        ],
      },
      {
        heading: 'Limitation of Liability',
        body: [
          'We work to keep the information on this site accurate and the service reliable, but we do not guarantee that the site will always be available or error-free, and we are not liable for indirect or incidental losses arising from your use of the site.',
        ],
      },
      {
        heading: 'Changes to These Terms',
        body: [
          'We may update these Terms of Service from time to time. Continued use of the site after an update means you accept the revised terms.',
        ],
      },
      {
        heading: 'Contact Us',
        body: [
          'If you have questions about these Terms of Service, please reach out through the contact details on our Contact page.',
        ],
      },
    ],
  },
  km: {
    eyebrow: 'SAAT Wash',
    title: 'លក្ខខណ្ឌប្រើប្រាស់',
    intro: 'អានច្បាប់ និងលក្ខខណ្ឌប្រើប្រាស់សម្រាប់គេហទំព័រ និងសេវាកម្មរបស់ SAAT Wash។',

    sections: [
      {
        heading: 'ការប្រើប្រាស់គេហទំព័ររបស់យើង',
        body: [
          'ដោយការចូលមើលគេហទំព័រនេះ ឬធ្វើការបញ្ជាទិញតាមរយៈវា អ្នកយល់ព្រមប្រើប្រាស់វាសម្រាប់គោលបំណងស្របច្បាប់តែប៉ុណ្ណោះ និងតាមរបៀបដែលមិនរំខានដល់អ្នកចូលមើលផ្សេងទៀត ឬប្រព័ន្ធរបស់យើង។',
          'ខ្លឹមសារ បញ្ជីផលិតផល និងតម្លៃដែលបានបង្ហាញ ត្រូវបានផ្តល់ជូនសម្រាប់ព័ត៌មានទូទៅ និងអាចផ្លាស់ប្តូរបានដោយមិនចាំបាច់ជូនដំណឹងជាមុន។',
        ],
      },
      {
        heading: 'ផលិតផល និងភាពអាចរកបាន',
        body: [
          'ព័ត៌មានលម្អិត រូបភាព និងតម្លៃផលិតផល ត្រូវបានផ្តល់ដោយដៃគូអាជីវកម្មរបស់យើង និងបានបង្ហាញឱ្យបានត្រឹមត្រូវតាមដែលអាចធ្វើទៅបាន ប៉ុន្តែភាពអាចរកបាន និងលក្ខណៈបច្ចេកទេស អាចផ្លាស់ប្តូររវាងពេលអ្នកមើលផលិតផល និងពេលការបញ្ជាទិញរបស់អ្នកត្រូវបានបញ្ជាក់។',
          'យើងរក្សាសិទ្ធិកំណត់បរិមាណ ឬបដិសេធការបញ្ជាទិញ ប្រសិនបើផលិតផលលែងមាន ឬប្រសិនបើយើងសង្ស័យថាមានសកម្មភាពក្លែងបន្លំ។',
        ],
      },
      {
        heading: 'ការបញ្ជាទិញ និងការទូទាត់ប្រាក់',
        body: [
          'នៅពេលអ្នកធ្វើការបញ្ជាទិញ ក្រុមការងាររបស់យើងនឹងទាក់ទងអ្នកដោយប្រើព័ត៌មានលម្អិតដែលអ្នកបានផ្តល់ ដើម្បីបញ្ជាក់ការដឹកជញ្ជូន និងជំហានផ្សេងទៀតដែលនៅសល់។',
          'តម្លៃត្រូវបានបង្ហាញជារូបិយប័ណ្ណដែលបានចុះបញ្ជី ហើយមិនរួមបញ្ចូលថ្លៃបន្ថែម (ដូចជាការដឹកជញ្ជូន ឬការដំឡើង) លុះត្រាតែមានការបញ្ជាក់ផ្សេង។',
        ],
      },
      {
        heading: 'ការលុបចោល និងការផ្លាស់ប្តូរ',
        body: [
          'ប្រសិនបើអ្នកត្រូវការផ្លាស់ប្តូរ ឬលុបចោលការបញ្ជាទិញ សូមទាក់ទងក្រុមការងាររបស់យើងឱ្យបានឆាប់តាមដែលអាចធ្វើទៅបាន។ យើងនឹងព្យាយាមអស់ពីសមត្ថភាពដើម្បីបំពេញសំណើនេះ ប៉ុន្តែការផ្លាស់ប្តូរអាចមិនអាចធ្វើទៅបានទេ នៅពេលដែលការបញ្ជាទិញត្រូវបានដំណើរការជាមួយដៃគូអាជីវកម្មរបស់យើងរួចហើយ។',
        ],
      },
      {
        heading: 'ការកម្រិតនៃទំនួលខុសត្រូវ',
        body: [
          'យើងខិតខំរក្សាព័ត៌មាននៅលើគេហទំព័រនេះឱ្យបានត្រឹមត្រូវ និងសេវាកម្មឱ្យអាចទុកចិត្តបាន ប៉ុន្តែយើងមិនធានាថាគេហទំព័រនឹងអាចប្រើប្រាស់បានជានិច្ច ឬគ្មានកំហុសឡើយ ហើយយើងមិនទទួលខុសត្រូវចំពោះការខាតបង់ដោយប្រយោលដែលកើតឡើងពីការប្រើប្រាស់គេហទំព័ររបស់អ្នកទេ។',
        ],
      },
      {
        heading: 'ការផ្លាស់ប្តូរលក្ខខណ្ឌទាំងនេះ',
        body: [
          'យើងអាចធ្វើបច្ចុប្បន្នភាពលក្ខខណ្ឌប្រើប្រាស់នេះពីមួយពេលទៅមួយពេល។ ការបន្តប្រើប្រាស់គេហទំព័របន្ទាប់ពីមានបច្ចុប្បន្នភាព មានន័យថាអ្នកយល់ព្រមទទួលយកលក្ខខណ្ឌដែលបានកែសម្រួល។',
        ],
      },
      {
        heading: 'ទាក់ទងមកយើង',
        body: [
          'ប្រសិនបើអ្នកមានសំណួរអំពីលក្ខខណ្ឌប្រើប្រាស់នេះ សូមទាក់ទងតាមព័ត៌មានលម្អិតនៅលើទំព័រទាក់ទងរបស់យើង។',
        ],
      },
    ],
  },
};

export default function TermsOfService() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="bg-gradient-to-b from-blue-50 to-slate-50 py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-blue-700">
            {t.eyebrow}
          </p>
          <h1 className="mb-4 text-3xl font-bold text-slate-900 md:text-4xl">{t.title}</h1>
          <p className="text-base leading-7 text-slate-600 md:text-lg">{t.intro}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl space-y-10 px-6">
          {t.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="mb-3 text-xl font-bold text-slate-900">{section.heading}</h2>
              <div className="space-y-3">
                {section.body.map((paragraph, index) => (
                  <p key={index} className="leading-7 text-slate-600">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
