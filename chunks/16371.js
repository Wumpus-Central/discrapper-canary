n.d(t, { A: () => P });
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(508425),
    o = n(559949),
    d = n(855986),
    c = n(602853),
    u = n(646514),
    _ = n(84571),
    E = n(36075),
    A = n(834730),
    f = n(775602),
    h = n(310784),
    I = n.n(h),
    p = n(998304),
    m = n(501803),
    g = n(898985),
    T = n(824994),
    S = n(922301);
n(750656);
let N = "--custom-display-name-styles-main-color";
n(321073);
var C = n(308050),
    O = n(912051),
    R = n(229996);
let y = (0, C.A)();
function L(e) {
    let { name: t, emojiClassName: n, letterClassName: a, wordClassName: s, colors: l } = e,
        o = r.useMemo(() => {
            let e = 0,
                r = 0,
                o = [],
                d = [];
            function c() {
                if (0 === d.length) return;
                let e = d;
                ((d = []),
                    null != s
                        ? o.push((0, i.jsx)("span", { className: s, children: e }, `word-${o.length}`))
                        : o.push(...e));
            }
            return (
                (0, O.p)(t).forEach((t, s) => {
                    y.lastIndex = 0;
                    let u = y.test(t);
                    if (0 === t.trim().length) {
                        (c(), o.push((0, i.jsx)("span", { children: t }, `space-${s}`)));
                        return;
                    }
                    let _ = null != l && l.length > 0 && !u ? l[e % l.length] : void 0,
                        E = null != _ ? { color: _ } : void 0;
                    (null == a || u || (E = { ...E, "--custom-letter-index": r }),
                        d.push((0, i.jsx)("span", { className: u ? n : a, style: E, children: t }, s)),
                        !u && (e++, r++));
                }),
                c(),
                o
            );
        }, [t, l, n, a, s]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)("span", { className: R.Q, children: t }),
            (0, i.jsx)("span", { "aria-hidden": !0, children: o }),
        ],
    });
}
var b = n(73392),
    D = n(658385);
let v = [o.x.CHERRY_BOMB, o.x.CHICLE],
    P = r.memo(function (e) {
        let {
                userName: t,
                displayNameStyles: n,
                effectDisplayType: a = S.G.STATIC,
                inProfile: o = !1,
                textClassName: A,
                loop: h = !1,
                shouldWrap: C = !1,
                boldFontOpacity: O = 1,
                shouldUnderlineOnHover: R = !1,
                appendedInlineContent: y,
                textVariant: P,
            } = e,
            U = (0, b.a)({ displayNameStyles: n }),
            { useReducedMotion: w } = (0, d.cf)([f.Ay], () => ({ useReducedMotion: f.Ay.useReducedMotion })),
            G = (0, T.W)({ location: "UserNameWithEffects" }),
            x = (0, c.r)(u.A.colors.BACKGROUND_BASE_LOW).hex(),
            k = n?.effectId ?? l.z.SOLID,
            F = (0, _.O)(t),
            B = (0, E.CR)(F, k === l.z.TOON ? D.Zg : void 0),
            V = (function (e) {
                let { displayNameStyles: t, backgroundColor: n } = e,
                    i = (0, d.bG)([f.Ay], () => (f.Ay.desaturateUserColors ? f.Ay.saturation : 1)),
                    a = t?.effectId ?? l.z.SOLID,
                    s = (0, g._)(a);
                return r.useMemo(
                    () =>
                        null == t
                            ? []
                            : t.colors
                                  .filter(m.fF)
                                  .map((e) =>
                                      (0, p.lZ)({
                                          foreground: I()(e),
                                          background: a === l.z.TOON ? I()("#333") : I()(n),
                                          ratio: s.minContrastRatio,
                                          saturationFactor: i,
                                      }).hex(),
                                  ),
                    [t, a, s.minContrastRatio, i, n],
                );
            })({ displayNameStyles: G ? n : null, backgroundColor: x });
        if (!G || null == n) return (0, i.jsxs)(i.Fragment, { children: [t, " ", y] });
        let H = (function (e, t) {
                var n, i, r;
                let {
                        shouldWrap: a = !1,
                        fontOpacity: s = 1,
                        nameLength: o = 0,
                    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                    d = {};
                switch (e) {
                    case l.z.GRADIENT:
                    case l.z.GLOW:
                        d =
                            0 === (n = t).length
                                ? {}
                                : {
                                      "--custom-display-name-styles-gradient-stops":
                                          1 === n.length
                                              ? `${n[0]}, ${n[0]}`
                                              : n.map((e, t) => `${e} ${10 + (80 * t) / (n.length - 1)}%`).join(", "),
                                      [N]: n[0],
                                  };
                        break;
                    case l.z.PRISM:
                        ((i = t),
                            (r = o),
                            (d =
                                0 === i.length
                                    ? {}
                                    : {
                                          "--custom-display-name-styles-prism-stops": Array.from(
                                              { length: i.length + 1 },
                                              (e, t) => `${i[t % i.length]} ${((100 * t) / i.length).toFixed(3)}%`,
                                          ).join(", "),
                                          "--custom-display-name-styles-prism-cycle": `max(${r}ch, 38px)`,
                                          [N]: i[0],
                                      }));
                        break;
                    case l.z.GUMMY:
                    case l.z.NEON:
                    case l.z.POP:
                    case l.z.TOON:
                    case l.z.SOLID:
                    default:
                        t.length > 0 &&
                            (d = (function (e) {
                                let {
                                    main: t,
                                    light1: n,
                                    light2: i,
                                    dark1: r,
                                    dark2: a,
                                    toonStroke: s,
                                    neonStroke: l,
                                } = (0, m.$0)(e);
                                return {
                                    [N]: t,
                                    "--custom-display-name-styles-light-1-color": n,
                                    "--custom-display-name-styles-light-2-color": i,
                                    "--custom-display-name-styles-dark-1-color": r,
                                    "--custom-display-name-styles-dark-2-color": a,
                                    "--custom-display-name-styles-toon-stroke-color": s,
                                    "--custom-display-name-styles-neon-stroke-color": l,
                                };
                            })(t[0]));
                }
                return {
                    ...d,
                    "--custom-display-name-styles-wrap": a ? "wrap" : "nowrap",
                    "--custom-display-name-styles-font-opacity": s,
                };
            })(k, V, { shouldWrap: C, fontOpacity: v.includes(n.fontId) ? O : 1, nameLength: F?.length ?? 0 }),
            j = (function (e) {
                switch (e) {
                    case l.z.GRADIENT:
                    case l.z.GLOW:
                        return D.D7;
                    case l.z.PRISM:
                        return D.Wj;
                    case l.z.NEON:
                        return D.lw;
                    case l.z.TOON:
                        return D.lQ;
                    case l.z.POP:
                        return D.uY;
                    case l.z.GUMMY:
                        return D.Y0;
                    case l.z.SOLID:
                    default:
                        return D.QJ;
                }
            })(k),
            W = a !== S.G.PLAIN,
            Y = a === S.G.ANIMATED && !w,
            K = (0, i.jsx)("div", {
                className: s()(D.kL, U, A, {
                    [D.rD]: W,
                    [D.CS]: Y,
                    [D.HW]: h,
                    [D.$E]: o,
                    [D.Tn]: null != y,
                    [D._j]: C,
                }),
                style: H,
                children: (0, i.jsx)(M, {
                    textVariant: P,
                    "data-username-with-effects": F,
                    className: s()(D.WH, j, { [D._W]: R }),
                    children:
                        k === l.z.GUMMY && W
                            ? (0, i.jsx)(L, {
                                  name: F ?? "",
                                  emojiClassName: D.Zg,
                                  letterClassName: Y ? D.M4 : void 0,
                                  wordClassName: D.qf,
                                  colors: V,
                              })
                            : B,
                }),
            });
        return null != y ? (0, i.jsxs)("div", { className: D.g8, children: [K, y] }) : K;
    });
function M(e) {
    let { textVariant: t, ...n } = e;
    return null != t ? (0, i.jsx)(A.E, { color: "none", variant: t, ...n }) : (0, i.jsx)("span", { ...n });
}
