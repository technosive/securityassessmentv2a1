export interface CountryRegulation {
  code: string;
  name: string;
  flag: string;
  regulations: Regulation[];
}

export interface Regulation {
  id: string;
  name: string;
  description: string;
  category: 'data-protection' | 'cybersecurity' | 'financial' | 'healthcare' | 'critical-infrastructure' | 'general';
  mandatory: boolean;
  scope: string;
  authority: string;
  penalty: string;
}

export const countryRegulations: CountryRegulation[] = [
  {
    code: 'SA',
    name: 'Saudi Arabia',
    flag: '🇸🇦',
    regulations: [
      {
        id: 'pdpl',
        name: 'PDPL',
        description: 'Personal Data Protection Law',
        category: 'data-protection',
        mandatory: true,
        scope: 'All organizations processing personal data in Saudi Arabia',
        authority: 'Saudi Data & AI Authority (SDAIA)',
        penalty: 'Up to SAR 5 million (approximately $1.3 million)'
      },
      {
        id: 'sama',
        name: 'SAMA Cyber Security Framework',
        description: 'Saudi Arabian Monetary Authority Cyber Security Framework',
        category: 'financial',
        mandatory: true,
        scope: 'Banks, financial institutions, insurance companies',
        authority: 'Saudi Arabian Monetary Authority',
        penalty: 'Fines, license suspension, or revocation'
      },
      {
        id: 'nca',
        name: 'NCA ECC',
        description: 'National Cybersecurity Authority Essential Cybersecurity Controls',
        category: 'cybersecurity',
        mandatory: true,
        scope: 'All government and private sector entities',
        authority: 'National Cybersecurity Authority',
        penalty: 'Fines up to SAR 3 million'
      }
    ]
  },
  {
    code: 'AE',
    name: 'United Arab Emirates',
    flag: '🇦🇪',
    regulations: [
      {
        id: 'uae-pdpl',
        name: 'UAE PDPL',
        description: 'UAE Personal Data Protection Law',
        category: 'data-protection',
        mandatory: true,
        scope: 'All organizations processing personal data in UAE',
        authority: 'UAE Data Office',
        penalty: 'Fines up to AED 5 million (approximately $1.36 million)'
      },
      {
        id: 'adia-nesa',
        name: 'ADIA NESA',
        description: 'Abu Dhabi Digital Authority Information Assurance Standards',
        category: 'cybersecurity',
        mandatory: true,
        scope: 'Government entities in Abu Dhabi',
        authority: 'Abu Dhabi Digital Authority',
        penalty: 'Fines and contract termination'
      },
      {
        id: 'dubai-nesa',
        name: 'Dubai NESA',
        description: 'Dubai Electronic Security Center NESA Standards',
        category: 'cybersecurity',
        mandatory: true,
        scope: 'Government entities in Dubai',
        authority: 'Dubai Electronic Security Center',
        penalty: 'Fines and operational restrictions'
      },
      {
        id: 'difc',
        name: 'DIFC Data Protection Law',
        description: 'Dubai International Financial Centre Data Protection Law No. 5 of 2020',
        category: 'data-protection',
        mandatory: true,
        scope: 'All organizations operating within DIFC jurisdiction',
        authority: 'DIFC Commissioner of Data Protection',
        penalty: 'Fines up to AED 100,000 (approximately $27,000) or higher for serious violations'
      }
    ]
  },
  {
    code: 'KW',
    name: 'Kuwait',
    flag: '🇰🇼',
    regulations: [
      {
        id: 'kuwait-pdpl',
        name: 'Kuwait PDPL',
        description: 'Kuwait Personal Data Protection Law',
        category: 'data-protection',
        mandatory: true,
        scope: 'All organizations processing personal data in Kuwait',
        authority: 'Ministry of Communications',
        penalty: 'Fines up to KWD 1 million (approximately $3.3 million)'
      },
      {
        id: 'cbk',
        name: 'CBK Cyber Security',
        description: 'Central Bank of Kuwait Cyber Security Framework',
        category: 'financial',
        mandatory: true,
        scope: 'Banks and financial institutions',
        authority: 'Central Bank of Kuwait',
        penalty: 'Fines and regulatory actions'
      }
    ]
  },
  {
    code: 'QA',
    name: 'Qatar',
    flag: '🇶🇦',
    regulations: [
      {
        id: 'qatar-pdpl',
        name: 'Qatar PDPL',
        description: 'Qatar Personal Data Protection Law',
        category: 'data-protection',
        mandatory: true,
        scope: 'All organizations processing personal data in Qatar',
        authority: 'Ministry of Transport and Communications',
        penalty: 'Fines up to QAR 5 million (approximately $1.37 million)'
      },
      {
        id: 'qcb',
        name: 'QCB Cyber Security',
        description: 'Qatar Central Bank Cyber Security Framework',
        category: 'financial',
        mandatory: true,
        scope: 'Banks and financial institutions',
        authority: 'Qatar Central Bank',
        penalty: 'Fines and regulatory actions'
      },
      {
        id: 'ncsa',
        name: 'NCSA Standards',
        description: 'National Cyber Security Agency Standards',
        category: 'cybersecurity',
        mandatory: true,
        scope: 'Government and critical infrastructure',
        authority: 'National Cyber Security Agency',
        penalty: 'Fines and compliance requirements'
      }
    ]
  },
  {
    code: 'OM',
    name: 'Oman',
    flag: '🇴🇲',
    regulations: [
      {
        id: 'oman-pdpl',
        name: 'Oman PDPL',
        description: 'Oman Personal Data Protection Law',
        category: 'data-protection',
        mandatory: true,
        scope: 'All organizations processing personal data in Oman',
        authority: 'Information Technology Authority',
        penalty: 'Fines up to OMR 1 million (approximately $2.6 million)'
      },
      {
        id: 'cbo',
        name: 'CBO Cyber Security',
        description: 'Central Bank of Oman Cyber Security Framework',
        category: 'financial',
        mandatory: true,
        scope: 'Banks and financial institutions',
        authority: 'Central Bank of Oman',
        penalty: 'Fines and regulatory actions'
      }
    ]
  },
  {
    code: 'BH',
    name: 'Bahrain',
    flag: '🇧🇭',
    regulations: [
      {
        id: 'bahrain-pdpl',
        name: 'Bahrain PDPL',
        description: 'Bahrain Personal Data Protection Law',
        category: 'data-protection',
        mandatory: true,
        scope: 'All organizations processing personal data in Bahrain',
        authority: 'Information & eGovernment Authority',
        penalty: 'Fines up to BHD 1 million (approximately $2.65 million)'
      },
      {
        id: 'cbb',
        name: 'CBB Cyber Security',
        description: 'Central Bank of Bahrain Cyber Security Framework',
        category: 'financial',
        mandatory: true,
        scope: 'Banks and financial institutions',
        authority: 'Central Bank of Bahrain',
        penalty: 'Fines and regulatory actions'
      }
    ]
  }
];

export const getCountryByCode = (code: string): CountryRegulation | undefined => {
  return countryRegulations.find(country => country.code === code);
};

export const getRegulationsByCountry = (countryCode: string): Regulation[] => {
  const country = getCountryByCode(countryCode);
  return country ? country.regulations : [];
};

export const getRegulationsByCategory = (countryCode: string, category: Regulation['category']): Regulation[] => {
  const regulations = getRegulationsByCountry(countryCode);
  return regulations.filter(reg => reg.category === category);
};