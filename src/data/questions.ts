export interface Question {
  id: string;
  framework: string;
  category: string;
  text: string;
  description?: string;
}

export const questions: Question[] = [
  // ISO 27001 Questions
  {
    id: 'iso-27001-isms',
    framework: 'iso-27001',
    category: 'Governance & Risk Management',
    text: 'Does your organization have a formal Information Security Management System (ISMS) in place?',
    description: 'A systematic approach to managing sensitive company information so that it remains secure.'
  },
  {
    id: 'iso-27001-risk-assessments',
    framework: 'iso-27001',
    category: 'Governance & Risk Management',
    text: 'Are regular risk assessments conducted to identify and analyze information security risks?',
    description: 'Systematic process of identifying risks and evaluating their potential impact.'
  },
  {
    id: 'iso-27001-role-based-access',
    framework: 'iso-27001',
    category: 'Access Control & Identity',
    text: 'Is role-based access control implemented to ensure users have appropriate access rights?',
    description: 'Access based on job function, restricting access to authorized users only.'
  },
  {
    id: 'iso-27001-data-classification',
    framework: 'iso-27001',
    category: 'Data Protection & Privacy',
    text: 'Is data classification implemented to identify and protect sensitive information?',
    description: 'Categorizing data based on sensitivity and applying appropriate protection levels.'
  },
  {
    id: 'iso-27001-incident-response',
    framework: 'iso-27001',
    category: 'Monitoring & Incident Response',
    text: 'Does your organization have a documented incident response plan and team?',
    description: 'Prepared procedures and designated team for handling security incidents.'
  },
  {
    id: 'iso-27001-vendor-assessments',
    framework: 'iso-27001',
    category: 'Vendor & Third-Party Security',
    text: 'Are security assessments conducted for third-party vendors and suppliers?',
    description: 'Evaluating the security posture of external partners and vendors.'
  },

  // NCA ECC Questions - Based on ECC-2:2024 Essential Cybersecurity Controls
  {
    id: 'nca-ecc-cybersecurity-strategy',
    framework: 'nca-ecc',
    category: 'Governance & Risk Management',
    text: 'Is the cybersecurity strategy identified, documented, approved, and supported by the head of the entity or authorized official, with goals aligned with legislative and regulatory requirements?',
    description: '1-1-1: Formal cybersecurity strategy documentation and top-level support.'
  },
  {
    id: 'nca-ecc-strategy-action-plan',
    framework: 'nca-ecc',
    category: 'Governance & Risk Management',
    text: 'Is there an executed action plan to apply the cybersecurity strategy, and is the strategy reviewed at planned intervals or when requirements change?',
    description: '1-1-2 & 1-1-3: Strategy implementation through action plans and regular reviews.'
  },
  {
    id: 'nca-ecc-cybersecurity-department',
    framework: 'nca-ecc',
    category: 'Governance & Risk Management',
    text: 'Is there an independent cybersecurity department established, filled with full-time qualified Saudi cybersecurity professionals, and reporting appropriately to avoid conflicts of interest?',
    description: '1-2-1 & 1-2-2: Independent cybersecurity department with qualified personnel.'
  },
  {
    id: 'nca-ecc-supervisory-committee',
    framework: 'nca-ecc',
    category: 'Governance & Risk Management',
    text: 'Is there a cybersecurity supervisory committee established with identified members, responsibilities, and governance framework, including the head of cybersecurity as a member?',
    description: '1-2-3: Cybersecurity supervisory committee with proper governance structure.'
  },
  {
    id: 'nca-ecc-policies-procedures',
    framework: 'nca-ecc',
    category: 'Governance & Risk Management',
    text: 'Are cybersecurity policies and procedures identified, documented, approved, communicated, implemented, and supported by technical security standards, with regular reviews and updates?',
    description: '1-3-1 through 1-3-4: Comprehensive policy lifecycle management.'
  },
  {
    id: 'nca-ecc-roles-responsibilities',
    framework: 'nca-ecc',
    category: 'Governance & Risk Management',
    text: 'Is the governance organizational structure, roles, and responsibilities for cybersecurity identified, documented, approved, assigned, and reviewed periodically?',
    description: '1-4-1 & 1-4-2: Clear definition and periodic review of cybersecurity roles.'
  },
  {
    id: 'nca-ecc-risk-management',
    framework: 'nca-ecc',
    category: 'Governance & Risk Management',
    text: 'Is the cybersecurity risk management methodology identified, documented, approved, implemented, and reviewed, with risk assessments conducted at key project stages and before major changes?',
    description: '1-5-1 through 1-5-4: Systematic risk management methodology and implementation.'
  },
  {
    id: 'nca-ecc-project-management',
    framework: 'nca-ecc',
    category: 'Governance & Risk Management',
    text: 'Are cybersecurity requirements included in project management methodology, covering vulnerability assessments, secure configuration reviews, secure coding standards, and regular reviews?',
    description: '1-6-1 through 1-6-4: Cybersecurity integration into project lifecycle.'
  },
  {
    id: 'nca-ecc-international-agreements',
    framework: 'nca-ecc',
    category: 'Governance & Risk Management',
    text: 'Are nationally approved international agreements or commitments with cybersecurity requirements identified and complied with?',
    description: '1-7-1: Compliance with international cybersecurity agreements.'
  },
  {
    id: 'nca-ecc-audit-review',
    framework: 'nca-ecc',
    category: 'Governance & Risk Management',
    text: 'Is the implementation of cybersecurity controls periodically reviewed by the cybersecurity department and independently audited by other parties, with results documented and presented to appropriate committees?',
    description: '1-8-1 through 1-8-3: Internal reviews and independent audits of controls.'
  },
  {
    id: 'nca-ecc-human-resources',
    framework: 'nca-ecc',
    category: 'Governance & Risk Management',
    text: 'Are cybersecurity requirements for personnel identified, documented, approved, and implemented throughout employment lifecycle, including contract clauses, screening, awareness, and access revocation?',
    description: '1-9-1 through 1-9-6: Comprehensive personnel security management.'
  },
  {
    id: 'nca-ecc-awareness-training',
    framework: 'nca-ecc',
    category: 'Governance & Risk Management',
    text: 'Is there a periodic cybersecurity awareness program delivered through multiple channels, covering key cyber risks, and providing specialized training for cybersecurity personnel, developers, and executives?',
    description: '1-10-1 through 1-10-5: Comprehensive awareness and training program.'
  },
  {
    id: 'nca-ecc-asset-management',
    framework: 'nca-ecc',
    category: 'Access Control & Identity',
    text: 'Are cybersecurity requirements for managing information and technology assets identified, documented, approved, implemented, including acceptable use policies and asset classification?',
    description: '2-1-1 through 2-1-6: Comprehensive asset management and classification.'
  },
  {
    id: 'nca-ecc-identity-access',
    framework: 'nca-ecc',
    category: 'Access Control & Identity',
    text: 'Are identity and access management requirements implemented, including single-factor authentication, multi-factor authentication, user authorization, privileged access management, and periodic reviews?',
    description: '2-2-1 through 2-2-4: Comprehensive identity and access management system.'
  },
  {
    id: 'nca-ecc-systems-protection',
    framework: 'nca-ecc',
    category: 'Access Control & Identity',
    text: 'Are information systems and processing facilities protected with modern antivirus technologies, external storage media restrictions, patch management, and centralized clock synchronization?',
    description: '2-3-1 through 2-3-4: System protection measures and maintenance.'
  },
  {
    id: 'nca-ecc-email-protection',
    framework: 'nca-ecc',
    category: 'Access Control & Identity',
    text: 'Is email service protected with advanced filtering techniques, multi-factor authentication, archiving, APT protection, and domain validation (SPF, DKIM, DMARC)?',
    description: '2-4-1 through 2-4-4: Comprehensive email security measures.'
  },
  {
    id: 'nca-ecc-network-security',
    framework: 'nca-ecc',
    category: 'Access Control & Identity',
    text: 'Is network security managed with secure segmentation, production environment isolation, secure browsing, wireless security, service restriction, IPS, DNS security, and DDoS protection?',
    description: '2-5-1 through 2-5-4: Comprehensive network security management.'
  },
  {
    id: 'nca-ecc-mobile-devices',
    framework: 'nca-ecc',
    category: 'Access Control & Identity',
    text: 'Are mobile devices and BYOD security implemented with data separation, controlled usage, data deletion capabilities, and user security awareness?',
    description: '2-6-1 through 2-6-4: Mobile device and BYOD security management.'
  },
  {
    id: 'nca-ecc-data-protection',
    framework: 'nca-ecc',
    category: 'Data Protection & Privacy',
    text: 'Are cybersecurity requirements for protecting and handling data identified, documented, approved, and implemented based on classification level?',
    description: '2-7-1 through 2-7-3: Data protection requirements based on classification.'
  },
  {
    id: 'nca-ecc-cryptography',
    framework: 'nca-ecc',
    category: 'Data Protection & Privacy',
    text: 'Are cryptography requirements implemented according to National Cryptographic Standards, including approved systems, key management, and data encryption in transit and at rest?',
    description: '2-8-1 through 2-8-4: Comprehensive cryptographic controls and key management.'
  },
  {
    id: 'nca-ecc-backup-recovery',
    framework: 'nca-ecc',
    category: 'Data Protection & Privacy',
    text: 'Are backup and recovery requirements identified, documented, approved, and implemented, covering critical assets, quick recovery capability, and periodic testing?',
    description: '2-9-1 through 2-9-4: Comprehensive backup and recovery management.'
  },
  {
    id: 'nca-ecc-vulnerability-management',
    framework: 'nca-ecc',
    category: 'Data Protection & Privacy',
    text: 'Are technical vulnerabilities managed with periodic assessments, classification, remediation, patch management, and communication with trusted resources?',
    description: '2-10-1 through 2-10-4: Systematic vulnerability management process.'
  },
  {
    id: 'nca-ecc-penetration-testing',
    framework: 'nca-ecc',
    category: 'Data Protection & Privacy',
    text: 'Are penetration testing requirements identified, documented, approved, and implemented, covering all externally provided services and conducted periodically?',
    description: '2-11-1 through 2-11-4: Comprehensive penetration testing program.'
  },
  {
    id: 'nca-ecc-logs-monitoring',
    framework: 'nca-ecc',
    category: 'Monitoring & Incident Response',
    text: 'Are cybersecurity event logs and monitoring requirements implemented, including log activation for critical assets, SIEM techniques, continuous monitoring, and 12-month retention?',
    description: '2-12-1 through 2-12-4: Comprehensive log management and monitoring.'
  },
  {
    id: 'nca-ecc-incident-management',
    framework: 'nca-ecc',
    category: 'Monitoring & Incident Response',
    text: 'Are incident and threat management requirements implemented, including response plans, incident classification, NCA reporting, threat intelligence sharing, and feed collection?',
    description: '2-13-1 through 2-13-4: Comprehensive incident and threat management.'
  },
  {
    id: 'nca-ecc-physical-security',
    framework: 'nca-ecc',
    category: 'Monitoring & Incident Response',
    text: 'Are information and technology assets protected against unauthorized physical access through authorized area access, monitoring logs, log protection, secure destruction, and device security?',
    description: '2-14-1 through 2-14-4: Comprehensive physical security measures.'
  },
  {
    id: 'nca-ecc-web-application',
    framework: 'nca-ecc',
    category: 'Monitoring & Incident Response',
    text: 'Are external web applications protected with web application firewall, multi-tier architecture, secure protocols, and secure usage policies?',
    description: '2-15-1 through 2-15-4: Web application security measures.'
  },
  {
    id: 'nca-ecc-business-continuity',
    framework: 'nca-ecc',
    category: 'Monitoring & Incident Response',
    text: 'Are cybersecurity resilience aspects integrated into Business Continuity Management, ensuring cybersecurity considerations in continuity planning?',
    description: '3-1: Cybersecurity resilience in business continuity management.'
  },
  {
    id: 'nca-ecc-third-party-security',
    framework: 'nca-ecc',
    category: 'Vendor & Third-Party Security',
    text: 'Are third-party cybersecurity requirements identified, documented, approved, and implemented according to entity needs and risk assessments?',
    description: '4-1: Third-party cybersecurity management.'
  },
  {
    id: 'nca-ecc-cloud-security',
    framework: 'nca-ecc',
    category: 'Vendor & Third-Party Security',
    text: 'Are cloud computing and hosting cybersecurity requirements identified, documented, approved, and implemented for entities using cloud services?',
    description: '4-2: Cloud computing and hosting cybersecurity management.'
  },

  // UAE IA/NESA Questions
  {
    id: 'uae-ia-governance',
    framework: 'uae-ia-nesa',
    category: 'Governance & Risk Management',
    text: 'Is there a formal governance framework aligned with UAE IA/NESA standards?',
    description: 'Structured approach to cybersecurity governance meeting UAE requirements.'
  },
  {
    id: 'uae-ia-privileged-monitoring',
    framework: 'uae-ia-nesa',
    category: 'Access Control & Identity',
    text: 'Are privileged accounts monitored and controlled according to NESA standards?',
    description: 'Special controls for administrative and high-privilege accounts.'
  },
  {
    id: 'uae-ia-realtime-monitoring',
    framework: 'uae-ia-nesa',
    category: 'Monitoring & Incident Response',
    text: 'Is real-time monitoring implemented for critical infrastructure and systems?',
    description: 'Continuous surveillance of systems with immediate threat detection.'
  },
  {
    id: 'uae-ia-sensitive-data',
    framework: 'uae-ia-nesa',
    category: 'Data Protection & Privacy',
    text: 'Are sensitive data protection measures implemented per UAE regulations?',
    description: 'Enhanced protection for critical and sensitive information assets.'
  },
  {
    id: 'uae-ia-vendor-compliance',
    framework: 'uae-ia-nesa',
    category: 'Vendor & Third-Party Security',
    text: 'Do vendors comply with UAE IA/NESA cybersecurity requirements?',
    description: 'Third-party compliance with UAE cybersecurity standards.'
  },

  // PCI-DSS Questions
  {
    id: 'pci-dss-policies',
    framework: 'pci-dss',
    category: 'Governance & Risk Management',
    text: 'Are policies and procedures documented for cardholder data security?',
    description: 'Formal documentation of security measures for payment card data.'
  },
  {
    id: 'pci-dss-access-restriction',
    framework: 'pci-dss',
    category: 'Access Control & Identity',
    text: 'Is access to cardholder data restricted on a need-to-know basis?',
    description: 'Limiting access to payment card data to authorized personnel only.'
  },
  {
    id: 'pci-dss-encryption',
    framework: 'pci-dss',
    category: 'Data Protection & Privacy',
    text: 'Is encryption implemented for cardholder data transmission and storage?',
    description: 'Protecting payment card data through cryptographic methods.'
  },
  {
    id: 'pci-dss-log-monitoring',
    framework: 'pci-dss',
    category: 'Monitoring & Incident Response',
    text: 'Are system logs monitored and reviewed for suspicious activities?',
    description: 'Regular review of logs to detect potential security incidents.'
  },
  {
    id: 'pci-dss-vendor-compliance',
    framework: 'pci-dss',
    category: 'Vendor & Third-Party Security',
    text: 'Are third-party service providers PCI-DSS compliant?',
    description: 'Ensuring vendors handling payment data meet PCI standards.'
  },

  // PDPL Questions (Personal Data Protection Laws)
  {
    id: 'pdpl-privacy-officer',
    framework: 'pdpl',
    category: 'Governance & Risk Management',
    text: 'Has a Data Protection Officer (DPO) or privacy lead been appointed?',
    description: 'Designated individual responsible for data protection compliance.'
  },
  {
    id: 'pdpl-access-controls',
    framework: 'pdpl',
    category: 'Access Control & Identity',
    text: 'Are access controls implemented to protect personal data?',
    description: 'Technical measures to protect personal information from unauthorized access.'
  },
  {
    id: 'pdpl-data-subject-rights',
    framework: 'pdpl',
    category: 'Data Protection & Privacy',
    text: 'Are data subject rights (access, rectification, deletion) implemented?',
    description: 'Processes for individuals to exercise their data protection rights.'
  },
  {
    id: 'pdpl-breach-management',
    framework: 'pdpl',
    category: 'Monitoring & Incident Response',
    text: 'Is there a data breach notification and management process?',
    description: 'Procedures for handling and reporting data breaches.'
  },
  {
    id: 'pdpl-third-party',
    framework: 'pdpl',
    category: 'Vendor & Third-Party Security',
    text: 'Are data processing agreements in place with third-party processors?',
    description: 'Legal agreements ensuring third parties protect personal data.'
  },

  // CIS Controls Questions
  {
    id: 'cis-inventory',
    framework: 'cis-controls',
    category: 'Governance & Risk Management',
    text: 'Is an inventory of enterprise hardware and software assets maintained?',
    description: 'Comprehensive inventory management for security control.'
  },
  {
    id: 'cis-vulnerability-management',
    framework: 'cis-controls',
    category: 'Governance & Risk Management',
    text: 'Are vulnerabilities managed and remediated in a timely manner?',
    description: 'Systematic approach to identifying and addressing security weaknesses.'
  },
  {
    id: 'cis-access-control',
    framework: 'cis-controls',
    category: 'Access Control & Identity',
    text: 'Is access control implemented based on least privilege principle?',
    description: 'Granting minimum necessary access for users to perform their duties.'
  },
  {
    id: 'cis-configuration-management',
    framework: 'cis-controls',
    category: 'Data Protection & Privacy',
    text: 'Are secure configurations maintained for hardware and software?',
    description: 'Standardized secure configurations across the organization.'
  },
  {
    id: 'cis-maintenance-monitoring',
    framework: 'cis-controls',
    category: 'Monitoring & Incident Response',
    text: 'Is maintenance and monitoring of security logs implemented?',
    description: 'Continuous monitoring and log analysis for threat detection.'
  },
  {
    id: 'cis-email-security',
    framework: 'cis-controls',
    category: 'Monitoring & Incident Response',
    text: 'Are email and web browser protections implemented?',
    description: 'Security measures for email and web browsing threats.'
  },
  {
    id: 'cis-incident-response',
    framework: 'cis-controls',
    category: 'Monitoring & Incident Response',
    text: 'Is incident response and management capability established?',
    description: 'Preparedness and procedures for handling security incidents.'
  },
  {
    id: 'cis-penetration-testing',
    framework: 'cis-controls',
    category: 'Vendor & Third-Party Security',
    text: 'Are penetration tests and security assessments conducted regularly?',
    description: 'Regular testing of security controls through simulated attacks.'
  },

  // Aramco CCC Questions - Based on SACS-002 Third Party Cybersecurity Standard
  {
    id: 'aramco-ccc-governance',
    framework: 'aramco-ccc',
    category: 'Governance & Risk Management',
    text: 'Is cybersecurity governance aligned with Aramco CCC requirements?',
    description: 'Governance framework meeting Saudi Aramco cybersecurity standards.'
  },
  {
    id: 'aramco-ccc-risk-assessment',
    framework: 'aramco-ccc',
    category: 'Governance & Risk Management',
    text: 'Are risk assessments conducted per Aramco CCC methodology?',
    description: 'Systematic risk assessment following Aramco standards.'
  },
  {
    id: 'aramco-ccc-access-control',
    framework: 'aramco-ccc',
    category: 'Access Control & Identity',
    text: 'Is access control implemented according to Aramco CCC standards?',
    description: 'Access management meeting Aramco cybersecurity requirements.'
  },
  {
    id: 'aramco-ccc-data-protection',
    framework: 'aramco-ccc',
    category: 'Data Protection & Privacy',
    text: 'Are data protection measures aligned with Aramco CCC requirements?',
    description: 'Data security controls meeting Aramco standards.'
  },
  {
    id: 'aramco-ccc-monitoring',
    framework: 'aramco-ccc',
    category: 'Monitoring & Incident Response',
    text: 'Is continuous monitoring implemented per Aramco CCC standards?',
    description: 'Real-time monitoring meeting Aramco cybersecurity requirements.'
  },
  {
    id: 'aramco-ccc-third-party',
    framework: 'aramco-ccc',
    category: 'Vendor & Third-Party Security',
    text: 'Do third parties comply with Aramco CCC cybersecurity requirements?',
    description: 'Third-party compliance with Aramco cybersecurity standards.'
  },
  // DIFC Data Protection Law Questions
  {
    id: 'difc-dpo',
    framework: 'difc',
    category: 'Governance & Risk Management',
    text: 'Has your organization appointed a Data Protection Officer (DPO) as required by DIFC Law?',
    description: 'Designation of a DPO responsible for monitoring compliance with DIFC Data Protection Law.'
  },
  {
    id: 'difc-records',
    framework: 'difc',
    category: 'Governance & Risk Management',
    text: 'Are records of processing activities maintained as required by DIFC Data Protection Law?',
    description: 'Documentation of all processing activities carried out by the organization.'
  },
  {
    id: 'difc-dpia',
    framework: 'difc',
    category: 'Governance & Risk Management',
    text: 'Are Data Protection Impact Assessments (DPIAs) conducted for high-risk processing activities?',
    description: 'Assessment of the impact of processing operations on the protection of personal data.'
  },
  {
    id: 'difc-consent',
    framework: 'difc',
    category: 'Data Protection & Privacy',
    text: 'Is consent obtained freely, specifically, and with clear affirmative action?',
    description: 'Valid consent mechanism meeting DIFC requirements for lawful processing.'
  },
  {
    id: 'difc-data-subject-rights',
    framework: 'difc',
    category: 'Data Protection & Privacy',
    text: 'Are procedures in place to handle data subject rights requests (access, rectification, erasure)?',
    description: 'Processes to respond to data subjects exercising their rights under DIFC Law.'
  },
  {
    id: 'difc-breach-notification',
    framework: 'difc',
    category: 'Monitoring & Incident Response',
    text: 'Are procedures established for notifying the Commissioner of personal data breaches within 72 hours?',
    description: 'Breach notification procedures meeting DIFC Data Protection Law requirements.'
  },
  {
    id: 'difc-security-measures',
    framework: 'difc',
    category: 'Data Protection & Privacy',
    text: 'Are appropriate technical and organizational security measures implemented to protect personal data?',
    description: 'Security measures including encryption, access controls, and regular testing.'
  },
  {
    id: 'difc-data-transfers',
    framework: 'difc',
    category: 'Data Protection & Privacy',
    text: 'Are appropriate safeguards in place for transfers of personal data outside the DIFC?',
    description: 'Mechanisms to ensure adequate protection during international data transfers.'
  },
  {
    id: 'difc-processor-agreements',
    framework: 'difc',
    category: 'Vendor & Third-Party Security',
    text: 'Are written agreements in place with data processors specifying their obligations?',
    description: 'Contracts ensuring processors comply with DIFC Data Protection Law requirements.'
  }
];

export const frameworkLabels: Record<string, string> = {
  'iso-27001': 'ISO 27001',
  'nca-ecc': 'NCA ECC',
  'uae-ia-nesa': 'UAE IA/NESA',
  'pci-dss': 'PCI-DSS',
  'pdpl': 'PDPL',
  'cis-controls': 'CIS Controls',
  'aramco-ccc': 'Aramco CCC',
  'difc': 'DIFC Data Protection Law'
};

export const categories = [
  'Governance & Risk Management',
  'Access Control & Identity',
  'Data Protection & Privacy',
  'Monitoring & Incident Response',
  'Vendor & Third-Party Security'
];

export const maturityLevels = [
  { value: 0, label: 'Not Implemented', description: 'No formal processes or controls in place' },
  { value: 1, label: 'Ad-hoc', description: 'Informal processes, inconsistent implementation' },
  { value: 2, label: 'Partially', description: 'Defined processes, partially implemented' },
  { value: 3, label: 'Mostly', description: 'Comprehensive processes, mostly implemented' },
  { value: 4, label: 'Fully Implemented', description: 'Fully implemented, monitored, and optimized' }
];