/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { ArrowLeft, Info } from 'lucide-react';
import { STATUTO } from '../i18n/statuto';
import type { Lang } from '../i18n/types';

interface StatutoPageProps {
  lang: Lang;
}

type ParagraphBlock =
  | { type: 'h4'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'p'; text: string };

function groupParagraphs(paragraphs: readonly string[]): ParagraphBlock[] {
  const blocks: ParagraphBlock[] = [];
  let currentList: string[] | null = null;

  const flushList = () => {
    if (currentList && currentList.length > 0) {
      blocks.push({ type: 'ul', items: currentList });
      currentList = null;
    }
  };

  for (const raw of paragraphs) {
    if (raw.startsWith('# ')) {
      flushList();
      blocks.push({ type: 'h4', text: raw.slice(2) });
    } else if (raw.startsWith('• ')) {
      if (!currentList) {
        currentList = [];
      }
      currentList.push(raw.slice(2));
    } else {
      flushList();
      blocks.push({ type: 'p', text: raw });
    }
  }

  flushList();
  return blocks;
}

export const StatutoPage: React.FC<StatutoPageProps> = ({ lang }) => {
  const doc = STATUTO[lang];

  useEffect(() => {
    document.title = doc.metaTitle;
  }, [doc.metaTitle]);

  return (
    <div className="w-[min(1180px,calc(100%-24px))] sm:w-[min(1180px,calc(100%-32px))] mx-auto pt-5 pb-12 sm:pt-8 sm:pb-16">
      <div className="max-w-[820px] mx-auto rounded-[22px] sm:rounded-[30px] bg-[#FCFBF7] border border-[rgba(36,56,43,0.10)] py-7 px-5 sm:py-[clamp(38px,5.5vw,60px)] sm:px-[clamp(24px,5vw,52px)]">
        <div className="max-w-[720px] mx-auto">
          <p className="text-[14px] sm:text-[15px] font-medium text-[#4F5E55] tracking-[0.01em]">
            {doc.orgTitle}
          </p>

          <h1 className="mt-2 font-serif font-semibold text-[clamp(32px,5.4vw,52px)] leading-[1.1] text-[#24382B] text-balance">
            {doc.pageTitle}
          </h1>

          <div
            role="note"
            className="mt-6 rounded-2xl bg-[#E6EFEA] border border-[#3E5B47]/30 px-4 py-3.5 sm:px-5 sm:py-4 flex items-start gap-3 text-[#24382B]"
          >
            <Info className="w-5 h-5 text-[#3E5B47] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[14.5px] sm:text-[15.5px] font-medium leading-[1.55]">
              {doc.notice}
            </p>
          </div>

          <div className="mt-8 sm:mt-10 space-y-10">
            {doc.sections.map((section) => (
              <section
                key={section.heading}
                className="pt-8 border-t border-[rgba(36,56,43,0.12)]"
              >
                <h2 className="font-serif font-semibold text-[24px] sm:text-[30px] leading-[1.18] text-[#24382B]">
                  {section.heading}
                </h2>

                <div className="mt-6 space-y-7">
                  {section.articles.map((article) => {
                    const blocks = groupParagraphs(article.paragraphs);
                    return (
                      <article key={article.title}>
                        <h3 className="font-serif font-semibold text-[20px] sm:text-[23px] leading-[1.25] text-[#24382B]">
                          {article.title}
                        </h3>

                        <div className="mt-3 space-y-3 text-[15.5px] sm:text-[16.5px] leading-[1.72] text-[#23302A]">
                          {blocks.map((block, idx) => {
                            if (block.type === 'h4') {
                              return (
                                <h4
                                  key={idx}
                                  className="pt-2 font-serif font-semibold text-[18px] sm:text-[20px] leading-[1.3] text-[#3E5B47]"
                                >
                                  {block.text}
                                </h4>
                              );
                            }
                            if (block.type === 'ul') {
                              return (
                                <ul
                                  key={idx}
                                  className="leaf-list list-none my-3 space-y-2.5 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#23302A]"
                                >
                                  {block.items.map((item, itemIdx) => (
                                    <li key={itemIdx}>{item}</li>
                                  ))}
                                </ul>
                              );
                            }
                            return <p key={idx}>{block.text}</p>;
                          })}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-[rgba(36,56,43,0.12)]">
            <a
              href="/"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full font-semibold text-[14.5px] no-underline bg-[#3E5B47] text-white hover:bg-[#24382B] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{doc.backLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
