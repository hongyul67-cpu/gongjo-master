// 수업 자료끼리 이동할 때 선생님이 처음 공유한 제출 주소를 이어 쓴다.
(() => {
  const source = new URLSearchParams(location.search);
  const receiver = source.get('rc');
  if (!receiver || !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(receiver)) return;
  const links = document.querySelectorAll('#hvacModules a, header p a');
  for (const link of links) {
    const dest = new URL(link.href);
    dest.searchParams.set('rc', receiver);
    if (source.has('sec')) dest.searchParams.set('sec', source.get('sec'));
    link.href = dest.href;
  }
})();
