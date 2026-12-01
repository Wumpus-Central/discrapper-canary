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
    p = n(825484),
    f = n(315629),
    h = n(241524),
    g = n(303136),
    N = n(607470),
    E = n(129230),
    x = n(676279),
    A = n(406860),
    R = n(944173),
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
                    previewImageStyle: V = R.Tb.CONTAINED,
                    actions: D,
                    mediaRef: w,
                    boxArtContainerClassName: Y,
                    containerClassName: H,
                } = e,
                X = (0, x.TM)(),
                F = s.useRef(null),
                W = s.useRef(0),
                { sectionRef: z, handleVisibilityChange: K } = (0, A.A)({ boxType: t }),
                q = (0, h.A)("(min-width: 1140px)"),
                $ = V === R.Tb.OVERLAY && (B !== R.A0.LARGE || !q),
                J = B === R.A0.LARGE && q && V === R.Tb.OVERLAY,
                Z = null != G && q && B === R.A0.LARGE,
                Q = s.useMemo(
                    () =>
                        (0, l.debounce)(() => {
                            E.default.track(_.HAw.PREMIUM_WHATS_NEW_BOX_CTA_CLICKED, { box_type: (0, l.snakeCase)(t) });
                        }, 800),
                    [t],
                ),
                ee = (0, a.jsx)("div", {
                    className: r()(O.captionWrapper, O[`${B}`]),
                    children:
                        "string" == typeof i
                            ? (0, a.jsx)(m.E, { variant: "body-sm/normal", color: "text-muted", children: i })
                            : i,
                });
            function et() {
                (null == F.current || y || ((F.current.currentTime = W.current), F.current.play()),
                    y || w?.current?.play());
            }
            function en() {
                (null == F.current || y || ((W.current = F.current.currentTime), F.current.pause()),
                    y || w?.current?.pause());
            }
            let ea = B === R.A0.LARGE ? "heading-xxl/semibold" : "heading-xl/semibold";
            function es() {
                let e = null != I && null != S,
                    t = null != D && D.length > 0;
                if (!e && !t) return null;
                let n = e ? [{ variant: "secondary", onClick: S, text: I }] : D;
                return (0, a.jsx)("div", {
                    className: O.bentoBoxButton,
                    children: (0, a.jsx)(p.e, {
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
                                            children: (0, a.jsx)(c.E, { type: { text: L }, variant: k }),
                                        }),
                                null != i && B === R.A0.LARGE && ee,
                                (0, a.jsx)(b.D, {
                                    variant: ea,
                                    color: "text-strong",
                                    className: O.header,
                                    children: n,
                                }),
                            ],
                        }),
                        (0, a.jsx)(m.E, {
                            variant: "body-md/medium",
                            color: "text-strong",
                            className: O.description,
                            children: P,
                        }),
                        (0, a.jsx)(es, {}),
                    ],
                });
            }
            function er() {
                return (0, a.jsxs)("div", {
                    className: r()(O.boxArtContainer, O[`${B}`], Y),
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
                                      className: r()(J ? O.overlayImage : O.boxVideo, { [j]: null != j }),
                                      ref: F,
                                      children: (0, a.jsx)("source", { src: C, type: X ? v.a.MP4 : v.a.WEBM }),
                                  },
                                  C,
                              ),
                        null != i &&
                            B !== R.A0.LARGE &&
                            (0, a.jsxs)(a.Fragment, {
                                children: [(0, a.jsx)("div", { className: O.captionGradient, "aria-hidden": !0 }), ee],
                            }),
                    ],
                });
            }
            let el = U % 2 != 0;
            return (0, a.jsx)(d.L, {
                innerRef: z,
                onChange: K,
                threshold: 0.5,
                children: (0, a.jsxs)(f.h, {
                    ref: z,
                    id: t,
                    className: r()(
                        O.backgroundColor,
                        O.boxContainer,
                        O[`${B}`],
                        O.gradientBackground,
                        H,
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
                                    preload: T ? "auto" : "none",
                                    className: O.backgroundVideo,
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
