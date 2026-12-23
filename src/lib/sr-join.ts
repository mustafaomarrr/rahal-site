/** Separator for joined screen-reader text: the Arabic comma on RTL pages (Arabic, Kurdish), a plain comma in English. */
export const listSep = () => (document.documentElement.dir === 'rtl' ? '، ' : ', ')
