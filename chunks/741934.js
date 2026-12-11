a.d(t, { A: () => f });
var i = a(477900),
    s = a(582128),
    n = a(503698),
    r = a.n(n),
    l = a(855986),
    u = a(192308),
    d = a(775602),
    o = a(607470),
    c = a(289873),
    m = a(590251),
    p = a(219222),
    h = a(146587),
    g = a(869006);
function v(e) {
    let { widgetClipId: t, size: a } = e,
        s = Math.round(((0, p.Ib)(t) ?? 0) * 100),
        n = (0, l.bG)([d.Ay], () => d.Ay.useReducedMotion),
        u = 0 === s && !n;
    return (0, i.jsx)("div", {
        className: r()(g.ring, g[a]),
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
            : (0, i.jsx)(m.a, {
                  percent: s,
                  strokeSize: m.a.StrokeSizes.MEDIUM,
                  colorOverride: "var(--icon-overlay-light)",
              }),
    });
}
var y = a(579460);
function f(e) {
    let {
            item: t,
            ringSize: a,
            isPlaying: n = !1,
            isMuted: c = !0,
            onEnded: m,
            onProgress: p,
            className: h,
            modalKey: g,
        } = e,
        f = s.useRef(null),
        b = "uploading" === t.status,
        L = r()(y.Gt, { [y.ob]: b }),
        R = (0, l.bG)([d.Ay], () => d.Ay.useReducedMotion),
        [k, I] = s.useState(t),
        [A, E] = s.useState(!1);
    ((k.key !== t.key || k.status !== t.status) &&
        (I(t), E(!R && k.key === t.key && "uploading" === k.status && "pending" === t.status)),
        s.useEffect(() => {
            let e = f.current;
            null != e && (e.muted = c);
        }, [c]));
    let _ = (0, u.LA)(g ?? ""),
        w = n && (null == g || _);
    return (
        s.useEffect(() => {
            let e = f.current;
            null != e && (w && e.paused ? e.play().catch(() => {}) : w || e.paused || e.pause());
        }, [w, t.key]),
        s.useEffect(() => {
            let e = f.current;
            if (null == p || null == e) return;
            let t = 0,
                a = () => {
                    let { duration: t, currentTime: a } = e;
                    Number.isFinite(t) && !(t <= 0) && p(Math.min(1, a / Math.max(t - 0.5, t / 2)));
                },
                i = () => {
                    (a(), (t = requestAnimationFrame(i)));
                };
            return (
                p(0),
                w ? (t = requestAnimationFrame(i)) : (a(), e.addEventListener("seeked", a)),
                () => {
                    (cancelAnimationFrame(t), e.removeEventListener("seeked", a));
                }
            );
        }, [w, t.key, p]),
        (0, i.jsxs)("div", {
            className: r()(y.$_, h),
            children: [
                "saved" === t.status
                    ? null != t.videoURL
                        ? (0, i.jsx)(o.A, {
                              ref: f,
                              src: t.videoURL,
                              poster: t.thumbnailURL,
                              crossOrigin: "anonymous",
                              preload: "none",
                              muted: !0,
                              loop: null == m,
                              onEnded: m,
                              className: L,
                          })
                        : null
                    : (0, i.jsx)("img", { src: t.thumbnail, alt: "", className: L, loading: "lazy" }),
                A &&
                    "pending" === t.status &&
                    (0, i.jsx)("img", {
                        src: t.thumbnail,
                        alt: "",
                        className: r()(y.Gt, y.ob, y.JO),
                        onAnimationEnd: () => E(!1),
                    }),
                b && (0, i.jsx)(v, { widgetClipId: t.key, size: a }),
            ],
        })
    );
}
