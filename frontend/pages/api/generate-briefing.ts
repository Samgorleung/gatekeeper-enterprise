import { NextApiRequest, NextApiResponse } from 'next';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

let aiInstance: GoogleGenAI | null = null;

function getApiKey(): string | undefined {
  return (
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_GENAI_API_KEY ||
    process.env.API_KEY
  );
}

function getAIClient(): GoogleGenAI | null {
  const apiKey = getApiKey();
  if (!apiKey) return null;
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiInstance;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    res.status(405).json({ error: `Method ${req.method} Not Allowed` });
    return;
  }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        res.status(400).json({ error: 'Invalid JSON body provided' });
        return;
      }
    }

    const {
      projectName,
      projectCode,
      gate,
      assuranceScore,
      deliveryConfidence = 'AMBER_GREEN',
      sro,
      greenBookCases = [],
      riskMetrics = [],
      flaggedCount = 0
    } = body || {};

    const confidenceLabel = {
      GREEN: 'GREEN (Successful delivery appears highly likely)',
      AMBER_GREEN: 'AMBER / GREEN (Successful delivery appears probable with constant management attention)',
      AMBER: 'AMBER (Successful delivery appears feasible; significant risks require prompt attention)',
      AMBER_RED: 'AMBER / RED (Successful delivery is in doubt with major risks flagged)',
      RED: 'RED (Successful delivery appears unachievable without urgent corrective intervention)'
    }[deliveryConfidence as string] || 'AMBER / GREEN';

    const caseBreakdown = greenBookCases
      .map((c: any) => `${c.caseName || c.shortName}: ${c.score}% (${c.status || 'Under Review'})`)
      .join(', ');

    const highRisks = riskMetrics
      .filter((r: any) => r.severity === 'CRITICAL' || r.severity === 'HIGH')
      .map((r: any) => `${r.category} (${r.severity})`)
      .join(', ');

    const targetModel = process.env.GEMINI_MODEL || 'gemini-4-hydrogen';
    const ai = getAIClient();

    if (ai) {
      const prompt = `Project: ${projectName || 'Major Infrastructure Project'} (${projectCode || 'GMPP'})
Gate Stage: ${gate || 'Gate 2: Delivery Strategy'}
SRO: ${sro || 'Project SRO'}
Current Assurance Score: ${assuranceScore ?? 78}%
Determined Gateway Delivery Confidence: ${confidenceLabel}
Green Book 5-Case Scores: ${caseBreakdown || 'Strategic: 86%, Economic: 82%, Commercial: 75%, Financial: 79%, Management: 84%'}
Flagged Issues Count: ${flaggedCount}
High-Severity Risks: ${highRisks || 'Planning Consent, Environmental Net Gain'}

Task:
Write a formal, authoritative GateKeeper Enterprise Stage-Gate Assurance Review Determination and Executive Briefing narrative (150-220 words).
Requirements:
1. Use third-person, authoritative enterprise assurance and governance terminology (Stage-Gate, Security Baseline, GDPR/Privacy, Delivery Confidence Assessment).
2. Synthesize strengths across key assurance pillars, identify key conditions for gateway endorsement, and stipulate 2-3 specific remediation actions before subsequent gate approval.
3. Conclude with a clear recommendation on whether the project should be approved to proceed into delivery.
4. Output plain text without markdown formatting or bullet points so it fits seamlessly into the official PDF signature block.`;

      const response = await ai.models.generateContent({
        model: targetModel,
        contents: prompt,
        config: {
          systemInstruction:
            'You are a Senior Assurance Review Lead for GateKeeper Enterprise Assurance & Governance Committee. Generate executive assurance determinations conforming strictly to enterprise stage-gate standards.',
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW
          }
        }
      });

      const text = response.text?.trim();
      if (text) {
        res.status(200).json({
          briefing: text,
          model: targetModel,
          status: 'success'
        });
        return;
      }
    }

    // High-precision synthesized fallback if API key is not active
    const fallbackBriefing = `Assurance Review Team confirms that ${projectName || 'the project'} (${projectCode || 'ENT-01'}) demonstrates satisfactory alignment with GateKeeper Enterprise stage-gate criteria for ${gate || 'Gate 2'}, achieving a verified assurance score of ${assuranceScore ?? 78}%. Delivery confidence is determined as ${confidenceLabel}. The review team commends progress across security, privacy, and architecture cases. Full gateway endorsement is granted subject to active mitigation of identified risks in ${highRisks || 'data retention, privacy controls, and architecture contingency'}, and resolution of the ${flaggedCount} flagged compliance items prior to formal operational signoff. Lead Risk Owner ${sro || ''} is instructed to report remediation progress to the GateKeeper Assurance Board ahead of the next stage checkpoint.`;

    res.status(200).json({
      briefing: fallbackBriefing,
      model: 'deterministic_fallback',
      status: 'success'
    });
  } catch (error: any) {
    console.error('Failed to generate briefing:', error);
    res.status(500).json({
      error: error?.message || 'Internal error generating SRO briefing'
    });
  }
}
