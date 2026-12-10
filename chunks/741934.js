a.d(t, { A: () => R });
var i = a(477900),
    s = a(582128),
    n = a(503698),
    l = a.n(n),
    r = a(855986),
    u = a(192308),
    d = a(775602),
    o = a(607470),
    c = a(289873),
    p = a(590251),
    m = a(219222),
    h = a(792996),
    g = a(869006);
function v(e) {
    let { widgetClipId: t, size: a } = e,
        s = Math.round(((0, m.Ib)(t) ?? 0) * 100),
        n = (0, r.bG)([d.Ay], () => d.Ay.useReducedMotion),
        u = 0 === s && !n;
    return (0, i.jsx)("div", {
        className: l()(g.ring, g[a]),
        role: "progressbar",
        "aria-label": h.intl.string(h.t.RFRuwZ),
        "aria-valuenow": u ? void 0 : s,
        children: u
            ? (0, i.jsx)(c.y, {
                  type: c.y.Type.SPINNING_CIRCLE_SIMPLE,
                  className: g.spinner,
                  itemClassName: g.spinnerArc,
                  "aria-hidden": !0,
              })
            : (0, i.jsx)(p.a, {
                  percent: s,
                  strokeSize: p.a.StrokeSizes.MEDIUM,
                  colorOverride: "var(--icon-overlay-light)",
              }),
    });
}
var y = a(579460);
function R(e) {
    let {
            item: t,
            ringSize: a,
            isPlaying: n = !1,
            isMuted: c = !0,
            fit: p = "cover",
            onEnded: m,
            className: h,
            modalKey: g,
        } = e,
        R = s.useRef(null),
        b = "uploading" === t.status,
        f = l()(y.Gt, { [y.ob]: b, [y.k6]: "contain" === p }),
        I = (0, r.bG)([d.Ay], () => d.Ay.useReducedMotion),
        [L, k] = s.useState(t),
        [_, w] = s.useState(!1);
    ((L.key !== t.key || L.status !== t.status) &&
        (k(t), w(!I && L.key === t.key && "uploading" === L.status && "pending" === t.status)),
        s.useEffect(() => {
            let e = R.current;
            null != e && (e.muted = c);
        }, [c]));
    let U = (0, u.LA)(g ?? ""),
        A = n && (null == g || U);
    return (
        s.useEffect(() => {
            let e = R.current;
            null != e && (A && e.paused ? e.play().catch(() => {}) : A || e.paused || e.pause());
        }, [A, t.key]),
        (0, i.jsxs)("div", {
            className: l()(y.$_, h),
            children: [
                "saved" === t.status
                    ? null != t.videoURL
                        ? (0, i.jsx)(o.A, {
                              ref: R,
                              src: t.videoURL,
                              poster: t.thumbnailURL,
                              crossOrigin: "anonymous",
                              preload: "none",
                              muted: !0,
                              loop: null == m,
                              onEnded: m,
                              className: f,
                          })
                        : null
                    : (0, i.jsx)("img", { src: t.thumbnail, alt: "", className: f, loading: "lazy" }),
                _ &&
                    "pending" === t.status &&
                    (0, i.jsx)("img", {
                        src: t.thumbnail,
                        alt: "",
                        className: l()(y.Gt, y.ob, y.JO, { [y.k6]: "contain" === p }),
                        onAnimationEnd: () => w(!1),
                    }),
                b && (0, i.jsx)(v, { widgetClipId: t.key, size: a }),
            ],
        })
    );
}
