var a = n(477900),
    s = n(582128),
    i = n(503698),
    r = n.n(i),
    l = n(435558),
    d = n(831259),
    c = n(805251),
    o = n(821609),
    u = n(745396),
    m = n(834730),
    b = n(534514),
    f = n(825484),
    p = n(315629),
    h = n(241524),
    g = n(303136),
    N = n(607470),
    E = n(129230),
    x = n(676279),
    R = n(406860),
    A = n(377219),
    _ = n(652215),
    O = n(693591),
    v = n(505051);
n.d(
    t,
    {},
    {
        A: (e) => {
            let {
                    name: t,
                    title: n,
                    caption: i,
                    description: P,
                    descriptionCta: I,
                    previewImage: M,
                    videoUrl: C,
                    shouldLoadVideo: T,
                    index: U,
                    customVideoStyle: j,
                    isReducedMotion: y,
                    onClick: S,
                    badgeText: L,
                    badgeVariant: k = "gradient",
                    size: B,
                    backgroundVideoUrl: G,
                    previewImageStyle: V = A.Tb.CONTAINED,
                    actions: D,
                    mediaRef: Y,
                    boxArtContainerClassName: w,
                    containerClassName: H,
                } = e,
                X = (0, x.TM)(),
                F = s.useRef(null),
                W = s.useRef(0),
                { sectionRef: z, handleVisibilityChange: K } = (0, R.A)({ boxType: t }),
                q = (0, h.A)("(min-width: 1140px)"),
                $ = V === A.Tb.OVERLAY && (B !== A.A0.LARGE || !q),
                J = B === A.A0.LARGE && q && V === A.Tb.OVERLAY,
                Z = null != G && q && B === A.A0.LARGE,
                Q = s.useMemo(
                    () =>
                        (0, l.debounce)(() => {
                            E.default.track(_.HAw.PREMIUM_WHATS_NEW_BOX_CTA_CLICKED, { box_type: (0, l.snakeCase)(t) });
                        }, 800),
                    [t],
                ),
                ee = (0, a.jsx)("div", {
                    className: r()(v.captionWrapper, v[`${B}`]),
                    children:
                        "string" == typeof i
                            ? (0, a.jsx)(m.E, { variant: "body-sm/normal", color: "text-muted", children: i })
                            : i,
                });
            function et() {
                (null == F.current || y || ((F.current.currentTime = W.current), F.current.play()),
                    y || Y?.current?.play());
            }
            function en() {
                (null == F.current || y || ((W.current = F.current.currentTime), F.current.pause()),
                    y || Y?.current?.pause());
            }
            let ea = B === A.A0.LARGE ? "heading-xxl/semibold" : "heading-xl/semibold";
            function es() {
                let e = null != I && null != S,
                    t = null != D && D.length > 0;
                if (!e && !t) return null;
                let n = e ? [{ variant: "secondary", onClick: S, text: I }] : D;
                return (0, a.jsx)("div", {
                    className: v.bentoBoxButton,
                    children: (0, a.jsx)(f.e, {
                        children: n?.map((e, t) => {
                            let { onClick: n, ...s } = e;
                            return (0, a.jsx)(
                                o.$,
                                {
                                    ...s,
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
            function ei() {
                return (0, a.jsxs)("div", {
                    className: r()(v.textBox, v[`${B}`], J && v.overlayTextBox),
                    children: [
                        (0, a.jsxs)("div", {
                            children: [
                                null == L
                                    ? null
                                    : "gradient" === k
                                      ? (0, a.jsx)("div", {
                                            className: v.badgeContainer,
                                            children: (0, a.jsx)("div", {
                                                className: v.badge,
                                                children: (0, a.jsx)(b.D, {
                                                    variant: "body-xs/semibold",
                                                    color: "text-overlay-light",
                                                    children: L,
                                                }),
                                            }),
                                        })
                                      : (0, a.jsx)("div", {
                                            className: v.badgeContainer,
                                            children: (0, a.jsx)(c.E, { type: { text: L }, variant: k }),
                                        }),
                                null != i && B === A.A0.LARGE && ee,
                                (0, a.jsx)(b.D, {
                                    variant: ea,
                                    color: "text-strong",
                                    className: v.header,
                                    children: n,
                                }),
                            ],
                        }),
                        (0, a.jsx)(m.E, {
                            variant: "body-md/medium",
                            color: "text-strong",
                            className: v.description,
                            children: P,
                        }),
                        (0, a.jsx)(es, {}),
                    ],
                });
            }
            function er() {
                return (0, a.jsxs)("div", {
                    className: r()(v.boxArtContainer, v[`${B}`], w),
                    children: [
                        null == C && (0, u.O)(M) && "string" != typeof M
                            ? M
                            : (0, a.jsx)(
                                  N.A,
                                  {
                                      playsInline: !0,
                                      preload: T ? "auto" : "none",
                                      muted: !0,
                                      poster: M,
                                      loop: !0,
                                      className: r()(J ? v.overlayImage : v.boxVideo, { [j]: null != j }),
                                      ref: F,
                                      children: (0, a.jsx)("source", { src: C, type: X ? O.a.MP4 : O.a.WEBM }),
                                  },
                                  C,
                              ),
                        null != i &&
                            B !== A.A0.LARGE &&
                            (0, a.jsxs)(a.Fragment, {
                                children: [(0, a.jsx)("div", { className: v.captionGradient, "aria-hidden": !0 }), ee],
                            }),
                    ],
                });
            }
            let el = U % 2 != 0;
            return (0, a.jsx)(d.L, {
                innerRef: z,
                onChange: K,
                threshold: 0.5,
                children: (0, a.jsxs)(p.h, {
                    ref: z,
                    id: t,
                    className: r()(
                        v.backgroundColor,
                        v.boxContainer,
                        v[`${B}`],
                        v.gradientBackground,
                        H,
                        $ && v.overlayImageMode,
                        J && v.overlayMode,
                    ),
                    onMouseEnter: et,
                    onFocus: et,
                    onBlur: en,
                    onMouseLeave: en,
                    color: "purple",
                    children: [
                        Z &&
                            (0, a.jsx)("div", {
                                className: v.backgroundVideoContainer,
                                children: (0, a.jsx)(g.A, {
                                    preload: T ? "auto" : "none",
                                    className: v.backgroundVideo,
                                    src: G,
                                }),
                            }),
                        (0, a.jsx)(function () {
                            return el
                                ? (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(ei, {}), (0, a.jsx)(er, {})] })
                                : (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(er, {}), (0, a.jsx)(ei, {})] });
                        }, {}),
                    ],
                }),
            });
        },
    },
);
