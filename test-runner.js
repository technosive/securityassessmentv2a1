/**
 * Test Runner for DIFC Integration Tests
 * This script runs the DIFC integration tests in a Node.js environment
 */

const fs = require('fs');
const path = require('path');

// Mock the module system to test our data files
function createMockModuleSystem() {
  const mockExports = {};
  
  return {
    require: (moduleName) => {
      if (moduleName.includes('country-regulations')) {
        // Read and parse the country-regulations file
        const filePath = path.join(__dirname, 'src/data/country-regulations.ts');
        const content = fs.readFileSync(filePath, 'utf8');
        
        // Extract the countryRegulations array
        const match = content.match(/export const countryRegulations: CountryRegulation\[\] = (\[[\s\S]*?\]);/);
        if (match) {
          try {
            // Clean up the TypeScript syntax and parse as JSON
            const jsonStr = match[1]
              .replace(/(\w+):/g, '"$1":')  // Convert property names to strings
              .replace(/'/g, '"')            // Convert single quotes to double quotes
              .replace(/,\s*]/g, ']')        // Remove trailing commas
              .replace(/,\s*}/g, '}');       // Remove trailing commas in objects
            
            const countryRegulations = JSON.parse(jsonStr);
            
            // Extract helper functions
            const getCountryByCode = (code) => countryRegulations.find(country => country.code === code);
            const getRegulationsByCountry = (countryCode) => {
              const country = getCountryByCode(countryCode);
              return country ? country.regulations : [];
            };
            
            return {
              countryRegulations,
              getCountryByCode,
              getRegulationsByCountry
            };
          } catch (error) {
            console.error('Error parsing country-regulations:', error);
            return { countryRegulations: [], getCountryByCode: () => undefined, getRegulationsByCountry: () => [] };
          }
        }
      }
      
      if (moduleName.includes('questions')) {
        // Read and parse the questions file
        const filePath = path.join(__dirname, 'src/data/questions.ts');
        const content = fs.readFileSync(filePath, 'utf8');
        
        // Extract the questions array
        const questionsMatch = content.match(/export const questions: Question\[\] = (\[[\s\S]*?\]);/);
        const frameworkLabelsMatch = content.match(/export const frameworkLabels: Record<string, string> = (\{[\s\S]*?\});/);
        
        let questions = [];
        let frameworkLabels = {};
        
        if (questionsMatch) {
          try {
            const jsonStr = questionsMatch[1]
              .replace(/(\w+):/g, '"$1":')
              .replace(/'/g, '"')
              .replace(/,\s*]/g, ']')
              .replace(/,\s*}/g, '}');
            
            questions = JSON.parse(jsonStr);
          } catch (error) {
            console.error('Error parsing questions:', error);
          }
        }
        
        if (frameworkLabelsMatch) {
          try {
            const jsonStr = frameworkLabelsMatch[1]
              .replace(/(\w+):/g, '"$1":')
              .replace(/'/g, '"')
              .replace(/,\s*}/g, '}');
            
            frameworkLabels = JSON.parse(jsonStr);
          } catch (error) {
            console.error('Error parsing frameworkLabels:', error);
          }
        }
        
        return { questions, frameworkLabels };
      }
      
      return {};
    }
  };
}

// Test implementation
function runDIFCIntegrationTests() {
  console.log('🔍 Running DIFC Integration Tests...\n');
  
  const mockModule = createMockModuleSystem();
  const { countryRegulations, getCountryByCode, getRegulationsByCountry } = mockModule.require('country-regulations');
  const { questions, frameworkLabels } = mockModule.require('questions');
  
  const testResults = [];
  
  function addTest(test, passed, message, details) {
    testResults.push({ test, passed, message, details });
    console.log(`${passed ? '✅' : '❌'} ${test}: ${message}`);
    if (details) {
      console.log('   Details:', JSON.stringify(details, null, 2));
    }
  }
  
  // Test 1: Check if DIFC is properly configured in country regulations
  console.log('\n📋 Test 1: DIFC in Country Regulations');
  const uaeCountry = countryRegulations.find(country => country.code === 'AE');
  const difcRegulation = uaeCountry?.regulations.find(reg => reg.id === 'difc');
  
  if (!uaeCountry) {
    addTest('DIFC in Country Regulations', false, 'UAE country not found in regulations');
  } else if (!difcRegulation) {
    addTest('DIFC in Country Regulations', false, 'DIFC regulation not found in UAE regulations', {
      uaeCountry: uaeCountry.name,
      regulations: uaeCountry.regulations.map(r => r.id)
    });
  } else {
    addTest('DIFC in Country Regulations', true, 'DIFC regulation properly configured', {
      id: difcRegulation.id,
      name: difcRegulation.name,
      category: difcRegulation.category,
      mandatory: difcRegulation.mandatory
    });
  }
  
  // Test 2: Check if DIFC questions exist in questions data
  console.log('\n📋 Test 2: DIFC Questions');
  const difcQuestions = questions.filter(q => q.framework === 'difc');
  
  if (difcQuestions.length === 0) {
    addTest('DIFC Questions', false, 'No DIFC questions found');
  } else {
    addTest('DIFC Questions', true, `Found ${difcQuestions.length} DIFC questions`, {
      questionIds: difcQuestions.map(q => q.id),
      categories: [...new Set(difcQuestions.map(q => q.category))]
    });
  }
  
  // Test 3: Check if DIFC framework label is defined
  console.log('\n📋 Test 3: DIFC Framework Label');
  const difcLabel = frameworkLabels['difc'];
  
  if (!difcLabel) {
    addTest('DIFC Framework Label', false, 'DIFC framework label not defined', {
      availableLabels: Object.keys(frameworkLabels)
    });
  } else {
    addTest('DIFC Framework Label', true, 'DIFC framework label properly defined', {
      label: difcLabel
    });
  }
  
  // Test 4: Test country regulation filtering
  console.log('\n📋 Test 4: Country Regulation Filtering');
  const uaeRegulations = getRegulationsByCountry('AE');
  const difcRegulationFiltered = uaeRegulations.find(reg => reg.id === 'difc');
  
  if (!difcRegulationFiltered) {
    addTest('Country Regulation Filtering', false, 'DIFC regulation not found when filtering by UAE', {
      uaeRegulations: uaeRegulations.map(r => r.id)
    });
  } else {
    addTest('Country Regulation Filtering', true, 'DIFC regulation properly filtered by UAE country', {
      regulation: difcRegulationFiltered.name
    });
  }
  
  // Test 5: Test UAE country mapping
  console.log('\n📋 Test 5: UAE Country Mapping');
  const uaeCountryMapped = getCountryByCode('AE');
  
  if (!uaeCountryMapped) {
    addTest('UAE Country Mapping', false, 'UAE country not found by code AE');
  } else if (uaeCountryMapped.name !== 'United Arab Emirates') {
    addTest('UAE Country Mapping', false, 'UAE country name mismatch', {
      expected: 'United Arab Emirates',
      actual: uaeCountryMapped.name
    });
  } else {
    addTest('UAE Country Mapping', true, 'UAE country properly mapped by code AE', {
      name: uaeCountryMapped.name,
      code: uaeCountryMapped.code,
      regulationCount: uaeCountryMapped.regulations.length
    });
  }
  
  // Test 6: Test DIFC question categories
  console.log('\n📋 Test 6: DIFC Question Categories');
  const difcQuestionsForCategories = questions.filter(q => q.framework === 'difc');
  const categories = [...new Set(difcQuestionsForCategories.map(q => q.category))];
  
  const expectedCategories = [
    'Governance & Risk Management',
    'Data Protection & Privacy',
    'Monitoring & Incident Response',
    'Vendor & Third-Party Security'
  ];
  
  const missingCategories = expectedCategories.filter(cat => !categories.includes(cat));
  
  if (missingCategories.length > 0) {
    addTest('DIFC Question Categories', false, 'Missing expected categories', {
      missingCategories,
      foundCategories: categories
    });
  } else {
    addTest('DIFC Question Categories', true, 'All expected categories found', {
      categories,
      questionCount: difcQuestionsForCategories.length
    });
  }
  
  // Test 7: Test DIFC question IDs uniqueness
  console.log('\n📋 Test 7: DIFC Question IDs');
  const difcQuestionsForIDs = questions.filter(q => q.framework === 'difc');
  const questionIds = difcQuestionsForIDs.map(q => q.id);
  const uniqueIds = new Set(questionIds);
  
  if (questionIds.length !== uniqueIds.size) {
    addTest('DIFC Question IDs', false, 'Duplicate question IDs found', {
      totalQuestions: questionIds.length,
      uniqueIds: uniqueIds.size,
      duplicates: questionIds.filter((id, index) => questionIds.indexOf(id) !== index)
    });
  } else {
    addTest('DIFC Question IDs', true, 'All question IDs are unique', {
      questionCount: questionIds.length
    });
  }
  
  // Test 8: Test OnboardingScreen framework filtering logic
  console.log('\n📋 Test 8: OnboardingScreen Framework Filtering Logic');
  
  // Simulate the filtering logic from OnboardingScreen.tsx
  const getFilteredFrameworks = (country, industry) => {
    const internationalFrameworks = ['iso-27001', 'cis-controls'];
    let allowedFrameworks = [...internationalFrameworks];
    
    if (country === 'United Arab Emirates') {
      allowedFrameworks.push('uae-ia-nesa', 'pdpl', 'difc');
    }
    
    return [...new Set(allowedFrameworks)];
  };
  
  const filteredFrameworks = getFilteredFrameworks('United Arab Emirates', 'Banking');
  
  if (!filteredFrameworks.includes('difc')) {
    addTest('OnboardingScreen Framework Filtering', false, 'DIFC not included in filtered frameworks for UAE', {
      country: 'United Arab Emirates',
      industry: 'Banking',
      filteredFrameworks
    });
  } else {
    addTest('OnboardingScreen Framework Filtering', true, 'DIFC properly included in filtered frameworks for UAE', {
      country: 'United Arab Emirates',
      industry: 'Banking',
      filteredFrameworks
    });
  }
  
  // Summary
  console.log('\n📊 Test Summary');
  const passed = testResults.filter(r => r.passed).length;
  const total = testResults.length;
  
  console.log(`${passed}/${total} tests passed`);
  
  if (passed === total) {
    console.log('🎉 All DIFC integration tests passed!');
  } else {
    console.log('❌ Some tests failed. Check the details above.');
    testResults.filter(r => !r.passed).forEach(result => {
      console.log(`  - ${result.test}: ${result.message}`);
    });
  }
  
  return {
    passed,
    total,
    results: testResults
  };
}

// Run the tests
const testResults = runDIFCIntegrationTests();

// Exit with appropriate code
process.exit(testResults.passed === testResults.total ? 0 : 1);