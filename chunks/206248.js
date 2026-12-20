var t = a(477900),
    n = a(582128),
    r = a(941861),
    s = a(844222),
    i = a(116711),
    c = a(978495),
    o = a(566345),
    u = a(80687),
    d = a(607470),
    h = a(256905),
    g = a(499462),
    p = a(208756),
    x = a(913183),
    v = a(627330),
    f = a(478542),
    m = a(818348),
    C = a(172094),
    b = a(146587),
    j = a(594024);
a.d(
    l,
    {},
    {
        H: function (e) {
            let {
                    title: l,
                    body: a,
                    assetUrl: y,
                    previewUrl: k = y,
                    disableMediaViewer: w = !1,
                    action: E,
                    caretConfig: A = { align: "center" },
                    badge: I,
                    textLink: N,
                    onWatchVideo: R,
                    onRequestClose: T,
                    popoverRef: _,
                    position: S,
                    ...B
                } = e,
                { reducedMotion: L } = n.useContext(s.C),
                P = (0, r.Rs)(),
                D = (0, i.G9)().isWindowFocused?.() ?? P,
                O = n.useRef(null),
                U = (0, c.RJ)(k),
                V = (0, c.gA)(k),
                F = n.useCallback(
                    () => ({ type: "VIDEO", url: y, proxyUrl: y, alt: l, width: 1280, height: 720, className: j.$_ }),
                    [y, l],
                );
            n.useEffect(() => {
                null != O.current && (!L.enabled && D ? O.current?.play().catch(m.tE) : O.current?.pause());
            }, [D, L.enabled]);
            let M = n.useCallback(() => {
                    (null !== O.current && O.current.pause(), T?.());
                }, [T]),
                J = n.useCallback(() => {
                    (null !== O.current && O.current.pause(), T?.());
                }, [T]),
                Z = n.useCallback(() => {
                    null !== O.current && O.current.pause();
                    let e = F();
                    ((0, h.R)({ items: [e], startingIndex: 0, location: "VideoPopover", shouldHideMediaOptions: !0 }),
                        T?.(),
                        R?.());
                }, [F, R, T]),
                q = (0, t.jsxs)(t.Fragment, {
                    children: [
                        U || V
                            ? (0, t.jsx)(o.v, { type: "image", src: k })
                            : (0, t.jsx)(d.A, {
                                  ref: O,
                                  src: k,
                                  width: 232,
                                  height: 131,
                                  autoPlay: !L.enabled && D,
                                  muted: !0,
                                  loop: !0,
                                  playsInline: !0,
                                  controls: !1,
                                  preload: "metadata",
                              }),
                        !w &&
                            (0, t.jsx)("div", {
                                className: j.Rr,
                                children: (0, t.jsx)(u.D, {
                                    playing: !1,
                                    size: "sm",
                                    "aria-label": b.intl.string(C.default.YpT3kk),
                                    onClick: Z,
                                }),
                            }),
                    ],
                }),
                z = {
                    targetElementRef: B.targetElementRef,
                    shouldShow: B.shouldShow,
                    scrollBehavior: B.scrollBehavior,
                    position: S,
                    onRequestClose: M,
                    hasVideo: !0,
                    caretConfig: A,
                    ...("edge" === B.alignmentStrategy
                        ? { alignmentStrategy: "edge", align: B.align }
                        : { alignmentStrategy: "trigger-center" }),
                };
            return (0, t.jsx)(g.x0, {
                ...z,
                children: (0, t.jsxs)("div", {
                    ref: _,
                    children: [
                        (0, t.jsx)(f.p, { onClick: J }),
                        (0, t.jsx)(x.F, {}),
                        (0, t.jsx)("div", { className: j.s, children: q }),
                        (0, t.jsx)(v.D, { title: l, body: a, badge: I, textLink: N }),
                        null != E ? (0, t.jsx)(p.Z, { actions: [E] }) : null,
                    ],
                }),
            });
        },
    },
);
