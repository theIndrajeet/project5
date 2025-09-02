// Cursor: Mock data for Phase 1 development
import { Case, News } from './types'

export const mockCases: Case[] = [
  {
    id: '1',
    title: 'Kesavananda Bharati v. State of Kerala — Basic Structure Doctrine',
    court: 'SC',
    jurisdiction: 'India',
    date_of_judgment: '1973-04-24',
    source_url: 'https://indiankanoon.org/doc/257876/',
    tldr_60: 'Supreme Court established that Parliament cannot amend the Constitution to destroy its basic structure, preserving judicial review and fundamental rights against unlimited legislative power.',
    brief_5min: {
      issues: [
        'Whether Parliament has unlimited power to amend the Constitution under Article 368',
        'Can fundamental rights be completely abrogated through constitutional amendments',
        'What constitutes the basic structure of the Constitution'
      ],
      holding: 'Parliament cannot amend the Constitution to alter its basic structure, even through Article 368.',
      reasoning: [
        'The Constitution has certain fundamental features that form its basic structure',
        'Article 368 does not confer unlimited power to amend the Constitution',
        'Judicial review is an essential feature that cannot be destroyed',
        'The rule of law and separation of powers are inviolable principles'
      ],
      ratio: 'Constitutional amendments that destroy or damage the basic structure of the Constitution are invalid.',
      relief: 'The Kerala Land Reforms Act was upheld but the principle of basic structure was established for future cases.'
    },
    tags: ['Constitutional Law', 'Basic Structure', 'Fundamental Rights', 'Article 368'],
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    title: 'Maneka Gandhi v. Union of India — Article 21 Expansion',
    court: 'SC',
    jurisdiction: 'India',
    date_of_judgment: '1978-01-25',
    source_url: 'https://indiankanoon.org/doc/1766147/',
    tldr_60: 'Supreme Court expanded Article 21 to include right to live with dignity, establishing that procedure established by law must be just, fair and reasonable.',
    brief_5min: {
      issues: [
        'Whether Article 21 protection extends beyond mere physical existence',
        'What constitutes procedure established by law under Article 21',
        'Relationship between Articles 14, 19 and 21'
      ],
      holding: 'Article 21 encompasses the right to live with human dignity and procedure established by law must be just, fair and reasonable.',
      reasoning: [
        'Right to life includes right to live with human dignity',
        'Procedure established by law cannot be arbitrary or unfair',
        'Articles 14, 19 and 21 form a golden triangle of rights',
        'Due process of law is implicit in Article 21'
      ],
      ratio: 'Any procedure that deprives a person of life or liberty must satisfy the test of reasonableness and fairness.',
      relief: 'The passport impoundment was held valid but procedural safeguards were mandated for future cases.'
    },
    tags: ['Fundamental Rights', 'Article 21', 'Due Process', 'Human Dignity'],
    created_at: '2024-01-14T10:00:00Z',
    updated_at: '2024-01-14T10:00:00Z'
  },
  {
    id: '3',
    title: 'Vishaka v. State of Rajasthan — Workplace Sexual Harassment',
    court: 'SC',
    jurisdiction: 'India',
    date_of_judgment: '1997-08-13',
    source_url: 'https://indiankanoon.org/doc/1031794/',
    tldr_60: 'Supreme Court laid down comprehensive guidelines for prevention of sexual harassment at workplace, making it mandatory for all employers to ensure safe working environment.',
    brief_5min: {
      issues: [
        'Whether sexual harassment at workplace violates fundamental rights',
        'What measures should be taken to prevent workplace sexual harassment',
        'Role of employers in ensuring safe working environment'
      ],
      holding: 'Sexual harassment at workplace violates Articles 14, 15, 19 and 21. Employers must ensure preventive measures.',
      reasoning: [
        'Sexual harassment violates gender equality and right to work with dignity',
        'International conventions can be used to interpret fundamental rights',
        'Right to work includes right to work in safe environment',
        'Employers have vicarious liability for acts of employees'
      ],
      ratio: 'Every employer must take adequate steps to prevent sexual harassment and provide mechanisms for redressal.',
      relief: 'Comprehensive guidelines issued for all workplaces until legislation is enacted by Parliament.'
    },
    tags: ['Gender Rights', 'Workplace Safety', 'Sexual Harassment', 'Article 21'],
    created_at: '2024-01-13T10:00:00Z',
    updated_at: '2024-01-13T10:00:00Z'
  },
  {
    id: '4',
    title: 'M.C. Mehta v. Union of India — Environmental Protection',
    court: 'SC',
    jurisdiction: 'India',
    date_of_judgment: '1987-12-20',
    source_url: 'https://indiankanoon.org/doc/1486256/',
    tldr_60: 'Supreme Court recognized right to clean environment as part of Article 21, ordering closure of polluting industries and establishing polluter pays principle.',
    brief_5min: {
      issues: [
        'Whether right to clean environment is a fundamental right',
        'Balance between industrial development and environmental protection',
        'Remedial measures for environmental degradation'
      ],
      holding: 'Right to clean and healthy environment is implicit in Article 21. Polluter pays principle applies.',
      reasoning: [
        'Environmental degradation affects right to life and health',
        'Sustainable development requires environmental protection',
        'Courts can issue directions for environmental protection',
        'Economic interests cannot override environmental concerns'
      ],
      ratio: 'Industries causing environmental pollution must bear the cost of remedial measures.',
      relief: 'Polluting industries near Taj Mahal ordered to close or relocate. Compensation directed for environmental restoration.'
    },
    tags: ['Environmental Law', 'Article 21', 'Polluter Pays', 'Public Interest'],
    created_at: '2024-01-12T10:00:00Z',
    updated_at: '2024-01-12T10:00:00Z'
  },
  {
    id: '5',
    title: 'Indra Sawhney v. Union of India — Reservation in Employment',
    court: 'SC',
    jurisdiction: 'India',
    date_of_judgment: '1992-11-16',
    source_url: 'https://indiankanoon.org/doc/1363234/',
    tldr_60: 'Supreme Court upheld reservations for OBCs but capped total reservations at 50%, excluded creamy layer, and prohibited reservations in promotions beyond constitutional mandate.',
    brief_5min: {
      issues: [
        'Validity of reservations for Other Backward Classes in employment',
        'Whether there should be a ceiling on total reservations',
        'Exclusion of creamy layer from reservation benefits'
      ],
      holding: 'OBC reservations valid but total reservations cannot exceed 50%. Creamy layer must be excluded.',
      reasoning: [
        'Article 16(4) permits reservations for backward classes',
        'Reservations are not fundamental rights but enabling provisions',
        'Creamy layer defeats the purpose of affirmative action',
        'Balance between equality and social justice required'
      ],
      ratio: 'Reservations must not exceed 50% and creamy layer should be excluded to ensure benefits reach truly backward classes.',
      relief: 'OBC reservations upheld with 50% cap. Creamy layer exclusion mandated. No reservations in promotions beyond constitutional requirement.'
    },
    tags: ['Reservation', 'Article 16', 'OBC', 'Social Justice'],
    created_at: '2024-01-11T10:00:00Z',
    updated_at: '2024-01-11T10:00:00Z'
  }
]

export const mockNews: News[] = [
  {
    id: '1',
    headline: 'Supreme Court Introduces New E-Filing System for Appeals',
    source: 'Bar & Bench',
    source_url: 'https://example.com/news/1',
    published_date: '2024-01-15',
    summary_100: 'The Supreme Court launched a comprehensive digital filing system allowing lawyers to submit appeals electronically. The system aims to reduce paper usage and expedite case processing times across all benches.',
    full_content: 'The Supreme Court of India has revolutionized its case management system with the introduction of a new electronic filing platform. This digital transformation initiative allows legal practitioners to submit appeals, applications, and other documents through a secure online portal. Chief Justice D.Y. Chandrachud inaugurated the system, emphasizing its potential to reduce the environmental impact of paper-intensive legal proceedings while simultaneously improving efficiency. The platform features advanced security protocols, real-time status tracking, and automated acknowledgment systems. Legal experts predict this move will significantly reduce the time between filing and hearing, potentially cutting case processing times by up to 30%. The system also includes provisions for digital signatures and encrypted document transmission.',
    key_takeaways: [
      'All appeals can now be filed electronically through the new portal',
      'Expected to reduce case processing time by 30%',
      'Mandatory training sessions for lawyers starting next month'
    ],
    topics: ['Supreme Court', 'Technology', 'Legal Process'],
    scraped_at: '2024-01-15T10:30:00Z',
    created_at: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    headline: 'Data Protection Bill 2024 Passed by Parliament',
    source: 'LiveLaw',
    source_url: 'https://example.com/news/2',
    published_date: '2024-01-14',
    summary_100: 'Parliament approved the comprehensive Data Protection Bill 2024, establishing a new regulatory framework for digital privacy. The legislation creates a Data Protection Board with enforcement powers.',
    full_content: 'The Indian Parliament has unanimously passed the Data Protection Bill 2024, marking a significant milestone in the countrys digital governance framework. The legislation establishes comprehensive guidelines for data processing, storage, and transfer, bringing India in line with global privacy standards. The newly created Data Protection Board will have sweeping powers to investigate violations, impose penalties, and ensure compliance across all sectors. Key provisions include mandatory data localization for sensitive personal data, explicit consent requirements for data processing, and the right to be forgotten for citizens. The bill also introduces significant penalties for non-compliance, with fines reaching up to 4% of global turnover for major violations.',
    key_takeaways: [
      'New Data Protection Board will regulate privacy compliance',
      'Companies have 18 months to implement new requirements',
      'Penalties up to 4% of global turnover for violations'
    ],
    topics: ['Data Protection', 'Parliament', 'Privacy Law'],
    scraped_at: '2024-01-14T10:30:00Z',
    created_at: '2024-01-14T10:30:00Z'
  },
  {
    id: '3',
    headline: 'Delhi High Court Orders Immediate Action on Air Pollution',
    source: 'Supreme Court Observer',
    source_url: 'https://example.com/news/3',
    published_date: '2024-01-13',
    summary_100: 'Delhi High Court issued comprehensive directions to tackle air pollution, including mandatory odd-even vehicle scheme and closure of non-compliant industrial units within the NCR region.',
    full_content: 'The Delhi High Court has taken decisive action against the capitals deteriorating air quality by issuing a series of binding directions to the state and central governments. Justice Rajiv Sahai Endlaw, hearing a public interest litigation on air pollution, ordered the immediate implementation of the odd-even vehicle scheme and directed authorities to identify and close industrial units violating emission norms. The court emphasized that the right to clean air is fundamental to the right to life under Article 21 of the Constitution. Additional measures include mandatory installation of air purifiers in schools, regular monitoring of construction activities, and the establishment of green corridors along major highways.',
    key_takeaways: [
      'Odd-even vehicle scheme to be implemented immediately',
      'Non-compliant industrial units must be closed within 30 days',
      'Schools ordered to install air purification systems'
    ],
    topics: ['Environment', 'Delhi High Court', 'Air Pollution'],
    scraped_at: '2024-01-13T10:30:00Z',
    created_at: '2024-01-13T10:30:00Z'
  },
  {
    id: '4',
    headline: 'Bar Council Announces New Continuing Legal Education Requirements',
    source: 'Legally India',
    source_url: 'https://example.com/news/4',
    published_date: '2024-01-12',
    summary_100: 'Bar Council of India mandates 15 hours of continuing legal education annually for all practicing advocates, with specialized modules for different practice areas and online learning options.',
    full_content: 'The Bar Council of India has announced comprehensive reforms to legal education requirements, mandating that all practicing advocates complete 15 hours of continuing legal education annually. This initiative aims to ensure that legal professionals stay updated with evolving laws, judicial precedents, and best practices. The program includes specialized modules covering constitutional law, corporate law, criminal procedure, and emerging areas like cyber law and intellectual property. Online learning platforms will be made available to accommodate lawyers across different geographical locations. Non-compliance may result in temporary suspension of practice certificates.',
    key_takeaways: [
      'All advocates must complete 15 hours of annual legal education',
      'Specialized modules available for different practice areas',
      'Online learning options provided for remote accessibility'
    ],
    topics: ['Bar Council', 'Legal Education', 'Professional Development'],
    scraped_at: '2024-01-12T10:30:00Z',
    created_at: '2024-01-12T10:30:00Z'
  },
  {
    id: '5',
    headline: 'Supreme Court Clarifies Arbitration Award Enforcement Procedures',
    source: 'Indian Legal Live',
    source_url: 'https://example.com/news/5',
    published_date: '2024-01-11',
    summary_100: 'Supreme Court issued detailed guidelines for enforcement of arbitration awards, streamlining procedures and reducing delays in commercial dispute resolution across all high courts.',
    full_content: 'The Supreme Court has provided much-needed clarity on arbitration award enforcement procedures through a landmark judgment that addresses procedural bottlenecks in commercial dispute resolution. The court emphasized that arbitration awards should be enforced expeditiously and courts should not re-examine the merits unless there are clear grounds for setting aside the award. The judgment establishes uniform procedures across all high courts and mandates time-bound disposal of enforcement applications. This development is expected to boost investor confidence and strengthen Indias position as an arbitration-friendly jurisdiction.',
    key_takeaways: [
      'Uniform enforcement procedures established across all high courts',
      'Courts cannot re-examine merits without valid grounds',
      'Time-bound disposal of enforcement applications mandated'
    ],
    topics: ['Arbitration', 'Commercial Law', 'Supreme Court'],
    scraped_at: '2024-01-11T10:30:00Z',
    created_at: '2024-01-11T10:30:00Z'
  }
]
