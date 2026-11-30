n.d(t, { default: () => ey, extractAnnouncementModalContent: () => eD });
var r = n(477900),
    o = n(582128),
    l = n(517352),
    a = n(554146),
    i = n(270987),
    s = n(366010),
    c = n(212245),
    d = n(736653),
    u = n(793574),
    m = n(688810),
    _ = n(826673),
    E = n(856383),
    N = n(308588),
    p = n(821609),
    A = n(28863),
    M = n(543862),
    h = n(129230),
    f = n(637706),
    O = n(498470),
    T = n(652215),
    I = n(49999),
    g = n(792996),
    b = n(696918),
    x = n(693369),
    L = n(503698),
    D = n.n(L),
    y = n(815021),
    C = n(935462),
    R = n(834730),
    v = n(315629),
    S = n(534514),
    P = n(915089),
    k = n(855986),
    j = n(775602),
    G = n(607470),
    U = n(273185);
function w() {
    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return t.find((e) => "" !== e) ?? null;
}
function H(e) {
    let { src: t, posterUrl: n, className: l, videoAnalyticsChangeLogId: a } = e,
        i = o.useRef(null),
        s = o.useRef(0);
    function c() {
        null != i.current && ((s.current += Date.now() - i.current), (i.current = null));
    }
    return (
        o.useEffect(() => {
            if (null != a)
                return () => {
                    (c(),
                        h.default.track(T.HAw.CHANGE_LOG_VIDEO_PLAYED, {
                            change_log_id: a,
                            seconds_played: Math.round(s.current / 1e3),
                        }),
                        h.default.track(T.HAw.CHANGE_LOG_VIDEO_UNMUTE, { change_log_id: a, seconds_unmuted: 0 }));
                };
        }, [a]),
        (0, r.jsx)(G.A, {
            className: l,
            src: t,
            poster: n,
            autoPlay: !0,
            loop: !0,
            muted: !0,
            playsInline: !0,
            disablePictureInPicture: !0,
            tabIndex: -1,
            onPlay: function () {
                ((i.current = Date.now()),
                    null != a && h.default.track(T.HAw.CHANGE_LOG_VIDEO_INTERACTED, { change_log_id: a }));
            },
            onPause: c,
            onEnded: c,
        })
    );
}
function K(e) {
    let { asset: t, isLightTheme: n, className: o, videoAnalyticsChangeLogId: l } = e,
        a = (function (e, t, n) {
            if (null == e) return null;
            let r = t ? w(e.darkUrl, e.lightUrl) : w(e.lightUrl, e.darkUrl),
                o = t ? w(e.darkStaticUrl, e.lightStaticUrl) : w(e.lightStaticUrl, e.darkStaticUrl),
                l = n ? (o ?? r) : (r ?? o);
            if (null == l) return null;
            let a = (0, U.r1)(l),
                i = a && null != o && !(0, U.r1)(o) ? o : void 0;
            return { url: l, isVideo: a, posterUrl: i };
        })(
            t,
            !n,
            (0, k.bG)([j.Ay], () => j.Ay.useReducedMotion),
        );
    return null == a
        ? null
        : a.isVideo
          ? (0, r.jsx)(H, { className: o, src: a.url, posterUrl: a.posterUrl, videoAnalyticsChangeLogId: l })
          : (0, r.jsx)("img", { alt: "", className: o, src: a.url });
}
function V(e) {
    let {
            button: t,
            changeLogId: n,
            promotionId: o,
            analyticsLocations: l,
            analyticsLocation: i,
            onClose: s,
            getSecondsOpen: c,
        } = e,
        d = t?.buttonAction,
        { icon: u, iconPosition: m } = (0, O.xh)({ buttonAction: d }),
        _ = t?.copy != null && "" !== t.copy ? t.copy : g.intl.string(g.t.YScQSF);
    return (0, r.jsx)(p.$, {
        variant: "expressive",
        size: "md",
        fullWidth: !0,
        onClick: async function () {
            h.default.track(T.HAw.CHANGE_LOG_CTA_CLICKED, {
                change_log_id: n,
                cta_type: (0, O.HF)(d),
                seconds_open: c(),
                target: n,
            });
            let e = (0, O.h3)({
                buttonAction: d,
                deeplinkSection: t?.deeplinkSection,
                applicationId: t?.navigableStorefrontApplicationId?.value,
                shopCollectionId: t?.shopCollectionId?.value,
                giftModalDestination: t?.giftModalDestination,
                analyticsLocations: l,
                analyticsLocation: i,
                onClose: s,
            });
            try {
                await (0, M.qr)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, o, {
                    dismissAction: I.i.TAKE_ACTION,
                });
            } catch (e) {
                E.A.captureException(e);
            } finally {
                e();
            }
        },
        text: _,
        icon: u,
        iconPosition: m,
    });
}
var F = n(415534);
function z(e) {
    let { legalese: t, termsUrl: n, className: o } = e,
        l = "" !== t,
        a = "" !== n;
    if (!l && !a) return null;
    let i = t;
    return (
        l && a
            ? (i = g.intl.format(F.default.kAnw7l, { legalese: t, termsUrl: n }))
            : a && (i = g.intl.format(F.default.BpyNeM, { termsUrl: n })),
        (0, r.jsx)(R.E, { variant: "body-sm/normal", color: "text-subtle", className: o, children: i })
    );
}
var $ = n(85042),
    W = n(646514),
    B = n(403581),
    Y = n(802516),
    q = n(687966),
    Q = n(318254),
    X = n(34188),
    Z = n(597770),
    J = n(104510),
    ee = n(460905),
    et = n(797285),
    en = n(95635),
    er = n(650809),
    eo = n(500060),
    el = n(7807),
    ea = n(175841);
let ei = {
    [$.M8.UNSPECIFIED]: null,
    [$.M8.NITRO_WHEEL]: B.NitroWheelIcon,
    [$.M8.XBOX]: Y.XboxNeutralIcon,
    [$.M8.GAME_CONTROLLER]: q.GameControllerIcon,
    [$.M8.ORBS]: Q.OrbsIcon,
    [$.M8.SHOP]: X.ShopIcon,
    [$.M8.GIFT]: Z.GiftIcon,
    [$.M8.BOOST_GEM]: J.BoostGemIcon,
    [$.M8.REACTION]: ee.ReactionIcon,
    [$.M8.STICKER]: et.StickerIcon,
    [$.M8.UPLOAD]: en.UploadIcon,
    [$.M8.PAINT_PALETTE]: er.PaintPaletteIcon,
    [$.M8.SCREEN_STREAM]: eo.ScreenStreamIcon,
    [$.M8.SOUNDBOARD]: el.SoundboardIcon,
    [$.M8.SPARKLES]: ea.SparklesIcon,
};
function es(e) {
    let { icon: t, className: n } = e,
        o = ei[t];
    return null == o
        ? null
        : (0, r.jsx)(o, { size: "md", color: W.A.colors.ICON_DEFAULT, className: n, "aria-hidden": !0 });
}
var ec = n(613412),
    ed = n(73153),
    eu = n(139286),
    em = n(186111);
function e_() {
    return em.A.getLayers().includes(T.zgK.COMPONENT_PLAYGROUND);
}
var eE = n(551131);
let eN = { 1: eE._p, 2: eE.dU, 3: eE.Z$ };
function ep(e) {
    let { card: t } = e;
    return (0, r.jsxs)("div", {
        className: eE.nK,
        children: [
            (0, r.jsx)(es, { icon: t.icon, className: eE.ci }),
            (0, r.jsxs)("div", {
                className: eE.MN,
                children: [
                    "" !== t.title
                        ? (0, r.jsx)(R.E, { variant: "body-sm/semibold", color: "text-strong", children: t.title })
                        : null,
                    (0, r.jsx)(R.E, { variant: "body-sm/normal", color: "text-default", children: t.body }),
                ],
            }),
        ],
    });
}
function eA(e) {
    let {
            componentId: t,
            promotionId: n,
            promotion: i,
            renderModalProps: s,
            content: c,
            analyticsLocations: d,
            analyticsLocation: u,
            isLightTheme: m,
        } = e,
        { onClose: _, transitionState: E } = s,
        N = (0, P.GV)(),
        p = o.useRef(null),
        A = o.useRef(null),
        f = `AnnouncementModalVideoLed_${t}`,
        { getSecondsOpen: O } = (function (e) {
            let {
                    componentId: t,
                    componentType: n,
                    promotionId: r,
                    promotionKey: l,
                    changeLogId: i,
                    scrollerRef: s,
                    innerScrollElementRef: c,
                } = e,
                d = o.useRef(null);
            return (
                (0, eu.A)({
                    type: ec.ImpressionTypes.MODAL,
                    name: ec.ImpressionNames.PREMIUM_MARKETING_COMPONENT,
                    properties: { component_id: t, component_type: n, promotion_id: r },
                }),
                o.useEffect(() => {
                    let e = s.current?.getScrollerNode();
                    if (null == e) return;
                    let o = c?.current ?? null,
                        l = null != o ? [e, o] : [e],
                        a = !1;
                    function i() {
                        !a &&
                            s.current?.isScrolledToBottom() === !0 &&
                            (null == o || o.scrollTop + o.clientHeight >= o.scrollHeight - 1) &&
                            ((a = !0),
                            h.default.track(T.HAw.PREMIUM_MARKETING_COMPONENT_BOTTOM_VIEWED, {
                                component_id: t,
                                component_type: n,
                                visible_on_mount:
                                    (s.current?.isScrolledToTop() ?? !1) && (null == o || o.scrollTop <= 0),
                                promotion_id: r,
                            }));
                    }
                    let d = new ResizeObserver(i);
                    for (let e of l) (e.addEventListener("scroll", i, { passive: !0 }), d.observe(e));
                    return (
                        i(),
                        () => {
                            for (let e of l) e.removeEventListener("scroll", i);
                            d.disconnect();
                        }
                    );
                }, [t, n, r, s, c]),
                o.useEffect(() => {
                    let e = Date.now();
                    if (((d.current = e), !e_()))
                        return (
                            (0, M.Vh)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, { snowflakeId: r }),
                            h.default.track(T.HAw.CHANGE_LOG_OPENED, { change_log_id: i }),
                            () => {
                                (h.default.track(T.HAw.CHANGE_LOG_CLOSED, {
                                    change_log_id: i,
                                    seconds_open: Math.round((Date.now() - e) / 1e3),
                                }),
                                    (0, M.qr)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, r, {
                                        dismissAction: I.i.DISMISS,
                                    }),
                                    ed.h.dispatch({
                                        type: "PREMIUM_MARKETING_ANNOUNCEMENT_MODAL_DISMISSED",
                                        promotionId: r,
                                        promotionKey: l,
                                    }));
                            }
                        );
                }, [i, r, l]),
                {
                    getSecondsOpen: o.useCallback(() => {
                        let e = d.current;
                        return null != e ? Math.round((Date.now() - e) / 1e3) : 0;
                    }, []),
                }
            );
        })({
            componentId: t,
            componentType: l.oW.ANNOUNCEMENT_MODAL_VIDEO_LED,
            promotionId: n,
            promotionKey: i?.promotionKey,
            changeLogId: f,
            scrollerRef: p,
            innerScrollElementRef: A,
        }),
        g = Math.min(c.perkCards.length, 3),
        b =
            g > 0
                ? (0, r.jsx)("div", {
                      ref: A,
                      className: D()(eE.f1, { [eE.eM]: c.perkCards.length > 3 }),
                      children: (0, r.jsx)("div", {
                          className: D()(eE._q, eN[g]),
                          children: c.perkCards.map((e, t) => (0, r.jsx)(ep, { card: e }, t)),
                      }),
                  })
                : null;
    return (0, r.jsx)(C.EO, {
        "data-migration-pending": !0,
        className: eE.zr,
        size: C.rI.DYNAMIC,
        transitionState: E,
        "aria-labelledby": N,
        parentComponent: "AnnouncementModalVideoLed",
        children: (0, r.jsxs)(v.h, {
            color: "nitro-pink",
            offsetBottom: 0.3,
            className: eE.D7,
            children: [
                (0, r.jsx)("div", {
                    className: eE.b,
                    children: (0, r.jsx)(y.J, { variant: "overlay-secondary", onClick: _ }),
                }),
                (0, r.jsxs)(C.$m, {
                    "data-migration-pending": !0,
                    className: eE.Qs,
                    scrollbarType: "thin",
                    scrollbarGutter: !1,
                    scrollerRef: p,
                    children: [
                        (0, r.jsx)("div", {
                            className: eE.ZK,
                            "aria-hidden": !0,
                            children: (0, r.jsx)(K, {
                                asset: c.asset,
                                isLightTheme: m,
                                className: eE.LO,
                                videoAnalyticsChangeLogId: f,
                            }),
                        }),
                        (0, r.jsxs)("div", {
                            className: eE.R_,
                            children: [
                                (0, r.jsx)(S.D, {
                                    variant: "nitro-md",
                                    color: "text-strong",
                                    id: N,
                                    className: eE.G3,
                                    children: c.title,
                                }),
                                "" !== c.body
                                    ? (0, r.jsx)(R.E, {
                                          variant: "body-md/medium",
                                          color: "text-subtle",
                                          className: eE.G3,
                                          children: c.body,
                                      })
                                    : null,
                                b,
                            ],
                        }),
                    ],
                }),
                (0, r.jsxs)("div", {
                    className: eE.KY,
                    children: [
                        (0, r.jsx)(V, {
                            button: c.button,
                            changeLogId: f,
                            promotionId: n,
                            analyticsLocations: d,
                            analyticsLocation: u,
                            onClose: _,
                            getSecondsOpen: O,
                        }),
                        (0, r.jsx)(z, { legalese: c.legalese, termsUrl: c.termsUrl, className: eE.G3 }),
                    ],
                }),
            ],
        }),
    });
}
(n(323874), n(14289), n(35956));
var eM = n(805251),
    eh = n(693942),
    ef = n(265705),
    eO = n(383055),
    eT = n(774774),
    eI = n(209012);
let eg = [];
function eb(e) {
    let { tagText: t, className: n } = e;
    return (0, r.jsx)("div", {
        className: D()(eI.Gr, n),
        children: (0, r.jsx)(eM.E, { type: { text: t }, variant: "premium" }),
    });
}
function ex(e) {
    let { header: t, subHeader: n, subHeaderExtra: o, imageSrc: l, tagText: a, wideStyle: i } = e;
    return (0, r.jsxs)("div", {
        className: D()(eI.Vr, { [eI.tF]: i }),
        children: [
            null != a ? (0, r.jsx)(eb, { tagText: a, className: eI.bX }) : null,
            (0, r.jsx)("img", { alt: "", className: D()(eI._n, { [eI.tF]: i }), src: l }),
            (0, r.jsxs)("div", {
                className: D()(eI.Zz, { [eI.tF]: i }),
                children: [
                    (0, r.jsx)(S.D, { variant: "heading-sm/semibold", className: eI.Hf, children: t }),
                    (0, r.jsxs)(R.E, { variant: "body-md/medium", color: "text-subtle", children: [n, o?.()] }),
                ],
            }),
        ],
    });
}
function eL(e) {
    let {
            componentId: t,
            componentType: n = l.oW.ANNOUNCEMENT_MODAL_VARIANT_1,
            promotionId: i,
            promotion: s,
            className: c,
            renderModalProps: d,
            heroArt: u,
            heroArtClassName: m,
            header: _,
            headerClassName: N,
            modalTopPill: p,
            subHeader: A,
            subHeaderExtra: f,
            featureCards: O,
            changeLogId: b,
            button: x,
            body: L,
            disclaimer: U,
            disclaimerExtra: w,
        } = e,
        { onClose: H, transitionState: K } = d,
        V = (0, P.GV)(),
        F = O.length % 2 == 0,
        z = (0, k.bG)([j.Ay], () => j.Ay.useReducedMotion),
        [$, W] = o.useState(Date.now()),
        [B, Y] = o.useState(0),
        [q, Q] = o.useState(0),
        [X, Z] = o.useState(!1),
        [J, ee] = o.useState(!0),
        et = o.useRef($),
        en = o.useRef(B),
        er = o.useRef(q),
        eo = o.useRef(X),
        el = o.useRef(J),
        [ea, ei] = o.useState(eg),
        es = o.useRef(!1),
        { promotionKey: em } = null != s ? s : {};
    (0, eu.A)({
        type: ec.ImpressionTypes.MODAL,
        name: ec.ImpressionNames.PREMIUM_MARKETING_COMPONENT,
        properties: { component_id: t, component_type: n, promotion_id: i },
    });
    let eE = o.useRef(null),
        eN = o.useRef(!1);
    function ep() {
        let e = Date.now(),
            t = e - et.current,
            n = en.current,
            r = er.current;
        return (eo.current && (Y((n += t)), el.current || Q((r += t))), W(e), [n, r]);
    }
    return (
        o.useEffect(() => {
            let e = eE.current?.getScrollerNode();
            if (null == e) return;
            function r() {
                eN.current ||
                    eE.current?.isScrolledToBottom() !== !0 ||
                    ((eN.current = !0),
                    h.default.track(T.HAw.PREMIUM_MARKETING_COMPONENT_BOTTOM_VIEWED, {
                        component_id: t,
                        component_type: n,
                        visible_on_mount: eE.current?.isScrolledToTop() ?? !1,
                        promotion_id: i,
                    }));
            }
            let o = new ResizeObserver(r);
            return (
                e.addEventListener("scroll", r, { passive: !0 }),
                o.observe(e),
                r(),
                () => {
                    (e.removeEventListener("scroll", r), o.disconnect());
                }
            );
        }, [t, n, i]),
        o.useEffect(() => {
            (!0 !== es.current &&
                (async function () {
                    try {
                        if ("video" !== u.type || null == u.subtitles) return;
                        let e = u.subtitles?.map(async (e) => {
                            let t = await fetch(e.src);
                            if (!t.ok) throw Error(`Failed to fetch the subtitle file ${e.src}`);
                            let n = await t.text(),
                                r = new Blob([n], { type: "text/vtt" }),
                                o = URL.createObjectURL(r);
                            return { ...e, src: o };
                        });
                        ei(await Promise.all(e));
                    } catch (e) {
                        (E.A.captureException(e), ei(eg));
                    }
                })(),
                (es.current = !0));
        }, [u, ea]),
        o.useEffect(
            () => () => {
                null != ea &&
                    ea.forEach((e) => {
                        URL.revokeObjectURL(e.src);
                    });
            },
            [ea],
        ),
        o.useEffect(() => {
            ((et.current = $), (en.current = B), (er.current = q), (eo.current = X), (el.current = J));
        }, [$, B, q, X, J]),
        o.useEffect(
            () => () => {
                if ("video" === u.type || "embed" === u.type) {
                    let [e, t] = ep();
                    (h.default.track(T.HAw.CHANGE_LOG_VIDEO_PLAYED, {
                        change_log_id: b,
                        seconds_played: Math.round(e / 1e3),
                    }),
                        h.default.track(T.HAw.CHANGE_LOG_VIDEO_UNMUTE, {
                            change_log_id: b,
                            seconds_unmuted: Math.round(t / 1e3),
                        }));
                }
            },
            [b, u.type],
        ),
        o.useEffect(() => {
            if (e_()) return;
            (0, M.Vh)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, { snowflakeId: i });
            let e = Date.now();
            return (
                h.default.track(T.HAw.CHANGE_LOG_OPENED, { change_log_id: b }),
                () => {
                    (h.default.track(T.HAw.CHANGE_LOG_CLOSED, {
                        change_log_id: b,
                        seconds_open: Math.round((Date.now() - e) / 1e3),
                    }),
                        (0, M.qr)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, i, {
                            dismissAction: I.i.DISMISS,
                        }),
                        ed.h.dispatch({
                            type: "PREMIUM_MARKETING_ANNOUNCEMENT_MODAL_DISMISSED",
                            promotionId: i,
                            promotionKey: em,
                        }));
                }
            );
        }, [b, i, em]),
        (0, r.jsx)(C.EO, {
            "data-migration-pending": !0,
            className: D()(eI.zr, eI.kv, c),
            transitionState: K,
            "aria-labelledby": V,
            parentComponent: "PremiumAnnouncementModalVariant1",
            children: (0, r.jsxs)(v.h, {
                color: "nitro-pink",
                className: eI.YV,
                children: [
                    (0, r.jsx)("div", {
                        className: eI.cG,
                        children: (0, r.jsx)(y.J, { "data-migration-pending": !0, onClick: async () => await H() }),
                    }),
                    (0, r.jsxs)(C.$m, {
                        "data-migration-pending": !0,
                        className: eI.Qs,
                        scrollbarType: "auto",
                        overflow: "auto",
                        scrollerRef: eE,
                        children: [
                            (function () {
                                switch (u.type) {
                                    case "video":
                                        return (0, r.jsx)(G.A, {
                                            className: D()(eI.Ki, m),
                                            autoPlay: !z,
                                            loop: !0,
                                            muted: !0,
                                            controls: !0,
                                            controlsList: "nofullscreen nodownload noremoteplayback noplaybackrate",
                                            src: u.src,
                                            poster: u.poster,
                                            onPlay: (e) => {
                                                (h.default.track(T.HAw.CHANGE_LOG_VIDEO_INTERACTED, {
                                                    change_log_id: b,
                                                }),
                                                    W(Date.now()),
                                                    Z(!0),
                                                    ee(e.currentTarget.muted));
                                            },
                                            onEnded: (e) => {
                                                (ep(), ee(e.currentTarget.muted), Z(!1));
                                            },
                                            onVolumeChange: (e) => {
                                                (ep(), ee(e.currentTarget.muted));
                                            },
                                            onPause: (e) => {
                                                (ep(), ee(e.currentTarget.muted), Z(!1));
                                            },
                                            disablePictureInPicture: !0,
                                            children: ea?.map((e) => {
                                                let t = (0, g.getLanguages)().find((t) => t.code === e.locale);
                                                return null == t
                                                    ? null
                                                    : (0, r.jsx)(
                                                          "track",
                                                          {
                                                              label: t.englishName,
                                                              kind: "captions",
                                                              srcLang: t.code,
                                                              src: e.src,
                                                              default: e.isDefault,
                                                          },
                                                          e.locale,
                                                      );
                                            }),
                                        });
                                    case "embed":
                                        return (0, r.jsx)(ef.rr, {
                                            className: D()(eI.Ki, m),
                                            allowFullScreen: !1,
                                            href: u.href,
                                            thumbnail: u.thumbnail,
                                            video: u.embed,
                                            provider: eh.mt.YOUTUBE,
                                            maxWidth: u.embed.width,
                                            maxHeight: u.embed.height,
                                            renderVideoComponent: eO.$o,
                                            renderImageComponent: eO.LL,
                                            renderLinkComponent: eO.bU,
                                            onPlay: () => {
                                                h.default.track(T.HAw.CHANGE_LOG_VIDEO_INTERACTED, {
                                                    change_log_id: b,
                                                });
                                            },
                                        });
                                    case "image":
                                        return (0, r.jsx)("img", { alt: "", className: D()(eI.Ki, m), src: u.src });
                                    default:
                                        return null;
                                }
                            })(),
                            null != p && "" !== p
                                ? (0, r.jsx)(eT.e4, {
                                      text: p,
                                      colorOptions: eT.at.PREMIUM_TIER_2_WHITE_FILL,
                                      className: eI.ON,
                                  })
                                : null,
                            (0, r.jsxs)("div", {
                                className: eI.Z,
                                children: [
                                    (0, r.jsx)(S.D, { variant: "nitro-md", className: D()(eI.TK, N), children: _ }),
                                    (0, r.jsxs)(R.E, {
                                        variant: "body-md/medium",
                                        color: "text-subtle",
                                        className: eI.uI,
                                        children: [A, f?.()],
                                    }),
                                ],
                            }),
                            null != L &&
                                "" !== L &&
                                (0, r.jsx)(S.D, { variant: "heading-lg/semibold", className: eI.G3, children: L }),
                            O.length > 0 &&
                                (0, r.jsx)("div", {
                                    className: eI.IS,
                                    children: O.map((e, t) =>
                                        (0, r.jsx)(ex, { ...e, wideStyle: F }, `${e.header}_${t}`),
                                    ),
                                }),
                        ],
                    }),
                    (0, r.jsxs)("div", {
                        className: eI.xQ,
                        children: [
                            x(),
                            null != U &&
                                "" !== U &&
                                (0, r.jsxs)(R.E, {
                                    variant: "body-xs/medium",
                                    color: "text-subtle",
                                    className: eI.ed,
                                    children: [U, w?.()],
                                }),
                        ],
                    }),
                ],
            }),
        })
    );
}
function eD(e) {
    let { promotionId: t, properties: n, isPreview: r } = e,
        o = i.m.clone(n);
    if (!(0, x.lp)(o, [l.oW.ANNOUNCEMENT_MODAL_VARIANT_1, l.oW.ANNOUNCEMENT_MODAL_VIDEO_LED])) return null;
    {
        let { isDismissed: e } = (0, _.u$)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, t);
        return !r && e
            ? null
            : (r &&
                  (0, x.lp)(o, l.oW.ANNOUNCEMENT_MODAL_VARIANT_1) &&
                  (o.properties.announcementModalVariant1.dismissKey = ""),
              o);
    }
}
function ey(e) {
    let { componentId: t, componentType: n, promotionId: o, promotion: i, renderModalProps: _, properties: L } = e,
        { location: D } = (0, c.p)(),
        { analyticsLocations: y } = (0, m.Ay)(u.A.PREMIUM_MARKETING_ANNOUNCEMENT_MODAL),
        C = (0, d.Ay)(),
        R = (0, s.q)(C);
    if ((0, x.lp)(L, l.oW.ANNOUNCEMENT_MODAL_VARIANT_1)) {
        let e = (function (e) {
            let t,
                {
                    componentId: n,
                    componentType: o,
                    promotionId: l,
                    promotion: i,
                    content: s,
                    renderModalProps: c,
                    analyticsLocations: d,
                    analyticsLocation: u,
                    isLightTheme: m,
                } = e,
                _ = `AnnouncementModalVariant1_${n}`,
                { onClose: x } = c,
                L = s.button?.copy ?? g.intl.string(g.t.YScQSF),
                D = s.button?.buttonAction;
            switch (D) {
                case N.dz.OPEN_MARKETING_PAGE:
                    t = "jump_to_mkt_button";
                    break;
                case N.dz.OPEN_SOCIAL_LAYER_STOREFRONT:
                    t = "jump_to_slayer_storefront_button";
                    break;
                case N.dz.OPEN_SHOP:
                    t = "jump_to_shop_button";
                    break;
                case N.dz.OPEN_GIFT_MODAL:
                    t = "gifting_button";
                    break;
                default:
                    t = "get_nitro_button";
            }
            let y = (0, O.h3)({
                    buttonAction: s.button?.buttonAction,
                    deeplinkSection: s.button?.deeplinkSection,
                    applicationId: s.button?.navigableStorefrontApplicationId?.value,
                    shopCollectionId: s.button?.shopCollectionId?.value,
                    giftModalDestination: s.button?.giftModalDestination,
                    analyticsLocations: d,
                    analyticsLocation: u,
                    onClose: x,
                }),
                C = (0, f.C)(s.helpArticle, s.helpArticleId),
                R =
                    null != C
                        ? () =>
                              (0, r.jsxs)(r.Fragment, {
                                  children: [
                                      "\xa0",
                                      (0, r.jsx)(A.Anchor, { className: b.$T, href: C.url, children: C.linkText }),
                                  ],
                              })
                        : void 0,
                v = (0, f.C)(s.disclaimer?.disclaimerHelpArticle, ""),
                S =
                    null != v
                        ? () =>
                              (0, r.jsxs)(r.Fragment, {
                                  children: [
                                      "\xa0",
                                      (0, r.jsx)(A.Anchor, { className: b.$T, href: v.url, children: v.linkText }),
                                  ],
                              })
                        : void 0,
                P = { type: "video", src: m ? s.heroArtVideoLinkLightTheme : s.videoLink };
            return (
                null != s.heroArtVideoSubtitles &&
                    (P.subtitles = s.heroArtVideoSubtitles.map((e) => ({
                        locale: e.locale,
                        src: e.link,
                        isDefault: !1,
                    }))),
                ("" !== s.heroArtImageLinkDarkTheme || "" !== s.heroArtImageLinkLightTheme) &&
                    (P = { type: "image", src: m ? s.heroArtImageLinkLightTheme : s.heroArtImageLinkDarkTheme }),
                {
                    componentId: n,
                    componentType: o,
                    promotionId: l,
                    promotion: i,
                    renderModalProps: c,
                    header: s.header,
                    modalTopPill: s.modalTopPill,
                    subHeader: s.subheader,
                    subHeaderExtra: R,
                    body: s.body,
                    heroArt: P,
                    featureCards: s.featureCards.map((e) => {
                        let t = (0, f.C)(e.helpArticle, ""),
                            n =
                                null != t
                                    ? () =>
                                          (0, r.jsxs)(r.Fragment, {
                                              children: [
                                                  "\xa0",
                                                  (0, r.jsx)(A.Anchor, {
                                                      className: b.$T,
                                                      href: t.url,
                                                      children: t.linkText,
                                                  }),
                                              ],
                                          })
                                    : void 0;
                        return {
                            header: e.header,
                            subHeader: e.body,
                            subHeaderExtra: n,
                            imageSrc: m ? e.imageLinkLightTheme : e.imageLink,
                            tagText: "" !== e.pill ? e.pill : void 0,
                        };
                    }),
                    changeLogId: _,
                    button: function () {
                        let e = Date.now(),
                            { icon: n, iconPosition: o } = (0, O.xh)({ buttonAction: s.button?.buttonAction });
                        return (0, r.jsx)(p.$, {
                            variant: "expressive",
                            size: "md",
                            onClick: async function () {
                                h.default.track(T.HAw.CHANGE_LOG_CTA_CLICKED, {
                                    change_log_id: _,
                                    cta_type: t,
                                    seconds_open: Math.round((Date.now() - e) / 1e3),
                                    target: _,
                                });
                                try {
                                    (D === N.dz.OPEN_MARKETING_PAGE ||
                                        D === N.dz.OPEN_SOCIAL_LAYER_STOREFRONT ||
                                        D === N.dz.OPEN_SHOP) &&
                                        (await (0, M.qr)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, l, {
                                            dismissAction: I.i.TAKE_ACTION,
                                        }));
                                } catch (e) {
                                    E.A.captureException(e);
                                } finally {
                                    y();
                                }
                            },
                            text: L,
                            icon: n,
                            iconPosition: o,
                        });
                    },
                    disclaimer: s.disclaimer?.disclaimerText !== "" ? s.disclaimer?.disclaimerText : void 0,
                    disclaimerExtra: S,
                }
            );
        })({
            componentId: t,
            componentType: n,
            promotionId: o,
            promotion: i,
            content: L.properties.announcementModalVariant1,
            renderModalProps: _,
            analyticsLocations: y,
            analyticsLocation: D,
            isLightTheme: R,
        });
        return (0, r.jsx)(eL, { ...e });
    }
    return (0, x.lp)(L, l.oW.ANNOUNCEMENT_MODAL_VIDEO_LED)
        ? (0, r.jsx)(eA, {
              componentId: t,
              promotionId: o,
              promotion: i,
              renderModalProps: _,
              content: L.properties.announcementModalVideoLed,
              analyticsLocations: y,
              analyticsLocation: D,
              isLightTheme: R,
          })
        : (E.A.captureMessage(
              `Property type ${L.properties.oneofKind} is not supported to render ServerDriveAnnouncementModal`,
          ),
          null);
}
