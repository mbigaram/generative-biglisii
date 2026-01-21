import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

export default function CodeBlock({ code, language = 'typescript', title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Simples syntax highlighting
  const highlightCode = (code: string) => {
    let highlighted = code
      // Keywords
      .replace(/\b(const|let|var|function|return|if|else|for|while|import|export|from|interface|type|class|extends|implements)\b/g, '<span class="text-[#D4A574]">$1</span>')
      // Strings
      .replace(/'([^']*)'/g, '<span class="text-[#C4915C]">\'$1\'</span>')
      .replace(/"([^"]*)"/g, '<span class="text-[#C4915C]">"$1"</span>')
      .replace(/`([^`]*)`/g, '<span class="text-[#C4915C]">`$1`</span>')
      // Comments
      .replace(/\/\/(.*?)$/gm, '<span class="text-[#B8956A]/60">//$1</span>')
      .replace(/\/\*[\s\S]*?\*\//g, '<span class="text-[#B8956A]/60">$&</span>')
      // Numbers
      .replace(/\b(\d+)\b/g, '<span class="text-[#A4692C]">$1</span>')
      // Functions
      .replace(/\b([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/g, '<span class="text-[#B47D44]">$1</span>(');

    return highlighted;
  };

  return (
    <div className="bg-black/60 rounded-lg border border-[#D4A574]/20 overflow-hidden mb-6">
      {title && (
        <div className="bg-[#1a1410] border-b border-[#D4A574]/20 px-4 py-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-[#D4A574]">{title}</span>
          <span className="text-xs text-[#B8956A]">{language}</span>
        </div>
      )}
      <div className="relative">
        <pre className="p-4 overflow-x-auto">
          <code
            className="text-sm text-[#E8D5B7] font-mono leading-relaxed"
            dangerouslySetInnerHTML={{ __html: highlightCode(code) }}
          />
        </pre>
        <Button
          size="sm"
          variant="ghost"
          onClick={copyToClipboard}
          className="absolute top-2 right-2 text-[#B8956A] hover:text-[#D4A574]"
        >
          {copied ? (
            <Check className="w-4 h-4" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </Button>
      </div>
    </div>
  );
}
