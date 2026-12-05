/** Shared by the live prompts, local generator, and audience selector. */
export const AUDIENCE_PROFILES = {
  'Children': {
    summary: 'Very simple words, short sentences, and small actions with help from an adult.',
    guidance: 'Write for children roughly ages 6–10. Use familiar everyday words and mostly 5–10-word sentences. One idea per sentence. Explain through home, pets, parks, and play. Explain any unavoidable topic word immediately with a simple example. Avoid jargon, acronyms, percentages, abstract concepts, frightening claims, and guilt. Use a kind, hopeful voice. Suggest safe small actions; ask a trusted adult for help with outdoor work or tools. Do not tell children to create social accounts, tag strangers, organize cleanups alone, handle rubbish, or make purchases.',
    context: 'At home or in the park, you can help.',
    action: 'Ask a grown-up to help you try one small step.',
    review: 'Tell a grown-up what you learned today.',
    cta: 'Pick one small step. Try it with a grown-up!',
  },
  'School Students': {
    summary: 'Clear explanations, classroom examples, and supervised school activities.',
    guidance: 'Write for school students roughly ages 11–16. Use clear, short sentences and define new scientific words on first use. Explain cause and effect with classroom, home, and school examples. Add a simple observation, discussion question, or supervised class activity. Suggest realistic actions with classmates and teachers. Avoid university-level jargon and unsupervised hazardous tasks.',
    context: 'Your classroom is a good place to turn an idea into a habit.',
    action: 'With your teacher, choose one action for your class.',
    review: 'Keep a simple weekly record and discuss what changed.',
    cta: 'Choose one class action and ask your teacher to help.',
  },
  'College Students': {
    summary: 'Deeper explanations, campus examples, and practical student projects.',
    guidance: 'Write for college students. Explain the environmental mechanism and relevant trade-offs clearly. Define specialist terms; do not assume a science major. Use campus life, student clubs, research, shared housing, and affordable student-led projects. Suggest measurable actions, critical thinking, and reliable evidence without inventing statistics or citations.',
    context: 'On campus, student projects can connect environmental learning with practical change.',
    action: 'Choose a small campus project with your student club and agree on a baseline.',
    review: 'Compare observations before and after the project, and explain the limits of your findings.',
    cta: 'Build a small campus project and share what the evidence shows.',
  },
  'General Public': {
    summary: 'Everyday language and affordable actions for homes and communities.',
    guidance: 'Write for adults with varied education and no assumed technical background. Use plain, respectful language; explain necessary terms. Focus on everyday household and neighbourhood choices, affordable alternatives, and achievable community actions. Avoid academic or corporate jargon and do not assume everyone has the same resources.',
    context: 'At home and in your neighbourhood, choose changes that fit your daily routine.',
    action: 'Choose one affordable change your household can maintain.',
    review: 'Check after a week whether the change is useful and easy to continue.',
    cta: 'Start with one practical change that works for your home.',
  },
  'Farmers': {
    summary: 'Practical farm examples focused on soil, water, crops, costs, and local conditions.',
    guidance: 'Use clear, practical, respectful language for farmers; do not equate occupation with literacy or intelligence. Connect the topic to soil, irrigation, crops, livestock, weather, resource use, and costs where relevant. Explain agricultural terms when needed. Give feasible steps suited to local conditions and budgets, with small trials and observation. Avoid unsupported yield or income promises, blanket pesticide advice, or assuming a particular crop or location. Recommend local agricultural extension advice for site-specific decisions.',
    context: 'On the farm, consider soil, water, crop needs, and the cost of each change.',
    action: 'Discuss a suitable small trial with a local agricultural adviser before changing farm practice.',
    review: 'Record the work, cost, and field conditions; compare the trial with your usual practice.',
    cta: 'Choose a small, locally suitable step and check the results.',
  },
  'Working Professionals': {
    summary: 'Concise workplace examples, practical trade-offs, and measurable team actions.',
    guidance: 'Use concise, professional language for busy working adults. Prioritize a brief takeaway, relevant workplace examples, realistic implementation steps, and measurable outcomes. Connect to commuting, office operations, purchasing, resource use, and team decisions as relevant. Explain business or sustainability acronyms on first use. Include time, cost, ownership, and trade-offs; do not assume the reader is a manager or sustainability specialist. Avoid buzzwords and unsubstantiated financial claims.',
    context: 'At work, connect environmental choices with team routines, resource use, and practical constraints.',
    action: 'Propose a small team pilot with an owner, a time limit, and a clear measure of progress.',
    review: 'Review resource use, cost, and staff feedback before deciding whether to expand the pilot.',
    cta: 'Agree on one achievable workplace action and review its results.',
  },
};
export const AUDIENCES = Object.keys(AUDIENCE_PROFILES);
export function normalizeAudience(audience) {
  return AUDIENCES.includes(audience) ? audience : 'General Public';
}
export function getAudienceProfile(audience) {
  return AUDIENCE_PROFILES[normalizeAudience(audience)];
}
export function buildAudienceGuidance(audience) {
  return `AUDIENCE REQUIREMENTS — ${normalizeAudience(audience)}:\n${getAudienceProfile(audience).guidance}\nApply these requirements to EVERY field: title, summary, body, facts, examples, actions, hashtags, and calls to action. They take priority over requests for technical terminology, rich prose, professional platform conventions, or a comprehensive narrative. Keep the selected tone, format, topic, and language, but never raise the reading difficulty above this audience's level. For every supported language, use vocabulary and sentence complexity appropriate to this audience. Do not invent numerical claims, sources, or guaranteed outcomes. Before returning JSON, check each field for audience suitability and simplify any mismatches.`;
}
