/**
 * DIFC Debug Component
 * This component helps debug the DIFC integration by showing the internal state
 * and filtering logic in real-time.
 */

'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { countryRegulations, getCountryByCode, getRegulationsByCountry } from '@/data/country-regulations';
import { questions, frameworkLabels } from '@/data/questions';

export default function DIFCDebug() {
  const [debugInfo, setDebugInfo] = useState<any>({});

  useEffect(() => {
    // Simulate the filtering logic from OnboardingScreen
    const getFilteredFrameworks = (country: string, industry: string) => {
      const internationalFrameworks = ['iso-27001', 'cis-controls'];
      let allowedFrameworks = [...internationalFrameworks];
      
      if (country === 'United Arab Emirates') {
        allowedFrameworks.push('uae-ia-nesa', 'pdpl', 'difc');
      } else if (country === 'Saudi Arabia') {
        allowedFrameworks.push('nca-ecc', 'pdpl');
        if (industry === 'Banking' || industry === 'Financial Services') {
          allowedFrameworks.push('sama');
        }
        if (industry === 'Oil & Gas' || industry === 'Energy') {
          allowedFrameworks.push('aramco-ccc');
        }
      }
      
      return [...new Set(allowedFrameworks)];
    };

    // Frameworks array from OnboardingScreen
    const frameworks = [
      { 
        id: 'iso-27001', 
        name: 'ISO 27001', 
        description: 'International standard for information security management systems',
        icon: '🔒',
        complexity: 'Medium',
        estimatedTime: '15-20 min',
        category: 'International Standards',
        relevance: 'High'
      },
      { 
        id: 'nca-ecc', 
        name: 'NCA ECC', 
        description: 'Saudi Arabia Essential Cybersecurity Controls - mandatory for government entities',
        icon: '🇸🇦',
        complexity: 'High',
        estimatedTime: '20-25 min',
        category: 'National Standards',
        relevance: 'Critical'
      },
      { 
        id: 'uae-ia-nesa', 
        name: 'UAE IA/NESA', 
        description: 'UAE Information Assurance Standards for government and critical infrastructure',
        icon: '🇦🇪',
        complexity: 'High',
        estimatedTime: '18-22 min',
        category: 'National Standards',
        relevance: 'High'
      },
      { 
        id: 'difc', 
        name: 'DIFC Data Protection Law', 
        description: 'Dubai International Financial Centre Data Protection Law for DIFC-based organizations',
        icon: '🏦',
        complexity: 'Medium',
        estimatedTime: '15-18 min',
        category: 'Privacy Laws',
        relevance: 'Critical for DIFC entities'
      }
    ];

    // Test different scenarios
    const scenarios = [
      { country: 'United Arab Emirates', industry: 'Banking' },
      { country: 'Saudi Arabia', industry: 'Banking' },
      { country: 'United Arab Emirates', industry: 'Oil & Gas' },
      { country: 'Saudi Arabia', industry: 'Oil & Gas' }
    ];

    const results = scenarios.map(scenario => {
      const filtered = getFilteredFrameworks(scenario.country, scenario.industry);
      const filteredFrameworks = frameworks.filter(f => filtered.includes(f.id));
      
      return {
        scenario,
        allowedFrameworks: filtered,
        filteredFrameworks: filteredFrameworks.map(f => ({
          id: f.id,
          name: f.name,
          category: f.category
        })),
        difcIncluded: filtered.includes('difc'),
        uaeIaNesaIncluded: filtered.includes('uae-ia-nesa'),
        pdplIncluded: filtered.includes('pdpl')
      };
    });

    // Check country regulations
    const uaeCountry = getCountryByCode('AE');
    const uaeRegulations = getRegulationsByCountry('AE');
    const difcRegulation = uaeRegulations.find(r => r.id === 'difc');

    // Check questions
    const difcQuestions = questions.filter(q => q.framework === 'difc');

    setDebugInfo({
      scenarios: results,
      countryRegulations: {
        uaeCountry: uaeCountry ? {
          name: uaeCountry.name,
          code: uaeCountry.code,
          regulationCount: uaeCountry.regulations.length
        } : null,
        uaeRegulations: uaeRegulations.map(r => ({ id: r.id, name: r.name })),
        difcRegulation: difcRegulation ? {
          id: difcRegulation.id,
          name: difcRegulation.name,
          category: difcRegulation.category,
          mandatory: difcRegulation.mandatory
        } : null
      },
      questions: {
        difcQuestions: difcQuestions.map(q => ({
          id: q.id,
          category: q.category,
          text: q.text.substring(0, 100) + '...'
        })),
        count: difcQuestions.length
      },
      frameworkLabels: {
        difc: frameworkLabels['difc']
      }
    });
  }, []);

  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>DIFC Integration Debug Information</CardTitle>
          <CardDescription>
            This debug panel shows the internal state of DIFC integration across the application.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Framework Filtering Scenarios */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Framework Filtering Scenarios</h3>
            <div className="space-y-4">
              {debugInfo.scenarios?.map((scenario: any, index: number) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">
                      {scenario.scenario.country} - {scenario.scenario.industry}
                    </h4>
                    <div className="flex gap-2">
                      <Badge variant={scenario.difcIncluded ? 'default' : 'destructive'}>
                        DIFC: {scenario.difcIncluded ? '✅' : '❌'}
                      </Badge>
                      <Badge variant={scenario.uaeIaNesaIncluded ? 'default' : 'destructive'}>
                        UAE IA/NESA: {scenario.uaeIaNesaIncluded ? '✅' : '❌'}
                      </Badge>
                      <Badge variant={scenario.pdplIncluded ? 'default' : 'destructive'}>
                        PDPL: {scenario.pdplIncluded ? '✅' : '❌'}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p><strong>Allowed Frameworks:</strong> {scenario.allowedFrameworks.join(', ')}</p>
                    <p><strong>Filtered Frameworks:</strong></p>
                    <ul className="ml-4 mt-1">
                      {scenario.filteredFrameworks?.map((fw: any, idx: number) => (
                        <li key={idx}>
                          {fw.name} ({fw.category})
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Country Regulations */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Country Regulations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-2">UAE Country Info</h4>
                {debugInfo.countryRegulations?.uaeCountry ? (
                  <div className="space-y-1 text-sm">
                    <p><strong>Name:</strong> {debugInfo.countryRegulations.uaeCountry.name}</p>
                    <p><strong>Code:</strong> {debugInfo.countryRegulations.uaeCountry.code}</p>
                    <p><strong>Regulations:</strong> {debugInfo.countryRegulations.uaeCountry.regulationCount}</p>
                  </div>
                ) : (
                  <p className="text-red-500">UAE country not found</p>
                )}
              </div>
              
              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-2">DIFC Regulation</h4>
                {debugInfo.countryRegulations?.difcRegulation ? (
                  <div className="space-y-1 text-sm">
                    <p><strong>ID:</strong> {debugInfo.countryRegulations.difcRegulation.id}</p>
                    <p><strong>Name:</strong> {debugInfo.countryRegulations.difcRegulation.name}</p>
                    <p><strong>Category:</strong> {debugInfo.countryRegulations.difcRegulation.category}</p>
                    <p><strong>Mandatory:</strong> {debugInfo.countryRegulations.difcRegulation.mandatory ? 'Yes' : 'No'}</p>
                  </div>
                ) : (
                  <p className="text-red-500">DIFC regulation not found</p>
                )}
              </div>
            </div>
            
            <div className="mt-4 border rounded-lg p-4">
              <h4 className="font-medium mb-2">UAE Regulations List</h4>
              <div className="text-sm">
                {debugInfo.countryRegulations?.uaeRegulations?.map((reg: any, index: number) => (
                  <div key={index} className="flex items-center gap-2">
                    <Badge variant="outline">{reg.id}</Badge>
                    <span>{reg.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Questions */}
          <div>
            <h3 className="text-lg font-semibold mb-3">DIFC Questions</h3>
            <div className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium">Questions Found</h4>
                <Badge variant={debugInfo.questions?.count > 0 ? 'default' : 'destructive'}>
                  {debugInfo.questions?.count || 0} questions
                </Badge>
              </div>
              {debugInfo.questions?.difcQuestions?.map((q: any, index: number) => (
                <div key={index} className="mt-2 p-2 bg-gray-50 rounded text-sm">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline">{q.id}</Badge>
                    <Badge variant="secondary">{q.category}</Badge>
                  </div>
                  <p>{q.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Framework Labels */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Framework Labels</h3>
            <div className="border rounded-lg p-4">
              <div className="text-sm">
                <p><strong>DIFC Label:</strong> {debugInfo.frameworkLabels?.difc || 'Not found'}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}