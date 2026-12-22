var i = n(477900),
    r = n(582128),
    a = n(663675),
    s = n(621466);
let l = (e) => {
    let {
            alt: t,
            externalRef: n,
            autoPlay: l,
            playOnHover: o,
            onPlayError: d,
            responsive: u,
            mediaLayoutType: c,
            useReducedMotion: _,
            ...E
        } = e,
        f = !_ && !o && l,
        A = r.useRef(null);
    function h() {
        o &&
            A?.current?.play()?.catch((e) => {
                if (null != d) d(e);
                else throw e;
            });
    }
    function I() {
        o && A?.current?.pause();
    }
    (r.useLayoutEffect(
        () => () => {
            let { current: e } = A;
            null != e &&
                (function (e) {
                    (e.removeAttribute("src"),
                        Array.from(e.children).forEach((e) => {
                            ((0, s.vq)(e, HTMLSourceElement) && (e.removeAttribute("src"), e.removeAttribute("type")),
                                (0, s.vq)(e, HTMLImageElement) && e.removeAttribute("src"));
                        }));
                    try {
                        e.load();
                    } catch (e) {}
                })(e);
        },
        [],
    ),
        r.useLayoutEffect(
            () => (
                "function" == typeof n ? (n(null), n(A.current)) : null != n && (n.current = A.current),
                () => {
                    "function" == typeof n ? n(null) : null != n && (n.current = null);
                }
            ),
            [n, A],
        ));
    let p = E.tabIndex ?? (!0 === E.controls ? 0 : -1);
    return (0, i.jsx)("video", {
        "aria-label": t,
        ref: A,
        autoPlay: f,
        onMouseEnter: h,
        onMouseLeave: I,
        onFocus: h,
        onBlur: I,
        style:
            c === a.d.MOSAIC
                ? { width: "100%", height: "100%", maxHeight: "inherit", objectFit: "contain" }
                : u
                  ? { maxWidth: E.width, maxHeight: E.height, width: "100%", height: "100%" }
                  : {},
        tabIndex: p,
        ...E,
    });
};
n.d(
    t,
    {},
    {
        A: (e) => {
            let { ref: t, ...n } = e;
            return (0, i.jsx)(l, { ...n, externalRef: t });
        },
    },
);
