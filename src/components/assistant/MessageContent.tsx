"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";

function CodeBlock({
  language,
  children,
}: {
  language?: string;
  children: string;
}) {
  const [copied, setCopied] = useState(false);
  const code = children.replace(/\n$/, "");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success("تم نسخ الكود");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("فشل النسخ");
    }
  };

  return (
    <div className="my-3 rounded-lg overflow-hidden border border-gray-600/80 bg-[#0d1117]">
      <div className="flex items-center justify-between px-3 py-2 bg-gray-800/90 border-b border-gray-700/80">
        <span className="text-xs text-gray-400 font-mono uppercase tracking-wide">
          {language || "code"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white bg-gray-700/60 hover:bg-gray-600 px-2.5 py-1 rounded-md transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-green-400" />
              <span className="text-green-400">تم النسخ</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>نسخ</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-[13px] leading-relaxed">
        <code className="font-mono text-emerald-300 whitespace-pre">{code}</code>
      </pre>
    </div>
  );
}

interface MessageContentProps {
  content: string;
  isUser?: boolean;
}

export default function MessageContent({
  content,
  isUser = false,
}: MessageContentProps) {
  if (isUser) {
    return (
      <span className="whitespace-pre-wrap break-words">{content}</span>
    );
  }

  return (
    <div className="prose-chat text-sm leading-relaxed break-words">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          pre({ children }) {
            return <>{children}</>;
          },
          code({ className, children }) {
            const match = /language-(\w+)/.exec(className || "");
            const text = String(children).replace(/\n$/, "");

            if (match || text.includes("\n")) {
              return <CodeBlock language={match?.[1]}>{text}</CodeBlock>;
            }

            return (
              <code className="bg-gray-900/80 text-pink-400 px-1.5 py-0.5 rounded font-mono text-[0.85em] border border-gray-700/50">
                {children}
              </code>
            );
          },
          p({ children }) {
            return <p className="mb-2.5 last:mb-0">{children}</p>;
          },
          ul({ children }) {
            return (
              <ul className="list-disc list-inside mb-2.5 space-y-1 text-gray-200">
                {children}
              </ul>
            );
          },
          ol({ children }) {
            return (
              <ol className="list-decimal list-inside mb-2.5 space-y-1 text-gray-200">
                {children}
              </ol>
            );
          },
          li({ children }) {
            return <li className="text-gray-200">{children}</li>;
          },
          h1({ children }) {
            return (
              <h1 className="text-lg font-bold text-white mb-2 mt-3 first:mt-0">
                {children}
              </h1>
            );
          },
          h2({ children }) {
            return (
              <h2 className="text-base font-bold text-white mb-2 mt-3 first:mt-0">
                {children}
              </h2>
            );
          },
          h3({ children }) {
            return (
              <h3 className="text-sm font-semibold text-white mb-1.5 mt-2 first:mt-0">
                {children}
              </h3>
            );
          },
          strong({ children }) {
            return <strong className="font-semibold text-white">{children}</strong>;
          },
          a({ href, children }) {
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 underline"
              >
                {children}
              </a>
            );
          },
          blockquote({ children }) {
            return (
              <blockquote className="border-r-4 border-blue-500 pr-3 my-2 text-gray-300 italic">
                {children}
              </blockquote>
            );
          },
          table({ children }) {
            return (
              <div className="overflow-x-auto my-3">
                <table className="min-w-full text-sm border border-gray-700 rounded-lg overflow-hidden">
                  {children}
                </table>
              </div>
            );
          },
          th({ children }) {
            return (
              <th className="bg-gray-800 px-3 py-2 text-right font-semibold text-white border-b border-gray-700">
                {children}
              </th>
            );
          },
          td({ children }) {
            return (
              <td className="px-3 py-2 border-b border-gray-700/50 text-gray-200">
                {children}
              </td>
            );
          },
          hr() {
            return <hr className="my-3 border-gray-700" />;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
