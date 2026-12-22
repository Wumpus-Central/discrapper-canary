n.d(t, { default: () => eR, extractAnnouncementModalContent: () => ej });
var r = n(477900),
    l = n(582128),
    o = n(517352),
    a = n(554146),
    i = n(741384),
    s = n(366010),
    c = n(212245),
    d = n(736653),
    u = n(793574),
    m = n(688810),
    N = n(826673),
    E = n(856383),
    _ = n(308588),
    p = n(43990),
    h = n(28863),
    A = n(543862),
    M = n(129230),
    T = n(637706),
    f = n(498470),
    O = n(652215),
    I = n(49999),
    g = n(146587),
    x = n(696918),
    L = n(693369),
    b = n(503698),
    y = n.n(b),
    D = n(815021),
    v = n(935462),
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
function H(e) {
    let { src: t, posterUrl: n, className: o, videoAnalyticsChangeLogId: a } = e,
        i = l.useRef(null),
        s = l.useRef(0);
    function c() {
        null != i.current && ((s.current += Date.now() - i.current), (i.current = null));
    }
    return (
        l.useEffect(() => {
            if (null != a)
                return () => {
                    (c(),
                        M.default.track(O.HAw.CHANGE_LOG_VIDEO_PLAYED, {
                            change_log_id: a,
                            seconds_played: Math.round(s.current / 1e3),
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
                ((i.current = Date.now()),
                    null != a && M.default.track(O.HAw.CHANGE_LOG_VIDEO_INTERACTED, { change_log_id: a }));
            },
            onPause: c,
            onEnded: c,
        })
    );
}
function K(e) {
    let { asset: t, isLightTheme: n, className: l, videoAnalyticsChangeLogId: o } = e,
        a = (function (e, t, n) {
            if (null == e) return null;
            let r = t ? w(e.darkUrl, e.lightUrl) : w(e.lightUrl, e.darkUrl),
                l = t ? w(e.darkStaticUrl, e.lightStaticUrl) : w(e.lightStaticUrl, e.darkStaticUrl),
                o = n ? (l ?? r) : (r ?? l);
            if (null == o) return null;
            let a = (0, G.r1)(o),
                i = a && null != l && !(0, G.r1)(l) ? l : void 0;
            return { url: o, isVideo: a, posterUrl: i };
        })(
            t,
            !n,
            (0, P.bG)([k.Ay], () => k.Ay.useReducedMotion),
        );
    return null == a
        ? null
        : a.isVideo
          ? (0, r.jsx)(H, { className: l, src: a.url, posterUrl: a.posterUrl, videoAnalyticsChangeLogId: o })
          : (0, r.jsx)("img", { alt: "", className: l, src: a.url });
}
function V(e) {
    let {
            button: t,
            changeLogId: n,
            promotionId: l,
            analyticsLocations: o,
            analyticsLocation: i,
            onClose: s,
            getSecondsOpen: c,
        } = e,
        d = t?.buttonAction,
        { icon: u, iconPosition: m, variant: N } = (0, f.xh)({ buttonAction: d }),
        _ = t?.copy != null && "" !== t.copy ? t.copy : g.intl.string(g.t.YScQSF);
    return (0, r.jsx)(p.$, {
        variant: N ?? "expressive",
        size: "md",
        fullWidth: !0,
        onClick: async function () {
            M.default.track(O.HAw.CHANGE_LOG_CTA_CLICKED, {
                change_log_id: n,
                cta_type: (0, f.HF)(d),
                seconds_open: c(),
                target: n,
            });
            let e = (0, f.h3)({
                buttonAction: d,
                deeplinkSection: t?.deeplinkSection,
                applicationId: t?.navigableStorefrontApplicationId?.value,
                shopCollectionId: t?.shopCollectionId?.value,
                giftModalDestination: t?.giftModalDestination,
                analyticsLocations: o,
                analyticsLocation: i,
                onClose: s,
            });
            try {
                await (0, A.qr)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, l, {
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
var z = n(902698);
function W(e) {
    let { legalese: t, termsUrl: n, className: l } = e,
        o = "" !== t,
        a = "" !== n;
    if (!o && !a) return null;
    let i = t;
    return (
        o && a
            ? (i = g.intl.format(z.default.kAnw7l, { legalese: t, termsUrl: n }))
            : a && (i = g.intl.format(z.default.BpyNeM, { termsUrl: n })),
        (0, r.jsx)(C.E, { variant: "body-sm/normal", color: "text-subtle", className: l, children: i })
    );
}
var F = n(85042),
    $ = n(646514),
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
    el = n(500060),
    eo = n(7807),
    ea = n(175841);
let ei = {
    [F.M8.UNSPECIFIED]: null,
    [F.M8.NITRO_WHEEL]: B.NitroWheelIcon,
    [F.M8.XBOX]: Y.XboxNeutralIcon,
    [F.M8.GAME_CONTROLLER]: q.GameControllerIcon,
    [F.M8.ORBS]: Q.OrbsIcon,
    [F.M8.SHOP]: X.ShopIcon,
    [F.M8.GIFT]: Z.GiftIcon,
    [F.M8.BOOST_GEM]: J.BoostGemIcon,
    [F.M8.REACTION]: ee.ReactionIcon,
    [F.M8.STICKER]: et.StickerIcon,
    [F.M8.UPLOAD]: en.UploadIcon,
    [F.M8.PAINT_PALETTE]: er.PaintPaletteIcon,
    [F.M8.SCREEN_STREAM]: el.ScreenStreamIcon,
    [F.M8.SOUNDBOARD]: eo.SoundboardIcon,
    [F.M8.SPARKLES]: ea.SparklesIcon,
};
function es(e) {
    let { icon: t, className: n } = e,
        l = ei[t];
    return null == l
        ? null
        : (0, r.jsx)(l, { size: "md", color: $.A.colors.ICON_DEFAULT, className: n, "aria-hidden": !0 });
}
var ec = n(404598),
    ed = n(73153),
    eu = n(139286),
    em = n(186111);
function eN() {
    return em.A.getLayers().includes(O.zgK.COMPONENT_PLAYGROUND);
}
function eE(e) {
    let {
            componentId: t,
            componentType: n,
            promotionId: r,
            promotionKey: o,
            changeLogId: i,
            scrollerRef: s,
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
            let e = s.current?.getScrollerNode();
            if (null == e) return;
            let l = c?.current ?? null,
                o = null != l ? [e, l] : [e],
                a = !1;
            function i() {
                !a &&
                    s.current?.isScrolledToBottom() === !0 &&
                    (null == l || l.scrollTop + l.clientHeight >= l.scrollHeight - 1) &&
                    ((a = !0),
                    M.default.track(O.HAw.PREMIUM_MARKETING_COMPONENT_BOTTOM_VIEWED, {
                        component_id: t,
                        component_type: n,
                        visible_on_mount: (s.current?.isScrolledToTop() ?? !1) && (null == l || l.scrollTop <= 0),
                        promotion_id: r,
                    }));
            }
            let d = new ResizeObserver(i);
            for (let e of o) (e.addEventListener("scroll", i, { passive: !0 }), d.observe(e));
            return (
                i(),
                () => {
                    for (let e of o) e.removeEventListener("scroll", i);
                    d.disconnect();
                }
            );
        }, [t, n, r, s, c]),
        l.useEffect(() => {
            let e = Date.now();
            if (((d.current = e), !eN()))
                return (
                    (0, A.Vh)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, { snowflakeId: r }),
                    M.default.track(O.HAw.CHANGE_LOG_OPENED, { change_log_id: i }),
                    () => {
                        (M.default.track(O.HAw.CHANGE_LOG_CLOSED, {
                            change_log_id: i,
                            seconds_open: Math.round((Date.now() - e) / 1e3),
                        }),
                            (0, A.qr)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, r, {
                                dismissAction: I.i.DISMISS,
                            }),
                            ed.h.dispatch({
                                type: "PREMIUM_MARKETING_ANNOUNCEMENT_MODAL_DISMISSED",
                                promotionId: r,
                                promotionKey: o,
                            }));
                    }
                );
        }, [i, r, o]),
        {
            getSecondsOpen: l.useCallback(() => {
                let e = d.current;
                return null != e ? Math.round((Date.now() - e) / 1e3) : 0;
            }, []),
        }
    );
}
var e_ = n(551131);
let ep = { 1: e_._p, 2: e_.dU, 3: e_.Z$ };
function eh(e) {
    let { card: t } = e;
    return (0, r.jsxs)("div", {
        className: e_.nK,
        children: [
            (0, r.jsx)(es, { icon: t.icon, className: e_.ci }),
            (0, r.jsxs)("div", {
                className: e_.MN,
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
            renderModalProps: i,
            content: s,
            analyticsLocations: c,
            analyticsLocation: d,
            isLightTheme: u,
        } = e,
        { onClose: m, transitionState: N } = i,
        E = (0, S.GV)(),
        _ = l.useRef(null),
        p = l.useRef(null),
        h = `AnnouncementModalVideoLed_${t}`,
        { getSecondsOpen: A } = eE({
            componentId: t,
            componentType: o.oW.ANNOUNCEMENT_MODAL_VIDEO_LED,
            promotionId: n,
            promotionKey: a?.promotionKey,
            changeLogId: h,
            scrollerRef: _,
            innerScrollElementRef: p,
        }),
        M = Math.min(s.perkCards.length, 3),
        T =
            M > 0
                ? (0, r.jsx)("div", {
                      ref: p,
                      className: y()(e_.f1, { [e_.eM]: s.perkCards.length > 3 }),
                      children: (0, r.jsx)("div", {
                          className: y()(e_._q, ep[M]),
                          children: s.perkCards.map((e, t) => (0, r.jsx)(eh, { card: e }, t)),
                      }),
                  })
                : null;
    return (0, r.jsx)(v.EO, {
        "data-migration-pending": !0,
        className: e_.zr,
        size: v.rI.DYNAMIC,
        transitionState: N,
        "aria-labelledby": E,
        parentComponent: "AnnouncementModalVideoLed",
        children: (0, r.jsxs)(j.h, {
            color: "nitro-pink",
            offsetBottom: 0.3,
            className: e_.D7,
            children: [
                (0, r.jsx)("div", {
                    className: e_.b,
                    children: (0, r.jsx)(D.J, { variant: "overlay-secondary", onClick: m }),
                }),
                (0, r.jsxs)(v.$m, {
                    "data-migration-pending": !0,
                    className: e_.Qs,
                    scrollbarType: "thin",
                    scrollbarGutter: !1,
                    scrollerRef: _,
                    children: [
                        (0, r.jsx)("div", {
                            className: e_.ZK,
                            "aria-hidden": !0,
                            children: (0, r.jsx)(K, {
                                asset: s.asset,
                                isLightTheme: u,
                                className: e_.LO,
                                videoAnalyticsChangeLogId: h,
                            }),
                        }),
                        (0, r.jsxs)("div", {
                            className: e_.R_,
                            children: [
                                (0, r.jsx)(R.D, {
                                    variant: "nitro-md",
                                    color: "text-strong",
                                    id: E,
                                    className: e_.G3,
                                    children: s.title,
                                }),
                                "" !== s.body
                                    ? (0, r.jsx)(C.E, {
                                          variant: "body-md/medium",
                                          color: "text-subtle",
                                          className: e_.G3,
                                          children: s.body,
                                      })
                                    : null,
                                T,
                            ],
                        }),
                    ],
                }),
                (0, r.jsxs)("div", {
                    className: e_.KY,
                    children: [
                        (0, r.jsx)(V, {
                            button: s.button,
                            changeLogId: h,
                            promotionId: n,
                            analyticsLocations: c,
                            analyticsLocation: d,
                            onClose: m,
                            getSecondsOpen: A,
                        }),
                        (0, r.jsx)(W, { legalese: s.legalese, termsUrl: s.termsUrl, className: e_.G3 }),
                    ],
                }),
            ],
        }),
    });
}
(n(323874), n(14289), n(35956));
var eM = n(805251),
    eT = n(693942),
    ef = n(976397),
    eO = n(383055),
    eI = n(774774),
    eg = n(209012);
let ex = [];
function eL(e) {
    let { tagText: t, className: n } = e;
    return (0, r.jsx)("div", {
        className: y()(eg.Gr, n),
        children: (0, r.jsx)(eM.E, { type: { text: t }, variant: "premium" }),
    });
}
function eb(e) {
    let { header: t, subHeader: n, subHeaderExtra: l, imageSrc: o, tagText: a, wideStyle: i } = e;
    return (0, r.jsxs)("div", {
        className: y()(eg.Vr, { [eg.tF]: i }),
        children: [
            null != a ? (0, r.jsx)(eL, { tagText: a, className: eg.bX }) : null,
            (0, r.jsx)("img", { alt: "", className: y()(eg._n, { [eg.tF]: i }), src: o }),
            (0, r.jsxs)("div", {
                className: y()(eg.Zz, { [eg.tF]: i }),
                children: [
                    (0, r.jsx)(R.D, { variant: "heading-sm/semibold", className: eg.Hf, children: t }),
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
            promotionId: i,
            promotion: s,
            className: c,
            renderModalProps: d,
            heroArt: u,
            heroArtClassName: m,
            header: N,
            headerClassName: _,
            modalTopPill: p,
            subHeader: h,
            subHeaderExtra: T,
            featureCards: f,
            changeLogId: x,
            button: L,
            body: b,
            disclaimer: G,
            disclaimerExtra: w,
        } = e,
        { onClose: H, transitionState: K } = d,
        V = (0, S.GV)(),
        z = f.length % 2 == 0,
        W = (0, P.bG)([k.Ay], () => k.Ay.useReducedMotion),
        [F, $] = l.useState(Date.now()),
        [B, Y] = l.useState(0),
        [q, Q] = l.useState(0),
        [X, Z] = l.useState(!1),
        [J, ee] = l.useState(!0),
        et = l.useRef(F),
        en = l.useRef(B),
        er = l.useRef(q),
        el = l.useRef(X),
        eo = l.useRef(J),
        [ea, ei] = l.useState(ex),
        es = l.useRef(!1),
        { promotionKey: em } = null != s ? s : {};
    (0, eu.A)({
        type: ec.ImpressionTypes.MODAL,
        name: ec.ImpressionNames.PREMIUM_MARKETING_COMPONENT,
        properties: { component_id: t, component_type: n, promotion_id: i },
    });
    let eE = l.useRef(null),
        e_ = l.useRef(!1);
    function ep() {
        let e = Date.now(),
            t = e - et.current,
            n = en.current,
            r = er.current;
        return (el.current && (Y((n += t)), eo.current || Q((r += t))), $(e), [n, r]);
    }
    return (
        l.useEffect(() => {
            let e = eE.current?.getScrollerNode();
            if (null == e) return;
            function r() {
                e_.current ||
                    eE.current?.isScrolledToBottom() !== !0 ||
                    ((e_.current = !0),
                    M.default.track(O.HAw.PREMIUM_MARKETING_COMPONENT_BOTTOM_VIEWED, {
                        component_id: t,
                        component_type: n,
                        visible_on_mount: eE.current?.isScrolledToTop() ?? !1,
                        promotion_id: i,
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
        }, [t, n, i]),
        l.useEffect(() => {
            (!0 !== es.current &&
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
                        ei(await Promise.all(e));
                    } catch (e) {
                        (E.A.captureException(e), ei(ex));
                    }
                })(),
                (es.current = !0));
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
            ((et.current = F), (en.current = B), (er.current = q), (el.current = X), (eo.current = J));
        }, [F, B, q, X, J]),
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
            (0, A.Vh)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, { snowflakeId: i });
            let e = Date.now();
            return (
                M.default.track(O.HAw.CHANGE_LOG_OPENED, { change_log_id: x }),
                () => {
                    (M.default.track(O.HAw.CHANGE_LOG_CLOSED, {
                        change_log_id: x,
                        seconds_open: Math.round((Date.now() - e) / 1e3),
                    }),
                        (0, A.qr)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, i, {
                            dismissAction: I.i.DISMISS,
                        }),
                        ed.h.dispatch({
                            type: "PREMIUM_MARKETING_ANNOUNCEMENT_MODAL_DISMISSED",
                            promotionId: i,
                            promotionKey: em,
                        }));
                }
            );
        }, [x, i, em]),
        (0, r.jsx)(v.EO, {
            "data-migration-pending": !0,
            className: y()(eg.zr, eg.kv, c),
            transitionState: K,
            "aria-labelledby": V,
            parentComponent: "PremiumAnnouncementModalVariant1",
            children: (0, r.jsxs)(j.h, {
                color: "nitro-pink",
                className: eg.YV,
                children: [
                    (0, r.jsx)("div", {
                        className: eg.cG,
                        children: (0, r.jsx)(D.J, { "data-migration-pending": !0, onClick: async () => await H() }),
                    }),
                    (0, r.jsxs)(v.$m, {
                        "data-migration-pending": !0,
                        className: eg.Qs,
                        scrollbarType: "auto",
                        overflow: "auto",
                        scrollerRef: eE,
                        children: [
                            (function () {
                                switch (u.type) {
                                    case "video":
                                        return (0, r.jsx)(U.A, {
                                            className: y()(eg.Ki, m),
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
                                            className: y()(eg.Ki, m),
                                            allowFullScreen: !1,
                                            href: u.href,
                                            thumbnail: u.thumbnail,
                                            video: u.embed,
                                            provider: eT.mt.YOUTUBE,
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
                                        return (0, r.jsx)("img", { alt: "", className: y()(eg.Ki, m), src: u.src });
                                    default:
                                        return null;
                                }
                            })(),
                            null != p && "" !== p
                                ? (0, r.jsx)(eI.e4, {
                                      text: p,
                                      colorOptions: eI.at.PREMIUM_TIER_2_WHITE_FILL,
                                      className: eg.ON,
                                  })
                                : null,
                            (0, r.jsxs)("div", {
                                className: eg.Z,
                                children: [
                                    (0, r.jsx)(R.D, { variant: "nitro-md", className: y()(eg.TK, _), children: N }),
                                    (0, r.jsxs)(C.E, {
                                        variant: "body-md/medium",
                                        color: "text-subtle",
                                        className: eg.uI,
                                        children: [h, T?.()],
                                    }),
                                ],
                            }),
                            null != b &&
                                "" !== b &&
                                (0, r.jsx)(R.D, { variant: "heading-lg/semibold", className: eg.G3, children: b }),
                            f.length > 0 &&
                                (0, r.jsx)("div", {
                                    className: eg.IS,
                                    children: f.map((e, t) =>
                                        (0, r.jsx)(eb, { ...e, wideStyle: z }, `${e.header}_${t}`),
                                    ),
                                }),
                        ],
                    }),
                    (0, r.jsxs)("div", {
                        className: eg.xQ,
                        children: [
                            L(),
                            null != G &&
                                "" !== G &&
                                (0, r.jsxs)(C.E, {
                                    variant: "body-xs/medium",
                                    color: "text-subtle",
                                    className: eg.ed,
                                    children: [G, w?.()],
                                }),
                        ],
                    }),
                ],
            }),
        })
    );
}
var eD = n(802247);
function ev(e) {
    let { card: t, isLightTheme: n } = e;
    return (0, r.jsxs)("div", {
        className: eD.nK,
        children: [
            (0, r.jsx)("div", {
                className: eD.Mr,
                "aria-hidden": !0,
                children: (0, r.jsx)(K, { asset: t.asset, isLightTheme: n, className: eD.zF }),
            }),
            (0, r.jsxs)("div", {
                className: eD.MN,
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
            renderModalProps: i,
            content: s,
            analyticsLocations: c,
            analyticsLocation: d,
            isLightTheme: u,
        } = e,
        { onClose: m, transitionState: N } = i,
        E = (0, S.GV)(),
        _ = l.useRef(null),
        p = l.useRef(null),
        h = `AnnouncementModalTwoPanel_${t}`,
        { getSecondsOpen: A } = eE({
            componentId: t,
            componentType: o.oW.ANNOUNCEMENT_MODAL_TWO_PANEL,
            promotionId: n,
            promotionKey: a?.promotionKey,
            changeLogId: h,
            scrollerRef: _,
            innerScrollElementRef: p,
        }),
        M = "" !== s.perkTitle;
    return (0, r.jsxs)(v.EO, {
        "data-migration-pending": !0,
        className: eD.zr,
        size: v.rI.DYNAMIC,
        transitionState: N,
        "aria-labelledby": E,
        parentComponent: "AnnouncementModalTwoPanel",
        children: [
            (0, r.jsx)("div", { className: eD.b, children: (0, r.jsx)(D.J, { onClick: m }) }),
            (0, r.jsxs)(j.h, {
                color: "nitro-pink",
                className: eD.D7,
                children: [
                    (0, r.jsxs)("div", {
                        className: eD.J7,
                        children: [
                            (0, r.jsxs)("div", {
                                ref: p,
                                className: eD.QI,
                                children: [
                                    (0, r.jsx)("div", {
                                        className: eD.LY,
                                        "aria-hidden": !0,
                                        children: (0, r.jsx)(K, {
                                            asset: s.asset,
                                            isLightTheme: u,
                                            className: eD.Dh,
                                            videoAnalyticsChangeLogId: h,
                                        }),
                                    }),
                                    (0, r.jsxs)("div", {
                                        className: eD.Z,
                                        children: [
                                            (0, r.jsx)(R.D, {
                                                variant: "nitro-sm",
                                                color: "text-strong",
                                                id: E,
                                                className: eD.Ck,
                                                children: s.title,
                                            }),
                                            (0, r.jsxs)("div", {
                                                className: eD.hn,
                                                children: [
                                                    "" !== s.body
                                                        ? (0, r.jsx)(C.E, {
                                                              variant: "body-md/normal",
                                                              color: "text-subtle",
                                                              className: eD.Ck,
                                                              children: s.body,
                                                          })
                                                        : null,
                                                    (0, r.jsx)(W, {
                                                        legalese: s.legalese,
                                                        termsUrl: s.termsUrl,
                                                        className: eD.Ck,
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, r.jsx)("div", {
                                className: eD.lO,
                                children: (0, r.jsx)(V, {
                                    button: s.button,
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
                        className: y()(eD.zM, { [eD.iM]: !M }),
                        children: [
                            M
                                ? (0, r.jsx)(R.D, {
                                      variant: "heading-sm/semibold",
                                      color: "text-default",
                                      className: eD.hY,
                                      children: s.perkTitle,
                                  })
                                : null,
                            (0, r.jsx)(v.$m, {
                                "data-migration-pending": !0,
                                className: eD.rN,
                                scrollbarType: "thin",
                                scrollbarGutter: !1,
                                scrollerRef: _,
                                children: (0, r.jsx)("div", {
                                    className: eD._q,
                                    children: s.perkCards.map((e, t) =>
                                        (0, r.jsx)(ev, { card: e, isLightTheme: u }, t),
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
        l = i.m.clone(n);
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
    let { componentId: t, componentType: n, promotionId: l, promotion: i, renderModalProps: N, properties: b } = e,
        { location: y } = (0, c.p)(),
        { analyticsLocations: D } = (0, m.Ay)(u.A.PREMIUM_MARKETING_ANNOUNCEMENT_MODAL),
        v = (0, d.Ay)(),
        C = (0, s.q)(v);
    if ((0, L.lp)(b, o.oW.ANNOUNCEMENT_MODAL_TWO_PANEL))
        return (0, r.jsx)(eC, {
            componentId: t,
            promotionId: l,
            promotion: i,
            renderModalProps: N,
            content: b.properties.announcementModalTwoPanel,
            analyticsLocations: D,
            analyticsLocation: y,
            isLightTheme: C,
        });
    if ((0, L.lp)(b, o.oW.ANNOUNCEMENT_MODAL_VARIANT_1)) {
        let e = (function (e) {
            let {
                    componentId: t,
                    componentType: n,
                    promotionId: l,
                    promotion: o,
                    content: i,
                    renderModalProps: s,
                    analyticsLocations: c,
                    analyticsLocation: d,
                    isLightTheme: u,
                } = e,
                m = `AnnouncementModalVariant1_${t}`,
                { onClose: N } = s,
                L = i.button?.copy ?? g.intl.string(g.t.YScQSF),
                b = i.button?.buttonAction,
                y = (0, f.HF)(b),
                D = (0, f.h3)({
                    buttonAction: i.button?.buttonAction,
                    deeplinkSection: i.button?.deeplinkSection,
                    applicationId: i.button?.navigableStorefrontApplicationId?.value,
                    shopCollectionId: i.button?.shopCollectionId?.value,
                    giftModalDestination: i.button?.giftModalDestination,
                    analyticsLocations: c,
                    analyticsLocation: d,
                    onClose: N,
                }),
                v = (0, T.C)(i.helpArticle, i.helpArticleId),
                C =
                    null != v
                        ? () =>
                              (0, r.jsxs)(r.Fragment, {
                                  children: [
                                      "\xa0",
                                      (0, r.jsx)(h.Anchor, { className: x.$T, href: v.url, children: v.linkText }),
                                  ],
                              })
                        : void 0,
                j = (0, T.C)(i.disclaimer?.disclaimerHelpArticle, ""),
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
                S = { type: "video", src: u ? i.heroArtVideoLinkLightTheme : i.videoLink };
            return (
                null != i.heroArtVideoSubtitles &&
                    (S.subtitles = i.heroArtVideoSubtitles.map((e) => ({
                        locale: e.locale,
                        src: e.link,
                        isDefault: !1,
                    }))),
                ("" !== i.heroArtImageLinkDarkTheme || "" !== i.heroArtImageLinkLightTheme) &&
                    (S = { type: "image", src: u ? i.heroArtImageLinkLightTheme : i.heroArtImageLinkDarkTheme }),
                {
                    componentId: t,
                    componentType: n,
                    promotionId: l,
                    promotion: o,
                    renderModalProps: s,
                    header: i.header,
                    modalTopPill: i.modalTopPill,
                    subHeader: i.subheader,
                    subHeaderExtra: C,
                    body: i.body,
                    heroArt: S,
                    featureCards: i.featureCards.map((e) => {
                        let t = (0, T.C)(e.helpArticle, ""),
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
                            imageSrc: u ? e.imageLinkLightTheme : e.imageLink,
                            tagText: "" !== e.pill ? e.pill : void 0,
                        };
                    }),
                    changeLogId: m,
                    button: function () {
                        let e = Date.now(),
                            {
                                icon: t,
                                iconPosition: n,
                                variant: o,
                            } = (0, f.xh)({ buttonAction: i.button?.buttonAction });
                        return (0, r.jsx)(p.$, {
                            variant: o ?? "expressive",
                            size: "md",
                            onClick: async function () {
                                M.default.track(O.HAw.CHANGE_LOG_CTA_CLICKED, {
                                    change_log_id: m,
                                    cta_type: y,
                                    seconds_open: Math.round((Date.now() - e) / 1e3),
                                    target: m,
                                });
                                try {
                                    (b === _.dz.OPEN_MARKETING_PAGE ||
                                        b === _.dz.OPEN_SOCIAL_LAYER_STOREFRONT ||
                                        b === _.dz.OPEN_SHOP ||
                                        b === _.dz.OPEN_BADGE_DIRECTORY ||
                                        b === _.dz.OPEN_EDIT_PROFILE ||
                                        b === _.dz.OPEN_SETTINGS_PHOENIX) &&
                                        (await (0, A.qr)(a.M.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL, l, {
                                            dismissAction: I.i.TAKE_ACTION,
                                        }));
                                } catch (e) {
                                    E.A.captureException(e);
                                } finally {
                                    D();
                                }
                            },
                            text: L,
                            icon: t,
                            iconPosition: n,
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
            promotion: i,
            content: b.properties.announcementModalVariant1,
            renderModalProps: N,
            analyticsLocations: D,
            analyticsLocation: y,
            isLightTheme: C,
        });
        return (0, r.jsx)(ey, { ...e });
    }
    return (0, L.lp)(b, o.oW.ANNOUNCEMENT_MODAL_VIDEO_LED)
        ? (0, r.jsx)(eA, {
              componentId: t,
              promotionId: l,
              promotion: i,
              renderModalProps: N,
              content: b.properties.announcementModalVideoLed,
              analyticsLocations: D,
              analyticsLocation: y,
              isLightTheme: C,
          })
        : (E.A.captureMessage(
              `Property type ${b.properties.oneofKind} is not supported to render ServerDriveAnnouncementModal`,
          ),
          null);
}
