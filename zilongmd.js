(function () {
  const frame = document.getElementById('zilong-editor-frame');
  const docLabel = document.getElementById('current-doc-label');
  const fileInput = document.getElementById('local-file-input');
  const openBtn = document.getElementById('btn-open-local');
  const exportBtn = document.getElementById('btn-export-local');
  const fullscreenBtn = document.getElementById('btn-toggle-fullscreen');
  const showcase = document.getElementById('editor-showcase');
  const sampleButtons = Array.from(document.querySelectorAll('.sample-btn'));

  let currentFileName = '欢迎体验 ZiLongMD.md';
  let frameLoaded = false;

  const SAMPLES = {
    markdown: {
      fileName: '欢迎体验 ZiLongMD.md',
      mode: 'rich',
      language: 'markdown',
      content: `# ZiLongMD — 轻量原生 Markdown 与纯文本编辑器

双击打开 \`.md\` 即进入 **富文本所见即所得** 排版，点击文字即可直接编辑，告别繁杂的 \`#\` 与 \`**\` 符号。

## 核心亮点

- [x] **所见即所得排版**：标题、引用、加粗、任务列表与代码高亮自动渲染
- [x] **可视化表格编辑**：点击下方表格任意单元格，顶部会弹出快捷增删行列工具条
- [x] **一键切换纯文本**：按 \`⌘ + /\` 或点击左下角「纯文本」秒切 Markdown 源码
- [x] **格式优化引擎**：点击右下角「格式优化」，自动对齐 Markdown 表格并美化内嵌 SQL/HTML 代码块

| 功能模块 | 默认快捷键 | 使用场景 |
| :--- | :--- | :--- |
| 富文本 ↔ 纯文本 | ⌘ / | 所见即所得与源码视图无损切换 |
| 格式优化 | ⌘ ⇧ F | 对齐 MD 表格，美化 SQL / HTML / JSON |
| 大纲目录 | ⌘ ⇧ L | 展开左侧章节导航，长文档一键跳转 |
| 导出 PDF | ⌘ ⇧ E | 原生输出排版整洁的 PDF 文档 |

### 代码块内嵌美化体验（点击代码块右上角「格式化」试试）

\`\`\`sql
select u.id, u.nickname, count(o.id) as order_count, sum(o.amount) as total_amount from users u left join orders o on u.id = o.user_id where u.status = 1 and o.created_at >= '2026-01-01' group by u.id, u.nickname order by total_amount desc limit 20;
\`\`\`

> 提示：你也可以点击上方「打开本地文件」直接载入自己电脑里的 \`.md\`、\`.sql\`、\`.html\` 或 \`.json\` 文件进行编辑和格式化。
`
    },
    sql: {
      fileName: '压测统计查询.sql',
      mode: 'source',
      language: 'sql',
      content: `select t.service_name, t.concurrency_level, avg(t.first_token_ms) as avg_ttft, max(t.total_ms) as max_latency, sum(case when t.status = 'OK' then 1 else 0 end) * 100.0 / count(*) as success_rate from ai_loadtest_metrics t where t.env = 'EVT' and t.tenant_id = '1007' and t.created_at >= '2026-12-01' group by t.service_name, t.concurrency_level having count(*) >= 5 order by t.service_name asc, t.concurrency_level asc;`
    },
    html: {
      fileName: '卡片模板片段.html',
      mode: 'source',
      language: 'html',
      content: `<section class="card-panel"><header class="card-head"><h2>ZiLongMD 预览卡片</h2><span>LIVE DEMO</span></header><div class="card-body"><p>点击右下角 <strong>格式优化</strong> 按钮，这段压缩在一起的 HTML 会立刻自动缩进对齐。</p><ul><li>支持 HTML / XML 缩进换行</li><li>支持 SQL 关键字大写与对齐</li><li>支持 JSON 合法性格式化</li></ul></div></section>`
    }
  };

  function getBridge() {
    try {
      return frame && frame.contentWindow ? frame.contentWindow.ZiLongBridge : null;
    } catch {
      return null;
    }
  }

  function loadIntoEditor(payload) {
    currentFileName = payload.fileName;
    if (docLabel) {
      docLabel.textContent = payload.fileName;
    }
    const bridge = getBridge();
    if (!bridge) return;
    bridge.loadDocument({
      fileName: payload.fileName,
      content: payload.content,
      mode: payload.mode,
      language: payload.language,
      systemDark: true
    });
  }

  function setActiveSampleButton(key) {
    sampleButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.sample === key);
    });
  }

  if (frame) {
    frame.addEventListener('load', () => {
      frameLoaded = true;
      window.setTimeout(() => {
        loadIntoEditor(SAMPLES.markdown);
      }, 60);
    });
  }

  sampleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sample;
      if (!key || !SAMPLES[key]) return;
      setActiveSampleButton(key);
      if (frameLoaded) {
        loadIntoEditor(SAMPLES[key]);
      }
    });
  });

  if (openBtn && fileInput) {
    openBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const content = typeof reader.result === 'string' ? reader.result : '';
        sampleButtons.forEach((b) => b.classList.remove('active'));
        loadIntoEditor({ fileName: file.name, content });
      };
      reader.readAsText(file, 'utf-8');
      fileInput.value = '';
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const bridge = getBridge();
      if (!bridge) return;
      const content = bridge.getContent();
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = currentFileName || 'document.md';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  if (fullscreenBtn && showcase) {
    fullscreenBtn.addEventListener('click', () => {
      const isFull = showcase.classList.toggle('is-fullscreen');
      fullscreenBtn.textContent = isFull ? '退出全屏' : '全屏体验';
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && showcase.classList.contains('is-fullscreen')) {
        showcase.classList.remove('is-fullscreen');
        fullscreenBtn.textContent = '全屏体验';
      }
    });
  }
})();
