a.d(t, { A: () => R });
var s = a(477900),
    i = a(582128),
    n = a(503698),
    l = a.n(n),
    r = a(855986),
    u = a(192308),
    d = a(775602),
    o = a(607470),
    c = a(289873),
    p = a(590251),
    m = a(219222),
    h = a(146587),
    g = a(869006);
function v(e) {
    let { widgetClipId: t, size: a } = e,
        i = Math.round(((0, m.Ib)(t) ?? 0) * 100),
        n = (0, r.bG)([d.Ay], () => d.Ay.useReducedMotion),
        u = 0 === i && !n;
    return (0, s.jsx)("div", {
        className: l()(g.ring, g[a]),
        role: "progressbar",
        "aria-label": h.intl.string(h.t.RFRuwZ),
        "aria-valuenow": u ? void 0 : i,
        children: u
            ? (0, s.jsx)(c.y, {
                  type: c.y.Type.SPINNING_CIRCLE_SIMPLE,
                  className: g.spinner,
                  itemClassName: g.spinnerArc,
                  "aria-hidden": !0,
              })
            : (0, s.jsx)(p.a, {
                  percent: i,
                  strokeSize: p.a.StrokeSizes.MEDIUM,
                  colorOverride: "var(--icon-overlay-light)",
              }),
    });
}
var y = a(579460);
function R(e) {
    let { item: t, ringSize: a, isPlaying: n = !1, isMuted: c = !0, onEnded: p, className: m, modalKey: h } = e,
        g = i.useRef(null),
        R = "uploading" === t.status,
        b = l()(y.Gt, { [y.ob]: R }),
        I = (0, r.bG)([d.Ay], () => d.Ay.useReducedMotion),
        [f, L] = i.useState(t),
        [_, k] = i.useState(!1);
    ((f.key !== t.key || f.status !== t.status) &&
        (L(t), k(!I && f.key === t.key && "uploading" === f.status && "pending" === t.status)),
        i.useEffect(() => {
            let e = g.current;
            null != e && (e.muted = c);
        }, [c]));
    let w = (0, u.LA)(h ?? ""),
        U = n && (null == h || w);
    return (
        i.useEffect(() => {
            let e = g.current;
            null != e && (U && e.paused ? e.play().catch(() => {}) : U || e.paused || e.pause());
        }, [U, t.key]),
        (0, s.jsxs)("div", {
            className: l()(y.$_, m),
            children: [
                "saved" === t.status
                    ? null != t.videoURL
                        ? (0, s.jsx)(o.A, {
                              ref: g,
                              src: t.videoURL,
                              poster: t.thumbnailURL,
                              crossOrigin: "anonymous",
                              preload: "none",
                              muted: !0,
                              loop: null == p,
                              onEnded: p,
                              className: b,
                          })
                        : null
                    : (0, s.jsx)("img", { src: t.thumbnail, alt: "", className: b, loading: "lazy" }),
                _ &&
                    "pending" === t.status &&
                    (0, s.jsx)("img", {
                        src: t.thumbnail,
                        alt: "",
                        className: l()(y.Gt, y.ob, y.JO),
                        onAnimationEnd: () => k(!1),
                    }),
                R && (0, s.jsx)(v, { widgetClipId: t.key, size: a }),
            ],
        })
    );
}
