var a = n(477900),
    s = n(582128),
    i = n(503698),
    r = n.n(i),
    l = n(435558),
    d = n(831259),
    c = n(805251),
    o = n(43990),
    u = n(745396),
    b = n(834730),
    m = n(534514),
    f = n(825484),
    p = n(315629),
    h = n(241524),
    g = n(303136),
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
                    caption: i,
                    description: I,
                    descriptionCta: C,
                    previewImage: P,
                    videoUrl: T,
                    shouldLoadVideo: M,
                    index: j,
                    customVideoStyle: y,
                    isReducedMotion: U,
                    onClick: L,
                    badgeText: S,
                    badgeVariant: k = "gradient",
                    size: B,
                    backgroundVideoUrl: V,
                    previewImageStyle: Y = R.Tb.CONTAINED,
                    actions: w,
                    mediaRef: D,
                    boxArtContainerClassName: H,
                    containerClassName: G,
                } = e,
                X = (0, x.TM)(),
                W = s.useRef(null),
                K = s.useRef(0),
                { sectionRef: z, handleVisibilityChange: F } = (0, A.A)({ boxType: t }),
                q = (0, h.A)("(min-width: 1140px)"),
                $ = Y === R.Tb.OVERLAY && (B !== R.A0.LARGE || !q),
                J = B === R.A0.LARGE && q && Y === R.Tb.OVERLAY,
                Z = null != V && q && B === R.A0.LARGE,
                Q = s.useMemo(
                    () =>
                        (0, l.debounce)(() => {
                            N.default.track(_.HAw.PREMIUM_WHATS_NEW_BOX_CTA_CLICKED, { box_type: (0, l.snakeCase)(t) });
                        }, 800),
                    [t],
                ),
                ee = (0, a.jsx)("div", {
                    className: r()(O.captionWrapper, O[`${B}`]),
                    children:
                        "string" == typeof i
                            ? (0, a.jsx)(b.E, { variant: "body-sm/normal", color: "text-muted", children: i })
                            : i,
                });
            function et() {
                (null == W.current || U || ((W.current.currentTime = K.current), W.current.play()),
                    U || D?.current?.play());
            }
            function en() {
                (null == W.current || U || ((K.current = W.current.currentTime), W.current.pause()),
                    U || D?.current?.pause());
            }
            let ea = B === R.A0.LARGE ? "heading-xxl/semibold" : "heading-xl/semibold";
            function es() {
                let e = null != C && null != L,
                    t = null != w && w.length > 0;
                if (!e && !t) return null;
                let n = e ? [{ variant: "secondary", onClick: L, text: C }] : w;
                return (0, a.jsx)("div", {
                    className: O.bentoBoxButton,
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
                    className: r()(O.textBox, O[`${B}`], J && O.overlayTextBox),
                    children: [
                        (0, a.jsxs)("div", {
                            children: [
                                null == S
                                    ? null
                                    : "gradient" === k
                                      ? (0, a.jsx)("div", {
                                            className: O.badgeContainer,
                                            children: (0, a.jsx)("div", {
                                                className: O.badge,
                                                children: (0, a.jsx)(m.D, {
                                                    variant: "body-xs/semibold",
                                                    color: "text-overlay-light",
                                                    children: S,
                                                }),
                                            }),
                                        })
                                      : (0, a.jsx)("div", {
                                            className: O.badgeContainer,
                                            children: (0, a.jsx)(c.E, { type: { text: S }, variant: k }),
                                        }),
                                null != i && B === R.A0.LARGE && ee,
                                (0, a.jsx)(m.D, {
                                    variant: ea,
                                    color: "text-strong",
                                    className: O.header,
                                    children: n,
                                }),
                            ],
                        }),
                        (0, a.jsx)(b.E, {
                            variant: "body-md/medium",
                            color: "text-strong",
                            className: O.description,
                            children: I,
                        }),
                        (0, a.jsx)(es, {}),
                    ],
                });
            }
            function er() {
                return (0, a.jsxs)("div", {
                    className: r()(O.boxArtContainer, O[`${B}`], H),
                    children: [
                        null == T && (0, u.O)(P) && "string" != typeof P
                            ? P
                            : (0, a.jsx)(
                                  E.A,
                                  {
                                      playsInline: !0,
                                      preload: M ? "auto" : "none",
                                      muted: !0,
                                      poster: P,
                                      loop: !0,
                                      className: r()(J ? O.overlayImage : O.boxVideo, { [y]: null != y }),
                                      ref: W,
                                      children: (0, a.jsx)("source", { src: T, type: X ? v.a.MP4 : v.a.WEBM }),
                                  },
                                  T,
                              ),
                        null != i &&
                            B !== R.A0.LARGE &&
                            (0, a.jsxs)(a.Fragment, {
                                children: [(0, a.jsx)("div", { className: O.captionGradient, "aria-hidden": !0 }), ee],
                            }),
                    ],
                });
            }
            let el = j % 2 != 0;
            return (0, a.jsx)(d.L, {
                innerRef: z,
                onChange: F,
                threshold: 0.5,
                children: (0, a.jsxs)(p.h, {
                    ref: z,
                    id: t,
                    className: r()(
                        O.backgroundColor,
                        O.boxContainer,
                        O[`${B}`],
                        O.gradientBackground,
                        G,
                        $ && O.overlayImageMode,
                        J && O.overlayMode,
                    ),
                    onMouseEnter: et,
                    onFocus: et,
                    onBlur: en,
                    onMouseLeave: en,
                    color: "purple",
                    children: [
                        Z &&
                            (0, a.jsx)("div", {
                                className: O.backgroundVideoContainer,
                                children: (0, a.jsx)(g.A, {
                                    preload: M ? "auto" : "none",
                                    className: O.backgroundVideo,
                                    src: V,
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
