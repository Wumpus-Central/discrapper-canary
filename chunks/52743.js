var l = n(477900),
    i = n(582128),
    s = n(855986),
    r = n(775602),
    o = n(750506),
    a = n(865703),
    c = n(60317),
    u = n(815807),
    d = n(253932),
    m = n(690521),
    f = n(421501);
let g = 1600 / 39;
n.d(
    t,
    {},
    {
        A: function (e) {
            let { emoji: t, channelId: n, messageId: h, isEnabled: E, children: p } = e,
                I = (0, s.bG)([r.Ay], () => r.Ay.useReducedMotion, []),
                A = d.Sf.useSetting(),
                y = i.useRef(null),
                [x, S] = i.useState(null),
                [C, _] = i.useState(null),
                [j, N] = i.useState(!1),
                v = E && A && !I,
                [b, R] = i.useState(v);
            b !== v && (R(v), v || (_(null), N(!1)));
            let { id: O, name: T, animated: k } = (0, u.jq)(t);
            (i.useEffect(() => {
                if (!v) return;
                let e = !0;
                return (
                    !(async function () {
                        try {
                            let t = await (0, m.D_)({ id: O, name: T });
                            e && Array.isArray(t) && t.length > 0 && S(t[0]);
                        } catch {
                            return;
                        }
                    })(),
                    () => {
                        e = !1;
                    }
                );
            }, [v, O, T]),
                i.useEffect(() => {
                    if (!v || null == x) return;
                    let e = setTimeout(() => {
                        let e = y.current?.firstElementChild?.getBoundingClientRect();
                        null == e ||
                            _({
                                effect: {
                                    ...(0, c.e)({ id: O, name: T, animated: k }, x, n, {
                                        emojiSize: a.x.LARGE,
                                        messageId: h,
                                    }),
                                    cacheKey: `expression-picker-preview:${n}:${h}:${O ?? T}:${x}`,
                                },
                                left: e.left + e.width / 2 - 20,
                                top: e.top + e.height / 2 - 40 - g / 2,
                            });
                    }, 200);
                    return () => clearTimeout(e);
                }, [v, x, O, T, k, n, h]),
                i.useEffect(() => {
                    if (null == C || j) return;
                    let e = setTimeout(() => _(null), 1500);
                    return () => clearTimeout(e);
                }, [C, j]));
            let L = i.useCallback(() => N(!0), []),
                P = i.useCallback(() => {
                    (_(null), N(!1));
                }, []),
                w = v && null != C;
            return (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)("span", { ref: y, className: w && j ? f.H : void 0, children: p }),
                    w
                        ? (0, l.jsx)(o.Ay, {
                              children: (0, l.jsx)("div", {
                                  className: f.N,
                                  style: { left: C.left, top: C.top, width: 40, height: 40 },
                                  "aria-hidden": !0,
                                  children: (0, l.jsx)(
                                      a.A,
                                      { className: "", effect: C.effect, emojiSize: g, onStart: L, onComplete: P },
                                      C.effect.animationId,
                                  ),
                              }),
                          })
                        : null,
                ],
            });
        },
    },
);
