var a = n(477900),
    i = n(582128),
    s = n(503698),
    r = n.n(s),
    l = n(435558),
    c = n(831259),
    d = n(805251),
    o = n(43990),
    u = n(745396),
    f = n(834730),
    b = n(534514),
    m = n(825484),
    p = n(315629),
    g = n(241524),
    h = n(303136),
    E = n(607470),
    N = n(129230),
    x = n(676279),
    A = n(406860),
    R = n(395742),
    _ = n(652215),
    v = n(693591),
    O = n(505051);
n.d(
    t,
    {},
    {
        A: (e) => {
            let {
                    name: t,
                    title: n,
                    caption: s,
                    description: C,
                    descriptionCta: I,
                    previewImage: T,
                    videoUrl: P,
                    shouldLoadVideo: y,
                    index: j,
                    customVideoStyle: M,
                    isReducedMotion: S,
                    onClick: U,
                    badgeText: L,
                    badgeVariant: k = "gradient",
                    size: B,
                    backgroundVideoUrl: w,
                    previewImageStyle: V = R.Tb.CONTAINED,
                    actions: Y,
                    mediaRef: D,
                    boxArtContainerClassName: G,
                    containerClassName: H,
                } = e,
                X = (0, x.TM)(),
                W = i.useRef(null),
                q = i.useRef(0),
                { sectionRef: K, handleVisibilityChange: z } = (0, A.A)({ boxType: t }),
                F = (0, g.A)("(min-width: 1140px)"),
                Z = V === R.Tb.OVERLAY && (B !== R.A0.LARGE || !F),
                $ = B === R.A0.LARGE && F && V === R.Tb.OVERLAY,
                J = null != w && F && B === R.A0.LARGE,
                Q = i.useMemo(
                    () =>
                        (0, l.debounce)(() => {
                            N.default.track(_.HAw.PREMIUM_WHATS_NEW_BOX_CTA_CLICKED, { box_type: (0, l.snakeCase)(t) });
                        }, 800),
                    [t],
                ),
                ee = (0, a.jsx)("div", {
                    className: r()(O.captionWrapper, O[`${B}`]),
                    children:
                        "string" == typeof s
                            ? (0, a.jsx)(f.E, { variant: "body-sm/normal", color: "text-muted", children: s })
                            : s,
                });
            function et() {
                (null == W.current || S || ((W.current.currentTime = q.current), W.current.play()),
                    S || D?.current?.play());
            }
            function en() {
                (null == W.current || S || ((q.current = W.current.currentTime), W.current.pause()),
                    S || D?.current?.pause());
            }
            let ea = B === R.A0.LARGE ? "heading-xxl/semibold" : "heading-xl/semibold";
            function ei() {
                let e = null != I && null != U,
                    t = null != Y && Y.length > 0;
                if (!e && !t) return null;
                let n = e ? [{ variant: "secondary", onClick: U, text: I }] : Y;
                return (0, a.jsx)("div", {
                    className: O.bentoBoxButton,
                    children: (0, a.jsx)(m.e, {
                        children: n?.map((e, t) => {
                            let { onClick: n, ...i } = e;
                            return (0, a.jsx)(
                                o.$,
                                {
                                    ...i,
                                    onClick: function (e) {
                                        (Q(), n?.(e));
                                    },
                                },
                                t,
                            );
                        }),
                    }),
                });
            }
            function es() {
                return (0, a.jsxs)("div", {
                    className: r()(O.textBox, O[`${B}`], $ && O.overlayTextBox),
                    children: [
                        (0, a.jsxs)("div", {
                            children: [
                                null == L
                                    ? null
                                    : "gradient" === k
                                      ? (0, a.jsx)("div", {
                                            className: O.badgeContainer,
                                            children: (0, a.jsx)("div", {
                                                className: O.badge,
                                                children: (0, a.jsx)(b.D, {
                                                    variant: "body-xs/semibold",
                                                    color: "text-overlay-light",
                                                    children: L,
                                                }),
                                            }),
                                        })
                                      : (0, a.jsx)("div", {
                                            className: O.badgeContainer,
                                            children: (0, a.jsx)(d.E, { type: { text: L }, variant: k }),
                                        }),
                                null != s && B === R.A0.LARGE && ee,
                                (0, a.jsx)(b.D, {
                                    variant: ea,
                                    color: "text-strong",
                                    className: O.header,
                                    children: n,
                                }),
                            ],
                        }),
                        (0, a.jsx)(f.E, {
                            variant: "body-md/medium",
                            color: "text-strong",
                            className: O.description,
                            children: C,
                        }),
                        (0, a.jsx)(ei, {}),
                    ],
                });
            }
            function er() {
                return (0, a.jsxs)("div", {
                    className: r()(O.boxArtContainer, O[`${B}`], G),
                    children: [
                        null == P && (0, u.O)(T) && "string" != typeof T
                            ? T
                            : (0, a.jsx)(
                                  E.A,
                                  {
                                      playsInline: !0,
                                      preload: y ? "auto" : "none",
                                      muted: !0,
                                      poster: T,
                                      loop: !0,
                                      className: r()($ ? O.overlayImage : O.boxVideo, { [M]: null != M }),
                                      ref: W,
                                      children: (0, a.jsx)("source", { src: P, type: X ? v.a.MP4 : v.a.WEBM }),
                                  },
                                  P,
                              ),
                        null != s &&
                            B !== R.A0.LARGE &&
                            (0, a.jsxs)(a.Fragment, {
                                children: [(0, a.jsx)("div", { className: O.captionGradient, "aria-hidden": !0 }), ee],
                            }),
                    ],
                });
            }
            let el = j % 2 != 0;
            return (0, a.jsx)(c.L, {
                innerRef: K,
                onChange: z,
                threshold: 0.5,
                children: (0, a.jsxs)(p.h, {
                    ref: K,
                    id: t,
                    className: r()(
                        O.backgroundColor,
                        O.boxContainer,
                        O[`${B}`],
                        O.gradientBackground,
                        H,
                        Z && O.overlayImageMode,
                        $ && O.overlayMode,
                    ),
                    onMouseEnter: et,
                    onFocus: et,
                    onBlur: en,
                    onMouseLeave: en,
                    color: "purple",
                    children: [
                        J &&
                            (0, a.jsx)("div", {
                                className: O.backgroundVideoContainer,
                                children: (0, a.jsx)(h.A, {
                                    preload: y ? "auto" : "none",
                                    className: O.backgroundVideo,
                                    src: w,
                                }),
                            }),
                        (0, a.jsx)(function () {
                            return el
                                ? (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(es, {}), (0, a.jsx)(er, {})] })
                                : (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(er, {}), (0, a.jsx)(es, {})] });
                        }, {}),
                    ],
                }),
            });
        },
    },
);
