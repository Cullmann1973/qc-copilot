'use client';

import { useState, useRef, useEffect } from 'react';
import {
  PaperAirplaneIcon,
  ShieldCheckIcon,
  DocumentTextIcon,
  SparklesIcon,
  BookOpenIcon,
} from '@heroicons/react/24/outline';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: string[];
  timestamp: Date;
}

const complianceResponses: Record<string, { content: string; sources: string[] }> = {
  deviation: {
    content: `A deviation is any departure from an approved procedure, specification, or established standard. Under FDA regulations and cGMP requirements, deviations must be documented and investigated.

**Key Steps for Deviation Handling:**

1. **Immediate Documentation**: Record the deviation as soon as discovered, including date, time, personnel involved, and affected batches/lots.

2. **Risk Assessment**: Evaluate potential impact on product quality and patient safety using a risk-based approach.

3. **Investigation**: Conduct a thorough root cause analysis. Common tools include:
   - 5 Whys Analysis
   - Fishbone (Ishikawa) Diagram
   - Failure Mode Effects Analysis (FMEA)

4. **CAPA**: If systemic issues are identified, initiate Corrective and Preventive Action.

5. **Documentation**: Complete deviation report within 30 days (industry best practice).

6. **Quality Review**: QA must review and approve before batch release decision.

**Regulatory References**: 21 CFR 211.192 requires documentation of unexplained discrepancies. EU GMP Chapter 1.4 (viii) requires deviation reporting and investigation.`,
    sources: ['21 CFR 211.192', 'EU GMP Annex 15', 'ICH Q10', 'FDA Guidance for Industry: Quality Systems Approach'],
  },
  validation: {
    content: `Process validation is establishing documented evidence that a process consistently produces a product meeting its predetermined specifications and quality attributes.

**FDA's Process Validation Lifecycle (3 Stages):**

**Stage 1 - Process Design**
- Define the commercial process based on development and scale-up activities
- Identify Critical Quality Attributes (CQAs) and Critical Process Parameters (CPPs)
- Establish control strategy

**Stage 2 - Process Qualification**
- Facility and equipment qualification (IQ/OQ/PQ)
- Performance Qualification (PQ) - typically 3 consecutive batches at commercial scale
- Demonstrate process operates within established parameters

**Stage 3 - Continued Process Verification**
- Ongoing assurance during routine production
- Statistical process control and trending
- Annual Product Quality Reviews (APQR)

**Key Documentation:**
- Validation Master Plan (VMP)
- Validation Protocols and Reports
- Change Control for any modifications

The 2011 FDA Guidance moved away from the "three batch" mentality toward a lifecycle approach emphasizing ongoing verification.`,
    sources: ['FDA Process Validation Guidance (2011)', '21 CFR 211.100', 'EU GMP Annex 15', 'ICH Q8/Q9/Q10'],
  },
  audit: {
    content: `Preparing for an FDA inspection requires systematic organization and team readiness.

**Pre-Inspection Checklist:**

**Documentation Review**
- Ensure all SOPs are current and approved
- Verify training records are complete and up-to-date
- Review recent CAPAs - ensure timely closure
- Check deviation trends and investigation quality
- Confirm batch records are complete and legible

**Facility Preparation**
- Walk the plant with "inspector's eyes"
- Verify equipment calibration status
- Check cleaning validation and logs
- Ensure environmental monitoring is current

**Team Readiness**
- Designate inspection coordinator and back-room team
- Train on FYIK (Front Your Information Keeper) vs BYOB (Bring Your Own Binder)
- Practice common Q&A scenarios
- Establish communication protocols

**Critical Areas Inspectors Focus On:**
1. Data Integrity (ALCOA+ principles)
2. Process Validation
3. Change Control
4. Complaint Handling
5. OOS/OOT Investigations

**Do's and Don'ts:**
- DO: Answer only what's asked, be truthful, take notes
- DON'T: Volunteer information, guess, or say "we always do it this way"

FDA's current focus areas include data integrity, supply chain controls, and process validation lifecycle.`,
    sources: ['FDA Compliance Program 7356.002', '21 CFR Part 211', 'FDA Data Integrity Guidance (2018)', 'ICH Q7'],
  },
  capa: {
    content: `CAPA (Corrective and Preventive Action) is a systematic approach to investigating, correcting, and preventing quality problems.

**CAPA Process Flow:**

**1. Identification**
- Source: Deviations, complaints, audits, OOS results, trends
- Document the problem clearly and completely
- Assess impact and urgency

**2. Evaluation**
- Determine if CAPA is warranted (vs. immediate correction only)
- Risk assessment using severity, occurrence, detection
- Assign priority and timeline

**3. Investigation**
- Root Cause Analysis (RCA) - get to true root cause
- Use structured tools: 5 Whys, Fishbone, Fault Tree
- Document evidence and reasoning

**4. Action Plan**
- **Corrective**: Fix the immediate problem
- **Preventive**: Prevent recurrence and similar issues
- Define specific, measurable actions with owners and deadlines

**5. Implementation**
- Execute actions per plan
- Document completion evidence
- Update procedures, training as needed

**6. Effectiveness Check**
- Verify actions achieved intended results
- Typically 3-6 months post-implementation
- Use objective measures (data, audits, etc.)

**7. Closure**
- QA review and approval
- Update risk assessments if applicable
- Trend CAPA data for management review

**Common Pitfall**: Stopping at "human error" - always dig deeper to find systemic causes.`,
    sources: ['21 CFR 820.100', 'FDA CAPA Guidance', 'ISO 13485:2016 Section 8.5', 'ICH Q10 Section 3.2'],
  },
};

const suggestedQuestions = [
  "How do I handle a deviation?",
  "What are the FDA process validation requirements?",
  "How should I prepare for an FDA audit?",
  "Explain the CAPA process",
];

export default function ComplianceChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your Compliance AI assistant. I can help you navigate FDA regulations, cGMP requirements, and quality management best practices. What would you like to know?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const lowerInput = input.toLowerCase();
      let response: { content: string; sources: string[] };

      if (lowerInput.includes('deviation')) {
        response = complianceResponses.deviation;
      } else if (lowerInput.includes('validation') || lowerInput.includes('validate')) {
        response = complianceResponses.validation;
      } else if (lowerInput.includes('audit') || lowerInput.includes('inspection') || lowerInput.includes('fda')) {
        response = complianceResponses.audit;
      } else if (lowerInput.includes('capa') || lowerInput.includes('corrective')) {
        response = complianceResponses.capa;
      } else {
        response = {
          content: "I can help you with questions about FDA regulations, cGMP requirements, deviations, CAPAs, process validation, and audit preparation. Could you please be more specific about what you'd like to know?",
          sources: [],
        };
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.content,
        sources: response.sources,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestionClick = (question: string) => {
    setInput(question);
  };

  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">Compliance AI Assistant</h2>
        <p className="text-slate-400 mt-1">Your expert guide to FDA regulations and cGMP requirements</p>
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* Chat Panel */}
        <div className="flex-1 flex flex-col bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] ${
                    message.role === 'user'
                      ? 'bg-emerald-500/20 border-emerald-500/30'
                      : 'bg-slate-700/50 border-slate-600/30'
                  } rounded-2xl p-4 border`}
                >
                  {message.role === 'assistant' && (
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                        <ShieldCheckIcon className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-emerald-400 text-sm font-medium">Compliance AI</span>
                    </div>
                  )}
                  <div className="text-slate-200 whitespace-pre-wrap text-sm leading-relaxed prose prose-invert prose-sm max-w-none">
                    {message.content.split('\n').map((line, i) => {
                      if (line.startsWith('**') && line.endsWith('**')) {
                        return <p key={i} className="font-semibold text-white mt-3 mb-1">{line.replace(/\*\*/g, '')}</p>;
                      }
                      if (line.startsWith('- ')) {
                        return <p key={i} className="ml-4 text-slate-300">{line}</p>;
                      }
                      if (line.match(/^\d+\./)) {
                        return <p key={i} className="ml-2 text-slate-300">{line}</p>;
                      }
                      return <p key={i}>{line}</p>;
                    })}
                  </div>
                  {message.sources && message.sources.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-slate-600/50">
                      <p className="text-xs text-slate-400 mb-2 flex items-center gap-1">
                        <BookOpenIcon className="w-3 h-3" />
                        Sources:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {message.sources.map((source, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-slate-800/50 rounded text-xs text-slate-400 border border-slate-600/30"
                          >
                            {source}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-700/50 rounded-2xl p-4 border border-slate-600/30">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                      <ShieldCheckIcon className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-slate-700/50">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about FDA regulations, cGMP, deviations, CAPAs..."
                className="flex-1 bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold py-3 px-6 rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <PaperAirplaneIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-80 space-y-4 hidden lg:block">
          {/* Suggested Questions */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 border border-slate-700/50">
            <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
              <SparklesIcon className="w-5 h-5 text-emerald-400" />
              Suggested Questions
            </h3>
            <div className="space-y-2">
              {suggestedQuestions.map((question, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestionClick(question)}
                  className="w-full text-left text-sm text-slate-300 hover:text-white bg-slate-700/30 hover:bg-slate-700/50 rounded-lg px-3 py-2 transition-colors"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* Knowledge Base */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 border border-slate-700/50">
            <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
              <DocumentTextIcon className="w-5 h-5 text-emerald-400" />
              Knowledge Base
            </h3>
            <div className="space-y-2 text-sm">
              {[
                { name: 'FDA 21 CFR Part 211', count: 234 },
                { name: 'EU GMP Annexes', count: 156 },
                { name: 'ICH Guidelines', count: 89 },
                { name: 'Internal SOPs', count: 412 },
                { name: 'Audit Findings', count: 67 },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-slate-400">
                  <span>{item.name}</span>
                  <span className="text-xs bg-slate-700/50 px-2 py-0.5 rounded">{item.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Disclaimer */}
          <div className="bg-amber-500/10 rounded-2xl p-4 border border-amber-500/20">
            <p className="text-amber-400 text-xs leading-relaxed">
              <strong>Note:</strong> This AI assistant provides general guidance based on regulatory documents. Always consult your QA team and official regulatory sources for specific compliance decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
