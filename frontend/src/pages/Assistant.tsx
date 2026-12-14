import {useRef, useState} from 'react';
import {AlertCircle, Bot, FileText, Send, Sparkles, Upload} from 'lucide-react';
import {ask, uploadPdf} from '../services/api';
import {Paper} from '../types';

export function Assistant({paper}: {paper?: Paper}) {
  const [q, setQ] = useState('');
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [documentId, setDocumentId] = useState('');
  const [documentName, setDocumentName] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const prompts = ['Explain the core methodology simply', 'What are the main limitations?', 'Which dataset was used?', 'How could this research be extended?'];

  const send = async (questionOverride?: string) => {
    const question = (questionOverride ?? q).trim();
    if (!question || loading) return;
    setLoading(true); setError('');
    try {
      const result = await ask(question, paper ? [paper.id] : [], paper, documentId || undefined);
      setAnswer(typeof result.answer === 'string' ? result.answer : result.answer?.answer || 'No answer returned.');
      setQ('');
    } catch (err) { setError(err instanceof Error ? err.message : 'The assistant could not answer right now.'); }
    finally { setLoading(false); }
  };

  const onUpload = async (file?: File) => {
    if (!file) return;
    setUploading(true); setError('');
    try {
      const result = await uploadPdf(file);
      setDocumentId(result.document.id);
      setDocumentName(`${result.document.filename} · ${result.document.pages} pages`);
      setAnswer('');
    } catch (err) { setError(err instanceof Error ? err.message : 'The PDF could not be processed.'); }
    finally { setUploading(false); }
  };

  return <main className="main assistant-page"><div className="page-kicker">AI RESEARCH ASSISTANT</div><div className="assistant-head"><div><h1>Ask better <em>questions.</em></h1><p>Grounded answers from the papers you select. No unsupported claims.</p></div><div className="assistant-tools"><span className="grounded"><span/> Evidence grounded</span><input ref={inputRef} type="file" accept="application/pdf" hidden onChange={e => onUpload(e.target.files?.[0])}/><button className="upload-btn" onClick={() => inputRef.current?.click()} disabled={uploading}><Upload size={15}/>{uploading ? 'Processing PDF…' : 'Upload paper PDF'}</button></div></div><div className="chat-shell"><div className="chat-welcome"><div className="assistant-orb"><Bot size={25}/></div><h2>{documentName ? 'Paper loaded' : paper ? 'Ready to explore this paper' : 'Where should we start?'}</h2><p>{documentName ? `Using full text from “${documentName}”.` : paper ? `I’m ready to explore “${paper.title}”.` : 'Select a paper or upload a PDF to ask grounded questions.'}</p>{documentName && <div className="document-badge"><FileText size={14}/> Full-text RAG enabled</div>}<div className="prompt-grid">{prompts.map(prompt => <button key={prompt} onClick={() => send(prompt)}><Sparkles size={14}/>{prompt}</button>)}</div></div>{answer && <div className="answer"><b>Litera</b><p>{answer}</p></div>}{error && <div className="chat-error"><AlertCircle size={16}/><span>{error}</span><button onClick={() => send()}>Retry</button></div>}<div className="chat-input"><input value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Ask about a paper or research topic..."/><button onClick={() => send()} disabled={loading || !q.trim()} aria-label="Send question">{loading ? '…' : <Send size={17}/>}</button></div></div></main>;
}
