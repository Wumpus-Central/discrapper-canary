var l = n(477900),
    i = n(582128),
    s = n(435558),
    r = n.n(s),
    o = n(140735),
    a = n(770335),
    c = n(7584),
    u = n(336615),
    d = n(486020),
    m = n(690521),
    f = n(307731),
    g = n(348601);
let h = r().memoize(
        (e) =>
            `${e * f.he.NonDiversityPerRow}px ${e * Math.ceil(c.Ay.numNonDiversitySprites / f.he.NonDiversityPerRow)}px`,
    ),
    E = r().memoize(
        (e) => `${e * f.he.DiversityPerRow}px ${e * Math.ceil(c.Ay.numDiversitySprites / f.he.DiversityPerRow)}px`,
    ),
    p = new Set(),
    I = new Set(),
    A = new Set(),
    y = i.memo(function (e) {
        let t,
            { emoji: s, size: r, surrogateCodePoint: c, allowAnimatedEmoji: y, "aria-label": x } = e,
            S = s.type === a.i.UNICODE && !0 === s.useSpriteSheet ? s : null,
            C =
                null == S
                    ? null
                    : S.hasDiversity
                      ? n(12303)(`./spritesheet-${c}-${r}.png.js`).default
                      : n(145519)(`./spritesheet-emoji-${r}.png.js`).default,
            _ =
                ((t = i.useCallback(
                    (e) =>
                        null == C
                            ? () => {}
                            : (A.add(e),
                              p.has(C) ||
                                  I.has(C) ||
                                  (I.add(C),
                                  !(async function (e) {
                                      let t = new Image();
                                      ((t.src = e),
                                          await Promise.allSettled([t.decode()]),
                                          I.delete(e),
                                          p.add(e),
                                          A.forEach((e) => e()));
                                  })(C)),
                              () => {
                                  A.delete(e);
                              }),
                    [C],
                )),
                i.useSyncExternalStore(t, () => null == C || p.has(C)));
        if (null != S && null != C) {
            let e, t, n, i;
            return (0, l.jsx)("div", {
                className: g.x,
                style:
                    ((e = S.index ?? 0),
                    (n = (-e % (t = S.hasDiversity ? f.he.DiversityPerRow : f.he.NonDiversityPerRow)) * r),
                    (i = -Math.floor(e / t) * r),
                    {
                        backgroundImage: `url('${C}')`,
                        backgroundPosition: `${n}px ${i}px`,
                        backgroundSize: S.hasDiversity ? E(r) : h(r),
                        height: r,
                        width: r,
                    }),
                [u.J]: !_ || void 0,
                children: (0, l.jsx)(o.A, { children: x }),
            });
        }
        let j = null == s.id ? s.url : d.Ay.getEmojiURL({ id: s.id, animated: y && s.animated, size: 48 });
        return null == j ? null : (0, l.jsx)(u.A, { "aria-label": x, src: j, size: r, alt: (0, m.N)(s) ?? "" }, j);
    });
n.d(t, {}, { A: y });
