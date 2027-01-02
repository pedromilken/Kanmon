"""Material para os especialistas: uma planilha Excel por idioma, com as dúvidas abertas no topo e instruções curtas.

Uso:
  python tools/material_especialistas.py gerar            gera auditoria/humana/para-enviar/kanmon-revisao-<código>-<idioma>.xlsx
  python tools/material_especialistas.py gerar bn hi      só alguns idiomas
  python tools/material_especialistas.py ler arquivo.xlsx converte a planilha devolvida em CSV, em auditoria/humana/preenchidas/

Rode antes `node tools/auditar.js`, que atualiza as planilhas de base em auditoria/humana/planilhas/.
Precisa do pacote openpyxl (pip install openpyxl).

Ordem das linhas na planilha:
  1  dúvida aberta: a auditoria por modelos não soube decidir e deixou para o falante nativo
  2  linha alterada depois da auditoria por modelos: precisa de confirmação
  3  conferência geral: todas as outras
"""
import csv, re, sys, pathlib, datetime
from openpyxl import Workbook, load_workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = pathlib.Path(__file__).resolve().parent.parent
A = ROOT / "auditoria"
OUT = A / "humana" / "para-enviar"
NOMES = {"ja": "japones", "zh": "mandarim", "ko": "coreano", "fil": "tagalo", "en": "ingles", "es": "espanhol", "fr": "frances", "de": "alemao",
         "ru": "russo", "hi": "hindi", "ur": "urdu", "bn": "bengali", "mr": "marati", "pa": "punjabi", "tr": "turco", "id": "indonesio",
         "vi": "vietnamita", "ar": "arabe", "ta": "tamil", "te": "telugo"}
TITULO = {"ja": "japonês", "zh": "mandarim", "ko": "coreano", "fil": "tagalo", "en": "inglês", "es": "espanhol", "fr": "francês", "de": "alemão",
          "ru": "russo", "hi": "hindi", "ur": "urdu", "bn": "bengali", "mr": "marati", "pa": "punjabi", "tr": "turco", "id": "indonésio",
          "vi": "vietnamita", "ar": "árabe padrão", "ta": "tâmil", "te": "télugo"}
RTL = {"ar", "ur"}
NOTA = {"ar": "As leituras em letras latinas foram todas refeitas à mão num só padrão (vogais longas dobradas, ʿ para ع, ʾ para ء, consoantes enfáticas com ponto). Confira-as com atenção especial.",
        "ta": "As leituras em letras latinas são geradas por regra a partir da escrita. Confira se correspondem à pronúncia, sobretudo nas consoantes entre vogais e depois de nasal.",
        "te": "As leituras em letras latinas são geradas por regra a partir da escrita. Confira se correspondem à pronúncia.",
        "fil": "A tabela do baybayin foi refeita depois da auditoria. Confira os sinais e as leituras."}
P1, P2, P3 = "1 · dúvida aberta", "2 · alterada após auditoria", "3 · conferência geral"
COLS = [("Prioridade", 16), ("Identificador", 20), ("Nível", 8), ("Lição", 24), ("Tipo", 15), ("Texto no idioma", 38), ("Leitura", 28),
        ("Português", 44), ("Contexto", 34), ("Pergunta para você", 46), ("Está certo?", 12), ("Correção", 36), ("Comentário", 40)]
FONT = "Arial"


def read_csv(p):
    with open(p, encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


def perguntas(lang):
    """Prioridade e pergunta de cada linha, a partir das decisões e do registro de correções."""
    q = {}
    corr = A / "evolucao" / "correcoes.csv"
    if corr.exists():
        for r in read_csv(corr):
            if r.get("idioma") != lang:
                continue
            for i in re.split(r",\s*| e (?=[a-z]+\d|deck\.|dlg|cult\.|alfa\.)", r.get("id", "")):
                i = i.strip()
                if i:
                    q[i] = (P2, "Esta linha foi alterada depois de uma auditoria feita por modelos de IA. Confirme se está correta agora. Motivo da alteração: " + (r.get("observacao") or r.get("obs") or "").strip())
    dec = A / "triagem" / "decisoes.csv"
    if dec.exists():
        last = {}
        for r in read_csv(dec):
            if r["idioma"] == lang and (r["id"] not in last or r["data"] >= last[r["id"]]["data"]):
                last[r["id"]] = r
        for i, r in last.items():
            if r["decisao"] == "especialista":
                q[i] = (P1, "Dúvida que ficou para você: " + r["motivo"])
    return q


def gerar(lang):
    base = A / "humana" / "planilhas" / f"kanmon-revisao-{lang}.csv"
    rows = read_csv(base)
    q = perguntas(lang)
    ids = {r["id"] for r in rows}
    lines = []
    for n, r in enumerate(rows):
        pr, pg = q.get(r["id"], (P3, ""))
        lines.append((pr, n, r, pg))
    lines.sort(key=lambda x: (x[0], x[1]))
    wb = Workbook()
    ws0 = wb.active
    ws0.title = "Leia primeiro"
    ws = wb.create_sheet("Revisão")
    thin = Side(style="thin", color="D0D0D0")
    box = Border(left=thin, right=thin, top=thin, bottom=thin)
    head_fill, in_fill = PatternFill("solid", fgColor="1F2A44"), PatternFill("solid", fgColor="FFF6CC")
    p_fill = {P1: PatternFill("solid", fgColor="FBE3E0"), P2: PatternFill("solid", fgColor="E6EEF9")}
    for c, (name, w) in enumerate(COLS, 1):
        cell = ws.cell(row=1, column=c, value=name)
        cell.font = Font(name=FONT, bold=True, color="FFFFFF", size=10)
        cell.fill = head_fill
        cell.alignment = Alignment(wrap_text=True, vertical="center")
        ws.column_dimensions[cell.column_letter].width = w
    for i, (pr, _, r, pg) in enumerate(lines, 2):
        vals = [pr, r["id"], r["nivel"], r["portao"], r["tipo"], r["texto_no_idioma"], r["leitura"], r["portugues"], r["contexto"], pg, None, None, None]
        for c, v in enumerate(vals, 1):
            cell = ws.cell(row=i, column=c, value=v if v != "" else None)
            cell.font = Font(name=FONT, size=12 if c == 6 else 10)
            cell.alignment = Alignment(wrap_text=True, vertical="top", readingOrder=2 if (c == 6 and lang in RTL) else 0,
                                       horizontal="right" if (c == 6 and lang in RTL) else None)
            cell.border = box
            if c >= 11:
                cell.fill = in_fill
            elif c == 1 and pr in p_fill:
                cell.fill = p_fill[pr]
    last = len(lines) + 1
    dv = DataValidation(type="list", formula1='"sim,não"', allow_blank=True, showErrorMessage=True, errorTitle="Valor não aceito", error="Escolha sim ou não.")
    ws.add_data_validation(dv)
    dv.add(f"K2:K{last}")
    ws.freeze_panes = "C2"
    ws.auto_filter.ref = f"A1:M{last}"
    ws.row_dimensions[1].height = 30
    # ---- instruções ----
    ws0.column_dimensions["A"].width = 34
    ws0.column_dimensions["B"].width = 92
    n1, n2 = sum(1 for x in lines if x[0] == P1), sum(1 for x in lines if x[0] == P2)
    bold, norm = Font(name=FONT, bold=True, size=11), Font(name=FONT, size=11)
    txt = [
        ("t", f"Kanmon: revisão de {TITULO[lang]}", ""),
        ("", "O que é", "O Kanmon é uma ferramenta gratuita para brasileiros estudarem idiomas. O conteúdo foi escrito com apoio de IA e ainda não foi conferido por falante nativo. A sua revisão é o que falta para isso."),
        ("", "O que fazer", "Na aba Revisão, em cada linha, confira o texto no idioma, a leitura em letras latinas e a tradução. Depois preencha as três colunas amarelas."),
        ("", "Está certo?", "Escolha sim ou não."),
        ("", "Correção", "Se respondeu não, escreva aqui a forma correta, no idioma."),
        ("", "Comentário", "Opcional: o motivo, ou outra forma que também seria aceita. Pode ser em português ou inglês."),
        ("", "Por onde começar", f"As linhas já estão em ordem de importância. Prioridade 1 ({n1} linhas): dúvidas que a auditoria não soube decidir; a pergunta está na coluna Pergunta para você. Prioridade 2 ({n2} linhas): linhas alteradas depois da auditoria, que precisam de confirmação. Prioridade 3: conferência geral."),
        ("", "O que conta como erro", "Ortografia, gramática, palavra que um nativo não usaria ali, leitura que não corresponde ao texto, tradução errada, regra explicada de modo errado, fato histórico ou cultural errado."),
        ("", "O que não é erro", "Forma regional aceita: marque sim e diga no comentário de onde ela é. Preferência de estilo sem erro: marque sim."),
        ("", "Perguntas", "Nas linhas de tipo completar, o texto é a resposta certa e o contexto traz as opções erradas. Avise se alguma opção errada também serviria."),
        ("", "Montar a frase", "O texto é a ordem principal, e o contexto lista outras ordens já aceitas. Avise se houver mais uma ordem natural, sem ênfase especial."),
        ("", "Pode parar quando quiser", "Não precisa rever tudo. Salve o arquivo e devolva; linhas em branco são entendidas como não revistas."),
    ] + ([("", "Atenção neste idioma", NOTA[lang])] if lang in NOTA else []) + [
        ("", "Seu nome ou um código", None),
        ("", "Linhas na planilha", f"=COUNTA('Revisão'!B2:B{last})"),
        ("", "Linhas já revistas", f"=COUNTA('Revisão'!K2:K{last})"),
        ("", "Prioridade 1 já revista", f"=COUNTIFS('Revisão'!A2:A{last},\"1*\",'Revisão'!K2:K{last},\"<>\")"),
        ("t", "Exemplo de preenchimento", ""),
        ("", "Linha certa", "Está certo? sim"),
        ("", "Linha com erro", "Está certo? não · Correção: a forma correta, no idioma · Comentário: o verbo não concorda com o sujeito"),
        ("", "Forma regional", "Está certo? sim · Comentário: usado no sul; no norte diz-se de outro modo"),
        ("t", "In English", ""),
        ("", "What to do", "In the Revisão tab, check each row: the text in the language, its Latin-letter reading and the Portuguese translation. Fill the three yellow columns: Está certo? (sim = yes, não = no), Correção (the correct form) and Comentário (optional, Portuguese or English)."),
        ("", "Order", "Rows are sorted by priority. 1 = open questions for you (see the column Pergunta para você). 2 = rows changed after an AI audit, to be confirmed. 3 = general check. You can stop at any point and send the file back."),
        ("", "Gerado em", datetime.date.today().isoformat() + ", de auditoria/humana/planilhas/, por tools/material_especialistas.py"),
    ]
    for i, (kind, a, b) in enumerate(txt, 1):
        ca, cb = ws0.cell(row=i, column=1, value=a), ws0.cell(row=i, column=2, value=b)
        ca.font = Font(name=FONT, bold=True, size=14 if kind == "t" else 11)
        cb.font = norm
        ca.alignment = Alignment(vertical="top", wrap_text=True)
        cb.alignment = Alignment(vertical="top", wrap_text=True, horizontal="left")
        if a == "Seu nome ou um código":
            cb.fill = in_fill
            cb.border = box
    OUT.mkdir(parents=True, exist_ok=True)
    f = OUT / f"kanmon-revisao-{lang}-{NOMES[lang]}.xlsx"
    wb.save(f)
    fora = sorted(i for i in q if i not in ids)
    return f, len(lines), n1, n2, fora


def ler(path):
    path = pathlib.Path(path)
    m = re.search(r"kanmon-revisao-([a-z]+)", path.name)
    if not m:
        sys.exit("O nome do arquivo precisa começar por kanmon-revisao-<código>.")
    lang = m.group(1)
    wb = load_workbook(path, data_only=True)
    ws, ws0 = wb["Revisão"], wb["Leia primeiro"]
    nome = ""
    for r in ws0.iter_rows(min_col=1, max_col=2, values_only=True):
        if r[0] == "Seu nome ou um código":
            nome = str(r[1] or "").strip()
    base = {r["id"]: r for r in read_csv(A / "humana" / "planilhas" / f"kanmon-revisao-{lang}.csv")}
    head = ["id", "nivel", "portao", "tipo", "texto_no_idioma", "leitura", "portugues", "contexto", "ok", "correcao", "comentario", "veredito", "tambem_serve", "revisor"]
    out, n, mudou = [], 0, 0
    for r in ws.iter_rows(min_row=2, values_only=True):
        i = r[1]
        if not i:
            continue
        ok, cor, com = (str(x).strip() if x is not None else "" for x in (r[10], r[11], r[12]))
        if not (ok or cor or com):
            continue
        n += 1
        b = base.get(i)
        if b is None or (b["texto_no_idioma"] or "") != (str(r[5]) if r[5] is not None else ""):
            mudou += 1
            com = (com + " " if com else "") + "[atenção: esta linha mudou no conteúdo depois que a planilha foi gerada]"
        out.append([i, r[2] or "", r[3] or "", r[4] or "", r[5] or "", r[6] or "", r[7] or "", r[8] or "", ok, cor, com, "", "", nome])
    dest = A / "humana" / "preenchidas"
    dest.mkdir(parents=True, exist_ok=True)
    tag = re.sub(r"[^a-z0-9]+", "-", nome.lower()).strip("-") or "sem-nome"
    f = dest / f"kanmon-revisao-{lang}-{tag}.csv"
    with open(f, "w", encoding="utf-8-sig", newline="") as fh:
        w = csv.writer(fh, quoting=csv.QUOTE_ALL)
        w.writerow(head)
        w.writerows(out)
    print(f"{n} linhas revistas por {nome or 'revisor sem nome'} -> {f.relative_to(ROOT)}" + (f"; {mudou} delas mudaram no conteúdo desde então" if mudou else ""))
    print("Próximo passo: node tools/aplicar_revisao.js " + str(f.relative_to(ROOT)).replace("\\", "/"))


if __name__ == "__main__":
    a = sys.argv[1:]
    if a and a[0] == "ler" and len(a) > 1:
        ler(a[1])
    elif a and a[0] == "gerar":
        langs = a[1:] or sorted(NOMES)
        for l in langs:
            f, n, n1, n2, fora = gerar(l)
            print(f"{l:4} {n:4} linhas; {n1:2} dúvidas abertas; {n2:3} alteradas após auditoria -> {f.relative_to(ROOT)}" + (f" | {len(fora)} itens registrados não existem mais na planilha" if fora else ""))
    else:
        print(__doc__)
