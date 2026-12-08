n.d(t, { A: () => ed });
var s = n(477900),
    l = n(582128),
    i = n(855986),
    a = n(192308),
    o = n(452027),
    r = n(212245),
    c = n(287809),
    d = n(927578),
    u = n(352430),
    m = n(912630),
    x = n(965162),
    g = n(854325),
    j = n(952572),
    p = n(503698),
    N = n.n(p),
    E = n(939249),
    h = n(834730),
    A = n(782134),
    _ = n(805251),
    f = n(403581),
    I = n(866665),
    v = n(750943),
    O = n(638495),
    y = n(428678),
    C = n(635739),
    b = n(442433),
    D = n(964486),
    k = n(793574),
    S = n(688810),
    U = n(607470),
    T = n(421838),
    B = n(891540),
    M = n(738011),
    P = n(694080),
    L = n(82498),
    R = n(968969),
    G = n(129230),
    V = n(486020),
    w = n(661191),
    W = n(665096),
    H = n(821609),
    K = n(331322),
    F = n(315629),
    z = n(652215),
    J = n(792996),
    q = n(403774);
function Q(e) {
    let { onClick: t, onMouseLeave: n, onBlur: l } = e;
    return (0, s.jsx)(H.N, {
        theme: z.NJ8.DARK,
        children: (e) =>
            (0, s.jsx)(E.D, {
                className: N()(q.Vs, e),
                onClick: t,
                onMouseLeave: n,
                onBlur: l,
                "aria-label": J.intl.string(J.t["IqE0T/"]),
                children: (0, s.jsxs)(K.B, {
                    as: F.h,
                    color: "nitro-pink",
                    align: "center",
                    justify: "center",
                    gap: 8,
                    padding: 4,
                    className: q.Qs,
                    children: [
                        (0, s.jsx)(v.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                        (0, s.jsxs)(K.B, {
                            direction: "horizontal",
                            align: "center",
                            justify: "center",
                            gap: 4,
                            fullWidth: !1,
                            className: q.Pf,
                            children: [
                                (0, s.jsx)(f.NitroWheelIcon, { size: "xs", color: "currentColor" }),
                                (0, s.jsx)(h.E, {
                                    className: q.QK,
                                    variant: "body-sm/normal",
                                    color: "text-overlay-light",
                                    children: J.intl.string(J.t["1t7U8W"]),
                                }),
                            ],
                        }),
                    ],
                }),
            }),
    });
}
var Y = n(577718),
    Z = n(897513),
    $ = n(339984),
    X = n(682901),
    ee = n(516978);
function et(e) {
    let {
        icon: t,
        onClick: n,
        text: l,
        children: i,
        className: a,
        selected: o = !1,
        disabled: r = !1,
        onMouseLeave: c,
        onBlur: d,
    } = e;
    return (0, s.jsxs)(E.D, {
        className: N()(a, ee.gf, { [ee.JI]: o, [ee.A7]: r }),
        onMouseLeave: c,
        onBlur: d,
        onClick: r ? void 0 : n,
        children: [
            o ? (0, s.jsx)("div", { className: ee.SH }) : null,
            (0, s.jsxs)("div", {
                className: ee.kV,
                children: [
                    i,
                    (0, s.jsxs)("div", {
                        className: ee.fP,
                        children: [
                            (0, s.jsx)(t, {
                                className: ee.ob,
                                color: "currentColor",
                                size: "custom",
                                width: 18,
                                height: 18,
                            }),
                            (0, s.jsx)(h.E, {
                                className: ee.V7,
                                color: "none",
                                variant: "body-sm/normal",
                                children: l,
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function en(e) {
    let { option: t, source: n, isAnimated: i } = e,
        [a, o] = l.useState(!1);
    if (
        (l.useEffect(() => {
            new Image().src = n;
        }, [n]),
        !i || null == t)
    )
        return (0, s.jsx)("div", { className: ee.PQ, style: { backgroundImage: `url(${n})` } });
    let r = (0, V.Bo)({ userId: t.user_id, assetId: t.id, assetHash: t.asset, size: 720, canAnimate: !1 });
    return (0, s.jsx)("img", {
        onMouseMove: () => o(!0),
        onMouseLeave: () => o(!1),
        className: ee.PQ,
        src: a ? n : r,
        alt: t.id,
    });
}
function es(e) {
    let {
            option: t,
            source: a,
            selected: o = !1,
            onSelectOption: c,
            isAnimatedImage: d,
            isVideo: u,
            hotspotLocation: m,
            ariaLabel: g,
        } = e,
        j = (0, r.p)(),
        { analyticsLocations: p } = (0, S.Ay)(k.A.VIDEO_BACKGROUND_IMAGE_OPTION),
        h = (0, i.bG)([B.A], () => null != m && B.A.hasHotspot(m)),
        f = l.useCallback((e) => {
            if (!(0, M.u)(e)) throw e;
        }, []),
        I = u
            ? (0, s.jsx)(U.A, { className: ee.PQ, src: a, loop: !0, playOnHover: !0, muted: !0, onPlayError: f })
            : (0, s.jsx)(en, { isAnimated: d, option: (0, x.d1)(t) ? t : void 0, source: a });
    function v() {
        null != m &&
            h &&
            (T.sF(m),
            G.default.track(z.HAw.PREMIUM_UPSELL_VIEWED, {
                type: X.e.ANIMATED_VIDEO_BACKGROUND_NEW_PRESET,
                location: j.location,
                location_stack: p,
            }),
            (0, P.sq)(z.U7l.PREMIUM_UPSELL_VIEWED, p, () => (0, L.uq)(X.e.ANIMATED_VIDEO_BACKGROUND_NEW_PRESET)));
    }
    return (0, s.jsxs)(E.D, {
        className: N()(ee.gf, { [ee.JI]: o }),
        "aria-label": g,
        onClick: () => c(t),
        onContextMenu: (e) =>
            (0, b.L3)(e, async () => {
                let { default: e } = await n.e(422305).then(n.bind(n, 5752));
                return (n) => (0, s.jsx)(e, { ...n, backgroundOption: t, optionIsInUse: o });
            }),
        children: [
            o ? (0, s.jsx)("div", { className: ee.SH }) : null,
            (0, s.jsx)("div", { onFocus: v, onMouseEnter: v, className: ee.kV, children: I }),
            u || d
                ? (0, s.jsx)("div", {
                      className: ee.uZ,
                      children: (0, s.jsx)(A.PlayIcon, { size: "xxs", color: "currentColor" }),
                  })
                : null,
            h &&
                (0, s.jsx)("div", {
                    className: ee.sL,
                    children: (0, s.jsx)(_.E, { type: "new", variant: "inverted" }),
                }),
        ],
    });
}
function el() {
    return (0, s.jsxs)("div", {
        className: ee.j1,
        children: [
            (0, s.jsx)(f.NitroWheelIcon, { size: "md", color: "currentColor", className: ee.eo }),
            (0, s.jsx)(h.E, { variant: "body-sm/normal", children: J.intl.string(J.t["T+yRY3"]) }),
        ],
    });
}
function ei(e) {
    let { onClick: t, tooltipText: n, disabled: l = !1, isBrandRefreshEnabled: a = !1 } = e,
        o = (0, i.bG)([B.A], () => B.A.hasHotspot(Z._.ANIMATED_VIDEO_BG_CUSTOM_TOOLTIP_NEW));
    function r() {
        T.sF(Z._.ANIMATED_VIDEO_BG_CUSTOM_TOOLTIP_NEW);
    }
    let c = o ? J.intl.string(J.t["5TUJOv"]) : n;
    return (0, s.jsx)(I.m, {
        text: c,
        children: (0, s.jsxs)("div", {
            className: ee.$g,
            children: [
                a
                    ? (0, s.jsx)(Q, { onClick: l ? void 0 : t, onMouseLeave: r, onBlur: r })
                    : (0, s.jsxs)(et, {
                          className: ee.__invalid_backgroundOptionBlurred,
                          disabled: l,
                          icon: v.ImagePlusIcon,
                          onClick: t,
                          onMouseLeave: r,
                          onBlur: r,
                          text: (0, s.jsxs)("div", {
                              className: ee.Us,
                              children: [
                                  (0, s.jsx)(f.NitroWheelIcon, { size: "md", color: "currentColor", className: ee.PK }),
                                  (0, s.jsx)("div", { className: ee.kr, children: J.intl.string(J.t["1t7U8W"]) }),
                              ],
                          }),
                          children: [(0, s.jsx)("div", { className: ee.eD }), (0, s.jsx)("div", { className: ee.G5 })],
                      }),
                o &&
                    (0, s.jsx)("div", {
                        className: ee.sL,
                        children: (0, s.jsx)(_.E, { type: "new", variant: "inverted" }),
                    }),
            ],
        }),
    });
}
function ea(e) {
    let { onClick: t } = e,
        n = R.HW.useConfig({ location: "video_background_upload_tile" }),
        l = (0, r.p)(),
        { analyticsLocations: i } = (0, S.Ay)(k.A.VIDEO_BACKGROUND_CUSTOM_UPSELL);
    return (
        (0, D.Ay)(() => {
            (G.default.track(z.HAw.PREMIUM_UPSELL_VIEWED, {
                type: X.e.VIDEO_BACKGROUNDS_INLINE,
                location: l.location,
                location_stack: i,
            }),
                (0, P.sq)(z.U7l.PREMIUM_UPSELL_VIEWED, i, () => (0, L.uq)(X.e.VIDEO_BACKGROUNDS_INLINE)));
        }),
        (0, s.jsx)(ei, { onClick: t, tooltipText: J.intl.string(J.t["IqE0T/"]), isBrandRefreshEnabled: n })
    );
}
function eo(e) {
    let { onAddBackgroundImage: t, disabled: l } = e,
        i = (0, O.k)(),
        o = l ? J.intl.formatToPlainString(J.t.ykGFeD, { maxCustomBackgrounds: 25 }) : J.intl.string(J.t.Qx0tFc),
        r = [{ name: J.intl.string(J.t["Sp2NF+"]), extensions: ["jpg", "jpeg", "png", "gif", "mp4"] }];
    return (0, s.jsx)(ei, {
        disabled: l,
        onClick: function () {
            (0, a.mM)(
                async () => {
                    let { default: e } = await Promise.all([
                        n.e(191601),
                        n.e(67702),
                        n.e(307318),
                        n.e(1214),
                        n.e(475006),
                        n.e(454048),
                        n.e(257709),
                        n.e(863232),
                        n.e(300699),
                        n.e(901555),
                        n.e(976759),
                        n.e(221825),
                        n.e(143613),
                        n.e(50015),
                        n.e(844695),
                        n.e(790244),
                        n.e(229666),
                        n.e(660953),
                        n.e(647011),
                        n.e(779149),
                        n.e(90017),
                        n.e(199150),
                        n.e(774836),
                    ]).then(n.bind(n, 685663));
                    return (n) =>
                        (0, s.jsx)(e, {
                            maxFileSizeBytes: Y.G9,
                            onComplete: (e) => {
                                let { imageUri: n, file: s, isFromTenor: l } = e;
                                return t(n, s, l);
                            },
                            uploadType: $.HL.VIDEO_BACKGROUND,
                            filters: r,
                            modalTitle: J.intl.string(J.t.yG2pUi),
                            imageSpecifications: J.intl.string(J.t["72OaxN"]),
                            uploadOptionTitle: J.intl.string(J.t.xsW8u6),
                            showUpsellHeader: !0,
                            ...n,
                        });
                },
                { contextKey: i },
            );
        },
        tooltipText: o,
    });
}
function er(e) {
    let {
            canUseCustomBackgrounds: t,
            customBackgroundOptions: n,
            selectedOption: i,
            onSelectOption: a,
            onUpsellClick: o,
            onAddBackgroundImage: r,
        } = e,
        c = l.useMemo(
            () =>
                n.sort((e, t) =>
                    null == e.last_used || null == t.last_used
                        ? w.default.compare(t.id, e.id)
                        : new Date(t.last_used).getTime() - new Date(e.last_used).getTime(),
                ),
            [n],
        ),
        d = c.length >= 25,
        { analyticsLocations: u } = (0, S.Ay)(k.A.VIDEO_BACKGROUND_OPTIONS),
        m = Object.values((0, W.A)()).sort((e, t) => Y.sl[e.id] - Y.sl[t.id]);
    return (0, s.jsx)(S.f5, {
        value: u,
        children: (0, s.jsxs)("div", {
            className: ee.to,
            children: [
                (0, s.jsx)(et, {
                    selected: null == i,
                    icon: y.DenyIcon,
                    onClick: () => a(null),
                    text: J.intl.string(J.t.fUdMeO),
                }),
                (0, s.jsx)(et, {
                    selected: "blur" === i,
                    icon: C.BlurBackgroundIcon,
                    onClick: () => a("blur"),
                    text: J.intl.string(J.t.LhSyL8),
                    children: (0, s.jsx)("div", { className: ee.LJ }),
                }),
                t ? (0, s.jsx)(eo, { onAddBackgroundImage: r, disabled: d }) : (0, s.jsx)(ea, { onClick: o }),
                c.map((e) => {
                    let t = (0, V.Bo)({ userId: e.user_id, assetId: e.id, assetHash: e.asset, size: 720 });
                    return null == t
                        ? null
                        : (0, s.jsx)(
                              I.m,
                              {
                                  __unsupportedReactNodeAsText: (0, s.jsx)(el, {}),
                                  "aria-label": J.intl.string(J.t["T+yRY3"]),
                                  ariaHidden: !0,
                                  children: (0, s.jsx)(
                                      es,
                                      {
                                          option: e,
                                          source: t,
                                          selected: (0, x.d1)(i) && i.id === e.id,
                                          onSelectOption: a,
                                          isVideo: (0, V.q6)(e.asset),
                                          isAnimatedImage: (0, V.VI)(e.asset),
                                          ariaLabel: J.intl.string(J.t["T+yRY3"]),
                                      },
                                      e.id,
                                  ),
                              },
                              e.id,
                          );
                }),
                m.map((e) => {
                    let t = !0 === e.isVideo;
                    return (0, s.jsx)(
                        I.m,
                        {
                            text: e.name,
                            "aria-label": e.name,
                            ariaHidden: !0,
                            children: (0, s.jsx)(
                                es,
                                {
                                    option: e.id,
                                    source: e.source,
                                    selected: i === e.id,
                                    onSelectOption: a,
                                    isVideo: t,
                                    isAnimatedImage: !1,
                                    hotspotLocation: e.hotspotLocation,
                                    ariaLabel: e.name,
                                },
                                e.id,
                            ),
                        },
                        e.id,
                    );
                }),
            ],
        }),
    });
}
var ec = n(693591);
function ed(e) {
    let {
            onLearnMore: t,
            selectedBackgroundOption: p,
            onSelectBackgroundOption: N,
            currentDeviceId: E,
            className: h,
        } = e,
        A = (0, i.bG)([c.default], () => c.default.getCurrentUser()),
        [_, f] = l.useState(null),
        I = (0, j.A)(),
        v = d.Ay.canUseCustomBackgrounds(A);
    l.useEffect(() => {
        (0, u.HR)();
    }, []);
    let O = (0, i.cf)([m.A], () => (v ? m.A.videoFilterAssets : {})),
        y = l.useMemo(() => Object.values(O).filter((e) => e.type === Y.yZ.BACKGROUND || (e.type, !1)), [O]),
        C = (0, r.p)(),
        b = { isVideoBackgroundSupported: I, onSelectBackgroundOption: N, selectedBackgroundOption: p },
        D = l.useRef(b);
    function k(e) {
        (N(e),
            (0, g.S1)(e, E, { location: C.location })
                .then(() => f(null))
                .catch(() => {
                    (f(J.intl.string(J.t.ejrSLe)), (0, g.S1)(null, E, { location: C.location }));
                }));
    }
    return (
        l.useEffect(() => {
            D.current = b;
        }),
        l.useEffect(() => {
            let { isVideoBackgroundSupported: e, onSelectBackgroundOption: t, selectedBackgroundOption: n } = D.current;
            e ? (0, g.S1)(n, E, { track: !1 }).catch(() => t(null)) : null != n && t(null);
        }, [E]),
        I
            ? (0, s.jsx)("div", {
                  className: h,
                  children: (0, s.jsx)(o.D, {
                      label: J.intl.string(J.t.lZTUPs),
                      errorMessage: _,
                      children: (0, s.jsx)(er, {
                          canUseCustomBackgrounds: v,
                          customBackgroundOptions: y,
                          selectedOption: p,
                          onSelectOption: k,
                          onUpsellClick: function () {
                              (0, a.mM)(async () => {
                                  let { default: e } = await Promise.all([
                                      n.e(521332),
                                      n.e(392028),
                                      n.e(629972),
                                      n.e(307318),
                                      n.e(391384),
                                      n.e(935205),
                                      n.e(454048),
                                      n.e(257709),
                                      n.e(365625),
                                      n.e(300699),
                                      n.e(901555),
                                      n.e(976759),
                                      n.e(776195),
                                      n.e(620506),
                                      n.e(221825),
                                      n.e(143613),
                                      n.e(930758),
                                      n.e(707826),
                                      n.e(832817),
                                      n.e(561216),
                                      n.e(562168),
                                      n.e(799657),
                                      n.e(827747),
                                      n.e(6528),
                                  ]).then(n.bind(n, 925571));
                                  return (n) =>
                                      (0, s.jsx)(e, {
                                          ...n,
                                          onLearnMore: t,
                                          analyticsSource: { ...C.location, object: z.ZSU.BUTTON_CTA },
                                      });
                              });
                          },
                          onAddBackgroundImage: async function (e, t) {
                              let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                              try {
                                  let s = await (0, u.F9)(e, Y.yZ.BACKGROUND);
                                  (k(s), (0, x.D1)(s, t.type === ec.a.MP4, n), f(null));
                              } catch (e) {
                                  f(e.message);
                              }
                          },
                      }),
                  }),
              })
            : null
    );
}
