i.d(t, { A: () => g });
var a = i(477900),
    s = i(582128),
    n = i(503698),
    l = i.n(n),
    r = i(192308),
    u = i(607470),
    d = i(590251),
    o = i(219222),
    c = i(792996),
    p = i(869006);
function h(e) {
    let { widgetClipId: t, size: i } = e,
        s = Math.round(((0, o.Ib)(t) ?? 0) * 100);
    return (0, a.jsx)("div", {
        className: l()(p.ring, p[i]),
        role: "progressbar",
        "aria-label": c.intl.string(c.t.RFRuwZ),
        "aria-valuenow": s,
        children: (0, a.jsx)(d.a, {
            percent: s,
            strokeSize: d.a.StrokeSizes.MEDIUM,
            colorOverride: "var(--icon-overlay-light)",
        }),
    });
}
var m = i(579460);
function g(e) {
    let {
            item: t,
            ringSize: i,
            isPlaying: n = !1,
            isMuted: d = !0,
            fit: o = "cover",
            onEnded: c,
            className: p,
            modalKey: g,
        } = e,
        v = s.useRef(null),
        f = "uploading" === t.status,
        R = l()(m.Gt, { [m.ob]: f, [m.k6]: "contain" === o });
    s.useEffect(() => {
        let e = v.current;
        null != e && (e.muted = d);
    }, [d]);
    let L = (0, r.LA)(g ?? ""),
        w = n && (null == g || L);
    return (
        s.useEffect(() => {
            let e = v.current;
            null != e && (w && e.paused ? e.play().catch(() => {}) : w || e.paused || e.pause());
        }, [w, t.key]),
        (0, a.jsxs)("div", {
            className: l()(m.$_, p),
            children: [
                "saved" === t.status
                    ? null != t.videoURL
                        ? (0, a.jsx)(u.A, {
                              ref: v,
                              src: t.videoURL,
                              poster: t.thumbnailURL,
                              crossOrigin: "anonymous",
                              preload: "none",
                              muted: !0,
                              loop: null == c,
                              onEnded: c,
                              className: R,
                          })
                        : null
                    : (0, a.jsx)("img", { src: t.thumbnail, alt: "", className: R, loading: "lazy" }),
                f && (0, a.jsx)(h, { widgetClipId: t.key, size: i }),
            ],
        })
    );
}
