import mermaid from 'mermaid';

let nextId = 0;

export async function renderDiagram(figure: HTMLElement, signal: AbortSignal) {
  const code = figure.querySelector('pre code')?.textContent;
  if (!code || signal.aborted || !figure.isConnected) return;

  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    suppressErrorRendering: true,
    theme: 'dark',
  });
  try {
    const { svg } = await mermaid.render(`portfolio-diagram-${++nextId}`, code);
    if (signal.aborted || !figure.isConnected) return;
    const output = document.createElement('div');
    output.className = 'markdown-diagram';
    output.setAttribute('role', 'img');
    output.setAttribute('aria-label', 'Mermaid diagram');
    output.innerHTML = svg;
    figure.querySelector('pre')?.before(output);
    figure.dataset.diagram = 'rendered';
  } catch {
    // The diagram source remains available when the diagram cannot be rendered.
  }
}
