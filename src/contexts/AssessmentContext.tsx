'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { CountryRegulation } from '@/data/country-regulations';

// Types
export interface AssessmentState {
  currentStep: 'welcome' | 'onboarding' | 'questionnaire' | 'results' | 'lead-capture';
  selectedCountry: CountryRegulation | null;
  country: string;
  industry: string;
  selectedFrameworks: string[];
  answers: Record<string, number>;
  scores: Record<string, number>;
  benchmarks: Record<string, number>;
  leadData: {
    name: string;
    company: string;
    email: string;
    concern: string;
  };
}

export type AssessmentAction =
  | { type: 'SET_SELECTED_COUNTRY'; payload: CountryRegulation | null }
  | { type: 'SET_COUNTRY'; payload: string }
  | { type: 'SET_INDUSTRY'; payload: string }
  | { type: 'SET_FRAMEWORKS'; payload: string[] }
  | { type: 'SET_ANSWER'; payload: { questionId: string; answer: number } }
  | { type: 'CALCULATE_SCORES'; payload: Record<string, number> }
  | { type: 'SET_BENCHMARKS'; payload: Record<string, number> }
  | { type: 'SET_LEAD_DATA'; payload: Partial<AssessmentState['leadData']> }
  | { type: 'NEXT_STEP' }
  | { type: 'PREVIOUS_STEP' }
  | { type: 'RESET_ASSESSMENT' };

const initialState: AssessmentState = {
  currentStep: 'welcome',
  selectedCountry: null,
  country: '',
  industry: '',
  selectedFrameworks: [],
  answers: {},
  scores: {},
  benchmarks: {},
  leadData: {
    name: '',
    company: '',
    email: '',
    concern: '',
  },
};

function assessmentReducer(state: AssessmentState, action: AssessmentAction): AssessmentState {
  try {
    switch (action.type) {
      case 'SET_SELECTED_COUNTRY':
        return { 
          ...state, 
          selectedCountry: action.payload,
          country: action.payload?.code || ''
        };
      case 'SET_COUNTRY':
        if (typeof action.payload !== 'string') {
          console.error('Invalid country payload:', action.payload);
          return state;
        }
        return { ...state, country: action.payload };
      case 'SET_INDUSTRY':
        if (typeof action.payload !== 'string') {
          console.error('Invalid industry payload:', action.payload);
          return state;
        }
        return { ...state, industry: action.payload };
      case 'SET_FRAMEWORKS':
        if (!Array.isArray(action.payload)) {
          console.error('Invalid frameworks payload:', action.payload);
          return state;
        }
        return { ...state, selectedFrameworks: action.payload };
      case 'SET_ANSWER':
        if (!action.payload?.questionId || typeof action.payload.answer !== 'number') {
          console.error('Invalid answer payload:', action.payload);
          return state;
        }
        return {
          ...state,
          answers: {
            ...state.answers,
            [action.payload.questionId]: action.payload.answer,
          },
        };
      case 'CALCULATE_SCORES':
        if (typeof action.payload !== 'object' || action.payload === null) {
          console.error('Invalid scores payload:', action.payload);
          return state;
        }
        return { ...state, scores: action.payload };
      case 'SET_BENCHMARKS':
        if (typeof action.payload !== 'object' || action.payload === null) {
          console.error('Invalid benchmarks payload:', action.payload);
          return state;
        }
        return { ...state, benchmarks: action.payload };
      case 'SET_LEAD_DATA':
        if (typeof action.payload !== 'object' || action.payload === null) {
          console.error('Invalid lead data payload:', action.payload);
          return state;
        }
        return {
          ...state,
          leadData: { ...state.leadData, ...action.payload },
        };
      case 'NEXT_STEP':
        const steps: AssessmentState['currentStep'][] = ['welcome', 'onboarding', 'questionnaire', 'results', 'lead-capture'];
        const currentIndex = steps.indexOf(state.currentStep);
        if (currentIndex < steps.length - 1) {
          return { ...state, currentStep: steps[currentIndex + 1] };
        }
        return state;
      case 'PREVIOUS_STEP':
        const prevSteps: AssessmentState['currentStep'][] = ['welcome', 'onboarding', 'questionnaire', 'results', 'lead-capture'];
        const prevIndex = prevSteps.indexOf(state.currentStep);
        if (prevIndex > 0) {
          return { ...state, currentStep: prevSteps[prevIndex - 1] };
        }
        return state;
      case 'RESET_ASSESSMENT':
        return initialState;
      default:
        console.warn('Unknown action type:', action);
        return state;
    }
  } catch (error) {
    console.error('Error in assessmentReducer:', error);
    return state;
  }
}

const AssessmentContext = createContext<{
  state: AssessmentState;
  dispatch: React.Dispatch<AssessmentAction>;
} | null>(null);

export function AssessmentProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(assessmentReducer, initialState);

  return (
    <AssessmentContext.Provider value={{ state, dispatch }}>
      {children}
    </AssessmentContext.Provider>
  );
}

export function useAssessment() {
  const context = useContext(AssessmentContext);
  if (!context) {
    throw new Error('useAssessment must be used within an AssessmentProvider');
  }
  
  // Wrap dispatch with error handling
  const safeDispatch = (action: AssessmentAction) => {
    try {
      context.dispatch(action);
    } catch (error) {
      console.error('Error dispatching action:', error);
      // Optionally: Implement error reporting or user feedback
    }
  };
  
  return {
    state: context.state,
    dispatch: safeDispatch,
  };
}