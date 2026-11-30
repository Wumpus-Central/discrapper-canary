n.d(t, { default: () => eR, extractAnnouncementModalContent: () => ej });
var r = n(477900),
    l = n(582128),
    o = n(517352),
    a = n(554146),
    s = n(270987),
    i = n(366010),
    c = n(212245),
    d = n(736653),
    u = n(793574),
    m = n(688810),
    N = n(826673),
    _ = n(856383),
    E = n(308588),
    p = n(821609),
    h = n(28863),
    A = n(543862),
    M = n(129230),
    f = n(637706),
    T = n(498470),
    O = n(652215),
    g = n(49999),
    I = n(792996),
    x = n(696918),
    L = n(693369),
    b = n(503698),
    y = n.n(b),
    v = n(815021),
    D = n(935462),
    C = n(834730),
    j = n(315629),
    R = n(534514),
    S = n(915089),
    P = n(855986),
    k = n(775602),
    U = n(607470),
    G = n(273185);
function w() {
    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return t.find((e) => "" !== e) ?? null;
}
function K(e) {
    let { src: t, posterUrl: n, className: o, videoAnalyticsChangeLogId: a } = e,
        s = l.useRef(null),
        i = l.useRef(0);
    function c() {
        null != s.current && ((i.current += Date.now() - s.current), (s.current = null));
    }
    return (
        l.useEffect(() => {
            if (null != a)
                return () => {
                    (c(),
                        M.default.track(O.HAw.CHANGE_LOG_VIDEO_PLAYED, {
                            change_log_id: a,
                            seconds_played: Math.round(i.current / 1e3),
                        }),
                        M.default.track(O.HAw.CHANGE_LOG_VIDEO_UNMUTE, { change_log_id: a, seconds_unmuted: 0 }));
                };
        }, [a]),
        (0, r.jsx)(U.A, {
            className: o,
            src: t,
            poster: n,
            autoPlay: !0,
            loop: !0,
            muted: !0,
            playsInline: !0,
            disablePictureInPicture: !0,
            tabIndex: -1,
            onPlay: function () {
                ((s.current = Date.now()),
                    null != a && M.default.track(O.HAw.CHANGE_LOG_VIDEO_INTERACTED, { change_log_id: a }));
            },
            onPause: c,
            onEnded: c,
        })
    );
}
function H(e) {
    let { asset: t, isLightTheme: n, className: l, videoAnalyticsChangeLogId: o } = e,
        a = (function (e, t, n) {
            if (null == e) return null;
            let r = t ? w(e.darkUrl, e.lightUrl) : w(e.lightUrl, e.darkUrl),
                l = t ? w(e.darkStaticUrl, e.lightStaticUrl) : w(e.lightStaticUrl, e.darkStaticUrl),
                o = n ? (l ?? r) : (r ?? l);
            if (null == o) return null;
            let a = (0, G.r1)(o),
                s = a && null != l && !(0, G.r1)(l) ? l : void 0;
            return { url: o, isVideo: a, posterUrl: s };
        })(
            t,
            !n,
            (0, P.bG)([k.Ay], () => k.Ay.useReducedMotion),
        );
    return null == a
        ? null
        : a.isVideo
          ? (0, r.jsx)(K, { className: l, src: a.url, posterUrl: a.posterUrl, videoAnalyticsChangeLogId: o })
          : (0, r.jsx)("img", { alt: "", className: l, src: a.url });
}
function V(e) {
    let {
            button: t,
            changeLogId: n,
            promotionId: l,
            analyticsLocations: o,
            analyticsLocation: s,
            onClose: i,
            getSecondsOpen: c,
        } = e,
        d = t?.buttonAction,
        { icon: u, iconPosition: m } = (0, T.xh)({ buttonAction: d }),
        N = t?.copy != null && "" !== t.copy ? t.copy : I.intl.string(I.t.YScQSF);
    return (0, r.jsx)(p.$, {
        variant: "expressive",
        size: "md",
        fullWidth: !0,
        onClick: async function () {
            M.default.track(O.HAw.CHANGE_LOG_CTA_CLICKED, {
                change_log_id: n,
                cta_type: (0, T.HF)(d),
                seconds_open: c(),
                target: n,
            });
            let e = (0, T.h3)({
                buttonAction: d,
                deeplinkSection: t?.deeplinkSection,
                applicationId: t?.navigableStorefrontApplicationId?.value,
                shopCollectionId: t?.shopCollectionId?.value,
                giftModalDestination: t?.giftModalDestination,
                analyticsLocations: o,
                analyticsLocation: s,
                onClose: i,
            });
            try {
                await (0, A.qr)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, l, {
                    dismissAction: g.i.TAKE_ACTION,
                });
            } catch (e) {
                _.A.captureException(e);
            } finally {
                e();
            }
        },
        text: N,
        icon: u,
        iconPosition: m,
    });
}
var z = n(415534);
function W(e) {
    let { legalese: t, termsUrl: n, className: l } = e,
        o = "" !== t,
        a = "" !== n;
    if (!o && !a) return null;
    let s = t;
    return (
        o && a
            ? (s = I.intl.format(z.default.kAnw7l, { legalese: t, termsUrl: n }))
            : a && (s = I.intl.format(z.default.BpyNeM, { termsUrl: n })),
        (0, r.jsx)(C.E, { variant: "body-sm/normal", color: "text-subtle", className: l, children: s })
    );
}
var F = n(85042),
    $ = n(646514),
    Y = n(403581),
    B = n(802516),
    q = n(687966),
    Q = n(318254),
    Z = n(34188),
    J = n(597770),
    X = n(104510),
    ee = n(460905),
    et = n(797285),
    en = n(95635),
    er = n(650809),
    el = n(500060),
    eo = n(7807),
    ea = n(175841);
let es = {
    [F.M8.UNSPECIFIED]: null,
    [F.M8.NITRO_WHEEL]: Y.NitroWheelIcon,
    [F.M8.XBOX]: B.XboxNeutralIcon,
    [F.M8.GAME_CONTROLLER]: q.GameControllerIcon,
    [F.M8.ORBS]: Q.OrbsIcon,
    [F.M8.SHOP]: Z.ShopIcon,
    [F.M8.GIFT]: J.GiftIcon,
    [F.M8.BOOST_GEM]: X.BoostGemIcon,
    [F.M8.REACTION]: ee.ReactionIcon,
    [F.M8.STICKER]: et.StickerIcon,
    [F.M8.UPLOAD]: en.UploadIcon,
    [F.M8.PAINT_PALETTE]: er.PaintPaletteIcon,
    [F.M8.SCREEN_STREAM]: el.ScreenStreamIcon,
    [F.M8.SOUNDBOARD]: eo.SoundboardIcon,
    [F.M8.SPARKLES]: ea.SparklesIcon,
};
function ei(e) {
    let { icon: t, className: n } = e,
        l = es[t];
    return null == l
        ? null
        : (0, r.jsx)(l, { size: "md", color: $.A.colors.ICON_DEFAULT, className: n, "aria-hidden": !0 });
}
var ec = n(613412),
    ed = n(73153),
    eu = n(139286),
    em = n(186111);
function eN() {
    return em.A.getLayers().includes(O.zgK.COMPONENT_PLAYGROUND);
}
function e_(e) {
    let {
            componentId: t,
            componentType: n,
            promotionId: r,
            promotionKey: o,
            changeLogId: s,
            scrollerRef: i,
            innerScrollElementRef: c,
        } = e,
        d = l.useRef(null);
    return (
        (0, eu.A)({
            type: ec.ImpressionTypes.MODAL,
            name: ec.ImpressionNames.PREMIUM_MARKETING_COMPONENT,
            properties: { component_id: t, component_type: n, promotion_id: r },
        }),
        l.useEffect(() => {
            let e = i.current?.getScrollerNode();
            if (null == e) return;
            let l = c?.current ?? null,
                o = null != l ? [e, l] : [e],
                a = !1;
            function s() {
                !a &&
                    i.current?.isScrolledToBottom() === !0 &&
                    (null == l || l.scrollTop + l.clientHeight >= l.scrollHeight - 1) &&
                    ((a = !0),
                    M.default.track(O.HAw.PREMIUM_MARKETING_COMPONENT_BOTTOM_VIEWED, {
                        component_id: t,
                        component_type: n,
                        visible_on_mount: (i.current?.isScrolledToTop() ?? !1) && (null == l || l.scrollTop <= 0),
                        promotion_id: r,
                    }));
            }
            let d = new ResizeObserver(s);
            for (let e of o) (e.addEventListener("scroll", s, { passive: !0 }), d.observe(e));
            return (
                s(),
                () => {
                    for (let e of o) e.removeEventListener("scroll", s);
                    d.disconnect();
                }
            );
        }, [t, n, r, i, c]),
        l.useEffect(() => {
            let e = Date.now();
            if (((d.current = e), !eN()))
                return (
                    (0, A.Vh)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, { snowflakeId: r }),
                    M.default.track(O.HAw.CHANGE_LOG_OPENED, { change_log_id: s }),
                    () => {
                        (M.default.track(O.HAw.CHANGE_LOG_CLOSED, {
                            change_log_id: s,
                            seconds_open: Math.round((Date.now() - e) / 1e3),
                        }),
                            (0, A.qr)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, r, {
                                dismissAction: g.i.DISMISS,
                            }),
                            ed.h.dispatch({
                                type: "PREMIUM_MARKETING_ANNOUNCEMENT_MODAL_DISMISSED",
                                promotionId: r,
                                promotionKey: o,
                            }));
                    }
                );
        }, [s, r, o]),
        {
            getSecondsOpen: l.useCallback(() => {
                let e = d.current;
                return null != e ? Math.round((Date.now() - e) / 1e3) : 0;
            }, []),
        }
    );
}
var eE = n(551131);
let ep = { 1: eE._p, 2: eE.dU, 3: eE.Z$ };
function eh(e) {
    let { card: t } = e;
    return (0, r.jsxs)("div", {
        className: eE.nK,
        children: [
            (0, r.jsx)(ei, { icon: t.icon, className: eE.ci }),
            (0, r.jsxs)("div", {
                className: eE.MN,
                children: [
                    "" !== t.title
                        ? (0, r.jsx)(C.E, { variant: "body-sm/semibold", color: "text-strong", children: t.title })
                        : null,
                    (0, r.jsx)(C.E, { variant: "body-sm/normal", color: "text-default", children: t.body }),
                ],
            }),
        ],
    });
}
function eA(e) {
    let {
            componentId: t,
            promotionId: n,
            promotion: a,
            renderModalProps: s,
            content: i,
            analyticsLocations: c,
            analyticsLocation: d,
            isLightTheme: u,
        } = e,
        { onClose: m, transitionState: N } = s,
        _ = (0, S.GV)(),
        E = l.useRef(null),
        p = l.useRef(null),
        h = `AnnouncementModalVideoLed_${t}`,
        { getSecondsOpen: A } = e_({
            componentId: t,
            componentType: o.oW.ANNOUNCEMENT_MODAL_VIDEO_LED,
            promotionId: n,
            promotionKey: a?.promotionKey,
            changeLogId: h,
            scrollerRef: E,
            innerScrollElementRef: p,
        }),
        M = Math.min(i.perkCards.length, 3),
        f =
            M > 0
                ? (0, r.jsx)("div", {
                      ref: p,
                      className: y()(eE.f1, { [eE.eM]: i.perkCards.length > 3 }),
                      children: (0, r.jsx)("div", {
                          className: y()(eE._q, ep[M]),
                          children: i.perkCards.map((e, t) => (0, r.jsx)(eh, { card: e }, t)),
                      }),
                  })
                : null;
    return (0, r.jsx)(D.EO, {
        "data-migration-pending": !0,
        className: eE.zr,
        size: D.rI.DYNAMIC,
        transitionState: N,
        "aria-labelledby": _,
        parentComponent: "AnnouncementModalVideoLed",
        children: (0, r.jsxs)(j.h, {
            color: "nitro-pink",
            offsetBottom: 0.3,
            className: eE.D7,
            children: [
                (0, r.jsx)("div", {
                    className: eE.b,
                    children: (0, r.jsx)(v.J, { variant: "overlay-secondary", onClick: m }),
                }),
                (0, r.jsxs)(D.$m, {
                    "data-migration-pending": !0,
                    className: eE.Qs,
                    scrollbarType: "thin",
                    scrollbarGutter: !1,
                    scrollerRef: E,
                    children: [
                        (0, r.jsx)("div", {
                            className: eE.ZK,
                            "aria-hidden": !0,
                            children: (0, r.jsx)(H, {
                                asset: i.asset,
                                isLightTheme: u,
                                className: eE.LO,
                                videoAnalyticsChangeLogId: h,
                            }),
                        }),
                        (0, r.jsxs)("div", {
                            className: eE.R_,
                            children: [
                                (0, r.jsx)(R.D, {
                                    variant: "nitro-md",
                                    color: "text-strong",
                                    id: _,
                                    className: eE.G3,
                                    children: i.title,
                                }),
                                "" !== i.body
                                    ? (0, r.jsx)(C.E, {
                                          variant: "body-md/medium",
                                          color: "text-subtle",
                                          className: eE.G3,
                                          children: i.body,
                                      })
                                    : null,
                                f,
                            ],
                        }),
                    ],
                }),
                (0, r.jsxs)("div", {
                    className: eE.KY,
                    children: [
                        (0, r.jsx)(V, {
                            button: i.button,
                            changeLogId: h,
                            promotionId: n,
                            analyticsLocations: c,
                            analyticsLocation: d,
                            onClose: m,
                            getSecondsOpen: A,
                        }),
                        (0, r.jsx)(W, { legalese: i.legalese, termsUrl: i.termsUrl, className: eE.G3 }),
                    ],
                }),
            ],
        }),
    });
}
(n(323874), n(14289), n(35956));
var eM = n(805251),
    ef = n(693942),
    eT = n(265705),
    eO = n(383055),
    eg = n(774774),
    eI = n(209012);
let ex = [];
function eL(e) {
    let { tagText: t, className: n } = e;
    return (0, r.jsx)("div", {
        className: y()(eI.Gr, n),
        children: (0, r.jsx)(eM.E, { type: { text: t }, variant: "premium" }),
    });
}
function eb(e) {
    let { header: t, subHeader: n, subHeaderExtra: l, imageSrc: o, tagText: a, wideStyle: s } = e;
    return (0, r.jsxs)("div", {
        className: y()(eI.Vr, { [eI.tF]: s }),
        children: [
            null != a ? (0, r.jsx)(eL, { tagText: a, className: eI.bX }) : null,
            (0, r.jsx)("img", { alt: "", className: y()(eI._n, { [eI.tF]: s }), src: o }),
            (0, r.jsxs)("div", {
                className: y()(eI.Zz, { [eI.tF]: s }),
                children: [
                    (0, r.jsx)(R.D, { variant: "heading-sm/semibold", className: eI.Hf, children: t }),
                    (0, r.jsxs)(C.E, { variant: "body-md/medium", color: "text-subtle", children: [n, l?.()] }),
                ],
            }),
        ],
    });
}
function ey(e) {
    let {
            componentId: t,
            componentType: n = o.oW.ANNOUNCEMENT_MODAL_VARIANT_1,
            promotionId: s,
            promotion: i,
            className: c,
            renderModalProps: d,
            heroArt: u,
            heroArtClassName: m,
            header: N,
            headerClassName: E,
            modalTopPill: p,
            subHeader: h,
            subHeaderExtra: f,
            featureCards: T,
            changeLogId: x,
            button: L,
            body: b,
            disclaimer: G,
            disclaimerExtra: w,
        } = e,
        { onClose: K, transitionState: H } = d,
        V = (0, S.GV)(),
        z = T.length % 2 == 0,
        W = (0, P.bG)([k.Ay], () => k.Ay.useReducedMotion),
        [F, $] = l.useState(Date.now()),
        [Y, B] = l.useState(0),
        [q, Q] = l.useState(0),
        [Z, J] = l.useState(!1),
        [X, ee] = l.useState(!0),
        et = l.useRef(F),
        en = l.useRef(Y),
        er = l.useRef(q),
        el = l.useRef(Z),
        eo = l.useRef(X),
        [ea, es] = l.useState(ex),
        ei = l.useRef(!1),
        { promotionKey: em } = null != i ? i : {};
    (0, eu.A)({
        type: ec.ImpressionTypes.MODAL,
        name: ec.ImpressionNames.PREMIUM_MARKETING_COMPONENT,
        properties: { component_id: t, component_type: n, promotion_id: s },
    });
    let e_ = l.useRef(null),
        eE = l.useRef(!1);
    function ep() {
        let e = Date.now(),
            t = e - et.current,
            n = en.current,
            r = er.current;
        return (el.current && (B((n += t)), eo.current || Q((r += t))), $(e), [n, r]);
    }
    return (
        l.useEffect(() => {
            let e = e_.current?.getScrollerNode();
            if (null == e) return;
            function r() {
                eE.current ||
                    e_.current?.isScrolledToBottom() !== !0 ||
                    ((eE.current = !0),
                    M.default.track(O.HAw.PREMIUM_MARKETING_COMPONENT_BOTTOM_VIEWED, {
                        component_id: t,
                        component_type: n,
                        visible_on_mount: e_.current?.isScrolledToTop() ?? !1,
                        promotion_id: s,
                    }));
            }
            let l = new ResizeObserver(r);
            return (
                e.addEventListener("scroll", r, { passive: !0 }),
                l.observe(e),
                r(),
                () => {
                    (e.removeEventListener("scroll", r), l.disconnect());
                }
            );
        }, [t, n, s]),
        l.useEffect(() => {
            (!0 !== ei.current &&
                (async function () {
                    try {
                        if ("video" !== u.type || null == u.subtitles) return;
                        let e = u.subtitles?.map(async (e) => {
                            let t = await fetch(e.src);
                            if (!t.ok) throw Error(`Failed to fetch the subtitle file ${e.src}`);
                            let n = await t.text(),
                                r = new Blob([n], { type: "text/vtt" }),
                                l = URL.createObjectURL(r);
                            return { ...e, src: l };
                        });
                        es(await Promise.all(e));
                    } catch (e) {
                        (_.A.captureException(e), es(ex));
                    }
                })(),
                (ei.current = !0));
        }, [u, ea]),
        l.useEffect(
            () => () => {
                null != ea &&
                    ea.forEach((e) => {
                        URL.revokeObjectURL(e.src);
                    });
            },
            [ea],
        ),
        l.useEffect(() => {
            ((et.current = F), (en.current = Y), (er.current = q), (el.current = Z), (eo.current = X));
        }, [F, Y, q, Z, X]),
        l.useEffect(
            () => () => {
                if ("video" === u.type || "embed" === u.type) {
                    let [e, t] = ep();
                    (M.default.track(O.HAw.CHANGE_LOG_VIDEO_PLAYED, {
                        change_log_id: x,
                        seconds_played: Math.round(e / 1e3),
                    }),
                        M.default.track(O.HAw.CHANGE_LOG_VIDEO_UNMUTE, {
                            change_log_id: x,
                            seconds_unmuted: Math.round(t / 1e3),
                        }));
                }
            },
            [x, u.type],
        ),
        l.useEffect(() => {
            if (eN()) return;
            (0, A.Vh)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, { snowflakeId: s });
            let e = Date.now();
            return (
                M.default.track(O.HAw.CHANGE_LOG_OPENED, { change_log_id: x }),
                () => {
                    (M.default.track(O.HAw.CHANGE_LOG_CLOSED, {
                        change_log_id: x,
                        seconds_open: Math.round((Date.now() - e) / 1e3),
                    }),
                        (0, A.qr)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, s, {
                            dismissAction: g.i.DISMISS,
                        }),
                        ed.h.dispatch({
                            type: "PREMIUM_MARKETING_ANNOUNCEMENT_MODAL_DISMISSED",
                            promotionId: s,
                            promotionKey: em,
                        }));
                }
            );
        }, [x, s, em]),
        (0, r.jsx)(D.EO, {
            "data-migration-pending": !0,
            className: y()(eI.zr, eI.kv, c),
            transitionState: H,
            "aria-labelledby": V,
            parentComponent: "PremiumAnnouncementModalVariant1",
            children: (0, r.jsxs)(j.h, {
                color: "nitro-pink",
                className: eI.YV,
                children: [
                    (0, r.jsx)("div", {
                        className: eI.cG,
                        children: (0, r.jsx)(v.J, { "data-migration-pending": !0, onClick: async () => await K() }),
                    }),
                    (0, r.jsxs)(D.$m, {
                        "data-migration-pending": !0,
                        className: eI.Qs,
                        scrollbarType: "auto",
                        overflow: "auto",
                        scrollerRef: e_,
                        children: [
                            (function () {
                                switch (u.type) {
                                    case "video":
                                        return (0, r.jsx)(U.A, {
                                            className: y()(eI.Ki, m),
                                            autoPlay: !W,
                                            loop: !0,
                                            muted: !0,
                                            controls: !0,
                                            controlsList: "nofullscreen nodownload noremoteplayback noplaybackrate",
                                            src: u.src,
                                            poster: u.poster,
                                            onPlay: (e) => {
                                                (M.default.track(O.HAw.CHANGE_LOG_VIDEO_INTERACTED, {
                                                    change_log_id: x,
                                                }),
                                                    $(Date.now()),
                                                    J(!0),
                                                    ee(e.currentTarget.muted));
                                            },
                                            onEnded: (e) => {
                                                (ep(), ee(e.currentTarget.muted), J(!1));
                                            },
                                            onVolumeChange: (e) => {
                                                (ep(), ee(e.currentTarget.muted));
                                            },
                                            onPause: (e) => {
                                                (ep(), ee(e.currentTarget.muted), J(!1));
                                            },
                                            disablePictureInPicture: !0,
                                            children: ea?.map((e) => {
                                                let t = (0, I.getLanguages)().find((t) => t.code === e.locale);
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
                                        return (0, r.jsx)(eT.rr, {
                                            className: y()(eI.Ki, m),
                                            allowFullScreen: !1,
                                            href: u.href,
                                            thumbnail: u.thumbnail,
                                            video: u.embed,
                                            provider: ef.mt.YOUTUBE,
                                            maxWidth: u.embed.width,
                                            maxHeight: u.embed.height,
                                            renderVideoComponent: eO.$o,
                                            renderImageComponent: eO.LL,
                                            renderLinkComponent: eO.bU,
                                            onPlay: () => {
                                                M.default.track(O.HAw.CHANGE_LOG_VIDEO_INTERACTED, {
                                                    change_log_id: x,
                                                });
                                            },
                                        });
                                    case "image":
                                        return (0, r.jsx)("img", { alt: "", className: y()(eI.Ki, m), src: u.src });
                                    default:
                                        return null;
                                }
                            })(),
                            null != p && "" !== p
                                ? (0, r.jsx)(eg.e4, {
                                      text: p,
                                      colorOptions: eg.at.PREMIUM_TIER_2_WHITE_FILL,
                                      className: eI.ON,
                                  })
                                : null,
                            (0, r.jsxs)("div", {
                                className: eI.Z,
                                children: [
                                    (0, r.jsx)(R.D, { variant: "nitro-md", className: y()(eI.TK, E), children: N }),
                                    (0, r.jsxs)(C.E, {
                                        variant: "body-md/medium",
                                        color: "text-subtle",
                                        className: eI.uI,
                                        children: [h, f?.()],
                                    }),
                                ],
                            }),
                            null != b &&
                                "" !== b &&
                                (0, r.jsx)(R.D, { variant: "heading-lg/semibold", className: eI.G3, children: b }),
                            T.length > 0 &&
                                (0, r.jsx)("div", {
                                    className: eI.IS,
                                    children: T.map((e, t) =>
                                        (0, r.jsx)(eb, { ...e, wideStyle: z }, `${e.header}_${t}`),
                                    ),
                                }),
                        ],
                    }),
                    (0, r.jsxs)("div", {
                        className: eI.xQ,
                        children: [
                            L(),
                            null != G &&
                                "" !== G &&
                                (0, r.jsxs)(C.E, {
                                    variant: "body-xs/medium",
                                    color: "text-subtle",
                                    className: eI.ed,
                                    children: [G, w?.()],
                                }),
                        ],
                    }),
                ],
            }),
        })
    );
}
var ev = n(802247);
function eD(e) {
    let { card: t, isLightTheme: n } = e;
    return (0, r.jsxs)("div", {
        className: ev.nK,
        children: [
            (0, r.jsx)("div", {
                className: ev.Mr,
                "aria-hidden": !0,
                children: (0, r.jsx)(H, { asset: t.asset, isLightTheme: n, className: ev.zF }),
            }),
            (0, r.jsxs)("div", {
                className: ev.MN,
                children: [
                    "" !== t.title
                        ? (0, r.jsx)(C.E, {
                              variant: "heading-sm/semibold",
                              color: "text-strong",
                              tag: "div",
                              children: t.title,
                          })
                        : null,
                    (0, r.jsx)(C.E, { variant: "body-sm/normal", color: "text-subtle", children: t.body }),
                ],
            }),
        ],
    });
}
function eC(e) {
    let {
            componentId: t,
            promotionId: n,
            promotion: a,
            renderModalProps: s,
            content: i,
            analyticsLocations: c,
            analyticsLocation: d,
            isLightTheme: u,
        } = e,
        { onClose: m, transitionState: N } = s,
        _ = (0, S.GV)(),
        E = l.useRef(null),
        p = l.useRef(null),
        h = `AnnouncementModalTwoPanel_${t}`,
        { getSecondsOpen: A } = e_({
            componentId: t,
            componentType: o.oW.ANNOUNCEMENT_MODAL_TWO_PANEL,
            promotionId: n,
            promotionKey: a?.promotionKey,
            changeLogId: h,
            scrollerRef: E,
            innerScrollElementRef: p,
        }),
        M = "" !== i.perkTitle;
    return (0, r.jsxs)(D.EO, {
        "data-migration-pending": !0,
        className: ev.zr,
        size: D.rI.DYNAMIC,
        transitionState: N,
        "aria-labelledby": _,
        parentComponent: "AnnouncementModalTwoPanel",
        children: [
            (0, r.jsx)("div", { className: ev.b, children: (0, r.jsx)(v.J, { onClick: m }) }),
            (0, r.jsxs)(j.h, {
                color: "nitro-pink",
                className: ev.D7,
                children: [
                    (0, r.jsxs)("div", {
                        className: ev.J7,
                        children: [
                            (0, r.jsxs)("div", {
                                ref: p,
                                className: ev.QI,
                                children: [
                                    (0, r.jsx)("div", {
                                        className: ev.LY,
                                        "aria-hidden": !0,
                                        children: (0, r.jsx)(H, {
                                            asset: i.asset,
                                            isLightTheme: u,
                                            className: ev.Dh,
                                            videoAnalyticsChangeLogId: h,
                                        }),
                                    }),
                                    (0, r.jsxs)("div", {
                                        className: ev.Z,
                                        children: [
                                            (0, r.jsx)(R.D, {
                                                variant: "nitro-sm",
                                                color: "text-strong",
                                                id: _,
                                                className: ev.Ck,
                                                children: i.title,
                                            }),
                                            (0, r.jsxs)("div", {
                                                className: ev.hn,
                                                children: [
                                                    "" !== i.body
                                                        ? (0, r.jsx)(C.E, {
                                                              variant: "body-md/normal",
                                                              color: "text-subtle",
                                                              className: ev.Ck,
                                                              children: i.body,
                                                          })
                                                        : null,
                                                    (0, r.jsx)(W, {
                                                        legalese: i.legalese,
                                                        termsUrl: i.termsUrl,
                                                        className: ev.Ck,
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, r.jsx)("div", {
                                className: ev.lO,
                                children: (0, r.jsx)(V, {
                                    button: i.button,
                                    changeLogId: h,
                                    promotionId: n,
                                    analyticsLocations: c,
                                    analyticsLocation: d,
                                    onClose: m,
                                    getSecondsOpen: A,
                                }),
                            }),
                        ],
                    }),
                    (0, r.jsxs)("div", {
                        className: y()(ev.zM, { [ev.iM]: !M }),
                        children: [
                            M
                                ? (0, r.jsx)(R.D, {
                                      variant: "heading-sm/semibold",
                                      color: "text-default",
                                      className: ev.hY,
                                      children: i.perkTitle,
                                  })
                                : null,
                            (0, r.jsx)(D.$m, {
                                "data-migration-pending": !0,
                                className: ev.rN,
                                scrollbarType: "thin",
                                scrollbarGutter: !1,
                                scrollerRef: E,
                                children: (0, r.jsx)("div", {
                                    className: ev._q,
                                    children: i.perkCards.map((e, t) =>
                                        (0, r.jsx)(eD, { card: e, isLightTheme: u }, t),
                                    ),
                                }),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function ej(e) {
    let { promotionId: t, properties: n, isPreview: r } = e,
        l = s.m.clone(n);
    if (
        !(0, L.lp)(l, [
            o.oW.ANNOUNCEMENT_MODAL_VARIANT_1,
            o.oW.ANNOUNCEMENT_MODAL_VIDEO_LED,
            o.oW.ANNOUNCEMENT_MODAL_TWO_PANEL,
        ])
    )
        return null;
    {
        let { isDismissed: e } = (0, N.u$)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, t);
        return !r && e
            ? null
            : (r &&
                  (0, L.lp)(l, o.oW.ANNOUNCEMENT_MODAL_VARIANT_1) &&
                  (l.properties.announcementModalVariant1.dismissKey = ""),
              l);
    }
}
function eR(e) {
    let { componentId: t, componentType: n, promotionId: l, promotion: s, renderModalProps: N, properties: b } = e,
        { location: y } = (0, c.p)(),
        { analyticsLocations: v } = (0, m.Ay)(u.A.PREMIUM_MARKETING_ANNOUNCEMENT_MODAL),
        D = (0, d.Ay)(),
        C = (0, i.q)(D);
    if ((0, L.lp)(b, o.oW.ANNOUNCEMENT_MODAL_TWO_PANEL))
        return (0, r.jsx)(eC, {
            componentId: t,
            promotionId: l,
            promotion: s,
            renderModalProps: N,
            content: b.properties.announcementModalTwoPanel,
            analyticsLocations: v,
            analyticsLocation: y,
            isLightTheme: C,
        });
    if ((0, L.lp)(b, o.oW.ANNOUNCEMENT_MODAL_VARIANT_1)) {
        let e = (function (e) {
            let t,
                {
                    componentId: n,
                    componentType: l,
                    promotionId: o,
                    promotion: s,
                    content: i,
                    renderModalProps: c,
                    analyticsLocations: d,
                    analyticsLocation: u,
                    isLightTheme: m,
                } = e,
                N = `AnnouncementModalVariant1_${n}`,
                { onClose: L } = c,
                b = i.button?.copy ?? I.intl.string(I.t.YScQSF),
                y = i.button?.buttonAction;
            switch (y) {
                case E.dz.OPEN_MARKETING_PAGE:
                    t = "jump_to_mkt_button";
                    break;
                case E.dz.OPEN_SOCIAL_LAYER_STOREFRONT:
                    t = "jump_to_slayer_storefront_button";
                    break;
                case E.dz.OPEN_SHOP:
                    t = "jump_to_shop_button";
                    break;
                case E.dz.OPEN_GIFT_MODAL:
                    t = "gifting_button";
                    break;
                default:
                    t = "get_nitro_button";
            }
            let v = (0, T.h3)({
                    buttonAction: i.button?.buttonAction,
                    deeplinkSection: i.button?.deeplinkSection,
                    applicationId: i.button?.navigableStorefrontApplicationId?.value,
                    shopCollectionId: i.button?.shopCollectionId?.value,
                    giftModalDestination: i.button?.giftModalDestination,
                    analyticsLocations: d,
                    analyticsLocation: u,
                    onClose: L,
                }),
                D = (0, f.C)(i.helpArticle, i.helpArticleId),
                C =
                    null != D
                        ? () =>
                              (0, r.jsxs)(r.Fragment, {
                                  children: [
                                      "\xa0",
                                      (0, r.jsx)(h.Anchor, { className: x.$T, href: D.url, children: D.linkText }),
                                  ],
                              })
                        : void 0,
                j = (0, f.C)(i.disclaimer?.disclaimerHelpArticle, ""),
                R =
                    null != j
                        ? () =>
                              (0, r.jsxs)(r.Fragment, {
                                  children: [
                                      "\xa0",
                                      (0, r.jsx)(h.Anchor, { className: x.$T, href: j.url, children: j.linkText }),
                                  ],
                              })
                        : void 0,
                S = { type: "video", src: m ? i.heroArtVideoLinkLightTheme : i.videoLink };
            return (
                null != i.heroArtVideoSubtitles &&
                    (S.subtitles = i.heroArtVideoSubtitles.map((e) => ({
                        locale: e.locale,
                        src: e.link,
                        isDefault: !1,
                    }))),
                ("" !== i.heroArtImageLinkDarkTheme || "" !== i.heroArtImageLinkLightTheme) &&
                    (S = { type: "image", src: m ? i.heroArtImageLinkLightTheme : i.heroArtImageLinkDarkTheme }),
                {
                    componentId: n,
                    componentType: l,
                    promotionId: o,
                    promotion: s,
                    renderModalProps: c,
                    header: i.header,
                    modalTopPill: i.modalTopPill,
                    subHeader: i.subheader,
                    subHeaderExtra: C,
                    body: i.body,
                    heroArt: S,
                    featureCards: i.featureCards.map((e) => {
                        let t = (0, f.C)(e.helpArticle, ""),
                            n =
                                null != t
                                    ? () =>
                                          (0, r.jsxs)(r.Fragment, {
                                              children: [
                                                  "\xa0",
                                                  (0, r.jsx)(h.Anchor, {
                                                      className: x.$T,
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
                    changeLogId: N,
                    button: function () {
                        let e = Date.now(),
                            { icon: n, iconPosition: l } = (0, T.xh)({ buttonAction: i.button?.buttonAction });
                        return (0, r.jsx)(p.$, {
                            variant: "expressive",
                            size: "md",
                            onClick: async function () {
                                M.default.track(O.HAw.CHANGE_LOG_CTA_CLICKED, {
                                    change_log_id: N,
                                    cta_type: t,
                                    seconds_open: Math.round((Date.now() - e) / 1e3),
                                    target: N,
                                });
                                try {
                                    (y === E.dz.OPEN_MARKETING_PAGE ||
                                        y === E.dz.OPEN_SOCIAL_LAYER_STOREFRONT ||
                                        y === E.dz.OPEN_SHOP) &&
                                        (await (0, A.qr)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, o, {
                                            dismissAction: g.i.TAKE_ACTION,
                                        }));
                                } catch (e) {
                                    _.A.captureException(e);
                                } finally {
                                    v();
                                }
                            },
                            text: b,
                            icon: n,
                            iconPosition: l,
                        });
                    },
                    disclaimer: i.disclaimer?.disclaimerText !== "" ? i.disclaimer?.disclaimerText : void 0,
                    disclaimerExtra: R,
                }
            );
        })({
            componentId: t,
            componentType: n,
            promotionId: l,
            promotion: s,
            content: b.properties.announcementModalVariant1,
            renderModalProps: N,
            analyticsLocations: v,
            analyticsLocation: y,
            isLightTheme: C,
        });
        return (0, r.jsx)(ey, { ...e });
    }
    return (0, L.lp)(b, o.oW.ANNOUNCEMENT_MODAL_VIDEO_LED)
        ? (0, r.jsx)(eA, {
              componentId: t,
              promotionId: l,
              promotion: s,
              renderModalProps: N,
              content: b.properties.announcementModalVideoLed,
              analyticsLocations: v,
              analyticsLocation: y,
              isLightTheme: C,
          })
        : (_.A.captureMessage(
              `Property type ${b.properties.oneofKind} is not supported to render ServerDriveAnnouncementModal`,
          ),
          null);
}
