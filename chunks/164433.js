n.d(t, { v: () => m });
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(51906),
    o = n(941861),
    d = n(844222),
    c = n(604121),
    u = n(116711),
    _ = n(978495),
    E = n(234978);
function A(e) {
    let { src: t } = e;
    return (0, i.jsx)("img", { className: E.image, src: t, alt: "", draggable: !1 });
}
function f(e) {
    let { lottie: t, props: n } = e,
        { reducedMotion: a } = r.useContext(d.C);
    return (0, i.jsx)(c.a, { className: E.lottie, importData: t, autoplay: !0, shouldAnimate: !a.enabled, ...n });
}
function h(e) {
    let { rive: t, props: n } = e;
    return (0, i.jsx)(t, {
        className: E.rive,
        withReducedMotion: "short-loop",
        autoplay: !0,
        fit: "contain",
        alignment: "center",
        ...n,
    });
}
function I(e) {
    let { ref: t, src: n, fallbackImageSrc: a, loop: s, loopAt: o = 0, playbackRate: c, isWindowFocused: u } = e,
        { reducedMotion: _ } = r.useContext(d.C),
        f = r.useRef(null);
    return (r.useImperativeHandle(t, () => f.current),
    r.useEffect(() => {
        let e = f.current;
        if (null != e)
            return (
                null != c && (e.playbackRate = c),
                null != s && (e.loop = 0 === o && s),
                e.addEventListener("ended", t),
                () => {
                    e.removeEventListener("ended", t);
                }
            );
        function t() {
            null != e && !0 === s && 0 !== o && ((e.currentTime = o), e.play());
        }
    }, [s, o, c]),
    r.useEffect(() => {
        null != f.current && (!_.enabled && u ? (0, l.yO)(f.current?.play()) : f.current?.pause());
    }, [u, _.enabled]),
    _.enabled && null != a)
        ? (0, i.jsx)(A, { type: "image", src: a })
        : (0, i.jsx)("video", {
              className: E.video,
              ref: f,
              src: n,
              autoPlay: !_.enabled && u,
              muted: !0,
              playsInline: !0,
              controls: !1,
              preload: "metadata",
          });
}
function p(e) {
    let { animation: t, fit: n = "pad", anchor: r, padColor: a, loop: s } = e;
    return (0, i.jsx)("div", {
        className: E.animatedAsset,
        children: (0, i.jsx)(t, {
            width: "100%",
            height: "100%",
            fit: n,
            anchor: r,
            padColor: a,
            loop: s,
            "aria-hidden": !0,
        }),
    });
}
function m(e) {
    var t;
    let { aspectRatio: n, ...a } = e,
        l = (0, u.G9)(),
        d = (0, o.Rs)(),
        c = l.isWindowFocused?.() ?? d;
    if (null == a) return null;
    let m = null == n && (0, _.qY)(a) ? (t = a.animation).asset.width / t.asset.height : void 0;
    return (0, i.jsx)("div", {
        className: s()(E.container, null == m && E[`aspect-ratio-${n ?? "16/9"}`]),
        style: null != m ? { aspectRatio: m } : void 0,
        children: (function () {
            if ((0, _.wu)(a)) return (0, i.jsx)(A, { ...a });
            if ((0, _.al)(a)) return (0, i.jsx)(f, { ...a });
            if ((0, _.$P)(a)) return (0, i.jsx)(h, { ...a });
            if ((0, _.cZ)(a)) return (0, i.jsx)(I, { ...a, isWindowFocused: c });
            if ((0, _.qY)(a)) return (0, i.jsx)(p, { ...a });
            else if ((0, _.Kh)(a))
                return null == l.dynamicGraphicComponents
                    ? (console.warn("Dynamic graphic used but no dynamicGraphicComponents provided in ManaContext"),
                      null)
                    : (function (e) {
                          let { component: t, props: n, componentMap: a } = e,
                              s = a[t];
                          return null == s
                              ? (console.warn("No component found for dynamic graphic:", t), null)
                              : (0, i.jsx)(r.Suspense, { fallback: null, children: (0, i.jsx)(s, { ...n }) });
                      })({ component: a.component, props: a.props, componentMap: l.dynamicGraphicComponents });
            return null;
        })(),
    });
}
