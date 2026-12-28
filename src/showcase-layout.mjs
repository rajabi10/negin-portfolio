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
  // Each row pairs a point (title and copy) with the evidence beside it.
  const evidence = rows => '<ol class="pc-evidence">' + rows.map(([title, copy, proof]) => '<li><div><h4>'+title+'</h4><p>'+copy+'</p></div>'+proof+'</li>').join('') + '</ol>';
  const list = items => '<ol>' + items.map(item => '<li>'+item+'</li>').join('') + '</ol>';
  const side = (content, image) => '<div class="pc-side pc-wide"><div>'+content+'</div>'+image+'</div>';
  return { t, figure, section, pair, quote, evidence, list, side };
}
