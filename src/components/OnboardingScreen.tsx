'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ArrowRight, Building, Shield, Globe } from 'lucide-react';
import { useAssessment } from '@/contexts/AssessmentContext';
import { CountryRegulations } from '@/components/CountryRegulations';
import { countryRegulations, getCountryByCode } from '@/data/country-regulations';

const gccCountries = [
  'Saudi Arabia',
  'United Arab Emirates',
  'Kuwait',
  'Qatar',
  'Oman',
  'Bahrain'
];

const industries = [
  'Banking',
  'Financial Services',
  'Healthcare',
  'Government',
  'Public Sector',
  'Retail',
  'E-commerce',
  'Logistics',
  'Oil & Gas',
  'Energy',
  'SaaS/Tech',
  'Other'
];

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
    id: 'pci-dss', 
    name: 'PCI-DSS', 
    description: 'Payment Card Industry Data Security Standard for payment processing',
    icon: '💳',
    complexity: 'Medium',
    estimatedTime: '12-15 min',
    category: 'Industry Specific',
    relevance: 'High for Banking/Retail'
  },
  { 
    id: 'pdpl', 
    name: 'PDPL', 
    description: 'Saudi Personal Data Protection Law for data privacy compliance',
    icon: '🛡️',
    complexity: 'Medium',
    estimatedTime: '10-12 min',
    category: 'Privacy Laws',
    relevance: 'High'
  },
  { 
    id: 'sama', 
    name: 'SAMA', 
    description: 'Saudi Arabian Monetary Authority Cybersecurity Framework for financial sector',
    icon: '🏦',
    complexity: 'High',
    estimatedTime: '15-18 min',
    category: 'Financial Regulations',
    relevance: 'Critical for Banking'
  },
  { 
    id: 'cis-controls', 
    name: 'CIS Controls', 
    description: 'Prioritized set of actions for cyber defense',
    icon: '🎯',
    complexity: 'Low',
    estimatedTime: '8-10 min',
    category: 'Best Practices',
    relevance: 'Medium'
  },
  { 
    id: 'aramco-ccc', 
    name: 'Aramco CCC', 
    description: 'Saudi Aramco Cybersecurity Controls for third-party vendors and contractors',
    icon: '🛢️',
    complexity: 'High',
    estimatedTime: '25-30 min',
    category: 'Industry Specific',
    relevance: 'Critical for Oil & Gas'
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

export default function OnboardingScreen() {
  const { state, dispatch } = useAssessment();
  const [selectedFrameworks, setSelectedFrameworks] = useState<string[]>([]);

  const getFilteredFrameworks = () => {
    // Always include international frameworks that are relevant to everyone
    const internationalFrameworks = ['iso-27001', 'cis-controls'];
    
    // Industry-specific frameworks that can be included based on industry
    const industryFrameworks = ['pci-dss']; // Banking/Retail/E-commerce
    
    // Start with international frameworks
    let allowedFrameworks = [...internationalFrameworks];
    
    // Add country-specific frameworks based on selected country
    if (state.country) {
      if (state.country === 'Saudi Arabia') {
        // Core Saudi frameworks
        allowedFrameworks.push('nca-ecc', 'pdpl');
        
        // Industry-specific Saudi frameworks
        if (state.industry && (state.industry === 'Banking' || state.industry === 'Financial Services')) {
          allowedFrameworks.push('sama');
        }
        if (state.industry && (state.industry === 'Oil & Gas' || state.industry === 'Energy')) {
          allowedFrameworks.push('aramco-ccc');
        }
      } else if (state.country === 'United Arab Emirates') {
        allowedFrameworks.push('uae-ia-nesa', 'pdpl', 'difc');
      } else if (state.country === 'Kuwait') {
        allowedFrameworks.push('pdpl'); // Kuwait PDPL
      } else if (state.country === 'Qatar') {
        allowedFrameworks.push('pdpl'); // Qatar PDPL
      } else if (state.country === 'Oman') {
        allowedFrameworks.push('pdpl'); // Oman PDPL
      } else if (state.country === 'Bahrain') {
        allowedFrameworks.push('pdpl'); // Bahrain PDPL
      }
    }
    
    // Add industry-specific frameworks if relevant
    if (state.industry && (state.industry === 'Banking' || state.industry === 'Financial Services' || state.industry === 'Retail' || state.industry === 'E-commerce')) {
      allowedFrameworks.push(...industryFrameworks);
    }
    
    // Remove duplicates and filter frameworks based on allowed list
    allowedFrameworks = [...new Set(allowedFrameworks)];
    return frameworks.filter(framework => allowedFrameworks.includes(framework.id));
  };

  const filteredFrameworks = getFilteredFrameworks();

  // Get selected country regulations for dynamic display
  const getSelectedCountryRegulations = () => {
    if (!state.country) return null;
    
    const countryMap: Record<string, string> = {
      'Saudi Arabia': 'SA',
      'United Arab Emirates': 'AE',
      'Kuwait': 'KW',
      'Qatar': 'QA',
      'Oman': 'OM',
      'Bahrain': 'BH'
    };
    
    const countryCode = countryMap[state.country];
    return getCountryByCode(countryCode);
  };

  const selectedCountryRegulations = getSelectedCountryRegulations();

  // Effect to handle country and industry changes dynamically
  useEffect(() => {
    // Always include international frameworks
    const internationalFrameworks = ['iso-27001', 'cis-controls'];
    
    // Start with international frameworks
    let allowedFrameworks = [...internationalFrameworks];
    
    // Add country-specific frameworks based on selected country
    if (state.country) {
      if (state.country === 'Saudi Arabia') {
        // Core Saudi frameworks
        allowedFrameworks.push('nca-ecc', 'pdpl');
        
        // Industry-specific Saudi frameworks
        if (state.industry && (state.industry === 'Banking' || state.industry === 'Financial Services')) {
          allowedFrameworks.push('sama');
        }
        if (state.industry && (state.industry === 'Oil & Gas' || state.industry === 'Energy')) {
          allowedFrameworks.push('aramco-ccc');
        }
      } else if (state.country === 'United Arab Emirates') {
        allowedFrameworks.push('uae-ia-nesa', 'pdpl', 'difc');
      } else if (state.country === 'Kuwait') {
        allowedFrameworks.push('pdpl'); // Kuwait PDPL
      } else if (state.country === 'Qatar') {
        allowedFrameworks.push('pdpl'); // Qatar PDPL
      } else if (state.country === 'Oman') {
        allowedFrameworks.push('pdpl'); // Oman PDPL
      } else if (state.country === 'Bahrain') {
        allowedFrameworks.push('pdpl'); // Bahrain PDPL
      }
    }
    
    // Add industry-specific frameworks if relevant
    if (state.industry && (state.industry === 'Banking' || state.industry === 'Financial Services' || state.industry === 'Retail' || state.industry === 'E-commerce')) {
      allowedFrameworks.push('pci-dss');
    }
    
    // Remove duplicates and filter selected frameworks to only include allowed ones
    allowedFrameworks = [...new Set(allowedFrameworks)];
    const updatedFrameworks = selectedFrameworks.filter(id => allowedFrameworks.includes(id));
    if (updatedFrameworks.length !== selectedFrameworks.length) {
      setSelectedFrameworks(updatedFrameworks);
    }
  }, [state.country, state.industry]);

  const handleCountrySelect = (country: string) => {
    try {
      if (!country || typeof country !== 'string') {
        console.error('Invalid country selection:', country);
        return;
      }
      dispatch({ type: 'SET_COUNTRY', payload: country });
      
      // Auto-map frameworks if industry is already selected
      if (state.industry) {
        autoMapFrameworks(country, state.industry);
      }
    } catch (error) {
      console.error('Error selecting country:', error);
    }
  };

  const handleIndustrySelect = (industry: string) => {
    try {
      if (!industry || typeof industry !== 'string') {
        console.error('Invalid industry selection:', industry);
        return;
      }
      dispatch({ type: 'SET_INDUSTRY', payload: industry });
      // Auto-map frameworks based on country and industry
      autoMapFrameworks(state.country, industry);
    } catch (error) {
      console.error('Error selecting industry:', error);
    }
  };

  const autoMapFrameworks = (country: string, industry: string) => {
    try {
      let mappedFrameworks: string[] = [];
      
      // Input validation
      if (!country || !industry) {
        console.warn('Missing country or industry for framework mapping');
        return;
      }
      
      // Base international frameworks for everyone
      mappedFrameworks.push('iso-27001', 'cis-controls');
      
      // Add country-specific frameworks with detailed logic
      if (country === 'Saudi Arabia') {
        // All Saudi entities get these core frameworks
        mappedFrameworks.push('nca-ecc', 'pdpl');
        
        // Industry-specific additions for Saudi Arabia
        if (industry === 'Banking' || industry === 'Financial Services') {
          mappedFrameworks.push('sama', 'pci-dss');
        }
        if (industry === 'Oil & Gas' || industry === 'Energy') {
          mappedFrameworks.push('aramco-ccc');
        }
        if (industry === 'Government' || industry === 'Public Sector') {
          // NCA ECC is mandatory for government, already included
          mappedFrameworks.push('pdpl'); // Enhanced data protection
        }
      } else if (country === 'United Arab Emirates') {
        // All UAE entities get these core frameworks
        mappedFrameworks.push('uae-ia-nesa', 'pdpl', 'difc');
        
        // Industry-specific additions for UAE
        if (industry === 'Banking' || industry === 'Financial Services') {
          mappedFrameworks.push('pci-dss');
        }
        if (industry === 'Government' || industry === 'Public Sector') {
          // UAE IA/NESA is mandatory for government, already included
        }
      } else if (country === 'Kuwait') {
        mappedFrameworks.push('pdpl'); // Kuwait PDPL
        if (industry === 'Banking' || industry === 'Financial Services') {
          mappedFrameworks.push('pci-dss');
        }
      } else if (country === 'Qatar') {
        mappedFrameworks.push('pdpl'); // Qatar PDPL
        if (industry === 'Banking' || industry === 'Financial Services') {
          mappedFrameworks.push('pci-dss');
        }
      } else if (country === 'Oman') {
        mappedFrameworks.push('pdpl'); // Oman PDPL
        if (industry === 'Banking' || industry === 'Financial Services') {
          mappedFrameworks.push('pci-dss');
        }
      } else if (country === 'Bahrain') {
        mappedFrameworks.push('pdpl'); // Bahrain PDPL
        if (industry === 'Banking' || industry === 'Financial Services') {
          mappedFrameworks.push('pci-dss');
        }
      }
      
      // Cross-industry frameworks
      if (industry === 'Retail' || industry === 'E-commerce') {
        mappedFrameworks.push('pci-dss');
      }
      
      // Remove duplicates and set
      mappedFrameworks = [...new Set(mappedFrameworks)];
      setSelectedFrameworks(mappedFrameworks);
    } catch (error) {
      console.error('Error auto-mapping frameworks:', error);
      setSelectedFrameworks([]);
    }
  };

  const handleFrameworkToggle = (frameworkId: string, checked: boolean) => {
    try {
      if (!frameworkId || typeof frameworkId !== 'string') {
        console.error('Invalid framework ID:', frameworkId);
        return;
      }
      
      if (typeof checked !== 'boolean') {
        console.error('Invalid checked value:', checked);
        return;
      }
      
      if (checked) {
        setSelectedFrameworks([...selectedFrameworks, frameworkId]);
      } else {
        setSelectedFrameworks(selectedFrameworks.filter(id => id !== frameworkId));
      }
    } catch (error) {
      console.error('Error toggling framework:', error);
    }
  };

  const handleNext = () => {
    try {
      // Validate required fields before proceeding
      if (!state.country || !state.industry) {
        console.error('Missing required fields:', { country: state.country, industry: state.industry });
        return;
      }
      
      if (!selectedFrameworks || selectedFrameworks.length === 0) {
        console.error('No frameworks selected');
        return;
      }
      
      dispatch({ type: 'SET_FRAMEWORKS', payload: selectedFrameworks });
      dispatch({ type: 'NEXT_STEP' });
    } catch (error) {
      console.error('Error proceeding to next step:', error);
    }
  };

  const handlePrevious = () => {
    try {
      dispatch({ type: 'PREVIOUS_STEP' });
    } catch (error) {
      console.error('Error going to previous step:', error);
    }
  };

  const isNextDisabled = () => {
    return !state.country || !state.industry || selectedFrameworks.length === 0;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Step Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="space-y-6">
            {/* Header */}
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                Setup Your Assessment
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                Select your country, industry, and frameworks to get started
              </p>
            </div>
              {/* Country Selection */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-5 h-5" />
                    Select Your Country
                  </CardTitle>
                  <CardDescription>
                    Choose your country to determine applicable cybersecurity frameworks
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Select value={state.country} onValueChange={handleCountrySelect}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your country" />
                    </SelectTrigger>
                    <SelectContent>
                      {gccCountries.map((country) => (
                        <SelectItem key={country} value={country}>
                          {country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {state.country && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-slate-600 dark:text-slate-400"
                    >
                      Selected: {state.country}
                    </motion.div>
                  )}
                </CardContent>
              </Card>

              {/* Dynamic Regulations Display */}
              {selectedCountryRegulations && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="border-l-4 border-l-blue-500">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Shield className="w-5 h-5 text-blue-600" />
                        {selectedCountryRegulations.flag} {selectedCountryRegulations.name} Regulations & Standards
                      </CardTitle>
                      <CardDescription>
                        Based on your country selection, here are the applicable cybersecurity regulations and standards:
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {selectedCountryRegulations.regulations.map((regulation) => (
                          <div key={regulation.id} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                                {regulation.name}
                              </h4>
                              <div className="flex items-center gap-2">
                                {regulation.mandatory ? (
                                  <span className="px-2 py-1 bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 text-xs rounded-full font-medium">
                                    Mandatory
                                  </span>
                                ) : (
                                  <span className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-xs rounded-full font-medium">
                                    Recommended
                                  </span>
                                )}
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-xs rounded-full">
                                  {regulation.category.replace('-', ' ')}
                                </span>
                              </div>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                              {regulation.description}
                            </p>
                            <div className="space-y-1 text-xs text-slate-500 dark:text-slate-400">
                              <div><strong>Authority:</strong> {regulation.authority}</div>
                              <div><strong>Scope:</strong> {regulation.scope}</div>
                              <div><strong>Penalties:</strong> {regulation.penalty}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                        <p className="text-sm text-blue-800 dark:text-blue-200">
                          <strong>💡 Important:</strong> These regulations form the basis of your cybersecurity assessment. 
                          The frameworks selected below will help you achieve compliance with these requirements.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Industry Selection */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building className="w-5 h-5" />
                    Select Your Industry
                  </CardTitle>
                  <CardDescription>
                    Choose your industry sector to identify relevant compliance requirements
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Select value={state.industry} onValueChange={handleIndustrySelect}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your industry" />
                    </SelectTrigger>
                    <SelectContent>
                      {industries.map((industry) => (
                        <SelectItem key={industry} value={industry}>
                          {industry}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {state.industry && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-slate-600 dark:text-slate-400"
                    >
                      Selected: {state.industry}
                    </motion.div>
                  )}
                </CardContent>
              </Card>

            {/* Framework Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Select Assessment Frameworks
                </CardTitle>
                <CardDescription>
                  {state.country ? (
                    <>
                      Based on {state.country} regulations and {state.industry || 'your'} industry, we've recommended these frameworks:
                      <div className="mt-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <p className="text-sm text-blue-800 dark:text-blue-200">
                          <strong>🎯 {state.country}-Specific:</strong> Frameworks are tailored to comply with {selectedCountryRegulations?.name || 'local'} regulations. 
                          Critical frameworks are automatically selected for your industry.
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      Select your country and industry to see recommended frameworks.
                      <div className="mt-2 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                        <p className="text-sm text-amber-800 dark:text-amber-200">
                          <strong>⚠️ Please select a country first:</strong> Frameworks are dynamically selected based on your country's regulations.
                        </p>
                      </div>
                    </>
                  )}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Framework Stats */}
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{selectedFrameworks.length}</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">Selected</div>
                  </div>
                  <div className="text-center p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {selectedFrameworks.reduce((total, id) => {
                        const framework = filteredFrameworks.find(f => f.id === id);
                        return total + (framework ? parseInt(framework.estimatedTime.split('-')[0]) : 0);
                      }, 0)}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">Min Minutes</div>
                  </div>
                  <div className="text-center p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                      {selectedFrameworks.filter(id => {
                        const framework = filteredFrameworks.find(f => f.id === id);
                        return framework && framework.relevance === 'Critical';
                      }).length}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">Critical</div>
                  </div>
                </div>
                
                {/* Framework Categories */}
                <div className="space-y-4">
                  {['National Standards', 'International Standards', 'Industry Specific', 'Privacy Laws', 'Financial Regulations', 'Best Practices'].map(category => {
                    const categoryFrameworks = filteredFrameworks.filter(f => f.category === category);
                    if (categoryFrameworks.length === 0) return null;
                    
                    return (
                      <div key={category} className="space-y-2">
                        <h4 className="font-medium text-slate-900 dark:text-slate-100 text-sm border-b pb-1">
                          {category}
                        </h4>
                        <div className="grid gap-3">
                          {categoryFrameworks.map((framework) => (
                            <div
                              key={framework.id}
                              className={`flex items-start space-x-3 p-4 border rounded-lg transition-all duration-200 hover:shadow-md ${
                                selectedFrameworks.includes(framework.id) 
                                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                              }`}
                            >
                              <div className="flex items-start space-x-3">
                                <Checkbox
                                  id={framework.id}
                                  checked={selectedFrameworks.includes(framework.id)}
                                  onCheckedChange={(checked) => 
                                    handleFrameworkToggle(framework.id, checked as boolean)
                                  }
                                />
                                <div className="text-2xl">{framework.icon}</div>
                              </div>
                              <div className="flex-1 space-y-2">
                                <div className="flex items-center justify-between">
                                  <label
                                    htmlFor={framework.id}
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                                  >
                                    {framework.name}
                                    {framework.relevance === 'Critical' && (
                                      <span className="ml-2 text-orange-500">🔥</span>
                                    )}
                                  </label>
                                  <div className="flex items-center space-x-2">
                                    <Badge variant={framework.complexity === 'High' ? 'destructive' : framework.complexity === 'Medium' ? 'default' : 'secondary'}>
                                      {framework.complexity}
                                    </Badge>
                                    {selectedFrameworks.includes(framework.id) && (
                                      <Badge variant="outline">Selected</Badge>
                                    )}
                                  </div>
                                </div>
                                <p className="text-xs text-slate-600 dark:text-slate-400">
                                  {framework.description}
                                </p>
                                <div className="flex items-center space-x-4 text-xs text-slate-500 dark:text-slate-400">
                                  <span>⏱️ {framework.estimatedTime}</span>
                                  <span>📂 {framework.category}</span>
                                  {framework.relevance === 'Critical' && (
                                    <span className="text-orange-600 dark:text-orange-400 font-medium">Critical for your industry</span>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                <div className="text-sm text-slate-600 dark:text-slate-400 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span>{selectedFrameworks.length} framework(s) selected</span>
                    <span>
                      Estimated time: {selectedFrameworks.reduce((total, id) => {
                        const framework = filteredFrameworks.find(f => f.id === id);
                        return total + (framework ? parseInt(framework.estimatedTime.split('-')[0]) : 0);
                      }, 0)}-{selectedFrameworks.reduce((total, id) => {
                        const framework = filteredFrameworks.find(f => f.id === id);
                        return total + (framework ? parseInt(framework.estimatedTime.split('-')[1]) : 0);
                      }, 0)} minutes
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handlePrevious}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </Button>
          <Button
            onClick={handleNext}
            disabled={isNextDisabled()}
            className="flex items-center gap-2"
          >
            Start Assessment
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
