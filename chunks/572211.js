(n(323874), n(14289), n(35956));
var i,
    l = n(477900),
    a = n(582128),
    r = n(503698),
    o = n.n(r),
    s = n(299619),
    c = n(855986),
    d = n(939249),
    u = n(834730),
    m = n(866665),
    p = n(408278),
    g = n(43990),
    A = n(775602),
    I = n(823545),
    h = n(354287),
    f = n(878369),
    y = n(838541),
    x = n(201281),
    v = (((i = {})[(i.BOT = 0)] = "BOT"), (i[(i.ACTIVITY = 1)] = "ACTIVITY"), i);
function E(e) {
    let { onClick: t, children: n, className: i } = e;
    return null != t
        ? (0, l.jsx)(d.D, { onClick: t, className: o()({ [x.or]: null != t }, i), children: n })
        : (0, l.jsx)("div", { className: i, children: n });
}
n.d(
    t,
    {},
    {
        h: function (e) {
            let {
                title: t,
                header: n,
                footer: i,
                info: r,
                staticBannerSrc: d,
                videoBannerSrc: v,
                hideBanner: C = !1,
                bannerAspectRatio: T = 0,
                iconSrc: N,
                actions: S = [],
                primaryActionFirst: j = !1,
                trackingConfig: b,
                onClickContent: _,
                onClickBanner: R,
            } = e;
            b = (0, f.Q)(b);
            let { primaryColor: k, secondaryColor: O } = (0, I.A)(N ?? d),
                L = `linear-gradient(45deg, ${k}, ${O})`,
                P = (0, c.bG)([A.Ay], () => A.Ay.useReducedMotion),
                M = (0, h.DC)(b),
                U = null != d && !C,
                D = null != v && !1 === P && !C,
                G = U || D,
                B = 0 === T ? x.pv : x.$g,
                V = a.useRef(null),
                w = a.useCallback(() => {
                    let e = V.current;
                    null == e || ("hidden" === getComputedStyle(e).visibility ? e.pause() : e.play());
                }, []),
                J = a.useMemo(() => !!D && new URL(v).pathname.endsWith(".gif"), [D, v]),
                Y = a.useMemo(() => {
                    if (null != _)
                        return (e) => {
                            (_(e),
                                (0, h.gx)({
                                    applicationId: b.id,
                                    linkType: b.linkType,
                                    area: h.kY.CONTENT,
                                    referrerId: b.referrerId,
                                    customId: b.activityCustomId,
                                    isDeadEnd: b.isDeadEnd,
                                    messageId: b.messageId,
                                    analyticsLocations: b.analyticsLocations,
                                }));
                        };
                }, [_, b]),
                z = a.useMemo(() => {
                    if (null != R)
                        return (e) => {
                            (R(e),
                                (0, h.gx)({
                                    applicationId: b.id,
                                    linkType: b.linkType,
                                    area: h.kY.BANNER,
                                    referrerId: b.referrerId,
                                    customId: b.activityCustomId,
                                    isDeadEnd: b.isDeadEnd,
                                    messageId: b.messageId,
                                    analyticsLocations: b.analyticsLocations,
                                }));
                        };
                }, [R, b]);
            return (0, l.jsxs)("div", {
                ref: M,
                className: x.E6,
                style: { background: L },
                children: [
                    G &&
                        (0, l.jsxs)(E, {
                            onClick: z,
                            className: o()(x.cy, B, { [x.wk]: D }),
                            children: [
                                D &&
                                    (J
                                        ? (0, l.jsx)("div", {
                                              className: x.O9,
                                              style: { backgroundImage: `url(${v})` },
                                          })
                                        : (0, l.jsx)(s.A, {
                                              ref: V,
                                              src: v,
                                              mediaLayoutType: y.d.MOSAIC,
                                              loop: !0,
                                              muted: !0,
                                              className: x.O9,
                                          })),
                                U &&
                                    (0, l.jsx)("div", {
                                        className: x.LR,
                                        style: { backgroundImage: `url(${d})` },
                                        onTransitionEnd: w,
                                    }),
                            ],
                        }),
                    (0, l.jsxs)("div", {
                        children: [
                            (0, l.jsxs)("div", {
                                className: x.hQ,
                                children: [
                                    null != n &&
                                        (0, l.jsx)(u.E, {
                                            variant: "body-sm/semibold",
                                            color: "none",
                                            className: x.wx,
                                            children: n,
                                        }),
                                    (0, l.jsxs)(E, {
                                        onClick: Y,
                                        className: o()(x.FG, { [x.ry]: null != Y }),
                                        children: [
                                            null != N &&
                                                (0, l.jsx)("div", {
                                                    className: x._8,
                                                    style: { backgroundImage: `url(${N})` },
                                                }),
                                            (0, l.jsxs)("div", {
                                                className: x.Qs,
                                                children: [
                                                    (0, l.jsx)(u.E, {
                                                        variant: "body-md/semibold",
                                                        color: "none",
                                                        lineClamp: 1,
                                                        className: x.eu,
                                                        children: t,
                                                    }),
                                                    (0, l.jsx)("div", { className: x.rj, children: r }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    S.length > 0 &&
                                        (0, l.jsx)("div", {
                                            className: o()(x.AC, j ? x.ad : null),
                                            children: S.map((e, t) => {
                                                let {
                                                        label: n,
                                                        icon: i,
                                                        onClick: a,
                                                        disabled: r,
                                                        disabledReason: o,
                                                        submitting: s,
                                                        trackingArea: c,
                                                        isDeadEnd: d,
                                                        iconButton: A,
                                                        buttonRef: I,
                                                        variant: f,
                                                    } = e,
                                                    y = 0 === t;
                                                return A
                                                    ? (0, l.jsx)(
                                                          m.m,
                                                          {
                                                              text: n,
                                                              targetElementRef: I,
                                                              children: (0, l.jsx)(p.K, {
                                                                  variant: y ? "overlay-primary" : "overlay-secondary",
                                                                  disabled: r || null != o,
                                                                  loading: s,
                                                                  icon: i,
                                                                  "aria-label": n,
                                                                  buttonRef: I,
                                                                  onClick: (e) => {
                                                                      (a(e),
                                                                          (0, h.gx)({
                                                                              applicationId: b.id,
                                                                              linkType: b.linkType,
                                                                              area: c,
                                                                              referrerId: b.referrerId,
                                                                              customId: b.activityCustomId,
                                                                              isDeadEnd: d,
                                                                              messageId: b.messageId,
                                                                              analyticsLocations: b.analyticsLocations,
                                                                          }));
                                                                  },
                                                              }),
                                                          },
                                                          n,
                                                      )
                                                    : (0, l.jsxs)(
                                                          "div",
                                                          {
                                                              className: x.uc,
                                                              children: [
                                                                  (0, l.jsx)(g.$, {
                                                                      variant:
                                                                          f ??
                                                                          (y ? "overlay-primary" : "overlay-secondary"),
                                                                      disabled: r || null != o,
                                                                      loading: s,
                                                                      icon: i,
                                                                      text: n,
                                                                      buttonRef: I,
                                                                      onClick: (e) => {
                                                                          (a(e),
                                                                              (0, h.gx)({
                                                                                  applicationId: b.id,
                                                                                  linkType: b.linkType,
                                                                                  area: c,
                                                                                  referrerId: b.referrerId,
                                                                                  customId: b.activityCustomId,
                                                                                  isDeadEnd: d,
                                                                                  messageId: b.messageId,
                                                                                  analyticsLocations:
                                                                                      b.analyticsLocations,
                                                                              }));
                                                                      },
                                                                      fullWidth: !0,
                                                                  }),
                                                                  null != o &&
                                                                      (0, l.jsx)(u.E, {
                                                                          variant: "body-xs/medium",
                                                                          color: "none",
                                                                          className: x.H$,
                                                                          children: o,
                                                                      }),
                                                              ],
                                                          },
                                                          n,
                                                      );
                                            }),
                                        }),
                                ],
                            }),
                            null != i && i,
                        ],
                    }),
                ],
            });
        },
        u: v,
    },
);
