var i = n(477900),
    l = n(582128),
    s = n(435558),
    r = n.n(s),
    o = n(140735),
    a = n(770335),
    c = n(7584),
    u = n(336615),
    d = n(486020),
    m = n(690521),
    f = n(307731),
    h = n(348601);
let g = r().memoize(
        (e) =>
            `${e * f.he.NonDiversityPerRow}px ${e * Math.ceil(c.Ay.numNonDiversitySprites / f.he.NonDiversityPerRow)}px`,
    ),
    E = r().memoize(
        (e) => `${e * f.he.DiversityPerRow}px ${e * Math.ceil(c.Ay.numDiversitySprites / f.he.DiversityPerRow)}px`,
    ),
    p = new Set(),
    I = new Set(),
    A = new Set(),
    y = l.memo(function (e) {
        let t,
            { emoji: s, size: r, surrogateCodePoint: c, allowAnimatedEmoji: y, "aria-label": x } = e,
            _ = s.type === a.i.UNICODE && !0 === s.useSpriteSheet ? s : null,
            j =
                null == _
                    ? null
                    : _.hasDiversity
                      ? n(12303)(`./spritesheet-${c}-${r}.png.js`).default
                      : n(145519)(`./spritesheet-emoji-${r}.png.js`).default,
            C =
                ((t = l.useCallback(
                    (e) =>
                        null == j
                            ? () => {}
                            : (A.add(e),
                              p.has(j) ||
                                  I.has(j) ||
                                  (I.add(j),
                                  !(async function (e) {
                                      let t = new Image();
                                      ((t.src = e),
                                          await Promise.allSettled([t.decode()]),
                                          I.delete(e),
                                          p.add(e),
                                          A.forEach((e) => e()));
                                  })(j)),
                              () => {
                                  A.delete(e);
                              }),
                    [j],
                )),
                l.useSyncExternalStore(t, () => null == j || p.has(j)));
        if (null != _ && null != j) {
            let e, t, n, l;
            return (0, i.jsx)("div", {
                className: h.x,
                style:
                    ((e = _.index ?? 0),
                    (n = (-e % (t = _.hasDiversity ? f.he.DiversityPerRow : f.he.NonDiversityPerRow)) * r),
                    (l = -Math.floor(e / t) * r),
                    {
                        backgroundImage: `url('${j}')`,
                        backgroundPosition: `${n}px ${l}px`,
                        backgroundSize: _.hasDiversity ? E(r) : g(r),
                        height: r,
                        width: r,
                    }),
                [u.J]: !C || void 0,
                children: (0, i.jsx)(o.A, { children: x }),
            });
        }
        let N = null == s.id ? s.url : d.Ay.getEmojiURL({ id: s.id, animated: y && s.animated, size: 48 });
        return null == N ? null : (0, i.jsx)(u.A, { "aria-label": x, src: N, size: r, alt: (0, m.N)(s) ?? "" }, N);
    });
n.d(t, {}, { A: y });
