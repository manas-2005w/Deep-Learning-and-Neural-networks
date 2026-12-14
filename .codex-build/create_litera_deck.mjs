import fs from 'node:fs/promises';
import path from 'node:path';
import { Presentation, PresentationFile } from '@oai/artifact-tool';
import { makeNativeBulletParagraphs, finalizePresentation } from '/Users/manasmore/.codex/plugins/cache/openai-primary-runtime/presentations/26.1123.11515/skills/presentations/container_tools/artifact_tool_utils.mjs';

const W = 1280;
const H = 720;
const FONT = 'Arial';
const C = {
  navy: '#102A43',
  ink: '#17324D',
  slate: '#627D98',
  muted: '#829AB1',
  bg: '#F6F8FB',
  white: '#FFFFFF',
  teal: '#0B7285',
  tealSoft: '#D9F0F2',
  coral: '#F26B5E',
  coralSoft: '#FCE4E0',
  gold: '#D99A2B',
  goldSoft: '#FFF2D9',
  line: '#D9E2EC',
};

async function writeBlob(filePath, blob) {
  await fs.writeFile(filePath, new Uint8Array(await blob.arrayBuffer()));
}

function textbox(slide, text, x, y, w, h, style = {}) {
  const shape = slide.shapes.add({
    geometry: 'textbox',
    position: { left: x, top: y, width: w, height: h },
    fill: 'none',
    line: { style: 'solid', fill: 'none', width: 0 },
  });
  shape.text = text;
  shape.text.style = {
    typeface: FONT,
    fontSize: style.fontSize || '18pt',
    color: style.color || C.ink,
    bold: style.bold || false,
    italic: style.italic || false,
    align: style.align || 'left',
    valign: style.valign || 'top',
    autoFit: 'shrinkText',
  };
  return shape;
}

function box(slide, x, y, w, h, fill, line = C.line, radius = 'rounded-xl') {
  return slide.shapes.add({
    geometry: 'roundRect',
    position: { left: x, top: y, width: w, height: h },
    fill,
    line: { style: 'solid', fill: line, width: 1 },
    borderRadius: radius,
  });
}

function bullets(slide, items, x, y, w, h, style = {}) {
  const shape = textbox(slide, '', x, y, w, h, style);
  shape.text = makeNativeBulletParagraphs(items, {
    marginLeftPoints: 18,
    hangingPoints: 9,
    spaceAfterPoints: style.spaceAfter || 8,
  });
  shape.text.style = {
    typeface: FONT,
    fontSize: style.fontSize || '17pt',
    color: style.color || C.ink,
    autoFit: 'shrinkText',
  };
  return shape;
}

function header(slide, kicker, title, subtitle = '') {
  textbox(slide, kicker.toUpperCase(), 72, 42, 420, 26, { fontSize: '11pt', bold: true, color: C.teal });
  textbox(slide, title, 72, 76, 1080, 58, { fontSize: '29pt', bold: true, color: C.navy });
  if (subtitle) textbox(slide, subtitle, 74, 139, 1080, 38, { fontSize: '15pt', color: C.slate });
  slide.shapes.add({ geometry: 'line', position: { left: 72, top: 188, width: 1136, height: 0 }, fill: 'none', line: { style: 'solid', fill: C.line, width: 1 } });
}

function footer(slide, n) {
  textbox(slide, 'LITERA  /  AI RESEARCH DISCOVERY', 72, 682, 420, 18, { fontSize: '9pt', bold: true, color: C.muted });
  textbox(slide, String(n).padStart(2, '0'), 1160, 678, 48, 22, { fontSize: '10pt', bold: true, color: C.muted, align: 'right' });
}

function note(slide, text) {
  slide.speakerNotes.text = text;
}

function addCard(slide, x, y, w, h, title, body, accent = C.teal, fill = C.white) {
  box(slide, x, y, w, h, fill, C.line);
  slide.shapes.add({ geometry: 'rect', position: { left: x, top: y, width: 7, height: h }, fill: accent, line: { style: 'solid', fill: accent, width: 0 } });
  textbox(slide, title, x + 24, y + 20, w - 42, 30, { fontSize: '17pt', bold: true, color: C.navy });
  textbox(slide, body, x + 24, y + 61, w - 42, h - 78, { fontSize: '13pt', color: C.slate });
}

function addStep(slide, x, y, w, h, number, title, body, fill = C.white, accent = C.teal) {
  box(slide, x, y, w, h, fill, C.line);
  slide.shapes.add({ geometry: 'ellipse', position: { left: x + 18, top: y + 18, width: 38, height: 38 }, fill: accent, line: { style: 'solid', fill: accent, width: 0 } });
  textbox(slide, String(number), x + 18, y + 20, 38, 30, { fontSize: '14pt', bold: true, color: C.white, align: 'center' });
  textbox(slide, title, x + 72, y + 18, w - 90, 30, { fontSize: '15pt', bold: true, color: C.navy });
  textbox(slide, body, x + 22, y + 72, w - 44, h - 90, { fontSize: '12pt', color: C.slate });
}

async function main() {
  const workspaceDir = '/Users/manasmore/Desktop/FINAL PROJECT/Deep learning and neural networks';
  const buildDir = path.join(workspaceDir, '.codex-build');
  const outputDir = path.join(workspaceDir, '.codex-output');
  const candidate = path.join(buildDir, 'litera-viva-candidate.pptx');
  const finalPath = path.join(outputDir, 'Litera_Research_Discovery_Viva_Presentation_v2.pptx');
  await fs.mkdir(buildDir, { recursive: true });
  await fs.mkdir(outputDir, { recursive: true });

  const presentation = Presentation.create({ slideSize: { width: W, height: H } });

  // 1. Cover
  {
    const s = presentation.slides.add();
    s.background.fill = C.navy;
    s.shapes.add({ geometry: 'ellipse', position: { left: 790, top: -160, width: 620, height: 620 }, fill: C.teal, line: { style: 'solid', fill: C.teal, width: 0 } });
    s.shapes.add({ geometry: 'ellipse', position: { left: 930, top: 220, width: 430, height: 430 }, fill: C.coral, line: { style: 'solid', fill: C.coral, width: 0 } });
    textbox(s, 'CASE STUDY 24', 78, 86, 300, 28, { fontSize: '13pt', bold: true, color: '#8ED7DD' });
    textbox(s, 'Litera', 78, 156, 660, 90, { fontSize: '54pt', bold: true, color: C.white });
    textbox(s, 'AI Research Paper Discovery Tool', 82, 254, 620, 62, { fontSize: '27pt', color: '#D9E2EC' });
    textbox(s, 'Semantic search, grounded summaries, paper comparison, recommendations, and PDF question answering.', 84, 352, 590, 104, { fontSize: '18pt', color: '#B7C9D6' });
    textbox(s, 'Viva presentation  |  Deep Learning and Neural Networks', 84, 606, 640, 28, { fontSize: '12pt', bold: true, color: '#8ED7DD' });
    note(s, 'Project source: reports/project_report.md and README.md. This deck explains the implementation and case-study alignment.');
  }

  // 2. Problem
  {
    const s = presentation.slides.add(); s.background.fill = C.bg; header(s, '01 / Problem', 'Research discovery is a relevance problem', 'Researchers need more than exact keyword matching.');
    addCard(s, 72, 236, 340, 220, 'The challenge', 'Academic literature is large, terminology varies, and reading every abstract manually is slow.', C.coral, C.coralSoft);
    addCard(s, 470, 236, 340, 220, 'The user need', 'Find papers by meaning, understand their contribution, compare them, and ask focused questions.', C.teal, C.tealSoft);
    addCard(s, 868, 236, 340, 220, 'The solution', 'Litera combines academic retrieval, neural ranking, LLM assistance, and evidence-grounded PDF chat.', C.gold, C.goldSoft);
    textbox(s, 'Domain: academic research discovery', 72, 522, 560, 34, { fontSize: '18pt', bold: true, color: C.navy });
    textbox(s, 'Primary users: students, researchers, and anyone conducting a literature review.', 72, 559, 890, 28, { fontSize: '15pt', color: C.slate }); footer(s, 2);
    note(s, 'Source: reports/project_report.md. Explain that the problem is not simply search; it is finding relevant evidence and reducing the time required to understand it.');
  }

  // 3. Case-study mapping
  {
    const s = presentation.slides.add(); s.background.fill = C.bg; header(s, '02 / Case-study fit', 'How Litera satisfies the required methodology', 'Each project component maps directly to the case-study checklist.');
    addStep(s, 72, 224, 250, 150, 1, 'Understand', 'Academic discovery problem and target users.', C.white, C.teal);
    addStep(s, 350, 224, 250, 150, 2, 'Design', 'React, FastAPI, OpenAlex, embeddings, LLM, SQLite.', C.white, C.coral);
    addStep(s, 628, 224, 250, 150, 3, 'Implement', 'Search, summary, recommendation, comparison, RAG.', C.white, C.gold);
    addStep(s, 906, 224, 302, 150, 4, 'Evaluate', 'Precision@K, Recall@K, MRR, nDCG, and five demos.', C.white, C.teal);
    box(s, 72, 416, 1136, 156, C.navy, C.navy);
    textbox(s, 'Responsible AI practices', 102, 442, 330, 32, { fontSize: '18pt', bold: true, color: C.white });
    textbox(s, 'Evidence boundaries  •  source references  •  transparent fallbacks  •  no paywall bypass  •  server-side API keys  •  limitations documented', 102, 493, 1040, 54, { fontSize: '16pt', color: '#D9E2EC' }); footer(s, 3);
    note(s, 'Source: reports/project_report.md, reports/responsible_ai_report.md, and reports/evaluation_report.md.');
  }

  // 4. Architecture
  {
    const s = presentation.slides.add(); s.background.fill = C.bg; header(s, '03 / Architecture', 'A layered system connects retrieval to grounded answers', 'The frontend orchestrates user actions; the backend owns data, AI, and persistence.');
    const xs = [82, 310, 538, 766, 994];
    const labels = [
      ['Researcher', 'Natural-language query, paper selection, PDF upload'],
      ['React + Vite', 'Overview, Discover, Assistant, Library'],
      ['FastAPI', 'REST routes, validation, orchestration'],
      ['AI services', 'OpenAlex, embeddings, Gemini, PDF RAG'],
      ['Persistence', 'SQLite library and document session'],
    ];
    labels.forEach((item, i) => { box(s, xs[i], 296, i === 4 ? 190 : 180, 160, i === 2 ? C.tealSoft : C.white, C.line); textbox(s, item[0], xs[i] + 18, 322, (i === 4 ? 154 : 144), 32, { fontSize: '16pt', bold: true, color: C.navy, align: 'center' }); textbox(s, item[1], xs[i] + 18, 371, (i === 4 ? 154 : 144), 58, { fontSize: '12pt', color: C.slate, align: 'center' }); if (i < labels.length - 1) textbox(s, '›', xs[i] + (i === 3 ? 188 : 178), 348, 34, 38, { fontSize: '28pt', bold: true, color: C.coral, align: 'center' }); });
    textbox(s, 'Key design choice', 82, 520, 210, 26, { fontSize: '12pt', bold: true, color: C.teal });
    textbox(s, 'The LLM does not search the academic universe by itself. Retrieval happens first, then the LLM receives selected evidence.', 82, 551, 1000, 42, { fontSize: '17pt', bold: true, color: C.navy }); footer(s, 4);
    note(s, 'Source: architecture/system_architecture.mmd and backend/app/main.py. Explain separation of concerns: frontend, API, providers, AI services, and storage.');
  }

  // 5. Data pipeline
  {
    const s = presentation.slides.add(); s.background.fill = C.bg; header(s, '04 / Data pipeline', 'Academic metadata becomes a common Paper object', 'The provider adapter hides external API details from the rest of the application.');
    addStep(s, 80, 238, 250, 184, 1, 'Collect', 'OpenAlex returns works, authorships, concepts, locations, DOI, and citations.', C.white, C.teal);
    addStep(s, 370, 238, 250, 184, 2, 'Normalize', 'normalize() maps provider JSON into the Pydantic Paper schema.', C.white, C.coral);
    addStep(s, 660, 238, 250, 184, 3, 'Clean', 'Abstract reconstruction, HTML cleanup, missing-field handling.', C.white, C.gold);
    addStep(s, 950, 238, 250, 184, 4, 'Rank', 'Title, abstract, and concepts become the search text.', C.white, C.teal);
    box(s, 80, 478, 1120, 92, C.white, C.line);
    textbox(s, 'Why normalize?', 106, 503, 200, 28, { fontSize: '16pt', bold: true, color: C.navy });
    textbox(s, 'A stable internal schema means search, recommendations, summarization, storage, and the frontend all use the same paper structure.', 330, 501, 820, 44, { fontSize: '15pt', color: C.slate }); footer(s, 5);
    note(s, 'Source: backend/app/providers/openalex.py and backend/app/models/schemas.py. Mention that OpenAlex abstracts may arrive as an inverted index, so reconstruct_abstract restores word order.');
  }

  // 6. Semantic search
  {
    const s = presentation.slides.add(); s.background.fill = C.bg; header(s, '05 / Deep learning concept', 'Semantic search represents meaning as vectors', 'Neural embeddings help retrieve related papers even when wording differs.');
    box(s, 72, 236, 430, 260, C.white, C.line);
    textbox(s, 'Query', 106, 266, 120, 25, { fontSize: '13pt', bold: true, color: C.teal });
    textbox(s, '“transformer architectures for time-series forecasting”', 106, 302, 330, 56, { fontSize: '18pt', bold: true, color: C.navy });
    textbox(s, 'Sentence Transformer', 106, 397, 200, 24, { fontSize: '13pt', bold: true, color: C.coral });
    textbox(s, 'Text → dense numerical vector', 106, 431, 310, 30, { fontSize: '16pt', color: C.slate });
    box(s, 560, 274, 160, 158, C.tealSoft, C.teal);
    textbox(s, 'Embedding', 578, 304, 124, 28, { fontSize: '15pt', bold: true, color: C.navy, align: 'center' });
    textbox(s, '[ 0.12  -0.45  0.71  … ]', 578, 355, 124, 52, { fontSize: '12pt', color: C.teal, align: 'center' });
    textbox(s, 'similarity', 729, 328, 92, 24, { fontSize: '12pt', bold: true, color: C.coral, align: 'center' });
    box(s, 860, 236, 348, 260, C.white, C.line);
    textbox(s, 'Cosine similarity', 892, 266, 260, 28, { fontSize: '17pt', bold: true, color: C.navy });
    textbox(s, 'score = (A · B) / (||A|| ||B||)', 892, 322, 270, 34, { fontSize: '17pt', color: C.teal });
    textbox(s, 'Higher score → higher semantic relevance → higher ranking', 892, 390, 270, 70, { fontSize: '15pt', color: C.slate });
    textbox(s, 'Fallback: TF-IDF + cosine similarity keeps local development possible when the neural model is unavailable.', 72, 552, 1100, 34, { fontSize: '16pt', bold: true, color: C.navy }); footer(s, 6);
    note(s, 'Source: backend/app/services/embedding_service.py and semantic_search.py. Explain that the project uses a pretrained Sentence Transformer rather than training a new model from scratch.');
  }

  // 7. LLM and RAG
  {
    const s = presentation.slides.add(); s.background.fill = C.bg; header(s, '06 / LLM + RAG', 'Generation is constrained by retrieved evidence', 'Gemini produces language; retrieval supplies the paper-specific facts.');
    addCard(s, 72, 238, 340, 210, '1. Retrieve', 'OpenAlex results or PDF chunks are selected using semantic similarity.', C.teal, C.tealSoft);
    addCard(s, 470, 238, 340, 210, '2. Prompt', 'The question, instructions, and evidence are placed into a controlled prompt.', C.coral, C.coralSoft);
    addCard(s, 868, 238, 340, 210, '3. Generate', 'Gemini summarizes, compares, or answers while citing supplied sources.', C.gold, C.goldSoft);
    box(s, 72, 492, 1136, 94, C.navy, C.navy);
    textbox(s, 'RAG = Retrieval-Augmented Generation', 104, 514, 490, 28, { fontSize: '19pt', bold: true, color: C.white });
    textbox(s, 'If the provider fails, the system returns extracted evidence instead of inventing an answer.', 612, 515, 540, 36, { fontSize: '15pt', color: '#D9E2EC' }); footer(s, 7);
    note(s, 'Source: backend/app/services/llm_service.py, pdf_rag.py, rag_answer.py, and docs/prompt_engineering.md. Explain provider fallback and evidence boundaries.');
  }

  // 8. Implementation map
  {
    const s = presentation.slides.add(); s.background.fill = C.bg; header(s, '07 / Implementation', 'The code is organized by responsibility', 'This structure keeps provider logic, AI logic, API logic, and UI logic separate.');
    const rows = [
      ['app/main.py', 'Application startup, CORS, routers, health check'],
      ['app/providers/openalex.py', 'External academic data collection and normalization'],
      ['app/services/embedding_service.py', 'Sentence Transformer and TF-IDF embeddings'],
      ['app/services/semantic_search.py', 'Cosine similarity and paper ranking'],
      ['app/services/llm_service.py', 'Gemini/OpenAI-compatible text generation'],
      ['app/services/pdf_rag.py', 'PDF extraction, chunking, retrieval'],
      ['app/api/*.py', 'Validated REST endpoints used by React'],
    ];
    rows.forEach((r, i) => { const y = 220 + i * 52; box(s, 72, y, 310, 42, i % 2 ? C.white : C.tealSoft, C.line); textbox(s, r[0], 90, y + 10, 274, 22, { fontSize: '12pt', bold: true, color: C.navy }); textbox(s, r[1], 414, y + 10, 720, 22, { fontSize: '13pt', color: C.slate }); }); footer(s, 8);
    note(s, 'Source: repository code structure. Use this slide to answer “where is this feature implemented?” during the viva.');
  }

  // 9. Demo flow
  {
    const s = presentation.slides.add(); s.background.fill = C.bg; header(s, '08 / Prototype demo', 'Five user journeys demonstrate the working prototype', 'The demo covers the minimum demonstration checklist.');
    const demos = [
      ['01', 'Semantic search', 'Natural-language query returns ranked OpenAlex papers.'],
      ['02', 'Summarization', 'Selected paper becomes a structured AI summary.'],
      ['03', 'Recommendations', 'Related research is discovered from title and concepts.'],
      ['04', 'PDF RAG', 'Uploaded paper supports evidence-grounded questions.'],
      ['05', 'Comparison', 'Two to four papers are compared without inventing missing fields.'],
    ];
    demos.forEach((d, i) => { const x = i < 3 ? 72 + i * 382 : (i === 3 ? 72 : 660); const y = i < 3 ? 232 : 388; const w = i < 3 ? 360 : 548; addCard(s, x, y, w, 118, `${d[0]}  ${d[1]}`, d[2], [C.teal, C.coral, C.gold, C.teal, C.coral][i], C.white); });
    box(s, 72, 572, 1136, 56, C.tealSoft, C.teal);
    textbox(s, 'Demo tip: keep the backend running, use a live internet connection for OpenAlex, and keep a selectable-text PDF ready.', 100, 588, 1070, 24, { fontSize: '15pt', bold: true, color: C.navy, align: 'center' }); footer(s, 9);
    note(s, 'Source: reports/evaluation_report.md and README.md. Demonstrate the five flows in order and explain what evidence each flow uses.');
  }

  // 10. Evaluation
  {
    const s = presentation.slides.add(); s.background.fill = C.bg; header(s, '09 / Evaluation', 'Ranking quality is measured with retrieval metrics', 'The metrics match the fact that the product returns an ordered list of papers.');
    addCard(s, 72, 228, 250, 170, 'Precision@K', 'How many of the top K results are relevant?', C.teal, C.tealSoft);
    addCard(s, 350, 228, 250, 170, 'Recall@K', 'How many relevant papers were retrieved?', C.coral, C.coralSoft);
    addCard(s, 628, 228, 250, 170, 'MRR', 'How early does the first relevant paper appear?', C.gold, C.goldSoft);
    addCard(s, 906, 228, 302, 170, 'nDCG', 'Does the ranking place highly relevant papers near the top?', C.teal, C.tealSoft);
    box(s, 72, 452, 1136, 126, C.white, C.line);
    textbox(s, 'Evaluation protocol', 102, 478, 250, 28, { fontSize: '17pt', bold: true, color: C.navy });
    textbox(s, 'Create at least five queries → manually grade papers from 0 to 3 → store keyword and semantic rankings → calculate metrics → report retrieval date, model, source, hardware, and latency.', 102, 520, 1040, 40, { fontSize: '15pt', color: C.slate }); footer(s, 10);
    note(s, 'Source: backend/app/services/evaluation_metrics.py, data/evaluation/relevance.json, and reports/evaluation_report.md. Emphasize that the starter dataset contains no fabricated scores.');
  }

  // 11. Responsible AI
  {
    const s = presentation.slides.add(); s.background.fill = C.bg; header(s, '10 / Responsible AI', 'Transparency is part of the product design', 'The system communicates evidence, uncertainty, and limitations.');
    addCard(s, 72, 228, 350, 144, 'Evidence boundaries', 'Prompts instruct the LLM to use supplied paper evidence and identify unsupported questions.', C.teal, C.tealSoft);
    addCard(s, 465, 228, 350, 144, 'Transparent fallback', 'Missing keys or provider errors trigger extractive answers, not hidden fabrication.', C.coral, C.coralSoft);
    addCard(s, 858, 228, 350, 144, 'Privacy and copyright', 'Keys stay server-side. The prototype does not bypass paywalls or redistribute restricted full text.', C.gold, C.goldSoft);
    addCard(s, 72, 408, 350, 144, 'Known bias', 'OpenAlex coverage and indexing choices do not represent every research community equally.', C.teal, C.white);
    addCard(s, 465, 408, 350, 144, 'Security gap', 'Authentication, encryption at rest, and user isolation remain production requirements.', C.coral, C.white);
    addCard(s, 858, 408, 350, 144, 'PDF limitation', 'Scanned image-only PDFs need OCR and are rejected by the current text-extraction path.', C.gold, C.white); footer(s, 11);
    note(s, 'Source: reports/responsible_ai_report.md and reports/limitations_and_future_scope.md.');
  }

  // 12. Conclusion
  {
    const s = presentation.slides.add(); s.background.fill = C.navy;
    textbox(s, 'CONCLUSION', 78, 82, 300, 26, { fontSize: '12pt', bold: true, color: '#8ED7DD' });
    textbox(s, 'Litera turns research discovery into an evidence-first workflow.', 78, 152, 950, 120, { fontSize: '39pt', bold: true, color: C.white });
    textbox(s, 'The project demonstrates a complete AI engineering pipeline: data collection, preprocessing, semantic retrieval, LLM assistance, RAG, evaluation, deployment, and responsible AI.', 82, 326, 880, 94, { fontSize: '20pt', color: '#D9E2EC' });
    box(s, 82, 488, 520, 94, C.teal, C.teal);
    textbox(s, 'Viva takeaway', 108, 508, 180, 24, { fontSize: '13pt', bold: true, color: '#B9F2F4' });
    textbox(s, 'Retrieve evidence first. Generate answers second.', 108, 541, 430, 28, { fontSize: '17pt', bold: true, color: C.white });
    textbox(s, 'Thank you', 1000, 606, 200, 30, { fontSize: '16pt', bold: true, color: '#8ED7DD', align: 'right' });
    note(s, 'Source: reports/project_report.md, reports/responsible_ai_report.md, and architecture/system_architecture.mmd.');
  }

  for (const [index, slide] of presentation.slides.items.entries()) {
    const stem = `litera-slide-${String(index + 1).padStart(2, '0')}`;
    await writeBlob(path.join(buildDir, `${stem}.png`), await presentation.export({ slide, format: 'png', scale: 1 }));
  }
  const pptx = await PresentationFile.exportPptx(presentation);
  await pptx.save(candidate);
  const result = await finalizePresentation({
    workspaceDir,
    candidatePath: candidate,
    finalPath,
    pythonExecutable: '/Users/manasmore/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3',
    integrityValidatorPath: '/Users/manasmore/.codex/plugins/cache/openai-primary-runtime/presentations/26.1123.11515/skills/presentations/container_tools/inspect_presentation_package_integrity.py',
    layoutValidatorPath: '/Users/manasmore/.codex/plugins/cache/openai-primary-runtime/presentations/26.1123.11515/skills/presentations/container_tools/inspect_presentation_layout_geometry.py',
    layoutArgs: ['--expected-slide-size-emu', '12192000,6858000', '--validate-bullet-geometry', '--validate-heading-fit'],
    fontPolicy: { basis: 'design', families: [FONT] },
    verifyArtifactToolImport: true,
    receiptPath: path.join(buildDir, 'litera-presentation-validation-v2.json'),
    explicitTotalSlideCount: 12,
  });
  console.log(JSON.stringify({ finalPath, result }, null, 2));
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
