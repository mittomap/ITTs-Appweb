#!/usr/bin/env python3
"""Đọc 50 đề APTIS của trung tâm (thư mục Drive "Mock Test Aptis"), lấy phần OLMS chưa có: Core và Đọc Part 4.
Dùng: python3 -I scripts/olms/doc-drive-aptis.py <thư mục chứa TTnn_De-hoc-vien.docx và TTnn_Ban-giao-vien.docx, tên file gì cũng được>
Kiểm rồi ghi scripts/olms/aptis-bo-sung.json (de.js và bo-sung.js ghép vào đề). Sai chỗ nào thì báo, không ghi.
Số đề, đáp án lấy hai nguồn trong bản giáo viên (bảng đáp án nhanh và phần giải thích), hai nơi phải khớp nhau và khớp chữ trong bản học viên."""
import glob, json, os, re, sys, zipfile
import xml.etree.ElementTree as ET

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
loi = []


def chu(p):
    return ''.join((r.text or '') if r.tag == W + 't' else '\t' if r.tag == W + 'tab' else '\n' if r.tag == W + 'br' else '' for r in p.iter())


def o(c):
    return ' / '.join(x for x in (chu(p).strip() for p in c.iter(W + 'p')) if x)


def docx(f):
    b = ET.fromstring(zipfile.ZipFile(f).read('word/document.xml')).find(W + 'body')
    L = []
    for e in b:
        if e.tag == W + 'p':
            if chu(e).strip():
                L.append(chu(e).strip())
        elif e.tag == W + 'tbl':
            L += ['<T>'] + ['| ' + ' | '.join(o(c) for c in r.findall(W + 'tc')) for r in e.findall(W + 'tr')] + ['</T>']
    return '\n'.join(L)


def hang(l):
    return [x.strip() for x in re.split(r' ?\| ?', l)[1:]]


def bang(s, dau):
    t = s[s.index(dau):]
    return t[:t.index('</T>')].strip().split('\n')[1:]


def core(h, g, dg, dv, L):
    s = h[h.index('Grammar (25'):h.index('Vocabulary (25')]
    E = {}
    for l in bang(g, '| Câu | Đáp án'):
        m = re.match(r'\| (\d+) \| ([ABC])\. (.*?) \| (.*) \| [ABC][012][^|]*$', l)
        if m:
            E[int(m[1])] = (m[2], m[3].strip(), m[4].strip())
        else:
            L('giải thích ngữ pháp không đọc được: ' + l)
    G = []
    for p in re.split(r'\n(?=(?:0[1-9]|1\d|2[0-5]) )', s)[1:]:
        m = re.match(r'(\d\d) ([\s\S]+?)\nA\. (.+)\nB\. (.+)\nC\. (.+)\s*$', p)
        if not m or int(m[1]) not in E:
            L('câu ngữ pháp không đọc được: ' + p[:80])
            continue
        i, op = int(m[1]), [m[j].strip() for j in (3, 4, 5)]
        a = 'ABC'.index(dg[i])
        if E[i][0] != dg[i] or E[i][1].replace('’', "'") != op[a].replace('’', "'"):
            L(f'ngữ pháp câu {i}: đáp án lệch')
        if len(set(op)) < 3 or '___' not in m[2]:
            L(f'ngữ pháp câu {i}: trùng phương án hoặc thiếu chỗ trống')
        G.append([re.sub('_{3,}', '____', m[2].strip()), op, a, E[i][2]])
    if len(G) != 25:
        L(f'ngữ pháp có {len(G)} câu')
    v = h[h.index('Vocabulary (25'):]
    v = v[:v.index('Reading / Instructions')]
    V = []
    bo = re.findall(r'\n(0[1-5]) (.+)\n<T>\n([\s\S]+?)</T>', v)
    gt = bang(g, '| Task | Dạng')
    if len(bo) != 5 or len(gt) != 5:
        L('từ vựng không đủ 5 nhóm')
    for (no, dan, b), e in zip(bo, gt):
        Q, K, vd = {}, {}, ''
        for l in b.strip().split('\n'):
            c = hang(l)
            m = re.match(r'(\d+)\. *(.+)$', c[0])
            if m and m[1] == '0':
                vd = m[2].replace('(Example)', '').strip()
            elif m:
                Q[int(m[1])] = re.sub('_{3,}', '____', m[2].strip())
            m = re.match(r'([A-L])\s+(.+)$', c[1]) if len(c) > 1 else None
            if m:
                K[m[1]] = m[2].strip()
        if vd:
            K.pop('L', None)
        if len(Q) != 5 or len(set(K.values())) != 10:
            L(f'từ vựng nhóm {no}: {len(Q)} câu, {len(K)} từ')
        for q in Q:
            m = re.search(rf'(?:^|[ ;]){q}\b *[^→;]*→ *([A-K]) +([^;|]+)', hang(e)[2])
            if not m or m[1] != dv[q] or m[2].strip() != K.get(dv[q]):
                L(f'từ vựng câu {q}: đáp án lệch')
        if len({dv[q] for q in Q}) != 5:
            L(f'từ vựng nhóm {no}: trùng đáp án')
        kieu = {'01': 'trai' if 'opposite' in dan else 'dong', '02': 'cau', '03': 'nghia', '04': 'cau', '05': 'ghep'}[no]
        V.append([kieu, list(K.values()), [[Q[q], list(K).index(dv[q])] for q in Q]])
    return {'G': G, 'V': V}


def part4(h, g, dr, L):
    r = h[h.index('Reading (29'):]
    a, b = r[r.rindex('\n05 Read the text below'):].split('\nHeadings\n', 1)
    b = b[:b.index('</T>')]
    H = dict(re.findall(r'\| ([A-HJ]) \| (.+)', b))
    ln = a.strip().split('\n')[1:]
    P = [re.sub(r'^\d\. ', '', x) for i, x in enumerate(ln[2:]) if x.startswith(f'{i}. ')]
    if ''.join(H) != 'ABCDEFGHJ' or len(P) != 8 or len(ln) != 10:
        L('Đọc Part 4 không đủ 8 đoạn, 8 tiêu đề và 1 ví dụ')
    ex = re.search(r'\nPart 4: (23 .+)', g)[1]
    E = {int(m[1]): (m[2], m[3]) for m in re.finditer(r'(2[3-9]) ([A-H]) \(((?:[^()]|\([^()]*\))*)\)', ex)}
    if len(E) != 7 or any(E[q][0] != dr[q] for q in E) or len({x[0] for x in E.values()}) != 7:
        L('Đọc Part 4: đáp án lệch hoặc trùng')
    return {'ten': ln[0], 'vd': H.get('J', '').replace('(Example)', '').strip(), 'doan': P, 'td': [H[x] for x in 'ABCDEFGH'],
            'a': ['ABCDEFGH'.index(dr[q]) for q in range(23, 30)], 'ex': [E[q][1][:1].upper() + E[q][1][1:] for q in range(23, 30) if q in E]}


# 28 đề viết năm bằng chữ như lời đọc ("nineteen thirties"): bài đọc in trên giấy thì ghi bằng số
MOT = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
CHUC = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()


def nam(s):
    tk = {'fifteen': 15, 'sixteen': 16, 'seventeen': 17, 'eighteen': 18, 'nineteen': 19, 'twenty': 20}
    chuc = '|'.join(CHUC)
    don = '|'.join(MOT[1:10])
    r = re.compile(rf"\b({'|'.join(tk)}) (?:(hundreds)|(twenties|{'|'.join(c[:-1] + 'ies' for c in CHUC[1:])})|({chuc})(?:-({don}))?|oh ({don})|({'|'.join(MOT[10:])})|(hundred)(?: and ({don}|{'|'.join(MOT[10:])}))?)\b(?!-)", re.I)

    def doi(m):
        c = str(tk[m[1].lower()])
        x = lambda i: m[i].lower()
        if m[2]:
            return c + '00s'
        if m[3]:
            return f"{c}{CHUC.index(x(3)[:-3] + 'y') + 2}0s"
        if m[4]:
            return f"{c}{(CHUC.index(x(4)) + 2) * 10 + (MOT.index(x(5)) if m[5] else 0)}"
        if m[8]:
            return f"{c}{MOT.index(x(9)) if m[9] else 0:02d}"
        return f'{c}{MOT.index(x(6) if m[6] else x(7)):02d}'
    return r.sub(doi, s)


def main():
    De, Gv = {}, {}
    for f in glob.glob(os.path.join(sys.argv[1], '*.docx')):
        s = docx(f)
        m = re.search(r'(?:Practice Test|trung tâm số) *(\d+)', s)
        if m:
            (Gv if 'Bản giáo viên' in s[:300] else De)[int(m[1])] = s
    ra = {}
    for n in sorted(set(De) | set(Gv)):
        k = f'{n:02d}'
        L = lambda x: loi.append(f'Đề {k}: {x}')
        if n not in De or n not in Gv:
            L('thiếu bản học viên hoặc bản giáo viên')
            continue
        d = ({}, {}, {})
        for l in bang(Gv[n], '| Grammar | Vocabulary'):
            c = hang(l)
            for j in range(3):
                if len(c) > j * 2 + 1 and c[j * 2]:
                    d[j][int(c[j * 2])] = c[j * 2 + 1]
        if [len(x) for x in d] != [25, 25, 29]:
            L('bảng đáp án nhanh không đủ câu')
            continue
        ra[k] = {**core(De[n], Gv[n], d[0], d[1], L), 'P4': part4(De[n], Gv[n], d[2], L)}
    for v in ra.values():
        v['P4']['doan'] = [nam(x) for x in v['P4']['doan']]
    if loi or not ra:
        sys.exit('\n'.join(loi[:40]) or 'Không thấy đề nào.')
    f = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'aptis-bo-sung.json')
    with open(f, 'w', encoding='utf-8') as w:
        w.write('{\n' + ',\n'.join(f'"{k}": ' + json.dumps(v, ensure_ascii=False, separators=(',', ':')) for k, v in ra.items()) + '\n}\n')
    print(f'{len(ra)} đề, ghi {f}')


main()
