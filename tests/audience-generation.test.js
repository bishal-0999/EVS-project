import { SOCIAL_AUDIENCES, normalizeSocialAudience, buildSocialAudienceGuidance } from '../shared/socialAudiences.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { AUDIENCES, buildAudienceGuidance } from '../shared/audienceProfiles.js';
import { buildLocalContent, generateMockSocialPlatforms } from '../src/utils/mockAiEngine.js';
import { TOPIC_SAMPLES, LOCALIZED_SAMPLES } from '../src/data/audienceSamples.js';
import { generateWithGemini } from '../server/services/geminiService.js';
import { generateSocialWithGemini } from '../server/services/socialGeminiService.js';

const formats = ['Awareness Article', 'Educational Material', 'Poster Text', 'Social Media Post', 'Environmental Tips'];
const languages = ['English', ...Object.keys(LOCALIZED_SAMPLES)];

test('all six audiences receive distinct wording and actions in every language and format', () => {
  for (const language of languages) for (const contentType of formats) {
    const samples = AUDIENCES.map(targetAudience => buildLocalContent({ targetAudience, language, contentType }));
    assert.equal(new Set(samples.map(s => s.mainContent)).size, 6, `${language}: ${contentType}`);
    assert.equal(new Set(samples.map(s => s.actionPoints.join(' '))).size, 6);
    for (const [i, s] of samples.entries()) {
      assert.equal(s.metadata.targetAudience, AUDIENCES[i]);
      assert.equal(s.metadata.language, language);
      for (const field of ['title', 'shortDescription', 'mainContent', 'callToAction']) assert.ok(s[field]?.trim());
      assert.ok(s.keyFacts.length && s.actionPoints.length);
    }
  }
});

test('child output stays simple across all topics, tones, and formats', () => {
  for (const topic of Object.keys(TOPIC_SAMPLES)) for (const contentType of formats) for (const tone of ['Simple', 'Educational', 'Motivational', 'Informative']) {
    const result = buildLocalContent({ topic, targetAudience: 'Children', contentType, tone });
    const text = [result.title, result.shortDescription, result.mainContent, ...result.keyFacts, ...result.actionPoints, result.callToAction].join(' ');
    assert.doesNotMatch(text, /ecosystem resilience|biosphere|circular econom|ESG|grassroots|resource extraction|\d+%/i);
    const sentences = text.split(/[.!?]+/).filter(s => s.trim());
    assert.ok(sentences.reduce((n,s) => n + s.trim().split(/\s+/).length, 0) / sentences.length <= 12);
    assert.match(result.actionPoints.join(' '), /grown-up/);
  }
});

test('topic and adult context remain aligned, including localized topic labels', () => {
  const professional = buildLocalContent({ topic:'Plastic Pollution', targetAudience:'Working Professionals' });
  assert.match(professional.mainContent, /reusable meeting supplies/);
  const farmer = buildLocalContent({ topic:'Water Conservation', targetAudience:'Farmers' });
  assert.match(farmer.actionPoints[0], /irrigation/);
  assert.doesNotMatch(farmer.mainContent, /campus|office|brushing/);
  assert.match(buildLocalContent({topic:'Plastic Pollution', language:'Hindi', targetAudience:'Children'}).title, /प्लास्टिक/);
  assert.match(buildLocalContent({topic:'Climate Change', language:'Hindi', targetAudience:'Children'}).title, /गर्म/);
  assert.match(buildLocalContent({topic:'Custom Topic',customTopic:'School gardens',targetAudience:'Children'}).title,/School gardens/);
  assert.equal(buildLocalContent({targetAudience:'unexpected'}).metadata.targetAudience, 'General Public');
});

test('social has four audiences with distinct captions, hooks, actions, and tags in every language', async () => {
  assert.deepEqual(SOCIAL_AUDIENCES, ['College Students', 'General Public', 'Farmers', 'Working Professionals']);
  assert.equal(AUDIENCES.length, 6, 'Content Studio retains all six audiences');
  for (const language of languages) {
    const results = await Promise.all(SOCIAL_AUDIENCES.map(audience => generateMockSocialPlatforms({audience, language})));
    for (const platform of ['instagram', 'linkedin', 'x', 'whatsapp']) {
      for (const field of ['caption', 'shortMessage', 'callToAction', 'hashtags']) {
        assert.equal(new Set(results.map(result => JSON.stringify(result[platform][field]))).size, 4, `${language}/${platform}/${field}`);
      }
    }
    for (const result of results) assert.ok(Array.from(result.x.caption).length <= 260);
  }
  const farmer = await generateMockSocialPlatforms({audience:'Farmers',topic:'Water Conservation'});
  assert.match(farmer.instagram.caption,/irrigation/);
  assert.doesNotMatch(farmer.linkedin.caption,/campus|office/);
  const work = await generateMockSocialPlatforms({audience:'Working Professionals',topic:'Plastic Pollution'});
  assert.match(work.instagram.caption,/meeting supplies/);
  const longTopic = await generateMockSocialPlatforms({audience:'Farmers', topic:'Long custom topic '.repeat(50)});
  assert.ok(Array.from(longTopic.x.caption).length <= 260);
  assert.match(longTopic.x.caption,/locally suitable/);
});

test('old child and school social selections safely resolve to college students', async () => {
  for (const audience of ['Children', 'School Students', 'unknown', undefined]) {
    assert.equal(normalizeSocialAudience(audience), 'College Students');
    assert.deepEqual(await generateMockSocialPlatforms({audience}), await generateMockSocialPlatforms({audience:'College Students'}));
  }
});

test('live content and social requests carry audience rules for all six audiences', async () => {
  const originalFetch = globalThis.fetch;
  const originalKey = process.env.GEMINI_API_KEY;
  process.env.GEMINI_API_KEY = 'test-key-not-real';
  let prompt;
  globalThis.fetch = async (_url, init) => {
    prompt = JSON.parse(init.body).contents[0].parts[0].text;
    return {json: async () => ({candidates:[{content:{parts:[{text:JSON.stringify({title:'Sample',content:'Sample'})}]}}]})};
  };
  try {
    for (const audience of AUDIENCES) for (const service of [generateWithGemini,generateSocialWithGemini]) {
      await service({topic:'Plastic Pollution',audience,language:'Hindi',tone:'Educational'});
      assert.ok(prompt.includes(service === generateSocialWithGemini ? buildSocialAudienceGuidance(audience) : buildAudienceGuidance(audience)));
      if(service === generateSocialWithGemini) {
        assert.ok(prompt.includes(`Target Audience: ${normalizeSocialAudience(audience)}`));
        assert.match(prompt,/opening hook, caption, shortMessage, callToAction, and hashtags/);
      }
      assert.match(prompt,/EVERY field/);
      assert.match(prompt,/take priority/);
      assert.match(prompt,/Hindi/);
      if(audience==='Children' && service === generateWithGemini) assert.match(prompt,/5–10-word sentences/);
      if(audience==='Working Professionals') assert.match(prompt,/time, cost, ownership/);
    }
  } finally {
    globalThis.fetch = originalFetch;
    if(originalKey===undefined) delete process.env.GEMINI_API_KEY; else process.env.GEMINI_API_KEY = originalKey;
  }
});
