// 各教材のページ数・一覧を作る前に、表紙の次に全体図を置く。
(() => {
  const current = Number(document.currentScript.dataset.session);
  const sessions = [
    ['01/index.html', '知る', 'AIと人の役割を説明する'],
    ['02/index.html', '考える', '相談して完了条件を決める'],
    ['03/index.html', 'つくる', '自分の端末で実装して試す'],
    ['04/index.html', '育てる', 'よく使う手順を整理する'],
    ['05/index.html', '確かめる', '変更の受け入れを判断する'],
    ['06/index.html', '共有する', '仕様と確認方法を引き継ぐ']
  ];
  const slide = document.createElement('section');
  slide.className = 'slide course-map';
  slide.dataset.note = `第${current}回の目標は「${sessions[current - 1][2]}」です。各回の名前から教材を開けます。実習には架空データと所属先で許可された環境を使います。`;
  function stage(name, goal, start) {
    const steps = sessions.slice(start, start + 3).map(([path, verb, detail], i) => {
      const number = start + i + 1;
      const label = `<b><span>第${number}回</span>${verb}</b>${detail}`;
      return number === current
        ? `<li aria-current="step">${label}</li>`
        : `<li><a href="../${path}">${label}</a></li>`;
    });
    return `<h3><span>${name}</span>${goal}</h3><ol start="${start + 1}">${steps.join('')}</ol>`;
  }
  slide.innerHTML = `
    <div class="kicker"><span class="line"></span>全6回</div>
    <h2 class="title">この勉強会で学ぶこと</h2>
    ${stage('基礎編', 'AIと一緒に、安全にアプリを開発できる', 0)}
    ${stage('発展編', '品質を確かめ、チームで継続的に開発・改善できる', 3)}
    <a class="course-home" href="../index.html">教材ポータルへ</a>
    <div class="slide-index"></div><div class="brand"><span class="brand-mark"></span>GITHUB × AI WORKSHOP</div>`;
  document.querySelector('#deck .slide').after(slide);
})();
