var i = n(477900),
    l = n(582128),
    s = n(855986),
    r = n(775602),
    o = n(750506),
    a = n(865703),
    c = n(60317),
    u = n(815807),
    d = n(253932),
    m = n(690521),
    f = n(421501);
let h = 1600 / 39;
n.d(
    t,
    {},
    {
        A: function (e) {
            let { emoji: t, channelId: n, messageId: g, isEnabled: E, children: p } = e,
                I = (0, s.bG)([r.Ay], () => r.Ay.useReducedMotion, []),
                A = d.Sf.useSetting(),
                y = l.useRef(null),
                [x, C] = l.useState(null),
                [_, j] = l.useState(null),
                [S, N] = l.useState(!1),
                v = E && A && !I,
                [b, R] = l.useState(v);
            b !== v && (R(v), v || (j(null), N(!1)));
            let { id: O, name: T, animated: k } = (0, u.jq)(t);
            (l.useEffect(() => {
                if (!v) return;
                let e = !0;
                return (
                    !(async function () {
                        try {
                            let t = await (0, m.D_)({ id: O, name: T });
                            e && Array.isArray(t) && t.length > 0 && C(t[0]);
                        } catch {
                            return;
                        }
                    })(),
                    () => {
                        e = !1;
                    }
                );
            }, [v, O, T]),
                l.useEffect(() => {
                    if (!v || null == x) return;
                    let e = setTimeout(() => {
                        let e = y.current?.firstElementChild?.getBoundingClientRect();
                        null == e ||
                            j({
                                effect: {
                                    ...(0, c.e)({ id: O, name: T, animated: k }, x, n, {
                                        emojiSize: a.x.LARGE,
                                        messageId: g,
                                    }),
                                    cacheKey: `expression-picker-preview:${n}:${g}:${O ?? T}:${x}`,
                                },
                                left: e.left + e.width / 2 - 20,
                                top: e.top + e.height / 2 - 40 - h / 2,
                            });
                    }, 200);
                    return () => clearTimeout(e);
                }, [v, x, O, T, k, n, g]),
                l.useEffect(() => {
                    if (null == _ || S) return;
                    let e = setTimeout(() => j(null), 1500);
                    return () => clearTimeout(e);
                }, [_, S]));
            let L = l.useCallback(() => N(!0), []),
                w = l.useCallback(() => {
                    (j(null), N(!1));
                }, []),
                P = v && null != _;
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)("span", { ref: y, className: P && S ? f.H : void 0, children: p }),
                    P
                        ? (0, i.jsx)(o.Ay, {
                              children: (0, i.jsx)("div", {
                                  className: f.N,
                                  style: { left: _.left, top: _.top, width: 40, height: 40 },
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)(
                                      a.A,
                                      { className: "", effect: _.effect, emojiSize: h, onStart: L, onComplete: w },
                                      _.effect.animationId,
                                  ),
                              }),
                          })
                        : null,
                ],
            });
        },
    },
);
