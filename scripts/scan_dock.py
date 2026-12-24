from PIL import Image
import numpy as np

for fn, label in [('uploads/image.webp', 'ref'), ('artifacts/current.png', 'cur')]:
    im = np.asarray(Image.open(fn).convert('RGB')).astype(int)
    print('=====', label)
    print(' pill col x=446 y651..657:', [(y, tuple(int(v) for v in im[y, 446])) for y in range(651, 658)])
    print(' pill col x=446 y676..681:', [(y, tuple(int(v) for v in im[y, 446])) for y in range(676, 682)])
    print(' pill row y=666 x431..437:', [(x, tuple(int(v) for v in im[666, x])) for x in range(431, 438)])
    print(' pill row y=666 x456..462:', [(x, tuple(int(v) for v in im[666, x])) for x in range(456, 463)])
    regs = {'cursor': (431, 463), 'frame': (462, 493), 'shape': (494, 523), 'pen': (524, 553), 'text': (553, 583), 'code': (583, 613)}
    for nm, (x0, x1) in regs.items():
        reg = im[654:680, x0:x1]
        br = reg.mean(axis=2)
        m = br > 60
        ys, xs = np.where(m)
        print('  icon', nm, 'x', xs.min() + x0, xs.max() + x0, 'y', ys.min() + 654, ys.max() + 654, 'n', int(m.sum()), 'peak', int(br.max()))
    # zoom text ink (bright, any hue)
    reg = im[657:676, 620:651]
    br = reg.mean(axis=2)
    m = br > 110
    ys, xs = np.where(m)
    print(' zoom text x', xs.min() + 620, xs.max() + 620, 'y', ys.min() + 657, ys.max() + 657, 'peak', tuple(int(v) for v in reg[np.unravel_index(np.argmax(br), br.shape)]))
    # chevron
    reg = im[658:675, 650:664]
    br = reg.mean(axis=2)
    m = br > 55
    ys, xs = np.where(m)
    if len(xs):
        print(' chevron x', xs.min() + 650, xs.max() + 650, 'y', ys.min() + 658, ys.max() + 658, 'peak', int(br.max()))
    # zoom pill bg extents (35,35,35)
    reg = im[645:690, 605:685]
    m = (np.abs(reg[:, :, 0] - 35) <= 5) & (np.abs(reg[:, :, 1] - 35) <= 5) & (np.abs(reg[:, :, 2] - 35) <= 5)
    ys, xs = np.where(m)
    print(' zoom bg x', xs.min() + 605, xs.max() + 605, 'y', ys.min() + 645, ys.max() + 645)
    # presence purple + white
    reg = im[620:662, 700:756]
    m = (reg[:, :, 2] > 140) & (reg[:, :, 0] > 70) & (reg[:, :, 2] > reg[:, :, 1] + 30)
    ys, xs = np.where(m)
    print(' purple x', xs.min() + 700, xs.max() + 700, 'y', ys.min() + 620, ys.max() + 620)
    rows = np.where(m.sum(axis=1) > 16)[0]
    xs2 = np.where(m[rows.min():rows.max() + 1].any(axis=0))[0]
    print(' tag bg x', xs2.min() + 700, xs2.max() + 700, 'y', rows.min() + 620, rows.max() + 620)
