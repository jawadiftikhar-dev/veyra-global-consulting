import { Download, FileText } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export function ResourceCard({ resource }) {
  const { notify } = useToast();

  const download = () => {
    const body = [
      `GLOBALYN · ${resource.format.toUpperCase()}`,
      resource.title,
      `Published ${new Date(resource.date).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })} · ${resource.pages} pages`,
      '',
      '─'.repeat(56),
      '',
      resource.content,
      '',
      '─'.repeat(56),
      'Globalyn · Clarity for consequential decisions.',
      'hello@jawadiftikhar.com · globalyn.jawadiftikhar.com',
    ].join('\n');
    const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `globalyn-${resource.slug}.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    notify(`“${resource.title}” is downloading.`, 'success', { title: 'Download started' });
  };

  return (
    <article className={`resource-card resource-${resource.accent}`}>
      <div className="resource-top">
        <span className="resource-icon"><FileText size={22} strokeWidth={1.6} /></span>
        <span className="tag">{resource.category}</span>
      </div>
      <div className="resource-copy">
        <p className="resource-meta">{resource.format} · {resource.pages} pages</p>
        <h3>{resource.title}</h3>
        <p>{resource.description}</p>
      </div>
      <div className="resource-footer">
        <span>{new Date(resource.date).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</span>
        <button type="button" className="text-link" onClick={download}>
          Download <Download size={15} />
        </button>
      </div>
    </article>
  );
}
