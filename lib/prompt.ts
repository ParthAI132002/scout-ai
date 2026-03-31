export function buildPrompt(input: {
  companyName: string;
  website?: string;
  websiteText?: string;
  researchGoal: string;
}) {
  return `
You are an AI research analyst.

Your task is to create a concise competitive brief for a company based on:
- Company name
- Optional website
- Optional extracted website text
- User research goal

Return ONLY valid JSON with this exact schema:
{
  "company_summary": "string",
  "competitors": [
    {
      "name": "string",
      "strength": "string",
      "weakness": "string",
      "difference": "string"
    }
  ],
  "opportunities": ["string"],
  "risks": ["string"],
  "executive_takeaway": "string"
}

Rules:
- Be concrete, concise, and practical.
- Include 3 to 5 competitors.
- Do not use markdown.
- Do not include commentary outside the JSON.
- If website text is limited, make reasonable inferences but keep them plausible.
- Focus on usefulness for a startup or investor-style research brief.

Inputs:
Company name: ${input.companyName}
Website: ${input.website || "N/A"}
Research goal: ${input.researchGoal}
Website text:
${input.websiteText || "N/A"}
`;
}