'use client';

import React from 'react';
import { useAI } from '@/contexts/AIContext';

interface ClientWrapperProps {
  children: React.ReactNode;
}

export function ClientWrapper({ children }: ClientWrapperProps) {
  const { setContext } = useAI();

  // Function to analyze code
  const analyzeCode = (code: string) => {
    setContext({
      type: 'code',
      data: {
        code,
        language: 'typescript', // or detect from file extension
        timestamp: new Date().toISOString()
      }
    });
  };

  // Function to analyze diagram
  const analyzeDiagram = (diagramData: any) => {
    setContext({
      type: 'diagram',
      data: {
        ...diagramData,
        timestamp: new Date().toISOString()
      }
    });
  };

  // Add event listeners for code analysis
  React.useEffect(() => {
    const handleCodeAnalysis = (event: CustomEvent) => {
      analyzeCode(event.detail.code);
    };

    const handleDiagramAnalysis = (event: CustomEvent) => {
      analyzeDiagram(event.detail);
    };

    window.addEventListener('analyze-code', handleCodeAnalysis as EventListener);
    window.addEventListener('analyze-diagram', handleDiagramAnalysis as EventListener);

    return () => {
      window.removeEventListener('analyze-code', handleCodeAnalysis as EventListener);
      window.removeEventListener('analyze-diagram', handleDiagramAnalysis as EventListener);
    };
  }, [setContext]);

  return <>{children}</>;
} 