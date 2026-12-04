import type { DisciplineStudyPackage } from "@/types/materials";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatLawHtml(rawText: string): string {
  const escaped = escapeHtml(rawText);
  return escaped.replace(
    /==([^=]+)==/g,
    '<mark style="background:#FEF08A;color:#1E293B;padding:1px 4px;border-radius:3px;font-weight:600;">$1</mark>'
  );
}

/**
 * Gera uma Apostila / Ficha Tática em formato A4 editorial limpo e aciona a janela
 * nativa de impressão / "Salvar como PDF" (100% vetorial, leve e gratuito).
 */
export function openPrintableStudySheetPdf(pkg: DisciplineStudyPackage): void {
  if (typeof window === "undefined") return;

  const topicsHtml = pkg.essentialTopics
    .map(
      (t, i) => `
      <tr>
        <td style="padding:8px 10px;border-bottom:1px solid #E2E8F0;font-weight:600;color:#0F172A;">${
          i + 1
        }. ${escapeHtml(t.title)}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #E2E8F0;color:#0284C7;font-weight:700;white-space:nowrap;">${escapeHtml(
          t.weightLabel
        )}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #E2E8F0;color:#334155;">${escapeHtml(
          t.summary
        )}</td>
      </tr>`
    )
    .join("");

  const sectionsHtml = pkg.summarySections
    .map(
      (sec) => `
      <div style="margin-bottom:18px;page-break-inside:avoid;">
        <h3 style="font-size:15px;color:#0F172A;margin:0 0 8px 0;border-left:4px solid #0086FF;padding-left:8px;">
          ${escapeHtml(sec.heading)}
        </h3>
        <ul style="margin:0;padding-left:20px;color:#1E293B;line-height:1.6;font-size:13px;">
          ${sec.bullets.map((b) => `<li style="margin-bottom:5px;">${escapeHtml(b)}</li>`).join("")}
        </ul>
        ${
          sec.highlightBox
            ? `<div style="margin-top:10px;background:#EFF6FF;border:1px solid #BFDBFE;border-radius:8px;padding:10px 12px;font-size:12.5px;color:#1E3A8A;">
                <strong>${escapeHtml(sec.highlightBox.title)}:</strong> ${escapeHtml(
                sec.highlightBox.content
              )}
              </div>`
            : ""
        }
      </div>`
    )
    .join("");

  const mindMapHtml = (pkg.mindMap.children ?? [])
    .map(
      (branch) => `
      <div style="margin-bottom:10px;padding:10px 12px;background:#F8FAFC;border:1px solid #CBD5E1;border-radius:8px;page-break-inside:avoid;">
        <div style="font-weight:700;color:#0F172A;font-size:13.5px;margin-bottom:4px;">▸ ${escapeHtml(
          branch.label
        )}</div>
        <ul style="margin:0;padding-left:18px;font-size:12.5px;color:#334155;line-height:1.5;">
          ${(branch.children ?? [])
            .map((leaf) => `<li>${escapeHtml(leaf.label)}</li>`)
            .join("")}
        </ul>
      </div>`
    )
    .join("");

  const lawsHtml = pkg.highlightedLaws
    .map(
      (law) => `
      <div style="margin-bottom:14px;padding:12px;border:1px solid #CBD5E1;border-radius:8px;page-break-inside:avoid;">
        <div style="font-size:11.5px;color:#0284C7;font-weight:700;text-transform:uppercase;">
          ${escapeHtml(law.diploma)} • ${escapeHtml(law.articleRef)}
        </div>
        <div style="font-size:14px;font-weight:700;color:#0F172A;margin:3px 0 8px 0;">
          ${escapeHtml(law.title)}
        </div>
        <div style="font-size:12.5px;color:#1E293B;line-height:1.65;white-space:pre-line;background:#FFFFFF;padding:8px;border-left:3px solid #F59E0B;">
          ${formatLawHtml(law.rawText)}
        </div>
        <div style="margin-top:8px;font-size:12px;color:#92400E;background:#FFFBEB;padding:7px 10px;border-radius:6px;">
          <strong>Alerta de Prova:</strong> ${escapeHtml(law.examTrapNote)}
        </div>
      </div>`
    )
    .join("");

  const checklistHtml = pkg.pdfChecklist
    .map(
      (item) =>
        `<li style="margin-bottom:6px;font-size:12.5px;color:#1E293B;">☐ ${escapeHtml(
          item
        )}</li>`
    )
    .join("");

  const sourcesHtml = pkg.openSources
    .map(
      (s) =>
        `<li style="margin-bottom:5px;font-size:12px;color:#334155;"><strong>${escapeHtml(
          s.title
        )}</strong> (${escapeHtml(s.provider)} — ${escapeHtml(
          s.license
        )}): <span style="color:#0284C7;">${escapeHtml(s.url)}</span></li>`
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <title>Apostila Tática — ${escapeHtml(pkg.discipline)} | Gabarito Livre</title>
  <style>
    @page { size: A4; margin: 14mm 15mm; }
    body {
      font-family: "Segoe UI", Inter, -apple-system, Roboto, Arial, sans-serif;
      color: #0F172A;
      background: #FFFFFF;
      margin: 0;
      padding: 0;
    }
    .toolbar {
      background: #0F172A;
      color: #FFFFFF;
      padding: 12px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: sticky;
      top: 0;
    }
    .btn {
      background: #0086FF;
      color: #FFFFFF;
      border: none;
      border-radius: 999px;
      padding: 8px 18px;
      font-weight: 600;
      font-size: 13px;
      cursor: pointer;
    }
    .container { max-width: 820px; margin: 24px auto; padding: 0 16px; }
    @media print {
      .toolbar { display: none !important; }
      .container { max-width: 100%; margin: 0; padding: 0; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <div style="font-size:13px;">
      <strong>Gabarito Livre</strong> • Apostila & Ficha Tática em PDF — ${escapeHtml(
        pkg.discipline
      )}
    </div>
    <button class="btn" onclick="window.print()">Imprimir / Salvar como PDF</button>
  </div>

  <div class="container">
    <div style="border-bottom:2px solid #0086FF;padding-bottom:12px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:flex-end;">
      <div>
        <div style="font-size:11px;font-weight:700;color:#0086FF;text-transform:uppercase;letter-spacing:0.06em;">
          GABARITO LIVRE • MATERIAL DE APOIO ABERTO (${escapeHtml(pkg.module)})
        </div>
        <h1 style="margin:4px 0 0 0;font-size:24px;color:#0F172A;">${escapeHtml(
          pkg.discipline
        )}</h1>
      </div>
      <div style="text-align:right;font-size:12px;color:#475569;">
        <strong>Bancas:</strong> ${escapeHtml(
          pkg.applicableBancas.map((b) => b.toUpperCase()).join(", ")
        )}<br/>
        Gerado em ${new Date().toLocaleDateString("pt-BR")}
      </div>
    </div>

    <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;padding:12px 14px;margin-bottom:20px;font-size:13px;line-height:1.55;">
      <strong>Visão Geral:</strong> ${escapeHtml(pkg.overview)}<br/>
      <strong style="color:#0284C7;">Direcionamento para Provas:</strong> ${escapeHtml(
        pkg.fgvAngle
      )}
    </div>

    <h2 style="font-size:16px;color:#0F172A;border-bottom:1px solid #CBD5E1;padding-bottom:5px;">
      1. Matriz de Tópicos Essenciais (Pareto 80/20)
    </h2>
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;margin-bottom:22px;">
      <thead>
        <tr style="background:#F1F5F9;text-align:left;">
          <th style="padding:8px 10px;border-bottom:2px solid #CBD5E1;">Tópico Prioritário</th>
          <th style="padding:8px 10px;border-bottom:2px solid #CBD5E1;">Peso</th>
          <th style="padding:8px 10px;border-bottom:2px solid #CBD5E1;">Foco de Estudo</th>
        </tr>
      </thead>
      <tbody>${topicsHtml}</tbody>
    </table>

    <h2 style="font-size:16px;color:#0F172A;border-bottom:1px solid #CBD5E1;padding-bottom:5px;">
      2. Resumo Direto Estruturado
    </h2>
    ${sectionsHtml}

    <h2 style="font-size:16px;color:#0F172A;border-bottom:1px solid #CBD5E1;padding-bottom:5px;">
      3. Mapa Mental Esquematizado
    </h2>
    ${mindMapHtml}

    <h2 style="font-size:16px;color:#0F172A;border-bottom:1px solid #CBD5E1;padding-bottom:5px;margin-top:20px;">
      4. Letra da Lei & Normas Grifadas
    </h2>
    ${lawsHtml}

    <h2 style="font-size:16px;color:#0F172A;border-bottom:1px solid #CBD5E1;padding-bottom:5px;margin-top:20px;">
      5. Checklist Pré-Prova & Fontes Oficiais Gratuitas
    </h2>
    <ul style="list-style:none;padding-left:4px;margin-bottom:14px;">${checklistHtml}</ul>
    <div style="font-size:12px;font-weight:700;color:#475569;margin-bottom:4px;">Repositórios Abertos Recomendados:</div>
    <ul style="margin:0;padding-left:18px;">${sourcesHtml}</ul>
  </div>

  <script>
    window.addEventListener('load', function() {
      setTimeout(function() { window.print(); }, 250);
    });
  </script>
</body>
</html>`;

  const win = window.open("", "_blank");
  if (!win) return;
  win.document.open();
  win.document.write(html);
  win.document.close();
}
