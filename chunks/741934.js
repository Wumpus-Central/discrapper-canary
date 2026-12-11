i.d(t, { A: () => R });
var n = i(477900),
    a = i(582128),
    s = i(503698),
    l = i.n(s),
    r = i(855986),
    d = i(192308),
    o = i(775602),
    u = i(607470),
    c = i(289873),
    m = i(590251),
    p = i(219222),
    h = i(146587),
    v = i(636107),
    g = i(869006);
function f(e) {
    let { widgetClipId: t, size: i } = e,
        a = Math.round(((0, p.Ib)(t) ?? 0) * 100),
        s = (0, r.bG)([o.Ay], () => o.Ay.useReducedMotion),
        d = 0 === a && !s;
    return (0, n.jsx)("div", {
        className: l()(g.ring, g[i]),
        role: "progressbar",
        "aria-label": h.intl.string(v.default.RFRuwZ),
        "aria-valuenow": d ? void 0 : a,
        children: d
            ? (0, n.jsx)(c.y, {
                  type: c.y.Type.SPINNING_CIRCLE_SIMPLE,
                  className: g.spinner,
                  itemClassName: g.spinnerArc,
                  "aria-hidden": !0,
              })
            : (0, n.jsx)(m.a, {
                  percent: a,
                  strokeSize: m.a.StrokeSizes.MEDIUM,
                  colorOverride: "var(--icon-overlay-light)",
              }),
    });
}
var L = i(579460);
function R(e) {
    let {
            item: t,
            ringSize: i,
            isPlaying: s = !1,
            isMuted: c = !0,
            onEnded: m,
            onProgress: p,
            className: h,
            modalKey: v,
        } = e,
        g = a.useRef(null),
        R = "uploading" === t.status,
        y = l()(L.Gt, { [L.ob]: R }),
        U = (0, r.bG)([o.Ay], () => o.Ay.useReducedMotion),
        [b, w] = a.useState(t),
        [k, A] = a.useState(!1);
    ((b.key !== t.key || b.status !== t.status) &&
        (w(t), A(!U && b.key === t.key && "uploading" === b.status && "pending" === t.status)),
        a.useEffect(() => {
            let e = g.current;
            null != e && (e.muted = c);
        }, [c]));
    let I = (0, d.LA)(v ?? ""),
        E = s && (null == v || I),
        j = "uploading" === t.status ? void 0 : t.videoURL;
    return (
        a.useEffect(() => {
            let e = g.current;
            null != e && (E && e.paused ? e.play().catch(() => {}) : E || e.paused || e.pause());
        }, [E, t.key, j]),
        a.useEffect(() => {
            let e = g.current;
            if (null == p || null == e) return;
            let t = 0,
                i = () => {
                    let { duration: t, currentTime: i } = e;
                    Number.isFinite(t) && !(t <= 0) && p(Math.min(1, i / Math.max(t - 0.5, t / 2)));
                },
                n = () => {
                    (i(), (t = requestAnimationFrame(n)));
                };
            return (
                p(0),
                E ? (t = requestAnimationFrame(n)) : (i(), e.addEventListener("seeked", i)),
                () => {
                    (cancelAnimationFrame(t), e.removeEventListener("seeked", i));
                }
            );
        }, [E, t.key, j, p]),
        (0, n.jsxs)("div", {
            className: l()(L.$_, h),
            children: [
                "pending" === t.status && null != t.videoURL
                    ? (0, n.jsx)(u.A, {
                          ref: g,
                          src: t.videoURL,
                          poster: t.thumbnail,
                          muted: !0,
                          loop: null == m,
                          onEnded: m,
                          className: y,
                      })
                    : "saved" === t.status
                      ? null != t.videoURL
                          ? (0, n.jsx)(u.A, {
                                ref: g,
                                src: t.videoURL,
                                poster: t.thumbnailURL,
                                crossOrigin: "anonymous",
                                preload: "none",
                                muted: !0,
                                loop: null == m,
                                onEnded: m,
                                className: y,
                            })
                          : null
                      : (0, n.jsx)("img", { src: t.thumbnail, alt: "", className: y, loading: "lazy" }),
                k &&
                    "pending" === t.status &&
                    (0, n.jsx)("img", {
                        src: t.thumbnail,
                        alt: "",
                        className: l()(L.Gt, L.ob, L.JO),
                        onAnimationEnd: () => A(!1),
                    }),
                R && (0, n.jsx)(f, { widgetClipId: t.key, size: i }),
            ],
        })
    );
}
