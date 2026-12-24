from PIL import Image
import numpy as np

def runs(idx, gap=1):
    if len(idx) == 0:
        return []
    out = []
    s = p = idx[0]
    for v in idx[1:]:
        if v - p > gap:
            out.append((int(s), int(p)))
            s = v
        p = v
    out.append((int(s), int(p)))
    return out

def bands(mask_rows, off=0, gap=1, minh=0):
    return [(a + off, b + off) for a, b in runs(np.where(mask_rows)[0], gap) if b - a >= minh]

def report(fn, label, dock=True):
    im = np.asarray(Image.open(fn).convert('RGB')).astype(int)
    print('=====', label)
    # badge
    reg = im[589:610, 500:600]
    m = (reg[:, :, 2] > reg[:, :, 0] + 60)
    ys, xs = np.where(m)
    print(' badge x', xs.min() + 500, xs.max() + 500, 'y', ys.min() + 589, ys.max() + 589)
    # stage header ink
    reg = im[132:152, 276:830]
    br = reg.mean(axis=2)
    m = br > 45
    cols = np.where(m.any(axis=0))[0]
    print(' header clusters', [(a + 276, b + 276) for a, b in runs(cols, 3)])
    reg = im[132:152, 805:830]
    br = reg.mean(axis=2)
    ys, xs = np.where(br > 45)
    if len(xs):
        print(' plus ink x', xs.min() + 805, xs.max() + 805, 'y', ys.min() + 132, ys.max() + 132, 'peak', tuple(int(v) for v in reg[np.unravel_index(np.argmax(br), br.shape)]))
    reg = im[132:152, 278:292]
    br = reg.mean(axis=2)
    ys, xs = np.where(br > 60)
    if len(xs):
        print(' preview ink x', xs.min() + 278, xs.max() + 278, 'y', ys.min() + 132, ys.max() + 132)
    reg = im[132:152, 294:312]
    br = reg.mean(axis=2)
    ys, xs = np.where(br > 45)
    if len(xs):
        print(' sparkle ink x', xs.min() + 294, xs.max() + 294, 'y', ys.min() + 132, ys.max() + 132)
    # sidebar colors
    print(' sidebar samples:', [(y, tuple(int(v) for v in im[y, 320]), tuple(int(v) for v in im[y, 395])) for y in [160, 180, 200, 230, 260, 300, 340, 380, 420, 450, 470, 490]])
    # row 12 fade
    print(' row12 max:', [(y, int(im[y, 300:398].mean(axis=1).max())) for y in range(494, 520, 2)])
    # footer texts
    for nm, (y0, y1) in {'support': (512, 531), 'settings': (531, 550)}.items():
        reg = im[y0:y1, 282:398]
        br = reg.mean(axis=2)
        m = br > 62
        if m.any():
            ys, xs = np.where(m)
            cols = np.where(m.any(axis=0))[0]
            print(' ', nm, 'ink x', xs.min() + 282, xs.max() + 282, 'y', ys.min() + y0, ys.max() + y0, 'cl', [(a + 282, b + 282) for a, b in runs(cols, 2)], 'peak', tuple(int(v) for v in reg[np.unravel_index(np.argmax(br), br.shape)]))
    # chip
    reg = im[170:181, 430:514]
    br = reg.mean(axis=2)
    m = br > 45
    ys, xs = np.where(m)
    print(' chip text x', xs.min() + 430, xs.max() + 430, 'y', ys.min() + 170, ys.max() + 170, 'peak', tuple(int(v) for v in reg[np.unravel_index(np.argmax(br), br.shape)]))
    reg = im[169:181, 413:431]
    br = reg.mean(axis=2)
    m = (br > 45) | (reg.max(axis=2) - reg.min(axis=2) > 40)
    ys, xs = np.where(m)
    print(' chip glyph x', xs.min() + 413, xs.max() + 413, 'y', ys.min() + 169, ys.max() + 169, 'peak', int(br.max()))
    # header buttons
    reg = im[164:184, 622:660]
    m = (reg[:, :, 2] > 170) & (reg[:, :, 0] < 70) & (reg[:, :, 1] < 140)
    cols = np.where(m.any(axis=0))[0]
    rows = np.where(m.any(axis=1))[0]
    print(' header btns cols', [(a + 622, b + 622) for a, b in runs(cols, 1)], 'rows', rows.min() + 164, rows.max() + 164)
    # title text
    reg = im[374:384, 473:594]
    br = reg.mean(axis=2)
    m = br > 100
    ys, xs = np.where(m)
    print(' title text x', xs.min() + 473, xs.max() + 473, 'y', ys.min() + 374, ys.max() + 374, 'n', int(m.sum()), 'peak', int(br.max()))
    # copy rows
    for y in range(388, 406):
        seg = im[y, 439:629].mean(axis=1)
        n = int((seg > 52).sum())
        if n:
            print('   copy row', y, 'n>52', n, 'max', int(seg.max()))
    if dock:
        # dock: bbox of #171717-ish (not #0d0d0d)
        reg = im[640:695, 415:690]
        m = (reg.mean(axis=2) > 16) & (reg.mean(axis=2) < 60)
        ys, xs = np.where(m)
        print(' dock-ish bbox x', xs.min() + 415, xs.max() + 415, 'y', ys.min() + 640, ys.max() + 640)
        # blue active pill
        m = (reg[:, :, 2] > 180) & (reg[:, :, 0] < 80) & (reg[:, :, 1] < 160)
        ys, xs = np.where(m)
        if len(xs):
            print(' active pill x', xs.min() + 415, xs.max() + 415, 'y', ys.min() + 640, ys.max() + 640)
        # tool icon ink (cols) in row band
        band = im[658:676, 460:615].mean(axis=2)
        cols = np.where((band > 55).any(axis=0))[0]
        print(' tool ink clusters', [(a + 460, b + 460) for a, b in runs(cols, 2)])
        # zoom pill: pixels around #232323
        reg2 = im[645:690, 605:680]
        m = (np.abs(reg2[:, :, 0] - 35) <= 4) & (np.abs(reg2[:, :, 1] - 35) <= 4) & (np.abs(reg2[:, :, 2] - 35) <= 4)
        ys, xs = np.where(m)
        if len(xs):
            print(' zoom pill bbox x', xs.min() + 605, xs.max() + 605, 'y', ys.min() + 645, ys.max() + 645)
        # amber text
        reg3 = im[652:680, 612:672]
        m = (reg3[:, :, 0] > 140) & (reg3[:, :, 0] - reg3[:, :, 2] > 50)
        ys, xs = np.where(m)
        if len(xs):
            print(' amber ink x', xs.min() + 612, xs.max() + 612, 'y', ys.min() + 652, ys.max() + 652)
        # chevron grey ink inside zoom pill right part
        seg = im[658:676, 650:666].mean(axis=2)
        ys, xs = np.where(seg > 70)
        if len(xs):
            print(' chevron ink x', xs.min() + 650, xs.max() + 650, 'y', ys.min() + 658, ys.max() + 658)
        # presence purple
        reg4 = im[615:670, 690:780]
        m = (reg4[:, :, 2] > 150) & (reg4[:, :, 0] > 70) & (reg4[:, :, 1] < 110)
        ys, xs = np.where(m)
        if len(xs):
            print(' purple ink x', xs.min() + 690, xs.max() + 690, 'y', ys.min() + 615, ys.max() + 615)
        # tag bg: strong purple wide region rows
        m2 = m & (reg4[:, :, 0] > 100) & (reg4[:, :, 0] < 150)
        rows = np.where(m2.sum(axis=1) > 15)[0]
        if len(rows):
            xs2 = np.where(m2[rows.min():rows.max() + 1].any(axis=0))[0]
            print(' tag bg x', xs2.min() + 690, xs2.max() + 690, 'y', rows.min() + 615, rows.max() + 615)

if __name__ == '__main__':
    import sys
    report('uploads/image.webp', 'ref')
    report('artifacts/current.png', 'cur')
