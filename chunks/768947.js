t(321073);
var r = t(582128),
    s = t(626551),
    n = t(635377),
    a = t.n(n),
    o = t(181370),
    i = t.n(o),
    c = t(52133),
    p = t(856383),
    h = t(1145),
    u = t(98424),
    m = t(280164),
    d = t(80964);
let g = new (a())({ max: 256 }),
    f = new (a())({ max: 256 }),
    j = (0, h.Gn)(),
    b = new Map();
function v(e) {
    if (e.length > 1e4) return !1;
    for (let l of e.split("\n")) if (l.length > 1e3) return !1;
    return !0;
}
let y = Object.fromEntries(s.W$.map((e, l) => [e, `var(--custom-ansi-color-${l})`])),
    x = (0, s.rQ)(y);
t.d(
    l,
    { No: () => d.No, py: () => d.py },
    {
        OT: function (e) {
            let l = {};
            (null != e.foreground && (l.color = x.value(e.foreground)),
                null != e.background && (l.backgroundColor = x.value(e.background)),
                e.decorations.has("bold") && (l.fontWeight = "bold"),
                e.decorations.has("italic") && (l.fontStyle = "italic"));
            let t = [];
            return (
                e.decorations.has("underline") && t.push("underline"),
                e.decorations.has("strikethrough") && t.push("line-through"),
                e.decorations.has("overline") && t.push("overline"),
                t.length > 0 && (l.textDecorationLine = t.join(" ")),
                Object.keys(l).length > 0 ? l : void 0
            );
        },
        OY: function (e, l) {
            let t = u.mC.useConfig({ location: "syntax_highlighting_message" }),
                s = (0, u.js)(e, t),
                n = (0, m.Ct)(e ?? "", s),
                a = r.use(n),
                o = (0, m.F0)(e ?? "", s),
                h = r.useMemo(() => i()(`${o}\0${e}\0${l}`), [o, e, l]),
                d = r.useCallback(
                    function () {
                        let t,
                            r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : a;
                        if (f.has(h)) return;
                        let s = g.get(h);
                        if (void 0 !== s) return s;
                        if (null != r) {
                            try {
                                t = (0, u.jL)(o, "message", () => ("v1" !== o || v(l) ? r.highlightToHtml(l) : null));
                            } catch (l) {
                                (f.set(h, !0),
                                    g.del(h),
                                    p.A.captureException(l instanceof Error ? l : Error(String(l)), {
                                        tags: { app_context: "syntax_highlighting" },
                                        extra: { lang: e, engine: o },
                                    }));
                                return;
                            }
                            return (g.set(h, t ?? null), t);
                        }
                    },
                    [h, l, o, a, e],
                ),
                [y, x] = r.useState(d);
            return (
                r.useEffect(() => {
                    x(d());
                }, [d]),
                r.useEffect(() => {
                    let l,
                        t = y?.missingInjections;
                    if (null == t || 0 === t.length) return;
                    let r =
                        (null == (l = b.get(h)) &&
                            j(h) &&
                            ((l = (async function (e, l, t) {
                                let r = await (0, m.jr)(l, t);
                                return (b.delete(e), g.del(e), r);
                            })(h, t, o)),
                            b.set(h, l)),
                        l);
                    if (null == r) return;
                    let a = !1;
                    return (
                        !(async function (l) {
                            let t = await l,
                                r = (0, m.Ct)(e ?? "", s);
                            if (!t && r === n) return;
                            let o = await r;
                            if (a) return;
                            let i = d(o);
                            x((e) =>
                                null != e &&
                                null != i &&
                                e.html === i.html &&
                                (0, c.v)(e.missingInjections, i.missingInjections)
                                    ? e
                                    : i,
                            );
                        })(r),
                        () => {
                            a = !0;
                        }
                    );
                }, [h, o, d, y?.missingInjections, n, e, s]),
                y?.html ?? null
            );
        },
        VB: v,
    },
);
