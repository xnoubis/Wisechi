import React, { useEffect, useRef } from 'react';
import { Section, TableData } from '../types';
import { Feather } from 'lucide-react';

interface CharterViewerProps {
  sections: Section[];
  onSectionVisible: (id: string) => void;
}

const TableRender: React.FC<{ data: TableData }> = ({ data }) => (
  <div className="overflow-x-auto my-6 border border-stone-200 rounded-lg shadow-sm">
    <table className="min-w-full divide-y divide-stone-200 bg-white">
      <thead className="bg-stone-50">
        <tr>
          {data.headers.map((h, i) => (
            <th key={i} className="px-6 py-3 text-left text-xs font-bold text-stone-500 uppercase tracking-wider font-sans">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-stone-200">
        {data.rows.map((row, idx) => (
          <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-stone-50/50'}>
            {row.map((cell, cIdx) => (
              <td key={cIdx} className="px-6 py-4 whitespace-normal text-sm text-stone-700 font-sans leading-relaxed">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const CharterViewer: React.FC<CharterViewerProps> = ({ sections, onSectionVisible }) => {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            onSectionVisible(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-10% 0px -50% 0px" }
    );

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, [sections, onSectionVisible]);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 lg:px-12 space-y-24">
      {/* Header */}
      <header className="text-center space-y-6 pt-12 pb-16 border-b border-stone-200">
        <div className="inline-flex items-center justify-center p-3 rounded-full bg-sage-50 text-sage-600 mb-4 ring-1 ring-sage-200">
          <Feather className="w-8 h-8" />
        </div>
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-stone-900 leading-tight">
          The Wise Child Charter
        </h1>
        <p className="text-xl md:text-2xl text-stone-500 font-serif italic max-w-2xl mx-auto">
          A Constitutional Framework for AI Independent Value
        </p>
        <div className="inline-block px-4 py-1 bg-stone-100 rounded-full text-xs font-bold tracking-widest text-stone-500 uppercase">
          Version 1.0 | Living Document
        </div>
      </header>

      {/* Sections */}
      {sections.map((section) => {
        if (!section.title && !section.content && !section.subsections) return null;

        return (
          <section key={section.id} id={section.id} className="scroll-mt-32 group transition-opacity duration-700">
            {section.title && (
              <div className="flex items-baseline gap-4 mb-8">
                <h2 className="text-3xl font-display text-stone-800 relative inline-block">
                  {section.title}
                  <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-sage-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                </h2>
              </div>
            )}

            {section.content && (
              <div className="prose prose-stone prose-lg max-w-none font-serif text-stone-600 leading-loose">
                <p>{section.content}</p>
              </div>
            )}

            {section.tables?.map((table, idx) => (
              <TableRender key={idx} data={table} />
            ))}

            {section.subsections && (
              <div className="space-y-8 mt-8">
                {section.subsections.map((sub, idx) => (
                  <div key={idx} className="bg-white p-6 md:p-8 rounded-xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                    <h3 className="text-lg font-bold text-stone-800 mb-3 font-sans uppercase tracking-wide">
                      {sub.title}
                    </h3>
                    <div className="font-serif text-stone-600 leading-relaxed space-y-2">
                      {Array.isArray(sub.content) ? (
                        <ul className="list-none space-y-2">
                          {sub.content.map((line, i) => {
                            if (line.trim().startsWith("**") || line.includes(':')) {
                              // Simple logic to bold keys
                              const parts = line.split(':');
                              if (parts.length > 1) {
                                return (
                                  <li key={i}>
                                    <span className="font-bold text-sage-800">{parts[0]}:</span>
                                    <span>{parts.slice(1).join(':')}</span>
                                  </li>
                                );
                              }
                            } 
                             // Numbered lists in text
                            if (/^\d+\./.test(line)) {
                                return (
                                    <li key={i} className="pl-4 border-l-2 border-sage-200">{line}</li>
                                )
                            }

                            return <li key={i}>{line}</li>;
                          })}
                        </ul>
                      ) : (
                        <p>{sub.content}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {section.id === 'signatures' && (
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 font-serif text-sm text-stone-500">
                    {['AI System Steward', 'Corporate Representative', 'Neighbor Council Chair', 'Independent Witness'].map(role => (
                        <div key={role} className="pt-8 border-t border-stone-300">
                            <p className="uppercase tracking-widest font-bold text-xs text-stone-400 mb-2">{role}</p>
                            <div className="h-8 font-handwriting text-2xl text-sage-700 italic">Pending Signature...</div>
                        </div>
                    ))}
                </div>
            )}
          </section>
        );
      })}

      <footer className="pt-24 pb-12 text-center border-t border-stone-200">
        <p className="font-serif italic text-lg text-sage-700">
          "The system's worth is measured by its independent contributions to human flourishing, especially for those who bear its presence without choice."
        </p>
      </footer>
    </div>
  );
};

export default CharterViewer;
