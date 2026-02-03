'use client';

import { useState } from 'react';
import {
  PhotoIcon,
  SparklesIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline';

interface ClassificationResult {
  defectType: string;
  confidence: number;
  severity: 'critical' | 'major' | 'minor';
  rootCause: string;
  recommendation: string;
  similarCases: number;
}

const mockClassifications: Record<string, ClassificationResult> = {
  contamination: {
    defectType: 'Surface Contamination - Particulate Matter',
    confidence: 94.7,
    severity: 'critical',
    rootCause: 'Foreign particle deposition during coating process. Most likely source: ambient air filtration system or operator handling.',
    recommendation: 'Immediate inspection of HEPA filters in Coating Room 2. Review operator gowning compliance. Consider implementing ionized air curtains at workstation entry points.',
    similarCases: 847,
  },
  label: {
    defectType: 'Label Misalignment - Horizontal Offset',
    confidence: 98.2,
    severity: 'minor',
    rootCause: 'Labeling machine sensor calibration drift. Detected 2.3mm horizontal offset exceeding ±1.5mm specification.',
    recommendation: 'Recalibrate vision system on Line B labeler. Schedule preventive maintenance for next shift changeover. No batch hold required.',
    similarCases: 2341,
  },
  seal: {
    defectType: 'Seal Integrity Failure - Incomplete Bond',
    confidence: 91.3,
    severity: 'critical',
    rootCause: 'Heat seal bar temperature variance detected. Operating at 178°C vs. specification of 185°C ± 2°C.',
    recommendation: 'STOP LINE IMMEDIATELY. Quarantine affected batch (Lot 2024-1203-A). Replace thermocouple on sealing station 3. Conduct 100% inspection of last 500 units.',
    similarCases: 156,
  },
};

const sampleDescriptions = [
  "Small dark spots visible on product surface near the cap area",
  "Label is shifted to the left side, barcode partially cut off",
  "Seal appears wrinkled and not fully adhered on the left edge",
];

export default function DefectClassifier() {
  const [description, setDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<ClassificationResult | null>(null);
  const [activeExample, setActiveExample] = useState<number | null>(null);

  const handleAnalyze = () => {
    if (!description.trim()) return;
    
    setIsAnalyzing(true);
    setResult(null);

    // Simulate AI analysis
    setTimeout(() => {
      const lowerDesc = description.toLowerCase();
      let classification: ClassificationResult;
      
      if (lowerDesc.includes('spot') || lowerDesc.includes('contamin') || lowerDesc.includes('particle') || lowerDesc.includes('dark')) {
        classification = mockClassifications.contamination;
      } else if (lowerDesc.includes('label') || lowerDesc.includes('alignment') || lowerDesc.includes('barcode') || lowerDesc.includes('shift')) {
        classification = mockClassifications.label;
      } else {
        classification = mockClassifications.seal;
      }
      
      setResult(classification);
      setIsAnalyzing(false);
    }, 2000);
  };

  const handleExampleClick = (index: number) => {
    setActiveExample(index);
    setDescription(sampleDescriptions[index]);
    setResult(null);
  };

  const severityColors = {
    critical: 'from-rose-500 to-pink-600',
    major: 'from-amber-500 to-orange-600',
    minor: 'from-blue-500 to-indigo-600',
  };

  const severityBgColors = {
    critical: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
    major: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    minor: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">AI Defect Classifier</h2>
        <p className="text-slate-400 mt-1">Describe a defect or upload an image for instant AI classification</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <div className="space-y-4">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
            <h3 className="text-lg font-semibold text-white mb-4">Describe the Defect</h3>
            
            {/* Quick Examples */}
            <div className="mb-4">
              <p className="text-sm text-slate-400 mb-2">Try an example:</p>
              <div className="flex flex-wrap gap-2">
                {sampleDescriptions.map((desc, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleExampleClick(idx)}
                    className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                      activeExample === idx
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700 border border-transparent'
                    }`}
                  >
                    Example {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setActiveExample(null);
              }}
              placeholder="Describe the defect you observed (e.g., 'dark spots on surface near cap', 'label shifted left', 'seal appears wrinkled')"
              className="w-full h-32 bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 resize-none"
            />

            <div className="flex items-center gap-4 mt-4">
              <button
                onClick={handleAnalyze}
                disabled={!description.trim() || isAnalyzing}
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold py-3 px-6 rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isAnalyzing ? (
                  <>
                    <ArrowPathIcon className="w-5 h-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <SparklesIcon className="w-5 h-5" />
                    Classify Defect
                  </>
                )}
              </button>
              
              <button className="flex items-center gap-2 bg-slate-700/50 text-slate-300 font-medium py-3 px-6 rounded-xl hover:bg-slate-700 transition-colors border border-slate-600/50">
                <PhotoIcon className="w-5 h-5" />
                Upload Image
              </button>
            </div>
          </div>

          {/* How It Works */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
            <h3 className="text-lg font-semibold text-white mb-4">How It Works</h3>
            <div className="space-y-4">
              {[
                { step: 1, title: 'Input', desc: 'Describe the defect or upload an image' },
                { step: 2, title: 'AI Analysis', desc: 'Neural network classifies defect type and severity' },
                { step: 3, title: 'Root Cause', desc: 'AI identifies probable cause from historical data' },
                { step: 4, title: 'Action', desc: 'Get specific recommendations for resolution' },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-emerald-400 font-semibold text-sm">{item.step}</span>
                  </div>
                  <div>
                    <p className="text-white font-medium">{item.title}</p>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="space-y-4">
          {isAnalyzing && (
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 flex flex-col items-center justify-center min-h-[400px]">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-slate-700 border-t-emerald-500 animate-spin"></div>
                <SparklesIcon className="w-6 h-6 text-emerald-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
              </div>
              <p className="text-white font-medium mt-4">Analyzing defect...</p>
              <p className="text-slate-400 text-sm mt-1">Comparing against 847,293 historical cases</p>
            </div>
          )}

          {result && !isAnalyzing && (
            <>
              {/* Classification Result */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Classification Result</h3>
                    <p className="text-slate-400 text-sm mt-1">AI-powered defect identification</p>
                  </div>
                  <span className={`px-3 py-1.5 rounded-full text-sm font-medium border ${severityBgColors[result.severity]}`}>
                    {result.severity.toUpperCase()}
                  </span>
                </div>

                <div className="bg-slate-900/50 rounded-xl p-4 mb-4">
                  <p className="text-emerald-400 font-semibold text-lg">{result.defectType}</p>
                </div>

                {/* Confidence Meter */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-400 text-sm">Confidence Score</span>
                    <span className="text-white font-semibold">{result.confidence}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full bg-gradient-to-r ${severityColors[result.severity]}`}
                      style={{ width: `${result.confidence}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-slate-400 text-sm">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-400" />
                  <span>Matched against {result.similarCases.toLocaleString()} similar cases</span>
                </div>
              </div>

              {/* Root Cause Analysis */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
                <div className="flex items-center gap-2 mb-3">
                  <ExclamationTriangleIcon className="w-5 h-5 text-amber-400" />
                  <h3 className="text-lg font-semibold text-white">Root Cause Analysis</h3>
                </div>
                <p className="text-slate-300 leading-relaxed">{result.rootCause}</p>
              </div>

              {/* Recommendation */}
              <div className={`bg-gradient-to-r ${result.severity === 'critical' ? 'from-rose-500/10 to-pink-500/10 border-rose-500/20' : 'from-emerald-500/10 to-teal-500/10 border-emerald-500/20'} rounded-2xl p-6 border`}>
                <div className="flex items-center gap-2 mb-3">
                  <SparklesIcon className={`w-5 h-5 ${result.severity === 'critical' ? 'text-rose-400' : 'text-emerald-400'}`} />
                  <h3 className="text-lg font-semibold text-white">AI Recommendation</h3>
                </div>
                <p className="text-slate-300 leading-relaxed">{result.recommendation}</p>
                
                {result.severity === 'critical' && (
                  <div className="mt-4 flex items-center gap-3">
                    <button className="flex-1 bg-rose-500 text-white font-semibold py-2.5 px-4 rounded-lg hover:bg-rose-600 transition-colors">
                      Stop Line
                    </button>
                    <button className="flex-1 bg-amber-500 text-white font-semibold py-2.5 px-4 rounded-lg hover:bg-amber-600 transition-colors">
                      Quarantine Batch
                    </button>
                    <button className="flex-1 bg-slate-600 text-white font-semibold py-2.5 px-4 rounded-lg hover:bg-slate-500 transition-colors">
                      Create CAPA
                    </button>
                  </div>
                )}
              </div>
            </>
          )}

          {!result && !isAnalyzing && (
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 flex flex-col items-center justify-center min-h-[400px] border-dashed">
              <SparklesIcon className="w-12 h-12 text-slate-600 mb-4" />
              <p className="text-slate-400 text-center">Enter a defect description or upload an image to see AI classification results</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
