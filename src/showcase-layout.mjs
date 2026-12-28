export function showcaseLayout(lang, media) {
  const t = (en, fa) => lang === 'fa' ? fa : en;
  function figure(file, label, mode = '') {
    const src = media + file + '.webp';
    const image = '<img loading="lazy" decoding="async" src="'+src+'" alt="'+label+'">';
    const link = '<a href="'+src+'" target="_blank" rel="noopener" aria-label="'+t('Open full image','مشاهده تصویر کامل')+' · '+label+'">';
    return '<figure class="mh-screen '+mode+'"><figcaption>'+label+'</figcaption>'+
      (mode.split(' ').includes('mh-full') ? '<div class="mh-scroll" tabindex="0" role="region" aria-label="'+label+'">'+image+'</div>'+link+t('Open full image','مشاهده تصویر کامل')+'</a>' : link+image+'</a>')+'</figure>';
  }
  function section(key, title, copy, content = '') {
    return {key, title, html:(copy ? '<p>'+copy+'</p>' : '')+content};
  }
  const pair = (...items) => '<div class="mh-pair">'+items.join('')+'</div>';
  const quote = (text, source) => '<figure class="pc-quote"><blockquote>'+t('“','«')+text+t('”','»')+'</blockquote><figcaption>'+source+'</figcaption></figure>';
  return { t, figure, section, pair, quote };
}
