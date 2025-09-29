'use client';

import { CountryRegulation, Regulation } from '@/data/country-regulations';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Shield, 
  Database, 
  Building2, 
  HeartPulse, 
  Zap, 
  FileText,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

interface CountryRegulationsProps {
  country: CountryRegulation;
  onBack?: () => void;
}

const categoryIcons = {
  'data-protection': Database,
  'cybersecurity': Shield,
  'financial': Building2,
  'healthcare': HeartPulse,
  'critical-infrastructure': Zap,
  'general': FileText
};

const categoryColors = {
  'data-protection': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  'cybersecurity': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  'financial': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  'healthcare': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  'critical-infrastructure': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  'general': 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
};

export function CountryRegulations({ country, onBack }: CountryRegulationsProps) {
  const getCategoryIcon = (category: Regulation['category']) => {
    const Icon = categoryIcons[category];
    return <Icon className="h-4 w-4" />;
  };

  const getCategoryColor = (category: Regulation['category']) => {
    return categoryColors[category];
  };

  const mandatoryCount = country.regulations.filter(r => r.mandatory).length;
  const totalCount = country.regulations.length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{country.flag}</span>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {country.name} Regulations
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {mandatoryCount} of {totalCount} regulations are mandatory
            </p>
          </div>
        </div>
        {onBack && (
          <Button variant="outline" onClick={onBack}>
            Back to Countries
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {country.regulations.map((regulation) => (
          <Card key={regulation.id} className="h-full">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getCategoryIcon(regulation.category)}
                  <CardTitle className="text-lg">{regulation.name}</CardTitle>
                </div>
                <div className="flex items-center gap-2">
                  {regulation.mandatory ? (
                    <Badge variant="destructive" className="text-xs">
                      <AlertTriangle className="h-3 w-3 mr-1" />
                      Mandatory
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="text-xs">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Recommended
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Badge className={`text-xs ${getCategoryColor(regulation.category)}`}>
                  {regulation.category.replace('-', ' ')}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <CardDescription className="text-sm leading-relaxed">
                {regulation.description}
              </CardDescription>
              
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Scope:</span>
                  <p className="text-gray-600 dark:text-gray-400">{regulation.scope}</p>
                </div>
                
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Authority:</span>
                  <p className="text-gray-600 dark:text-gray-400">{regulation.authority}</p>
                </div>
                
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Penalties:</span>
                  <p className="text-gray-600 dark:text-gray-400">{regulation.penalty}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Shield className="h-5 w-5 text-blue-600" />
            Compliance Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{mandatoryCount}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Mandatory Regulations</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{totalCount - mandatoryCount}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Recommended Standards</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{totalCount}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Frameworks</div>
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            <p>
              This assessment will evaluate your organization's compliance with {country.name} regulations 
              and international standards. The results will help you identify gaps and prioritize improvements.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}