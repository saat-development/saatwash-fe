import { useLanguage } from '@/context/LanguageContext';

const content = {
  en: {
    eyebrow: 'SAAT Wash',
    title: 'Privacy Policy',
    intro: 'Review how SAAT Wash handles customer information and platform data.',

    sections: [
      {
        heading: 'Information We Collect',
        body: [
          'When you browse our marketplace, place an order, or contact our team, we may collect information such as your name, phone number, delivery address, and any details you choose to share about your laundry needs.',
          'We also automatically collect basic usage data — pages visited, language preference, and general device information — to help us understand how the site is used and to keep it running smoothly.',
        ],
      },
      {
        heading: 'How We Use Your Information',
        body: [
          'We use the information you provide to process orders, confirm delivery details, respond to inquiries, and provide customer support.',
          'Usage data helps us improve site performance, fix issues, and understand which products and content are most helpful to visitors.',
          'We do not sell your personal information to third parties.',
        ],
      },
      {
        heading: 'Sharing Your Information',
        body: [
          'Order details (such as your name, phone number, and requested product) are shared with our merchant partners solely to fulfill and deliver your order.',
          'We may share limited information with service providers who help us operate the site — for example, hosting and analytics providers — under obligations to keep it confidential.',
        ],
      },
      {
        heading: 'Data Retention',
        body: [
          'We retain order and contact information for as long as needed to fulfill your order, provide support, and meet our legal and accounting obligations.',
        ],
      },
      {
        heading: 'Your Choices',
        body: [
          'You can contact us at any time to ask what information we hold about you, request corrections, or ask us to delete it, subject to any legal requirements to retain certain records.',
        ],
      },
      {
        heading: 'Contact Us',
        body: [
          'If you have questions about this Privacy Policy or how your information is handled, please reach out through the contact details on our Contact page.',
        ],
      },
    ],
  },
  km: {
    eyebrow: 'SAAT Wash',
    title: 'គោលការណ៍ភាពឯកជន',
    intro: 'ពិនិត្យមើលពីរបៀបដែល SAAT Wash គ្រប់គ្រងព័ត៌មានអតិថិជន និងទិន្នន័យវេទិកា។',

    sections: [
      {
        heading: 'ព័ត៌មានដែលយើងប្រមូល',
        body: [
          'នៅពេលអ្នកចូលមើលទីផ្សាររបស់យើង ធ្វើការបញ្ជាទិញ ឬទាក់ទងក្រុមការងាររបស់យើង យើងអាចប្រមូលព័ត៌មានដូចជាឈ្មោះ លេខទូរស័ព្ទ អាសយដ្ឋានដឹកជញ្ជូន និងព័ត៌មានផ្សេងទៀតដែលអ្នកចង់ចែករំលែកអំពីតម្រូវការបោកគក់របស់អ្នក។',
          'យើងក៏ប្រមូលទិន្នន័យប្រើប្រាស់ជាមូលដ្ឋានដោយស្វ័យប្រវត្តិផងដែរ — ទំព័រដែលបានចូលមើល ភាសាដែលបានជ្រើសរើស និងព័ត៌មានឧបករណ៍ទូទៅ — ដើម្បីជួយយើងឱ្យយល់ពីរបៀបប្រើប្រាស់គេហទំព័រ និងរក្សាឱ្យវាដំណើរការបានរលូន។',
        ],
      },
      {
        heading: 'របៀបយើងប្រើប្រាស់ព័ត៌មានរបស់អ្នក',
        body: [
          'យើងប្រើប្រាស់ព័ត៌មានដែលអ្នកផ្តល់ជូន ដើម្បីដំណើរការការបញ្ជាទិញ បញ្ជាក់ព័ត៌មានដឹកជញ្ជូន ឆ្លើយតបនឹងសំណួរ និងផ្តល់ការគាំទ្រអតិថិជន។',
          'ទិន្នន័យប្រើប្រាស់ជួយយើងកែលម្អដំណើរការគេហទំព័រ កែតម្រូវបញ្ហា និងយល់ដឹងពីផលិតផល និងខ្លឹមសារណាដែលមានប្រយោជន៍បំផុតដល់អ្នកចូលមើល។',
          'យើងមិនលក់ព័ត៌មានផ្ទាល់ខ្លួនរបស់អ្នកទៅឱ្យភាគីទីបីឡើយ។',
        ],
      },
      {
        heading: 'ការចែករំលែកព័ត៌មានរបស់អ្នក',
        body: [
          'ព័ត៌មានលម្អិតនៃការបញ្ជាទិញ (ដូចជាឈ្មោះ លេខទូរស័ព្ទ និងផលិតផលដែលបានស្នើសុំ) ត្រូវបានចែករំលែកជាមួយដៃគូអាជីវកម្មរបស់យើង ដើម្បីបំពេញ និងដឹកជញ្ជូនការបញ្ជាទិញរបស់អ្នកតែប៉ុណ្ណោះ។',
          'យើងអាចចែករំលែកព័ត៌មានមានកម្រិតជាមួយអ្នកផ្តល់សេវាកម្មដែលជួយយើងគ្រប់គ្រងគេហទំព័រ — ឧទាហរណ៍ អ្នកផ្តល់សេវាបង្ហោះ និងវិភាគទិន្នន័យ — ក្រោមកាតព្វកិច្ចរក្សាការសម្ងាត់។',
        ],
      },
      {
        heading: 'រយៈពេលរក្សាទុកទិន្នន័យ',
        body: [
          'យើងរក្សាទុកព័ត៌មានការបញ្ជាទិញ និងព័ត៌មានទំនាក់ទំនងរបស់អ្នក រយៈពេលដែលចាំបាច់ដើម្បីបំពេញការបញ្ជាទិញ ផ្តល់ការគាំទ្រ និងបំពេញកាតព្វកិច្ចផ្នែកច្បាប់ និងគណនេយ្យរបស់យើង។',
        ],
      },
      {
        heading: 'ជម្រើសរបស់អ្នក',
        body: [
          'អ្នកអាចទាក់ទងមកយើងបានគ្រប់ពេល ដើម្បីសាកសួរអំពីព័ត៌មានដែលយើងកាន់កាប់អំពីអ្នក ស្នើសុំកែតម្រូវ ឬស្នើសុំឱ្យលុបវាចោល ដោយអនុលោមតាមតម្រូវការផ្នែកច្បាប់ក្នុងការរក្សាទុកកំណត់ត្រាមួយចំនួន។',
        ],
      },
      {
        heading: 'ទាក់ទងមកយើង',
        body: [
          'ប្រសិនបើអ្នកមានសំណួរអំពីគោលការណ៍ភាពឯកជននេះ ឬពីរបៀបដែលព័ត៌មានរបស់អ្នកត្រូវបានគ្រប់គ្រង សូមទាក់ទងតាមព័ត៌មានលម្អិតនៅលើទំព័រទាក់ទងរបស់យើង។',
        ],
      },
    ],
  },
};

export default function PrivacyPolicy() {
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
