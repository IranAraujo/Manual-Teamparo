import { Chapter } from '../types';
import { chapters1to5, directorateAndCredits } from './chapters1to5';
import { chapters6to11 } from './chapters6to11';
import { chapters12to17, qualificationTable, codeGlosaTable } from './chapters12to17';
import { chapters18to22, riskMatrix, requirementsEvaluated } from './chapters18to22';
import { referencesList, anexo1Template, anexo2Schema, anexo3Schema, confidentialityNotice } from './anexosAndRefs';

// Combine all chapters in order
export const allChapters: Chapter[] = [
  ...chapters1to5,
  ...chapters6to11,
  ...chapters12to17,
  // Map and cast chapters18to22 to match the Chapter list
  ...(chapters18to22 as unknown as Chapter[])
];

export {
  directorateAndCredits,
  qualificationTable,
  codeGlosaTable,
  riskMatrix,
  requirementsEvaluated,
  referencesList,
  anexo1Template,
  anexo2Schema,
  anexo3Schema,
  confidentialityNotice
};

/**
 * Perform a full-text search across all chapters, sections, paragraphs, rules, and tables of the manual.
 */
export function searchManual(query: string) {
  if (!query || query.trim() === '') return [];

  const lowerQuery = query.toLowerCase().trim();
  const results: {
    chapterId: string;
    chapterNumber: string | number;
    chapterTitle: string;
    matchedText: string;
    type: 'title' | 'intro' | 'bullet' | 'section';
    subsectionId?: string;
    subsectionTitle?: string;
  }[] = [];

  allChapters.forEach(chapter => {
    // Check chapter title
    if (chapter.title.toLowerCase().includes(lowerQuery)) {
      results.push({
        chapterId: chapter.id,
        chapterNumber: chapter.number,
        chapterTitle: chapter.title,
        matchedText: chapter.title,
        type: 'title'
      });
    }

    // Check intro
    if (chapter.introduction && chapter.introduction.toLowerCase().includes(lowerQuery)) {
      results.push({
        chapterId: chapter.id,
        chapterNumber: chapter.number,
        chapterTitle: chapter.title,
        matchedText: chapter.introduction.length > 100 
          ? chapter.introduction.substring(0, 100) + "..." 
          : chapter.introduction,
        type: 'intro'
      });
    }

    // Check chapter bullets
    if (chapter.bullets) {
      chapter.bullets.forEach(bullet => {
        if (bullet.toLowerCase().includes(lowerQuery)) {
          results.push({
            chapterId: chapter.id,
            chapterNumber: chapter.number,
            chapterTitle: chapter.title,
            matchedText: bullet.length > 100 ? bullet.substring(0, 100) + "..." : bullet,
            type: 'bullet'
          });
        }
      });
    }

    // Check subsections
    if (chapter.subsections) {
      chapter.subsections.forEach(sub => {
        if (sub.title.toLowerCase().includes(lowerQuery)) {
          results.push({
            chapterId: chapter.id,
            chapterNumber: chapter.number,
            chapterTitle: chapter.title,
            subsectionId: sub.id,
            subsectionTitle: sub.title,
            matchedText: sub.title,
            type: 'section'
          });
        }

        sub.content.forEach(paragraph => {
          if (paragraph.toLowerCase().includes(lowerQuery)) {
            results.push({
              chapterId: chapter.id,
              chapterNumber: chapter.number,
              chapterTitle: chapter.title,
              subsectionId: sub.id,
              subsectionTitle: sub.title,
              matchedText: paragraph.length > 120 
                ? paragraph.substring(paragraph.toLowerCase().indexOf(lowerQuery) - 30, paragraph.toLowerCase().indexOf(lowerQuery) + 90) + "..."
                : paragraph,
              type: 'section'
            });
          }
        });

        if (sub.bullets) {
          sub.bullets.forEach(bullet => {
            if (bullet.toLowerCase().includes(lowerQuery)) {
              results.push({
                chapterId: chapter.id,
                chapterNumber: chapter.number,
                chapterTitle: chapter.title,
                subsectionId: sub.id,
                subsectionTitle: sub.title,
                matchedText: bullet.length > 120 ? bullet.substring(0, 110) + "..." : bullet,
                type: 'section'
              });
            }
          });
        }
      });
    }
  });

  return results;
}
