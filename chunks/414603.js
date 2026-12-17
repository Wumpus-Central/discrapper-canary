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
            C = s.type === a.i.UNICODE && !0 === s.useSpriteSheet ? s : null,
            _ =
                null == C
                    ? null
                    : C.hasDiversity
                      ? n(12303)(`./spritesheet-${c}-${r}.png.js`).default
                      : n(145519)(`./spritesheet-emoji-${r}.png.js`).default,
            j =
                ((t = l.useCallback(
                    (e) =>
                        null == _
                            ? () => {}
                            : (A.add(e),
                              p.has(_) ||
                                  I.has(_) ||
                                  (I.add(_),
                                  !(async function (e) {
                                      let t = new Image();
                                      ((t.src = e),
                                          await Promise.allSettled([t.decode()]),
                                          I.delete(e),
                                          p.add(e),
                                          A.forEach((e) => e()));
                                  })(_)),
                              () => {
                                  A.delete(e);
                              }),
                    [_],
                )),
                l.useSyncExternalStore(t, () => null == _ || p.has(_)));
        if (null != C && null != _) {
            let e, t, n, l;
            return (0, i.jsx)("div", {
                className: h.x,
                style:
                    ((e = C.index ?? 0),
                    (n = (-e % (t = C.hasDiversity ? f.he.DiversityPerRow : f.he.NonDiversityPerRow)) * r),
                    (l = -Math.floor(e / t) * r),
                    {
                        backgroundImage: `url('${_}')`,
                        backgroundPosition: `${n}px ${l}px`,
                        backgroundSize: C.hasDiversity ? E(r) : g(r),
                        height: r,
                        width: r,
                    }),
                [u.J]: !j || void 0,
                children: (0, i.jsx)(o.A, { children: x }),
            });
        }
        let S = null == s.id ? s.url : d.Ay.getEmojiURL({ id: s.id, animated: y && s.animated, size: 48 });
        return null == S ? null : (0, i.jsx)(u.A, { "aria-label": x, src: S, size: r, alt: (0, m.N)(s) ?? "" }, S);
    });
n.d(t, {}, { A: y });
