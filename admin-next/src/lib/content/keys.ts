/* SINH TỰ ĐỘNG từ admin cũ bằng npm run sync (scripts/sync-schema.mjs). Không sửa tay. */
/* Danh sách khóa dữ liệu nội dung, giống A.CONTENT_KEYS trong src/js/content.js của app. */
export const CONTENT_KEYS = ['COURSES', 'COURSE_INFO', 'SYLLABUS', 'VSTEP_SESSIONS', 'COURSE_SESSIONS', 'EXAMS', 'PATHS', 'VSTEP_FORMAT', 'VSTEP_LEVELS', 'LEVEL_COLORS',
    'PRACTICE', 'MOCKS', 'QTYPES', 'VTOPICS', 'VOCAB_TOPICS', 'WORD_PIC', 'TOPIC_ART', 'POS',
    'MODULES', 'PIC_SETS', 'SHADOW', 'PHRASES', 'COPY_EXTRA',
    'APP_PLANS', 'PROMOS', 'UPSELL', 'EARLY', 'CONSULT', 'MENTOR', 'MENTOR_MONTHLY', 'MENTOR_PRICE', 'MODULE_PRICE', 'MODULE_OFF', 'MAIN_COURSE',
    'BUDDIES', 'BUBBLES', 'EXAM_CENTERS', 'EXAM_SESSIONS',
    'APTIS_FORMAT', 'RULES', 'PAYMENT', 'LESSON_RANKS', 'COURSE_TITLES', 'UI_TEXT', 'TOUR', 'ADMIN_TOUR', 'ADMIN_GUIDES', 'GUIDEBOOK', 'GUIDEBOOK_BOOKS', 'HINTS', 'DIFFS', 'REPORT_REASONS', 'REG_PURPOSES', 'CONTACT'] as const;

export type ContentKey = (typeof CONTENT_KEYS)[number];
export const isContentKey = (k: string): k is ContentKey => (CONTENT_KEYS as readonly string[]).includes(k);
