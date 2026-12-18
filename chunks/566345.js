n.d(t, { v: () => T });
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(51906),
    o = n(941861),
    d = n(844222),
    u = n(604121),
    c = n(116711),
    _ = n(649050),
    E = n(978495),
    f = n(234978);
function A(e) {
    let { src: t } = e;
    return (0, i.jsx)("img", { className: f.image, src: t, alt: "", draggable: !1 });
}
function h(e) {
    let { lottie: t, props: n } = e,
        { reducedMotion: a } = r.useContext(d.C);
    return (0, i.jsx)(u.a, { className: f.lottie, importData: t, autoplay: !0, shouldAnimate: !a.enabled, ...n });
}
function I(e) {
    let { rive: t, props: n } = e;
    return (0, i.jsx)(t, {
        className: f.rive,
        withReducedMotion: "short-loop",
        autoplay: !0,
        fit: "contain",
        alignment: "center",
        ...n,
    });
}
function p(e) {
    let { ref: t, src: n, fallbackImageSrc: a, loop: s, loopAt: o = 0, playbackRate: u, isWindowFocused: c } = e,
        { reducedMotion: _ } = r.useContext(d.C),
        E = r.useRef(null);
    return (r.useImperativeHandle(t, () => E.current),
    r.useEffect(() => {
        let e = E.current;
        if (null != e)
            return (
                null != u && (e.playbackRate = u),
                null != s && (e.loop = 0 === o && s),
                e.addEventListener("ended", t),
                () => {
                    e.removeEventListener("ended", t);
                }
            );
        function t() {
            null != e && !0 === s && 0 !== o && ((e.currentTime = o), e.play());
        }
    }, [s, o, u]),
    r.useEffect(() => {
        null != E.current && (!_.enabled && c ? (0, l.yO)(E.current?.play()) : E.current?.pause());
    }, [c, _.enabled]),
    _.enabled && null != a)
        ? (0, i.jsx)(A, { type: "image", src: a })
        : (0, i.jsx)("video", {
              className: f.video,
              ref: E,
              src: n,
              autoPlay: !_.enabled && c,
              muted: !0,
              playsInline: !0,
              controls: !1,
              preload: "metadata",
          });
}
function m(e) {
    let { animation: t, fit: n = "pad", anchor: r, padColor: a, loop: s } = e;
    return (0, i.jsx)("div", {
        className: f.animatedAsset,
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
function g(e) {
    let { illustration: t, fit: n = "pad", size: r = 64 } = e;
    return (0, _.Ak)(t)
        ? (0, i.jsx)(t, { alt: "", ariaHidden: !0, size: r })
        : (0, i.jsx)(t, {
              alt: "",
              ariaHidden: !0,
              width: "100%",
              height: "100%",
              className: s()(f.illustration, "crop" === n ? f.illustrationCrop : f.illustrationPad),
          });
}
function T(e) {
    let { aspectRatio: t, ...n } = e,
        a = (0, c.G9)(),
        l = (0, o.Rs)(),
        d = a.isWindowFocused?.() ?? l;
    if (null == n) return null;
    let u = null == t ? (0, E.OZ)(n) : void 0;
    return (0, i.jsx)("div", {
        className: s()(f.container, null == u && f[`aspect-ratio-${t ?? "16/9"}`]),
        style: null != u ? { aspectRatio: u } : void 0,
        children: (function () {
            if ((0, E.wu)(n)) return (0, i.jsx)(A, { ...n });
            if ((0, E.al)(n)) return (0, i.jsx)(h, { ...n });
            if ((0, E.$P)(n)) return (0, i.jsx)(I, { ...n });
            if ((0, E.cZ)(n)) return (0, i.jsx)(p, { ...n, isWindowFocused: d });
            if ((0, E.qY)(n)) return (0, i.jsx)(m, { ...n });
            else if ((0, E.rm)(n)) return (0, i.jsx)(g, { ...n });
            else if ((0, E.Kh)(n))
                return null == a.dynamicGraphicComponents
                    ? (console.warn("Dynamic graphic used but no dynamicGraphicComponents provided in ManaContext"),
                      null)
                    : (function (e) {
                          let { component: t, props: n, componentMap: a } = e,
                              s = a[t];
                          return null == s
                              ? (console.warn("No component found for dynamic graphic:", t), null)
                              : (0, i.jsx)(r.Suspense, { fallback: null, children: (0, i.jsx)(s, { ...n }) });
                      })({ component: n.component, props: n.props, componentMap: a.dynamicGraphicComponents });
            return null;
        })(),
    });
}
