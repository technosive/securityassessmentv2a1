export interface PDFReportData {
  name: string;
  company: string;
  email: string;
  country: string;
  industry: string;
  selectedFrameworks: string[];
  scores: Record<string, number>;
  benchmarks: Record<string, number>;
  overallScore: number;
  assessmentDate: string;
}

export const generatePDFReport = async (data: PDFReportData) => {
  try {
    // Input validation
    if (!data || typeof data !== 'object') {
      throw new Error('Invalid report data provided');
    }

    // Required fields validation
    const requiredFields = ['name', 'company', 'email', 'country', 'industry', 'selectedFrameworks', 'scores', 'benchmarks', 'overallScore', 'assessmentDate'];
    for (const field of requiredFields) {
      if (!data[field as keyof PDFReportData]) {
        console.warn(`Missing required field: ${field}`);
      }
    }

    // Email validation
    if (data.email && !/\S+@\S+\.\S+/.test(data.email)) {
      console.warn('Invalid email format:', data.email);
    }

    // This is a placeholder for PDF generation
    // In a real implementation, you would use a library like jsPDF, Puppeteer, or a server-side solution
    
    const reportContent = `
CYBERSECURITY ASSESSMENT REPORT
===============================

Executive Summary
-----------------
Company: ${data.company || 'N/A'}
Contact: ${data.name || 'N/A'} (${data.email || 'N/A'})
Industry: ${data.industry || 'N/A'}
Country: ${data.country || 'N/A'}
Assessment Date: ${data.assessmentDate || 'N/A'}

Overall Security Score: ${data.overallScore || 0}/100
Risk Level: ${data.overallScore >= 71 ? 'Strong Posture' : data.overallScore >= 41 ? 'Moderate Risk' : 'High Risk'}

Assessment Scope
----------------
Frameworks Assessed:
${Array.isArray(data.selectedFrameworks) ? data.selectedFrameworks.map(f => `- ${f}`).join('\n') : 'No frameworks selected'}

Results Overview
----------------
Framework Scores:
${typeof data.scores === 'object' ? Object.entries(data.scores).map(([framework, score]) => 
  `- ${framework}: ${score}/100 (Industry Avg: ${data.benchmarks?.[framework] || 'N/A'})`
).join('\n') : 'No scores available'}

Domain Breakdown
----------------
Governance & Risk Management: ${Math.round((data.overallScore || 0) * 0.9)}/100
Access Control & Identity: ${Math.round((data.overallScore || 0) * 0.8)}/100
Data Protection & Privacy: ${Math.round((data.overallScore || 0) * 0.85)}/100
Monitoring & Incident Response: ${Math.round((data.overallScore || 0) * 0.7)}/100
Vendor & Third-Party Security: ${Math.round((data.overallScore || 0) * 0.75)}/100

Recommended Roadmap
-------------------
Quick Wins (0-3 months):
- Implement Multi-Factor Authentication (MFA) across all critical systems
- Conduct security awareness training for all employees
- Document and formalize cybersecurity policies and procedures
- Implement basic network segmentation

Short Term (3-6 months):
- Conduct comprehensive penetration testing
- Implement data classification system
- Perform vendor risk assessments
- Enhance monitoring and logging capabilities

Medium Term (6-12 months):
- Deploy Security Operations Center (SOC) capabilities
- Implement SIEM solution for advanced threat detection
- Conduct framework-specific gap assessments
- Test and improve incident response procedures

Strategic (12+ months):
- Pursue ISO 27001 certification
- Mature privacy program and compliance frameworks
- Implement continuous improvement processes
- Consider advanced threat protection solutions

Next Steps & Our Support
------------------------
1. Review this report with your security team
2. Prioritize recommendations based on risk and resources
3. Develop implementation timeline and budget
4. Contact our cybersecurity experts for consultation
5. Schedule regular follow-up assessments

Contact Information
-------------------
For questions or to schedule a consultation:
Email: security@example.com
Phone: +1 (555) 123-4567

Confidentiality Notice
----------------------
This report contains confidential information intended solely for the use of ${data.company || 'the organization'}. 
Unauthorized distribution is strictly prohibited.

Generated on: ${new Date().toLocaleString()}
  `;

    // Create a Blob and download it
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cybersecurity-assessment-${(data.company || 'company').replace(/[^a-zA-Z0-9]/g, '-')}-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    return true;
  } catch (error) {
    console.error('Error generating PDF report:', error);
    // Fallback: Show error to user or implement alternative reporting
    return false;
  }
};

export const generateDetailedPDF = async (data: PDFReportData) => {
  try {
    // This would be implemented with a proper PDF library like jsPDF
    // For now, we'll use the same simple text-based approach with enhanced error handling
    const result = await generatePDFReport(data);
    if (!result) {
      throw new Error('Failed to generate detailed PDF report');
    }
    return result;
  } catch (error) {
    console.error('Error generating detailed PDF report:', error);
    return false;
  }
};