(n.d(t, { iV: () => c5, OC: () => c4, Ay: () => c6 }), n(938796));
var i,
    l,
    s = n(477900),
    r = n(582128),
    a = n(503698),
    o = n.n(a),
    d = n(448761),
    c = n(665260),
    u = n(855986),
    m = n(52133),
    h = n(192308),
    g = n(640238),
    p = n(834730),
    A = n(138399),
    f = n(793574),
    x = n(688810),
    I = n(735991);
(n(321073), n(134528), n(947204));
var E = n(485845),
    v = n(379834),
    C = n(836480),
    _ = n(825860),
    j = n(950305),
    N = n(273626),
    y = n(361926),
    b = n(583846),
    T = n(366430),
    S = n(205184),
    k = n(773669),
    R = n(46653),
    L = n(734057),
    M = n(994500),
    P = n(967198),
    O = n(287809),
    D = n(486020),
    G = n(48726),
    U = n(725606),
    w = n(572211),
    B = n(350835),
    H = n(500060),
    V = n(432017),
    F = n(687966),
    Y = n(104171),
    z = n(146587),
    K = n(852575);
function W(e) {
    let { activityUsers: t, guildId: n, activityText: i } = e;
    return (0, s.jsxs)("div", {
        className: K.i,
        children: [
            (0, s.jsx)(Y.Ay, { guildId: n, users: t, max: 6, size: Y.DN.SIZE_16 }),
            (0, s.jsx)(p.E, { variant: "body-xs/normal", color: "none", children: i }),
        ],
    });
}
var J = n(354287),
    Z = n(138175),
    X = n(112150),
    q = n(574660),
    $ = n(768349),
    Q = n(113732);
function ee(e) {
    let {
            app: t,
            linkType: n,
            activityCustomId: i,
            activityReferrerId: l,
            activityChannelId: a,
            message: o,
            onView: d,
        } = e,
        { name: c, bot: m } = (t = (0, Z.b)(t)),
        h = m?.id,
        g = (0, I.Z$)(t),
        p = D.Ay.getApplicationIconURL({ id: t.id, icon: t.icon, bot: m }),
        { staticBannerSrc: A, videoBannerSrc: E, bannerAspectRatio: v } = (0, X.f)(t),
        C = (0, u.bG)([R.default], () => l ?? R.default.getId(), [l]),
        { analyticsLocations: _ } = (0, x.Ay)(f.A.APP_MESSAGE_EMBED),
        { currentChannelId: j, instanceId: b, isCurrentlyInInstance: S, canLaunchInChannel: k } = (0, U.w)(t.id),
        M = (0, y.Vr)({ context: { type: "contextless" }, applicationId: t.id, botUserId: m?.id }),
        P = null != h && g && M,
        O = k && g,
        G = (0, T.U4)(t),
        B = (0, q.F)(t),
        H = (0, q.t)(t),
        V = r.useMemo(() => {
            let e = [];
            function n(e) {
                N.A.launch({
                    applicationId: t.id,
                    channelId: e,
                    fromLink: !0,
                    linkChannelId: a,
                    customId: i,
                    referrerId: C,
                    analyticsLocations: _,
                });
            }
            return (
                g || G
                    ? G
                        ? e.push({
                              label: z.intl.string(z.t.RscU7I),
                              trackingArea: J.kY.PLAY,
                              onClick() {
                                  n(null);
                              },
                          })
                        : (O &&
                              e.push({
                                  label:
                                      null == b
                                          ? z.intl.string(z.t.RscU7I)
                                          : S
                                            ? z.intl.string(z.t.DPfdsq)
                                            : z.intl.string(z.t.sqe0hj),
                                  trackingArea: J.kY.PLAY,
                                  onClick() {
                                      n(j);
                                  },
                                  disabled: S,
                              }),
                          !O &&
                              P &&
                              e.push({
                                  label: z.intl.string(z.t.JeK1Wg),
                                  trackingArea: J.kY.PLAY,
                                  onClick() {
                                      n(null);
                                  },
                              }))
                    : null != H && e.push(H),
                e
            );
        }, [g, H, G, t, O, P, b, S, j, i, a, C, _]),
        F = g ? (0, s.jsx)(en, { app: t }) : (0, s.jsx)(et, { app: t });
    return (0, s.jsx)(w.h, {
        title: c,
        staticBannerSrc: A,
        videoBannerSrc: E,
        onClickBanner: B,
        bannerAspectRatio: v,
        iconSrc: p,
        info: F,
        actions: V,
        onClickContent: B,
        trackingConfig: {
            id: t.id,
            linkType: n,
            referrerId: C,
            activityCustomId: i,
            onView: d,
            guildId: L.A.getChannel(o.channel_id)?.guild_id,
            channelId: o.channel_id,
            messageId: o.id,
        },
    });
}
function et(e) {
    let { app: t } = e,
        n = (0, G.A)(t) && null != t.integrationTypesConfig && E.b.GUILD_INSTALL in t.integrationTypesConfig,
        i = (0, u.bG)([k.default], () => k.default.locale, []),
        l = r.useMemo(() => {
            if (!n) return null;
            let e = new Intl.NumberFormat(i, { notation: "compact", compactDisplay: "short" }),
                l = t.directoryEntry?.guild_count ?? 0;
            return 0 === l ? null : z.intl.format(z.t["6IW6Wi"], { guildCount: e.format(l) });
        }, [t.directoryEntry?.guild_count, n, i]),
        a = t.categories?.at(0)?.name;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            null != a && (0, s.jsx)(p.E, { variant: "body-xs/medium", className: Q.h_, color: "none", children: a }),
            null != l &&
                (0, s.jsxs)(p.E, {
                    variant: "body-xs/normal",
                    className: Q.dS,
                    color: "none",
                    lineClamp: 1,
                    children: [(0, s.jsx)(C.CompassIcon, { size: "xxs", color: "currentColor" }), l],
                }),
        ],
    });
}
function en(e) {
    let { app: t } = e,
        { tags: n, maxParticipants: i = 0 } = t,
        l = (0, u.bG)([P.A], () => P.A.getGuildId() ?? void 0, []),
        a = (0, S.s)(t.id),
        o = (0, u.yK)(
            [O.default, M.A],
            () => {
                let e = [];
                for (let [t, n] of a.entries()) {
                    if (t >= 5) break;
                    let i = O.default.getUser(n.author_id),
                        l = M.A.isFriend(n.author_id);
                    null != i && l && e.push(i);
                }
                return e;
            },
            [a],
        ),
        d = r.useMemo(() => {
            if (o.length > 0)
                return (0, s.jsx)(W, {
                    activityUsers: o,
                    guildId: l,
                    activityText: z.intl.formatToPlainString(z.t["IJa+46"], { count: o.length }),
                });
            if (a.some((e) => (0, b.CZ)(e) === v.m.GLOBAL))
                return (0, s.jsxs)(s.Fragment, {
                    children: [
                        (0, s.jsx)(_.FireIcon, { size: "xxs", color: "currentColor" }),
                        z.intl.string(z.t.TsWCdW),
                    ],
                });
            let e = i > 0 ? z.intl.format(z.t.z8EAJW, { count: i }) : z.intl.string(z.t.RjceQU);
            return (0, s.jsxs)(s.Fragment, {
                children: [(0, s.jsx)(j.UserIcon, { size: "xxs", color: "currentColor" }), e],
            });
        }, [a, o, l, i]);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            n.length > 0 &&
                (0, s.jsx)(p.E, {
                    variant: "body-xs/medium",
                    className: Q.h_,
                    color: "none",
                    lineClamp: 1,
                    children: n.map((e, t) => (0, s.jsx)("span", { className: Q.Tc, children: e }, t)),
                }),
            (0, s.jsx)(p.E, { variant: "body-xs/normal", className: Q.dS, color: "none", lineClamp: 1, children: d }),
        ],
    });
}
var ei = n(281581),
    el = n(257269),
    es = n(652215);
let er = (0, u.UT)(ei.A, {
    getQueryId: (e, t) => {
        let n = es.fic.CUSTOM_ACTIVITY_LINK(e, t);
        return null != n ? `${n}:${(0, el.pv)()}` : null;
    },
    get: (e, t) => (null == e || null == t ? null : ei.A.getOne(e, t)),
    load: (e, t) => (0, el.Py)(e, t),
    retryConfig: { maxRetries: 0 },
});
var ea = n(309010),
    eo = n(933958),
    ed = n(782091);
function ec(e) {
    let { application: t, customId: n, channelId: i, customLink: l, referrerId: r, message: a } = e,
        o = t?.bot?.id,
        d = (0, y.Vr)({ context: { type: "contextless" }, applicationId: t.id, botUserId: t?.bot?.id }),
        c = null != t && (0, I.Z$)(t),
        { analyticsLocations: m } = (0, x.Ay)(f.A.ACTIVITY_CUSTOM_LINK),
        h = (0, u.bG)([ea.Ay], () => ea.Ay.getChannelId()),
        g = (0, ed.et)(h),
        p = (0, u.bG)([eo.Ay], () => {
            if (null == h) return;
            let e = eo.Ay.getEmbeddedActivitiesForChannel(h).filter((e) => e.applicationId === t.id);
            return e.length > 0 ? e[0].compositeInstanceId : void 0;
        }),
        A = (0, u.bG)([eo.Ay], () => eo.Ay.getCurrentEmbeddedActivity()),
        E = g === ed.xy.CAN_LAUNCH,
        v = null != p && A?.compositeInstanceId === p,
        C = null != n ? n : l.customId;
    function _(e) {
        N.A.launch({
            applicationId: t.id,
            channelId: e,
            fromLink: !0,
            linkChannelId: i,
            customId: C,
            referrerId: r,
            analyticsLocations: m,
        });
    }
    let j = [];
    (0, T.U4)(t)
        ? j.push({
              label: z.intl.string(z.t.RscU7I),
              trackingArea: J.kY.PLAY,
              onClick() {
                  _(h);
              },
          })
        : (E &&
              j.push({
                  label:
                      null == p ? z.intl.string(z.t.RscU7I) : v ? z.intl.string(z.t.DPfdsq) : z.intl.string(z.t.sqe0hj),
                  trackingArea: J.kY.PLAY,
                  onClick() {
                      _(h);
                  },
                  disabled: v,
              }),
          null != o &&
              c &&
              d &&
              !E &&
              j.push({
                  label: z.intl.string(z.t.JeK1Wg),
                  trackingArea: J.kY.PLAY,
                  onClick() {
                      _(null);
                  },
              }));
    let b = (0, q.F)(t);
    return (0, s.jsx)(w.h, {
        actions: j,
        onClickContent: b,
        header: t.name,
        iconSrc: D.Ay.getApplicationIconURL({ id: t.id, icon: t.icon, bot: t.bot }),
        info: (0, s.jsx)("div", { children: l.description }),
        staticBannerSrc: l.getAssetURL(),
        title: l.title,
        trackingConfig: {
            id: t.id,
            linkType: $.J.CUSTOM_ACTIVITY_LINK,
            referrerId: r,
            activityCustomId: C,
            guildId: L.A.getChannel(a.channel_id)?.guild_id,
            channelId: a.channel_id,
            messageId: a.id,
        },
    });
}
function eu(e) {
    let { application: t, message: n, params: i } = e,
        { referrerId: l = n.author.id, linkId: r, customId: a, channelId: o } = i,
        { analyticsLocations: d } = (0, x.Ay)(f.A.ACTIVITY_BOOKMARK),
        { data: c, error: u } = er(t.id, r);
    return (0, I.Z$)(t)
        ? null != r && null == u && null != c
            ? (0, s.jsx)(x.f5, {
                  value: d,
                  children: (0, s.jsx)(ec, {
                      application: t,
                      customId: a,
                      channelId: o,
                      customLink: c,
                      referrerId: l,
                      message: n,
                  }),
              })
            : (0, s.jsx)(x.f5, {
                  value: d,
                  children: (0, s.jsx)(ee, {
                      app: t,
                      linkType: $.J.ACTIVITY,
                      activityCustomId: a,
                      activityReferrerId: l,
                      activityChannelId: o,
                      message: n,
                  }),
              })
        : null;
}
var em = n(424743),
    eh = n(43990),
    eg = n(478835),
    ep = n(171576),
    eA = n(36149);
function ef(e) {
    let { channelId: t, messageId: n } = e,
        i = (0, eA.n2)(),
        l = r.useCallback(() => {
            (eg.A.showAgeVerificationGetStartedModal({ entryPoint: ep.q1.SYSTEM_DM_RETRY_BUTTON }),
                (0, ep.UT)(ep.Im.RETRY, t));
        }, [t]);
    return (0, s.jsx)(eh.$, {
        variant: "primary",
        text: z.intl.string((0, em.FQ)(t, n) ? z.t.DVywUB : z.t["/nicWo"]),
        onClick: l,
        disabled: !i,
    });
}
var ex = n(107766),
    eI = n(780964),
    eE = n(766075);
function ev(e) {
    let { channelId: t } = e,
        n = r.useCallback(() => {
            ((0, ex.nk)() || (0, eE.openUserSettings)(eI.X.FAMILY_CENTER_PANEL), (0, ep.UT)(ep.Im.CONNECT_TO_TEEN, t));
        }, [t]);
    return (0, s.jsx)(eh.$, { variant: "primary", text: z.intl.string(z.t.n8a49k), onClick: n });
}
var eC = n(277861),
    e_ = n(508420);
function ej(e) {
    let { channelId: t } = e,
        n = (0, eA.n2)(),
        i = r.useCallback(() => {
            ((0, eC.Vq)(), (0, ep.UT)(ep.Im.MANUAL_REVIEW, t));
        }, [t]);
    return (0, s.jsx)(eh.$, { variant: "secondary", text: z.intl.string(e_.default.Z61nkt), onClick: i, disabled: !n });
}
var eN = n(284009),
    ey = n.n(eN),
    eb = n(664121),
    eT = n(34188),
    eS = n(408278),
    ek = n(173936),
    eR = n(858899),
    eL = n(939249),
    eM = n(996759),
    eP = n(800342),
    eO = n(163437),
    eD = n(185438),
    eG = n(97352),
    eU = n(791878),
    ew = n(67480),
    eB = n(328968),
    eH = n(129230),
    eV = n(957565),
    eF = n(943775),
    eY = n(997997),
    ez = n(658575),
    eK = n(376374),
    eW = n(435220),
    eJ = n(140046);
let eZ = (0, u.UT)([ew.A, eB.A, eG.A], {
        getQueryId: es.fic.SKU,
        get: (e) => {
            if (null == e) return;
            let t = ew.A.get(e),
                n = eB.A.getForSKU(e);
            if (null == t || null == n) return;
            let i = eG.A.getForSKU(e);
            return { sku: t, storeListing: n, subscriptionPlan: null != i ? i[0] : void 0 };
        },
        load: async (e) => {
            (ey()(null != e, "skuId is null"), await (0, eP.QB)(e));
        },
    }),
    eX = (0, u.UT)([ew.A], {
        getQueryId: es.fic.__DO_NOT_USE__STOREFRONT_MESSAGE_EMBED_PARENT_SKU,
        get: (e) => (null == e ? null : (ew.A.getParentSKU(e) ?? null)),
        load: async (e, t) => {
            (ey()(null != e && null != t, "appId is null"), await (0, eP.JI)(t));
        },
    });
function eq(e) {
    let { application: t, message: i } = e,
        l = t.id,
        a = (0, ez.G)(l),
        [o, d, c, m] = (0, u.yK)(
            [eU.A, L.A],
            () => {
                let e = (0, eF.A)(t, 45),
                    n = L.A.getBasicChannel(i.channel_id)?.guild_id;
                return [eU.A.getStoreLayout(l), eU.A.getFetchStatus(l), n, e];
            },
            [t, l, i.channel_id],
        );
    r.useEffect(() => {
        d === eU.N.NONE && (0, eM.V)(l);
    }, [l, d]);
    let g = o.subscriptions.length,
        p = o.otps.length,
        A = r.useMemo(
            () =>
                g > 0 && p > 0
                    ? z.intl.formatToPlainString(z.t["jA648+"], { subCount: g, itemCount: p })
                    : g > 0
                      ? z.intl.formatToPlainString(z.t.GSfibA, { count: g })
                      : p > 0
                        ? z.intl.formatToPlainString(z.t.j7Go5A, { count: p })
                        : z.intl.string(z.t.rMA98g),
            [p, g],
        );
    if (!a) return null;
    function f() {
        (0, h.mM)(async () => {
            let { default: e } = await Promise.all([
                n.e(538855),
                n.e(406322),
                n.e(309702),
                n.e(168031),
                n.e(99534),
                n.e(320428),
            ]).then(n.bind(n, 719847));
            return (t) =>
                (0, s.jsx)(e, { transitionState: t.transitionState, onClose: t.onClose, appId: l, guildId: c });
        });
    }
    return (0, s.jsx)(eQ, {
        appName: t.name,
        title: z.intl.formatToPlainString(z.t.XDRjs5, { appName: t.name }),
        description: A,
        link: `${location.protocol}//${location.host}${es.BVt.GLOBAL_DISCOVERY_APPS_PROFILE_SECTION(t.id, eW.GlobalDiscoveryAppsSections.STORE)}`,
        onLinkCopy: function () {
            (0, eY.K)(l, eY.C.STORE_EMBED);
        },
        iconSrc: m,
        onIconClick: function () {
            (f(),
                eH.default.track(es.HAw.STOREFRONT_STORE_MESSAGE_EMBED_CLICKED, {
                    application_id: l,
                    area: "app_icon",
                }));
        },
        children: (0, s.jsx)("div", {
            className: eJ.mZ,
            children: (0, s.jsx)(eh.$, {
                onClick: function () {
                    (f(),
                        eH.default.track(es.HAw.STOREFRONT_STORE_MESSAGE_EMBED_CLICKED, {
                            application_id: l,
                            area: "open_store_button",
                        }));
                },
                text: z.intl.string(z.t.kRvlKJ),
            }),
        }),
    });
}
function e$(e) {
    let { application: t, skuId: i, message: l } = e,
        {
            parentSku: a,
            sku: o,
            subscriptionPlan: d,
            storeListing: c,
        } = (function (e, t) {
            let { data: n } = eZ(e),
                i = n?.sku,
                l = n?.subscriptionPlan,
                s = n?.storeListing,
                { data: r } = eX(e, i?.application?.id ?? i?.applicationId);
            return { parentSku: r, sku: i?.applicationId === t ? i : null, storeListing: s, subscriptionPlan: l };
        })(i, t.id),
        m = (0, u.bG)([L.A], () => L.A.getBasicChannel(l.channel_id)?.guild_id, [l]),
        g = r.useMemo(() => (0, eF.A)(t, 45), [t]),
        p = (0, ez.G)(t.id),
        { openModal: A, subscriptionPurchaseButtonState: f } = (0, eD.A)({ skuId: i, initialSubscribeForGuild: m });
    if (!p || null == o) return null;
    let x = o.type === es.Puh.SUBSCRIPTION,
        I = !!x && (0, eO.bg)(o.flags);
    function E() {
        (0, h.mM)(async () => {
            let { default: e } = await Promise.all([
                n.e(538855),
                n.e(406322),
                n.e(309702),
                n.e(168031),
                n.e(99534),
                n.e(320428),
            ]).then(n.bind(n, 719847));
            return (n) =>
                (0, s.jsx)(e, { transitionState: n.transitionState, onClose: n.onClose, appId: t.id, guildId: m });
        });
    }
    let v = () => {
            (0, h.mM)(async () => {
                let e = x ? (await Promise.resolve().then(n.bind(n, 168393))).SubscriptionDetailsModal : null,
                    l = x ? null : (await Promise.resolve().then(n.bind(n, 963179))).ItemDetailsModal;
                return (n) => {
                    function r() {
                        (n.onClose(), E());
                    }
                    return null != e && null != a
                        ? (0, s.jsx)(e, {
                              transitionState: n.transitionState,
                              appId: t.id,
                              skuId: o.id,
                              guildId: m,
                              subscriptionType: I ? "user" : "guild",
                              onClose: n.onClose,
                              onHeaderTitleClick: r,
                          })
                        : null != l
                          ? (0, s.jsx)(l, {
                                transitionState: n.transitionState,
                                appId: t.id,
                                skuId: i,
                                onClose: n.onClose,
                                onHeaderTitleClick: r,
                            })
                          : null;
                };
            });
        },
        C = x
            ? I
                ? (0, s.jsxs)(s.Fragment, {
                      children: [
                          (0, s.jsx)(j.UserIcon, { size: "custom", width: 12, height: 12 }),
                          " ",
                          z.intl.string(z.t.wnifjC),
                      ],
                  })
                : (0, s.jsxs)(s.Fragment, {
                      children: [
                          (0, s.jsx)(eb.ServerIcon, { size: "custom", width: 12, height: 12 }),
                          " ",
                          z.intl.string(z.t.NRC3ar),
                      ],
                  })
            : c?.description?.trim();
    function _() {
        null != o &&
            eH.default.track(es.HAw.STOREFRONT_SKU_MESSAGE_EMBED_CLICKED, {
                application_id: t.id,
                sku_id: o.id,
                area: "purchase_button",
            });
    }
    return (
        "" === C && (C = void 0),
        (0, s.jsx)(eQ, {
            appName: t.name,
            title: o.name,
            description: C,
            link: `${location.protocol}//${location.host}${es.BVt.GLOBAL_DISCOVERY_APPS_PROFILE_SECTION(t.id, eW.GlobalDiscoveryAppsSections.STORE)}`,
            onLinkCopy: function () {
                (0, eY.K)(t.id, eY.C.SKU_EMBED, i);
            },
            iconSrc: g,
            onIconClick: function () {
                null != o &&
                    (E(),
                    eH.default.track(es.HAw.STOREFRONT_SKU_MESSAGE_EMBED_CLICKED, {
                        application_id: t.id,
                        sku_id: o.id,
                        area: "app_icon",
                    }));
            },
            children: (0, s.jsxs)("div", {
                className: eJ.w,
                children: [
                    (0, s.jsx)(eh.$, {
                        variant: "secondary",
                        onClick: function () {
                            null != o &&
                                (v(),
                                eH.default.track(es.HAw.STOREFRONT_SKU_MESSAGE_EMBED_CLICKED, {
                                    application_id: t.id,
                                    sku_id: o.id,
                                    area: "view_details",
                                }));
                        },
                        text: z.intl.string(z.t.DXYfjO),
                    }),
                    x
                        ? null != d
                            ? (0, s.jsx)(eK.rc, {
                                  onClick: A,
                                  appId: t.id,
                                  subscriptionType: I ? "user" : "guild",
                                  skuId: o.id,
                                  icon: eT.ShopIcon,
                                  onHasClicked: _,
                                  subscriptionPlan: d,
                                  state: f,
                              })
                            : (0, s.jsx)(eh.$, { variant: "primary", text: z.intl.string(z.t.uuzaAK), onClick: v })
                        : (0, s.jsx)(eK.$P, { appId: t.id, sku: o, icon: eT.ShopIcon, onHasClicked: _ }),
                ],
            }),
        })
    );
}
function eQ(e) {
    let { appName: t, title: n, description: i, link: l, iconSrc: r, onIconClick: a, onLinkCopy: o, children: d } = e;
    return (0, s.jsxs)("div", {
        className: eJ.iE,
        children: [
            (0, s.jsxs)("div", {
                className: eJ.wx,
                children: [
                    (0, s.jsxs)("div", {
                        className: eJ.qd,
                        children: [
                            (0, s.jsx)(eT.ShopIcon, { size: "xxs" }),
                            (0, s.jsx)(p.E, { variant: "body-sm/medium", color: "text-muted", children: t }),
                        ],
                    }),
                    eV.p5 &&
                        (0, s.jsx)(eS.K, {
                            "aria-label": z.intl.string(z.t.WqhZss),
                            icon: () => (0, s.jsx)(ek.LinkIcon, { size: "xs" }),
                            size: "sm",
                            onClick: () => {
                                (0, eV.C)(l, () => {
                                    ((0, eR.P0)({ text: z.intl.string(z.t["L/PwZf"]), variant: "success" }), o());
                                });
                            },
                            variant: "icon-only",
                        }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: eJ.Qs,
                children: [
                    (0, s.jsxs)("div", {
                        className: eJ.oB,
                        children: [
                            null != r &&
                                (0, s.jsx)(eL.D, {
                                    onClick: a,
                                    children: (0, s.jsx)("img", { src: r.href, alt: "", className: eJ.Z2 }),
                                }),
                            (0, s.jsxs)("div", {
                                className: eJ.Tf,
                                style: null == i ? { justifyContent: "space-evenly" } : void 0,
                                children: [
                                    (0, s.jsx)(p.E, { variant: "heading-sm/semibold", tag: "div", children: n }),
                                    null != i &&
                                        (0, s.jsx)(p.E, {
                                            variant: "heading-sm/medium",
                                            color: "text-muted",
                                            tag: "div",
                                            className: eJ.h_,
                                            children: i,
                                        }),
                                ],
                            }),
                        ],
                    }),
                    d,
                ],
            }),
        ],
    });
}
var e0 = n(116653),
    e1 = n(613412),
    e2 = n(139286);
function e3(e) {
    let { application: t, message: n } = e,
        { analyticsLocations: i } = (0, x.Ay)(f.A.APP_OAUTH2_LINK_EMBED),
        l = r.useCallback(() => {
            (0, e2.x)({
                type: e1.ImpressionTypes.VIEW,
                name: e1.ImpressionNames.APP_OAUTH2_LINK_EMBED,
                properties: { application_id: t.id },
            });
        }, [t.id]);
    return (0, G.A)(t)
        ? (0, s.jsx)(x.f5, {
              value: i,
              children: (0, s.jsx)(ee, { app: t, linkType: $.J.OAUTH, onView: l, message: n }),
          })
        : null;
}
var e5 = n(778492),
    e6 = n(534514),
    e4 = n(285796),
    e9 = n(857182),
    e8 = n(506774),
    e7 = n(73153),
    te = n(576705),
    tt = n(812930);
let tn = "ChannelFollowingBumpChannels",
    ti = new Set(),
    tl = new Set();
class ts extends u.Ay.Store {
    static displayName = "ChannelFollowingPublishBumpStore";
    initialize() {
        (this.waitFor(R.default, L.A, te.A, O.default), (ti = new Set(e8.w.get(tn))));
    }
    shouldShowBump(e) {
        return tl.has(e);
    }
}
let tr = new ts(e7.h, {
    MESSAGE_CREATE: function (e) {
        let { channelId: t, message: n, optimistic: i } = e;
        if (i || ti.has(t)) return !1;
        let l = L.A.getChannel(t),
            s = O.default.getCurrentUser(),
            r = null != s && n.author?.id === s.id;
        if (
            !(
                null != l &&
                l.type === es.rbe.GUILD_ANNOUNCEMENT &&
                (0, tt.A)(n) &&
                te.A.can(es.xBc.SEND_MESSAGES, l) &&
                (r || te.A.can(es.xBc.MANAGE_MESSAGES, l)) &&
                !c.Lt(Number(n.flags), es.pr7.CROSSPOSTED)
            )
        )
            return !1;
        tl.add(n.id);
    },
    MESSAGE_UPDATE: function (e) {
        let { message: t } = e;
        tl.has(t.id) && c.Lt(Number(t.flags), es.pr7.CROSSPOSTED) && tl.delete(t.id);
    },
    CHANNEL_SELECT: function (e) {
        tl.clear();
    },
    CHANNEL_FOLLOWING_PUBLISH_BUMP_DISMISSED: function (e) {
        let { messageId: t } = e;
        tl.delete(t);
    },
    CHANNEL_FOLLOWING_PUBLISH_BUMP_HIDE_PERMANENTLY: function (e) {
        let { channelId: t } = e;
        (ti.add(t), e8.w.set(tn, ti), tl.clear());
    },
});
var ta = n(419056),
    to = n(732929);
let td = function (e) {
    let { channelId: t, messageId: n } = e,
        i = (0, u.bG)([tr], () => tr.shouldShowBump(n), [n]),
        l = r.useCallback(() => {
            (e9.A.dismissPublishBump(n), (0, ta.A)(t, n));
        }, [t, n]),
        a = r.useCallback(() => {
            e9.A.dismissPublishBump(n);
        }, [n]),
        o = r.useCallback(() => {
            e9.A.permanentlyHidePublishBump(t);
        }, [t]);
    return i
        ? (0, s.jsxs)("div", {
              className: to.kL,
              children: [
                  (0, s.jsxs)("div", {
                      className: to.mp,
                      children: [
                          (0, s.jsx)(e5.AnnouncementsIcon, { size: "xs", color: "currentColor", className: to.Kk }),
                          (0, s.jsx)(e6.D, {
                              variant: "heading-xs/medium",
                              className: to.dS,
                              children: z.intl.string(z.t.hasZoU),
                          }),
                          (0, s.jsx)(p.E, {
                              color: "text-brand",
                              className: to.mk,
                              variant: "body-sm/normal",
                              children: (0, s.jsx)(eL.D, { onClick: l, children: z.intl.string(z.t.MFGE51) }),
                          }),
                          (0, s.jsx)(eL.D, {
                              onClick: a,
                              children: (0, s.jsx)(e4.CircleXIcon, {
                                  size: "xs",
                                  color: "currentColor",
                                  className: to.ut,
                              }),
                          }),
                      ],
                  }),
                  (0, s.jsx)(p.E, {
                      color: "text-muted",
                      className: to.qx,
                      variant: "body-sm/normal",
                      children: (0, s.jsx)(eL.D, { onClick: o, children: z.intl.string(z.t.efSkDm) }),
                  }),
              ],
          })
        : null;
};
var tc = n(976397),
    tu = n(435558),
    tm = n.n(tu),
    th = n(239947),
    tg = n(403581),
    tp = n(97808),
    tA = n(778712),
    tf = n(520117),
    tx = n(793943),
    tI = n(763754),
    tE = n(973654),
    tv = n(467135),
    tC = n(644235),
    t_ = n(162772),
    tj = n(40694),
    tN = n(988986);
function ty(e) {
    return e.map((e) => `#${e}`);
}
function tb(e) {
    let { message: t } = e,
        { sharedClientTheme: n } = t,
        { setAll: i } = (0, tv.k)();
    return void 0 === n
        ? null
        : (0, s.jsxs)("div", {
              className: tN.kL,
              children: [
                  (0, s.jsx)(tT, { message: t }),
                  (0, s.jsx)(eh.$, {
                      text: z.intl.string(z.t.SKNnqq),
                      fullWidth: !0,
                      variant: "primary",
                      onClick: () => {
                          (eH.default.track(es.HAw.CUSTOM_THEME_SHARE_PREVIEWED, {}),
                              (0, tx.nf)(tx.HP.CUSTOM_THEME, { from: tx.xv.SHARE_MESSAGE }),
                              i({
                                  colors: ty(n.colors),
                                  chassisMixAmount: n.base_mix,
                                  gradientAngle: n.gradient_angle,
                              }),
                              (0, tE.GQ)((0, tC.PC)(n.base_theme)));
                      },
                  }),
              ],
          });
}
function tT(e) {
    var t, n, i, l;
    let { message: a } = e,
        { sharedClientTheme: o } = a,
        d = (0, tI.Ay)(a),
        c = r.useMemo(
            () =>
                (0, tu.once)(() => {
                    (0, e2.x)({ type: e1.ImpressionTypes.VIEW, name: th.IJ.CUSTOM_THEME_SHARE, properties: {} });
                }),
            [],
        ),
        u = (0, tf.A)({
            onVisible: () => {
                c();
            },
            threshold: 1,
            minTimeVisibleMs: 200,
        }),
        m = r.useMemo(() => (void 0 === o ? "" : (0, t_.V9)(ty(o.colors), o.gradient_angle ?? 0)), [o]);
    return void 0 === o
        ? null
        : (0, s.jsxs)("div", {
              className: tN.pS,
              ref: u,
              children: [
                  (0, s.jsx)("div", { className: tN.sl, style: { background: `${m}` } }),
                  (0, s.jsxs)("div", {
                      className: tN.Ix,
                      children: [
                          (0, s.jsxs)(e6.D, {
                              variant: "heading-sm/semibold",
                              className: tN.qP,
                              children: [z.intl.string(tj.default.KSBBpC), " ", (0, s.jsx)(tg.NitroWheelIcon, {})],
                          }),
                          (0, s.jsx)(p.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              className: tN.Tb,
                              children:
                                  ((t = `${z.intl.format(tj.default.fQPSEf, { username: "__USERNAME__" })}`),
                                  (n = a.author),
                                  (i = d.nick),
                                  (l = d.guildId),
                                  t
                                      .split(" ")
                                      .map((e, t) =>
                                          "__USERNAME__" !== e
                                              ? (0, s.jsxs)(r.Fragment, { children: [e, " "] }, t)
                                              : (0, s.jsxs)(
                                                    "span",
                                                    {
                                                        className: tN.H,
                                                        children: [
                                                            (0, s.jsx)(tp.eu, {
                                                                "aria-label": i,
                                                                src: n.getAvatarURL(l, 20),
                                                                size: tA._3.SIZE_20,
                                                            }),
                                                            " ",
                                                            i,
                                                            " ",
                                                        ],
                                                    },
                                                    t,
                                                ),
                                      )),
                          }),
                      ],
                  }),
              ],
          });
}
var tS = n(76349),
    tk = n(167189),
    tR = n(758836);
let tL = new Set(Object.values(tR.G2).filter((e) => e !== tR.G2.COLLECTION_INDEX));
var tM = n(115560),
    tP = n(172218),
    tO = n(612324),
    tD = n(575593),
    tG = n(318254),
    tU = n(890856),
    tw = n(866665),
    tB = n(825484),
    tH = n(289873),
    tV = n(444927),
    tF = n(713517),
    tY = n(427209),
    tz = n(44120),
    tK = n(821925),
    tW = n(744082),
    tJ = n(309954),
    tZ = n(652165),
    tX = n(927578),
    tq = n(580630),
    t$ = n(969935),
    tQ = n(857512),
    t0 = n(4227),
    t1 = n(298072),
    t2 = n(993408),
    t3 = n(313217),
    t5 = n(682301),
    t6 = n(841702),
    t4 = n(466459),
    t9 = n(777829),
    t8 = n(859587),
    t7 = n(918838),
    ne = n(623373),
    nt = n(536572),
    nn = n(60831),
    ni = n(856383);
class nl extends r.Component {
    state = { hasError: !1 };
    static getDerivedStateFromError() {
        return { hasError: !0 };
    }
    componentDidCatch(e) {
        ni.A.captureException(e);
    }
    render() {
        return this.state.hasError ? null : this.props.children;
    }
}
var ns = n(142901),
    nr = n(722258),
    na = n(268959),
    no = n(387945),
    nd = n(601938),
    nc = n(140877),
    nu = n(561769),
    nm = n(784054),
    nh = n(301198),
    ng = n(540737),
    np = n(927813);
let nA = 10 * np.A.Millis.MINUTE,
    nf = new (class {
        capacity;
        refillTokensPerMs;
        now;
        tokens;
        lastRefillAt;
        constructor({ capacity: e, refillTokensPerMs: t, now: n = Date.now }) {
            ((this.capacity = e),
                (this.refillTokensPerMs = t),
                (this.now = n),
                (this.tokens = e),
                (this.lastRefillAt = n()));
        }
        refill() {
            let e = this.now(),
                t = e - this.lastRefillAt;
            t <= 0 ||
                ((this.tokens = Math.min(this.capacity, this.tokens + t * this.refillTokensPerMs)),
                (this.lastRefillAt = e));
        }
        tryTake() {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            return (this.refill(), this.tokens >= e && ((this.tokens -= e), !0));
        }
        getMsUntilAvailable() {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            return (this.refill(), this.tokens >= e) ? 0 : Math.ceil((e - this.tokens) / this.refillTokensPerMs);
        }
    })({ capacity: 10, refillTokensPerMs: 5e-4 }),
    nx = new Set(),
    nI = new Map(),
    nE = null;
function nv(e) {
    let t = nI.get(e);
    return null != t && Date.now() - t < nA;
}
var nC = n(347722),
    n_ = n(935094),
    nj = n(57020),
    nN = n(61750),
    ny = n(521e3),
    nb = n(682901),
    nT = n(278324);
function nS() {
    return ((0, t6.b5)(), null);
}
function nk(e) {
    let { disableFetch: t } = e;
    return ((0, tJ.W)({ disableFetch: t }), null);
}
function nR(e) {
    let { product: t, hasShopDiscount: n, analyticsLocations: i } = e,
        { shouldCheckoutWithOrbs: l, checkoutEligiblePrices: a } = (0, nj.F)({ product: t, hasShopDiscount: n }),
        o = a[0],
        d = t.skuId,
        c = r.useCallback(() => {
            l
                ? (0, tZ.B4)({
                      skuId: d,
                      analyticsLocations: i,
                      onComplete: (e) => {
                          ((0, t$.gB)(),
                              (0, nN.A)({
                                  product: t,
                                  analyticsLocations: i,
                                  itemConsumed: e?.entitlements?.[0]?.consumed,
                                  purchaseType: tR.gs.ORB,
                              }));
                      },
                  })
                : (0, tz.A)({
                      skuId: d,
                      analyticsLocations: i,
                      onClose: (e) => {
                          e && (0, t$.gB)();
                      },
                  });
        }, [t, d, l, i]);
    if (null == o) return null;
    let u = l
        ? z.intl.format(z.t.JC15qj, {
              orbPrice: o.amount,
              orbIconHook: () => (0, s.jsx)(tG.OrbsIcon, { className: nT.fN, size: "sm", color: "currentColor" }),
          })
        : z.intl.formatToPlainString(z.t["cNSL/j"], { price: (0, tq.$g)(o.amount, o.currency) });
    return (0, s.jsx)(eh.$, { variant: "primary", onClick: c, text: u, fullWidth: !0 });
}
function nL(e) {
    let { product: t, skuId: n, tab: i, channel: l } = e,
        { analyticsLocations: a } = (0, x.Ay)(),
        d = (0, u.bG)([O.default], () => O.default.getCurrentUser()),
        c = (0, t3.s)("collectibles_shop_product_details_embed");
    (0, tW.A)(c ? es.FYj : void 0);
    let m = r.useRef(null),
        { isHoveringOrFocusing: h } = (0, tF.A)(m),
        g = r.useRef(null),
        p = (0, t7.U)(t),
        A = (0, tO.A)(g, p);
    (0, t8.x)(h, t);
    let { previewingVariantIndex: f, handleEntering: I, handleLeaving: E } = (0, n_.f)(t),
        v = r.useRef(!1);
    r.useEffect(() => {
        if (v.current || !(0, ne.B1)(t)) return;
        let e = t.variants.findIndex((e) => e.skuId === n);
        (e > -1 && (0, t1.n)(t, e), (v.current = !0));
    }, [t, n]);
    let C = (0, t1.Q)(t),
        _ = (0, ne.B1)(t) ? (t.variants[C] ?? t) : t,
        j = _.skuId,
        { isPurchased: N, isPartiallyOwnedBundle: y } = (0, t4.h)(_),
        b = (0, u.bG)([t0.A], () => t0.A.hasPreviouslyFetched || null != t0.A.fetchError),
        T = (0, u.bG)([O.default], () => {
            if (!l.isDM() || null == l.recipients) return;
            let e = O.default.getCurrentUser()?.id,
                t = l.recipients.find((t) => t !== e) ?? l.recipients[0];
            return null != t ? (O.default.getUser(t) ?? void 0) : void 0;
        }),
        S = (0, nC.X)(_),
        k = (0, t9.f)({ product: t, analyticsLocations: a }),
        R = (0, nn.G)({
            skuId: j,
            product: _,
            productName: (0, nt.VG)(_),
            tab: i,
            source: "collectibles-shop-embed",
            onTrackClick: k,
        }),
        L = r.useCallback(
            (e) => {
                (e.stopPropagation(), R());
            },
            [R],
        ),
        M = r.useCallback(() => {
            (0, nr.B)({ skuId: j, tab: i, analyticsLocations: a });
        }, [j, i, a]),
        P = r.useMemo(() => ({ maxVariantsToShow: 4, onClick: M }), [M]),
        D = r.useMemo(() => ({ productOverride: t, flattenProductVariants: !0 }), [t]),
        G = null != d && tX.Ay.canUseShopDiscounts(d),
        U = b && !N && !y && !(0, t2.G0)(_),
        w = (0, s.jsx)(eh.$, { variant: "secondary", onClick: M, text: z.intl.string(z.t.KLBTgF), fullWidth: !0 }),
        B = U ? (0, s.jsx)(nR, { product: _, hasShopDiscount: G, analyticsLocations: a }) : null,
        H = S
            ? (0, s.jsx)(ns.A, {
                  primary: !0,
                  product: t,
                  selectedVariantIndex: C,
                  giftRecipient: T,
                  giftingOrigin: nb.vQ.SHOP_PAGE,
              })
            : null;
    return (0, s.jsxs)("div", {
        ref: m,
        className: nT.kL,
        children: [
            (0, s.jsx)(nS, {}),
            (0, s.jsx)(nk, { disableFetch: !(0, ne.Vx)(_) }),
            (0, s.jsxs)(nu.v3.Provider, {
                value: D,
                children: [
                    (0, s.jsx)(ny.vf.Provider, {
                        value: (0, ny.$c)(t.skuId) ? g : null,
                        children: (0, s.jsxs)(tU.s, {
                            ref: A,
                            onClick: M,
                            "aria-label": (0, nt.s7)(_),
                            className: nT.xX,
                            children: [
                                t.type === tD.R.BUNDLE &&
                                    t.previewAssets?.bgStatic != null &&
                                    (0, s.jsx)("img", { className: nT.fB, src: t.previewAssets.bgStatic, alt: "" }),
                                (0, s.jsx)("div", {
                                    className: nT.VH,
                                    children: (0, s.jsx)(nd.A, { skuId: n, isCardHovered: h, overrideVariantIndex: f }),
                                }),
                                (0, s.jsxs)("div", {
                                    className: nT.GJ,
                                    children: [
                                        (0, s.jsx)(na.A, { skuId: n }),
                                        (0, s.jsxs)("div", {
                                            className: nT.gj,
                                            children: [
                                                (0, s.jsx)(tw.m, {
                                                    text: z.intl.string(z.t.RDE0Sc),
                                                    ariaHidden: !0,
                                                    children: (0, s.jsx)(eL.D, {
                                                        "aria-label": z.intl.string(z.t.Ej3B3Y),
                                                        onClick: L,
                                                        className: o()(nT.VD, { [nT.Hk]: !h }),
                                                        children: (0, s.jsx)(tY.A, {
                                                            size: "refresh_sm",
                                                            color: "currentColor",
                                                        }),
                                                    }),
                                                }),
                                                (0, s.jsx)(nh.R, {
                                                    product: t,
                                                    selectedVariantIndex: C,
                                                    isCardHovered: h,
                                                    onTrackClick: k,
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    }),
                    (0, s.jsxs)("div", {
                        className: nT.zH,
                        children: [
                            (0, s.jsxs)("div", {
                                className: nT.pq,
                                children: [
                                    (0, s.jsx)(no.A, { skuId: n }),
                                    (0, s.jsxs)("div", {
                                        className: nT.y3,
                                        children: [
                                            (0, s.jsx)(nc.A, { skuId: n }),
                                            (0, s.jsx)(nm.A, {
                                                skuId: n,
                                                isCollapsed: !h,
                                                onVariantEnter: I,
                                                onVariantExit: E,
                                                overflowProps: P,
                                                onTrackClick: k,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, s.jsxs)(tB.e, { wrap: !1, fullWidth: !0, children: [w, B, H] }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
let nM = { rootMargin: "200px" };
function nP(e) {
    let {
            product: t,
            category: n,
            state: i,
        } = (0, t5.IK)(e.skuId, { needsCategory: !0, seedCategoryStore: !0, shouldFetchProduct: !1 }),
        l = (0, u.bG)([tK.A], () => tK.A.getFetchStateForSku(e.skuId)),
        a = (0, tV.A)(() => ({ cardId: (0, tM.A)() })),
        [o, d] = r.useState(!1),
        c = (0, tP.B)(
            r.useCallback((e) => {
                e.isIntersecting && d(!0);
            }, []),
            nM,
            "loading" === i && !o,
        );
    return (r.useEffect(() => {
        var t;
        o &&
            "loading" === i &&
            !("" === (t = e.skuId) || nx.has(t) || nv(t)) &&
            !(nx.size >= 50) &&
            (0, ng.jn)(t) &&
            (nx.add(t),
            (function e(t) {
                null == nE &&
                    (nE = setTimeout(() => {
                        ((nE = null),
                            (function () {
                                for (let e of [...nx]) (nv(e) || !(0, ng.jn)(e)) && nx.delete(e);
                                if (0 === nx.size) return;
                                let t = [];
                                for (let e of nx) {
                                    if (t.length >= 50 || !nf.tryTake()) break;
                                    (t.push(e),
                                        nx.delete(e),
                                        (function (e) {
                                            if ((nI.set(e, Date.now()), nI.size > 2e3)) {
                                                let e = nI.keys().next().value;
                                                null != e && nI.delete(e);
                                            }
                                        })(e));
                                }
                                (t.length > 0 && (0, ng.tu)({ skuIds: t }),
                                    nx.size > 0 && e(Math.max(nf.getMsUntilAvailable(), 300)));
                            })());
                    }, t));
            })(300));
    }, [o, i, e.skuId]),
    "loading" === i)
        ? null == t && "loading" !== l && nv(e.skuId)
            ? null
            : (0, s.jsx)("div", {
                  ref: c,
                  className: nT.kL,
                  children: (0, s.jsx)("div", { className: nT.dc, children: (0, s.jsx)(tH.y, {}) }),
              })
        : "ready" === i &&
            null != t &&
            null != n &&
            n.products.some((t) => t.skuId === e.skuId || (t.variants ?? []).some((t) => t.skuId === e.skuId))
          ? (0, s.jsx)(tQ.R9, { newValue: a, children: (0, s.jsx)(nL, { ...e, product: t }) })
          : null;
}
function nO(e) {
    return (0, s.jsx)(nl, { children: (0, s.jsx)(nP, { ...e }) });
}
var nD = n(729160);
(n(323874), n(14289), n(35956));
var nG = n(194261),
    nU = n(631030),
    nw = n(967165),
    nB = n(499466),
    nH = n(18112),
    nV = n(400880),
    nF = n(258576),
    nY = n(471066);
function nz(e) {
    return (0, nB.TW)("ConjureProjectLinkEmbed") ? (0, s.jsx)(nK, { ...e }) : null;
}
function nK(e) {
    let { applicationId: t, guildId: n, channelId: i, ticket: l = null } = e,
        r = (0, nH.A)(t, l);
    switch (r.type) {
        case "loading":
        case "unavailable":
            return null;
        case "no_access":
        case "expired":
            return (0, s.jsx)("div", {
                className: nY.N,
                children: (0, s.jsxs)("div", {
                    className: nY.l,
                    children: [
                        (0, s.jsx)(nG.LockIcon, { size: "sm", color: "currentColor", "aria-hidden": !0 }),
                        (0, s.jsx)(p.E, {
                            variant: "body-sm/medium",
                            color: "text-muted",
                            children: z.intl.string("expired" === r.type ? nF.default.wahvH2 : nF.default.mQma36),
                        }),
                    ],
                }),
            });
        case "info_only":
            return (0, s.jsx)(nJ, {
                application: r.application,
                project: null,
                guildId: n,
                linkRemix: { project: null, ticket: l },
                notice: (0, s.jsx)(p.E, {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    children: z.intl.string(nF.default["2DSRxV"]),
                }),
            });
        case "ready":
            return (0, s.jsx)(nJ, {
                application: r.application,
                project: r.project,
                guildId: n,
                linkRemix: { project: r.canRemix ? r.project : null, ticket: l },
                openAppButton: (0, s.jsx)(nV.A, {
                    project: r.project,
                    application: r.application,
                    guildId: n,
                    channelId: i,
                }),
            });
    }
}
function nW() {}
function nJ(e) {
    let { application: t, project: n, guildId: i, linkRemix: l, notice: r, openAppButton: a } = e,
        { owner: o, isSettled: d } = (0, nU.A)(n, !0);
    return (0, s.jsx)(nw.s, {
        application: t,
        creator: o,
        remixProject: null,
        showCreator: null != n && !(d && null == o),
        notice: r,
        guildId: i,
        linkRemix: l,
        openAppButton: a,
        onClose: nW,
    });
}
var nZ = n(646514),
    nX = n(696986),
    nq = n(149468),
    n$ = n(682163),
    nQ = n(250627),
    n0 = n(871109),
    n1 = n(599941),
    n2 = n(362280),
    n3 = n(202501),
    n5 = n(71393),
    n6 = n(620632),
    n4 = n(254160),
    n9 = n(371794);
let n8 = new Map(),
    n7 = new Set(),
    ie = 0,
    it = 0,
    ii = new AbortController(),
    il = new Set();
function is() {
    return it;
}
function ir(e) {
    return (
        il.add(e),
        () => {
            il.delete(e);
        }
    );
}
(e7.h.subscribe("LOGOUT", () => {
    (ie++, ii.abort(), (ii = new AbortController()), n8.clear(), n7.clear());
}),
    e7.h.subscribe("CONNECTION_OPEN", () => {
        (it++, il.forEach((e) => e()));
    }));
var ia = n(43136),
    io = n(575926),
    id = n(775429);
function ic(e) {
    let { guildId: t } = e,
        n = (0, u.bG)([n5.A], () => n5.A.getGuild(t)),
        i = null != n,
        l = (0, n1.Tq)(t),
        a = r.useSyncExternalStore(ir, is),
        d = (0, nQ.fZ)(t, { publishedOnly: !0 }),
        c = (0, u.bG)(
            [n0.A],
            () => (n0.A.hasLoadedGuildProductsForGuild(t) ? n0.A.getGuildProductsRevision(t) : null),
            [t],
        ),
        [m, h] = r.useState(null);
    r.useEffect(() => {
        if (!i) return;
        let e = !1;
        return (
            !(async function () {
                let n = await (function (e) {
                    let t = n8.get(e);
                    if (null != t && ("loaded" !== t.status || t.connection === it)) return t.promise;
                    if (!n7.has(e)) {
                        if (n7.size >= 50) return Promise.resolve(null);
                        n7.add(e);
                    }
                    let n = { promise: Promise.resolve(null), status: "pending", connection: it };
                    return (
                        (n.promise = (async function (e, t) {
                            let n = ie,
                                { signal: i } = ii;
                            for (;;) {
                                let l = it;
                                try {
                                    let s = await (0, n4.fZ)(
                                        () =>
                                            (async function (e, t) {
                                                let { body: n } = await n6.Bo.get({
                                                    url: es.Rsh.GUILD_ROLE_SUBSCRIPTIONS_SETTINGS(e),
                                                    signal: t,
                                                    failImmediatelyWhenRateLimited: !0,
                                                    rejectWithError: !1,
                                                });
                                                return n;
                                            })(e, i),
                                        i,
                                    );
                                    if (n !== ie) return null;
                                    l === it &&
                                        e7.h.dispatch({
                                            type: "GUILD_ROLE_SUBSCRIPTIONS_UPDATE_SUBSCRIPTIONS_SETTINGS",
                                            settings: s,
                                        });
                                    let r = null,
                                        a = 0;
                                    try {
                                        r = await (0, n4.fZ)(
                                            () => (
                                                (a = n0.A.getGuildProductsRevision(e)),
                                                (async function (e, t) {
                                                    let { body: n } = await (0, n9.aP)(
                                                            {
                                                                url: es.Rsh.GUILD_PRODUCT_LISTINGS(e),
                                                                signal: t,
                                                                failImmediatelyWhenRateLimited: !0,
                                                                rejectWithError: !1,
                                                            },
                                                            !1,
                                                        ),
                                                        i = n?.listings;
                                                    if (!Array.isArray(i))
                                                        throw Error("Unexpected guild product listings response");
                                                    return i.filter((e) => e.published);
                                                })(e, i)
                                            ),
                                            i,
                                        );
                                    } catch {}
                                    if (n !== ie) return null;
                                    if (l !== it) continue;
                                    return (
                                        (t.connection = l),
                                        (t.status = null != r ? "loaded" : "failed"),
                                        { listings: r, storeRevision: a }
                                    );
                                } catch {
                                    if (n === ie && !i.aborted && l !== it) continue;
                                    return ((t.status = "failed"), null);
                                }
                            }
                        })(e, n)),
                        n8.set(e, n),
                        n.promise
                    );
                })(t);
                e || h({ guildId: t, result: n });
            })(),
            () => {
                e = !0;
            }
        );
    }, [t, i, a]);
    let g = m?.guildId !== t,
        A = g ? null : m?.result,
        f = A?.listings != null && (null == c || c <= A.storeRevision) ? A.listings : d,
        x = r.useCallback(async () => {
            (eH.default.track(es.HAw.GUILD_SHOP_EMBED_CLICKED, { ...(0, nq.H$)(t) }),
                await (0, n2.A)(es.BVt.SERVER_SHOP(t)));
        }, [t]);
    (0, e2.A)(
        { type: e1.ImpressionTypes.VIEW, name: e1.ImpressionNames.GUILD_SHOP_EMBED },
        { disableTrack: null == n },
    );
    let I = f.length > 0 ? new Date(Math.min(...f.map((e) => Date.parse(e.published_at)))) : void 0;
    return null == n
        ? null
        : g
          ? (0, s.jsx)("div", { className: o()(id.lm, id.dc), children: (0, s.jsx)(tH.y, {}) })
          : null == l
            ? null
            : (0, s.jsxs)("div", {
                  className: id.lm,
                  children: [
                      (0, s.jsx)(ia.C, { coverImageAsset: l.cover_image_asset ?? null }),
                      (0, s.jsx)(nX.h, { size: 16 }),
                      (0, s.jsxs)("div", {
                          className: id.qs,
                          children: [
                              (0, s.jsx)(io.h, {
                                  height: "16px",
                                  width: "16px",
                                  color: nZ.A.colors.INTERACTIVE_TEXT_DEFAULT.css,
                              }),
                              (0, s.jsx)(e6.D, {
                                  variant: "heading-xs/semibold",
                                  color: "interactive-text-default",
                                  className: id.Nl,
                                  children: z.intl.string(z.t.al5EXL),
                              }),
                          ],
                      }),
                      (0, s.jsx)(nX.h, { size: 16 }),
                      (0, s.jsx)(e6.D, {
                          variant: "heading-sm/semibold",
                          color: "text-default",
                          children: z.intl.format(z.t.NZeik9, { guildName: n.name }),
                      }),
                      (0, s.jsx)(nX.h, { size: 4 }),
                      (0, s.jsx)(p.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          lineClamp: 2,
                          children: l.description,
                      }),
                      (0, s.jsx)(nX.h, { size: 16 }),
                      (0, s.jsx)(n3.A, {}),
                      (0, s.jsx)(nX.h, { size: 16 }),
                      (0, s.jsxs)("div", {
                          className: id.kS,
                          children: [
                              (0, s.jsx)(n$.Ay, { guild: n }),
                              (0, s.jsxs)("ul", {
                                  className: id.q6,
                                  children: [
                                      (0, s.jsx)("li", {
                                          children: (0, s.jsx)(p.E, {
                                              variant: "body-sm/normal",
                                              color: "text-muted",
                                              children: z.intl.format(z.t.tKZNlb, { listingCount: f.length }),
                                          }),
                                      }),
                                      null != I &&
                                          (0, s.jsx)("li", {
                                              children: (0, s.jsx)(p.E, {
                                                  variant: "body-sm/normal",
                                                  color: "text-muted",
                                                  children: z.intl.format(z.t["kXr8+b"], {
                                                      createdYear: I.getFullYear(),
                                                  }),
                                              }),
                                          }),
                                  ],
                              }),
                              (0, s.jsx)("div", {
                                  className: id.$h,
                                  children: (0, s.jsx)(eh.$, {
                                      onClick: x,
                                      icon: io.A,
                                      text: z.intl.string(z.t.jXx1CC),
                                  }),
                              }),
                          ],
                      }),
                  ],
              });
}
var iu = n(390248),
    im = n(282108),
    ih = n(33358),
    ig = n(885574),
    ip = n(874840);
function iA(e) {
    let { message: t } = e;
    return (0, s.jsxs)(eL.D, {
        onClick: function () {
            (0, h.mM)(async () => {
                let { default: e } = await Promise.all([n.e(377804), n.e(486381), n.e(635270)]).then(n.bind(n, 743461));
                return (n) => (0, s.jsx)(e, { channelId: t.channel_id, messageId: t.id, ...n });
            });
        },
        className: ip.L,
        children: [
            (0, s.jsx)(ig.CircleInformationIcon, { size: "xs", color: "currentColor" }),
            (0, s.jsx)(p.E, { variant: "body-xs/normal", className: ip.m, children: z.intl.string(z.t["2aXnfa"]) }),
        ],
    });
}
var ix = n(974875),
    iI = n(705833);
function iE(e) {
    let { messageId: t, channelId: n } = e,
        i = (0, u.bG)([iI.A], () => iI.A.canSubmitFpReport(t)),
        l = r.useCallback(() => {
            (0, ix.Q)(n, t);
        }, [n, t]);
    return (0, s.jsx)(eh.$, { variant: "secondary", text: z.intl.string(z.t["4q1Elf"]), onClick: l, disabled: !i });
}
var iv = n(320448),
    iC = n(958340),
    i_ = n(384231),
    ij = n(959698),
    iN = n(74096),
    iy = n(538355),
    ib = n(253932),
    iT = n(47167),
    iS = n(5377),
    ik = n(661191),
    iR = n(427930);
function iL(e, t) {
    return {
        originLabel: e.name,
        originIconUrl: D.Ay.getGuildIconURL({ id: e.id, size: 16, icon: e.icon, canAnimate: !1 }),
        timestampLabel: t,
        accessibilityLabel: z.intl.formatToPlainString(z.t["+l04BN"], { origin: e.name, timestamp: t }),
    };
}
class iM {
    parentMessage;
    messageSnapshot;
    snapshotIndex;
    constructor(e, t, n) {
        ((this.parentMessage = e), (this.messageSnapshot = t), (this.snapshotIndex = n));
    }
    getForwardInfo() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : L.A,
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : O.default,
            n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : M.A,
            i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : te.A,
            l = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : n5.A,
            s = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : iC.A,
            { snapshotIndex: r, parentMessage: a, messageSnapshot: o } = this,
            d = (0, iR.A)(a) ? a.messageReference?.message_id : void 0,
            c = (0, iS.Fe)(null != d ? new Date(ik.default.extractTimestamp(d)) : o.message.timestamp),
            u = e.getChannel(this.parentMessage.channel_id);
        if (null != u && u.guild_id === a.messageReference?.guild_id) {
            var m;
            let s = e.getChannel(a.messageReference?.channel_id);
            if (null == s) {
                let e = l.getGuild(u.guild_id);
                return null == e ? { snapshotIndex: r } : { snapshotIndex: r, footerInfo: iL(e, c) };
            }
            return i.can(s.accessPermissions, s)
                ? {
                      snapshotIndex: r,
                      footerInfo: {
                          originLabel: (m = (0, iT.m1)(s, t, n, !0)),
                          timestampLabel: c,
                          accessibilityLabel: z.intl.formatToPlainString(z.t["+l04BN"], { origin: m, timestamp: c }),
                      },
                  }
                : { snapshotIndex: r };
        }
        let h = a.messageReference?.guild_id;
        if (null == h) return { snapshotIndex: r };
        let g = l.getGuild(h) ?? s.getGuild(h);
        return null == g ? { snapshotIndex: r } : { snapshotIndex: r, footerInfo: iL(g, c) };
    }
}
var iP = n(778858),
    iO = n(448741),
    iD = n(449054),
    iG = n(387408),
    iU = n(352106);
function iw() {
    return (0, s.jsxs)("div", {
        className: iU.N1,
        children: [
            (0, s.jsx)(tY.A, { size: "xs", className: iU.nr, color: nZ.A.colors.TEXT_MUTED }),
            (0, s.jsx)(p.E, {
                className: iU.TK,
                variant: "body-sm/semibold",
                color: "text-muted",
                children: z.intl.string(z.t.ToyvLk),
            }),
        ],
    });
}
function iB(e) {
    let { message: t, snapshot: n, index: i } = e,
        l = r.useMemo(() => new iM(t, n, i), [t, n, i]),
        a = (0, u.bG)(
            [L.A, O.default, M.A, te.A, n5.A, iC.A],
            () => l.getForwardInfo(L.A, O.default, M.A, te.A, n5.A, iC.A).footerInfo,
            [l],
            m.A,
        ),
        o = r.useCallback(() => {
            !(async function (e) {
                if (null == e.messageReference) return;
                let t = e.messageReference.guild_id,
                    n = e.messageReference.channel_id,
                    i = e.messageReference.message_id,
                    l = L.A.getChannel(n),
                    s = !1,
                    r = !1;
                if (null == l && null != t && null == n5.A.getGuild(t))
                    try {
                        (await (0, iD.Z2)(t, { object: es.ZSU.FORWARD_BREADCRUMB }, { shouldNavigate: !1 }),
                            (s = !0),
                            await (0, iP.k)(t),
                            (l = L.A.getChannel(n)));
                    } catch (e) {
                        r = e instanceof iO.w;
                    }
                if (
                    (eH.default.track(es.HAw.FORWARD_BREADCRUMB_CLICKED, {
                        guild_id: L.A.getBasicChannel(e.channel_id)?.guild_id,
                        channel_id: e.channel_id,
                        message_id: e.id,
                        breadcrumb_guild_id: t,
                        breadcrumb_channel_id: n,
                        breadcrumb_message_id: i,
                        did_lurk: s,
                    }),
                    r)
                )
                    return;
                let a = s ? n : void 0;
                (0, n2.A)(es.BVt.CHANNEL(t, n, i), { welcomeModalChannelId: a });
            })(t);
        }, [t]);
    return null == a
        ? null
        : (0, s.jsxs)(eL.D, {
              className: iU.xQ,
              onClick: o,
              "aria-label": a.accessibilityLabel,
              children: [
                  null != a.originIconUrl
                      ? (0, s.jsx)("img", { className: iU.yl, src: a.originIconUrl, alt: "" })
                      : null,
                  (0, s.jsx)(p.E, {
                      className: iU.PJ,
                      variant: "body-sm/medium",
                      color: "none",
                      children: `${a.originLabel}  \u{2022}  ${a.timestampLabel}`,
                  }),
                  (0, s.jsx)(iv.ChevronSmallRightIcon, { size: "xxs", color: nZ.A.colors.TEXT_MUTED }),
              ],
          });
}
function iH(e) {
    let {
            message: t,
            renderAccessories: n,
            snapshot: i,
            index: l,
            disableComponentInteractivity: a,
            allowFullScreen: o,
            onMediaItemContextMenu: d,
        } = e,
        c = r.useMemo(() => (0, iG.A)(t, i), [t, i]),
        m = ib.hD.useSetting(),
        h = ib.rs.useSetting(),
        g = (0, ij.U)(),
        p = (0, i_.S)((c.editedTimestamp ?? c.timestamp).valueOf()),
        {
            content: A,
            hasSpoilerEmbeds: f,
            hasBailedAst: x,
        } = (0, iy.A)(c, {
            hideSimpleEmbedContent: m && h,
            allowList: p,
            allowHeading: p,
            allowLinks: !0,
            previewLinkTarget: !0,
        }),
        I = (0, u.bG)([L.A], () => L.A.getChannel(t.channel_id)),
        E = ib.hH.useSetting();
    return null == I
        ? null
        : (0, s.jsxs)(
              "div",
              {
                  className: iU.kL,
                  children: [
                      (0, s.jsx)("div", { className: iU.hD }),
                      (0, s.jsxs)("div", {
                          className: iU.Qs,
                          children: [
                              (0, s.jsx)(iw, {}),
                              (0, s.jsx)(iN.Ay, { message: c, content: A, compact: E }),
                              n({
                                  channelMessageProps: { message: c, channel: I, compact: E },
                                  hasSpoilerEmbeds: f,
                                  hasBailedAst: x,
                                  handleContextMenu: d,
                                  isInteracting: !1,
                                  isMessageSnapshot: !0,
                                  renderThreadAccessory: !1,
                                  disableComponentInteractivity: a,
                                  allowFullScreen: o,
                              }),
                              !g && (0, s.jsx)(iB, { message: t, snapshot: i, index: l }),
                          ],
                      }),
                  ],
              },
              l,
          );
}
function iV(e) {
    let {
        message: t,
        renderAccessories: n,
        disableComponentInteractivity: i,
        allowFullScreen: l,
        onMediaItemContextMenu: r,
    } = e;
    return (0, s.jsx)(s.Fragment, {
        children: t.messageSnapshots.map((e, a) =>
            (0, s.jsx)(
                iH,
                {
                    message: t,
                    snapshot: e,
                    index: a,
                    renderAccessories: n,
                    disableComponentInteractivity: i,
                    allowFullScreen: l,
                    onMediaItemContextMenu: r,
                },
                a,
            ),
        ),
    });
}
var iF = n(315629),
    iY = n(331322),
    iz = n(177953),
    iK = n(4901),
    iW = n(839516),
    iJ = n(112614),
    iZ = n(546614),
    iX = n(529200);
function iq() {
    return (0, s.jsxs)(iX.A, {
        children: [
            (0, s.jsx)(iX.A.Header, { text: z.intl.string(z.t["N/g9Z4"]) }),
            (0, s.jsx)(iX.A.Body, { resolving: !0 }),
        ],
    });
}
var i$ = n(345942),
    iQ = n(580583),
    i0 = n(372058),
    i1 = n(452753),
    i2 = n(291848),
    i3 = n(708465),
    i5 = n(892672),
    i6 = n(591022),
    i4 = n(673383),
    i9 = n(222951),
    i8 = n(276228);
function i7(e) {
    let { code: t } = e,
        n = r.useId(),
        { analyticsLocations: i } = (0, x.Ay)(f.A.GAME_ORGANIZATION_INVITE_EMBED);
    return (
        (0, e2.A)({
            name: e1.ImpressionNames.GAME_ORGANIZATION_INVITE_EMBED,
            type: e1.ImpressionTypes.VIEW,
            properties: { invite_code: t, error_state: "invalid", location_stack: i },
        }),
        (0, s.jsxs)(iX.A, {
            role: "group",
            "aria-labelledby": n,
            children: [
                (0, s.jsx)(iX.A.Header, {
                    text: z.intl.formatToPlainString(i2.default["jKi+kc"], { displayNoun: i4.XG.GUILD }),
                }),
                (0, s.jsxs)(iX.A.Body, {
                    children: [
                        (0, s.jsx)(iX.A.Icon, { expired: !0 }),
                        (0, s.jsx)(iX.A.Info, {
                            expired: !0,
                            title: z.intl.string(i2.default["2/aTr2"]),
                            titleId: n,
                            titleVariant: "heading-sm/medium",
                            children: z.intl.formatToPlainString(i2.default["L/fHgw"], { displayNoun: i4.XG.GUILD }),
                        }),
                    ],
                }),
            ],
        })
    );
}
function le(e) {
    let { invite: t } = e,
        i = (0, iJ.A)(t.application.id),
        l = (0, iZ.A)(t.application.id),
        a = r.useId(),
        o = (0, u.bG)([R.default], () => R.default.getId()),
        d = (0, u.bG)([n5.A], () => null != n5.A.getGuild(t.guildId)),
        c = t.accepted && t.inviterId !== o && d,
        { code: m, organization: g, application: A, accepted: I, inviterId: E, guildId: v } = t,
        C = i.displayNoun,
        { memberCount: _, maxMembers: j, description: N } = g,
        y = null != _ && null != j,
        b = null != N && "" !== N,
        T = (0, iK.z)(A, l),
        S = (0, iK.S)(A, l, 16),
        k = (function (e) {
            let { accepted: t, isInviter: n, canGoToGuild: i, displayNoun: l, isGameOrganizationFull: s } = e;
            return t
                ? i
                    ? { kind: "go_to_server", label: z.intl.string(i2.default.H1wMHV), actionable: !0 }
                    : { kind: "joined", label: z.intl.string(z.t.cEnaWx), actionable: !1 }
                : s
                  ? {
                        kind: "full",
                        label: z.intl.formatToPlainString(i2.default.rMimTG, { displayNoun: l }),
                        actionable: !1,
                    }
                  : n
                    ? { kind: "awaiting", label: z.intl.string(i2.default.OkMPbI), actionable: !1 }
                    : {
                          kind: "join",
                          label: z.intl.formatToPlainString(i2.default["Cz/ZUM"], { displayNoun: l }),
                          actionable: !0,
                      };
        })({ accepted: I, isInviter: o === E, canGoToGuild: c, displayNoun: C, isGameOrganizationFull: (0, iW.A)(g) }),
        L = (0, u.bG)([iQ.A], () => iQ.A.isJoinFlowPending(m)),
        { analyticsLocations: M } = (0, x.Ay)(f.A.GAME_ORGANIZATION_INVITE_EMBED);
    return (
        (0, e2.A)(
            {
                name: e1.ImpressionNames.GAME_ORGANIZATION_INVITE_EMBED,
                type: e1.ImpressionTypes.VIEW,
                properties: { ...(0, i1.A)(t), is_inviter: o === E, cta_state: k.kind, location_stack: M },
            },
            { trackOnInitialLoad: !0 },
        ),
        (0, s.jsx)(iF.h, {
            color: "purple",
            className: i8.Nr,
            role: "group",
            "aria-labelledby": a,
            children: (0, s.jsxs)(iY.B, {
                gap: 12,
                children: [
                    (0, s.jsx)(p.E, {
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        lineClamp: 1,
                        children: z.intl.formatToPlainString(i2.default["jKi+kc"], { displayNoun: C }),
                    }),
                    (0, s.jsxs)(iY.B, {
                        direction: "horizontal",
                        align: "center",
                        gap: 12,
                        children: [
                            (0, s.jsx)(i5.A, { iconUrl: g.iconUrl, size: 64, fallback: "guild" }),
                            (0, s.jsxs)(iY.B, {
                                gap: 4,
                                className: i8.Ky,
                                children: [
                                    (0, s.jsx)(e6.D, {
                                        id: a,
                                        variant: "body-md/semibold",
                                        color: "text-strong",
                                        lineClamp: 1,
                                        children: g.name,
                                    }),
                                    (0, s.jsxs)(iY.B, {
                                        direction: "horizontal",
                                        align: "center",
                                        gap: 8,
                                        children: [
                                            (0, s.jsxs)(iY.B, {
                                                direction: "horizontal",
                                                align: "center",
                                                gap: 4,
                                                fullWidth: !1,
                                                className: i8.Nz,
                                                children: [
                                                    null != S
                                                        ? (0, s.jsx)("img", { src: S, alt: "", className: i8.Gt })
                                                        : null,
                                                    (0, s.jsx)(p.E, {
                                                        variant: "body-xs/normal",
                                                        color: "text-strong",
                                                        lineClamp: 1,
                                                        children: T,
                                                    }),
                                                ],
                                            }),
                                            y
                                                ? (0, s.jsxs)(iY.B, {
                                                      direction: "horizontal",
                                                      align: "center",
                                                      gap: 4,
                                                      fullWidth: !1,
                                                      className: i8.Nz,
                                                      children: [
                                                          (0, s.jsx)(iz.GroupIcon, {
                                                              size: "xs",
                                                              color: nZ.A.colors.ICON_MUTED,
                                                          }),
                                                          (0, s.jsx)(p.E, {
                                                              variant: "body-xs/normal",
                                                              color: "text-strong",
                                                              children: z.intl.formatToPlainString(i2.default.VuENGl, {
                                                                  count: _,
                                                                  max: j,
                                                              }),
                                                          }),
                                                      ],
                                                  })
                                                : null,
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                    b
                        ? (0, s.jsxs)(s.Fragment, {
                              children: [
                                  (0, s.jsx)("div", { className: i8.yF }),
                                  (0, s.jsx)(p.E, {
                                      variant: "body-sm/normal",
                                      color: "text-default",
                                      lineClamp: 3,
                                      children: N,
                                  }),
                              ],
                          })
                        : null,
                    (0, s.jsx)(eh.$, {
                        variant: "overlay-primary",
                        fullWidth: !0,
                        text: k.label,
                        disabled: !k.actionable,
                        loading: L,
                        onClick: function () {
                            switch (k.kind) {
                                case "go_to_server":
                                    (0, i$.u)(v);
                                    return;
                                case "join":
                                    (nq.Ay.trackWithMetadata(es.HAw.GAME_ORGANIZATION_INVITE_JOIN_CLICKED, {
                                        ...(0, i1.A)(t),
                                        is_inviter: t.inviterId === R.default.getId(),
                                        location_stack: M,
                                    }),
                                        (function (e) {
                                            let t = iQ.A.getInvite(e);
                                            if (t?.state === i4.Zb.RESOLVED) {
                                                var i;
                                                if ("linked" === (0, i6.n)(t.application.id)) return (0, i9.A)(e);
                                                ((i = [f.A.GAME_ORGANIZATION_INVITE_EMBED]),
                                                    (0, h.mM)(
                                                        async () => {
                                                            let { default: t } = await Promise.all([
                                                                n.e(721080),
                                                                n.e(358082),
                                                                n.e(57199),
                                                                n.e(710364),
                                                            ]).then(n.bind(n, 591575));
                                                            return (n) =>
                                                                (0, s.jsx)(t, { code: e, analyticsLocations: i, ...n });
                                                        },
                                                        { modalKey: i4.MC },
                                                    ));
                                            }
                                        })(m));
                                    return;
                            }
                        },
                    }),
                ],
            }),
        })
    );
}
function lt(e) {
    let { code: t } = e,
        n = (0, i0.E9)("web_coded_link_embed");
    (0, i3.i)(n ? t : null);
    let i = (0, u.bG)([iQ.A], () => iQ.A.getInvite(t));
    if (!n) return null;
    if (null == i) return (0, s.jsx)(iq, {});
    switch (i.state) {
        case i4.Zb.RESOLVING:
            return (0, s.jsx)(iq, {});
        case i4.Zb.ERROR:
            return (0, s.jsx)(i7, { code: t });
        case i4.Zb.RESOLVED:
            return (0, s.jsx)(le, { invite: i });
    }
}
var ln = n(109112),
    li = n(805251),
    ll = n(369606),
    ls = n(980822),
    lr = n(409626),
    la = n(49491),
    lo = n(692969),
    ld = n(575568);
function lc(e) {
    let { gameId: t, sourceUserId: n } = e,
        {
            game: i,
            iconUrl: l,
            bannerUrl: r,
            openGameProfile: a,
            shouldRender: o,
        } = (function (e) {
            let { gameId: t, sourceUserId: n } = e,
                { gameId: i, gameRecord: l, isLoading: s } = (0, ls.A)({ gameId: t }),
                r = (0, lo.A)({ gameId: t, source: lr.GameProfileSources.GameProfileEmbed, sourceUserId: n }),
                a = (0, la.A)(l),
                o = null != l && null != r && !s && !a,
                d = l?.getIconURL(80) ?? null,
                c = l?.getBannerURL(300) ?? l?.getScreenshotURL(0, 300) ?? null;
            return {
                game: l ?? null,
                resolvedGameId: i,
                iconUrl: d,
                bannerUrl: c,
                openGameProfile: r,
                shouldRender: o,
            };
        })({ gameId: t, sourceUserId: n });
    return o && null != i && null != a
        ? (0, s.jsxs)(tU.s, {
              className: ld.E6,
              onClick: a,
              "aria-label": z.intl.formatToPlainString(z.t["8QLQB+"], { gameName: i.name }),
              children: [
                  (0, s.jsxs)("div", {
                      "aria-hidden": !0,
                      className: ld.yl,
                      children: [
                          null != r &&
                              (0, s.jsx)("div", { className: ld.Tp, style: { backgroundImage: `url("${r}")` } }),
                          (0, s.jsx)("div", { className: ld.N4 }),
                      ],
                  }),
                  (0, s.jsxs)("div", {
                      className: ld.rf,
                      children: [
                          null != l
                              ? (0, s.jsx)("img", { src: l, alt: "", className: ld.Kk, draggable: !1 })
                              : (0, s.jsx)("div", {
                                    "aria-hidden": !0,
                                    className: ld.EU,
                                    children: (0, s.jsx)(ln.UnknownGameIcon, { size: "lg", color: "currentColor" }),
                                }),
                          (0, s.jsxs)("div", {
                              className: ld.Qs,
                              children: [
                                  (0, s.jsx)(e6.D, {
                                      variant: "heading-sm/semibold",
                                      color: "text-strong",
                                      lineClamp: 1,
                                      children: i.name,
                                  }),
                                  null != i.l30Rank &&
                                      (0, s.jsx)("div", {
                                          className: ld.k3,
                                          children: (0, s.jsx)(li.E, {
                                              variant: "secondary",
                                              type: {
                                                  text: z.intl.formatToPlainString(z.t.ehZXlZ, { rank: i.l30Rank }),
                                              },
                                              icon: ll.TrophyIcon,
                                          }),
                                      }),
                              ],
                          }),
                          (0, s.jsx)(eS.K, {
                              icon: iv.ChevronSmallRightIcon,
                              variant: "overlay-secondary",
                              size: "sm",
                              "aria-label": z.intl.formatToPlainString(z.t["8QLQB+"], { gameName: i.name }),
                              onClick: a,
                          }),
                      ],
                  }),
              ],
          })
        : null;
}
var lu = n(281445),
    lm = n(554146),
    lh = n(933832),
    lg = n(624479),
    lp = n(263775),
    lA = n(311043),
    lf = n(454908),
    lx = n(95035),
    lI = n(403362),
    lE = n(196736),
    lv = n(614393),
    lC = n(143407),
    l_ = n(685743),
    lj = n(349085),
    lN = n(581453),
    ly = n(342942),
    lb = n(174861),
    lT = n(49999),
    lS = n(53776),
    lk = n(116947);
function lR(e) {
    let { code: t } = e,
        n = r.useMemo(() => (0, lb.GF)(t), [t]);
    r.useEffect(() => {
        N.A.getDetectableGames();
    }, []);
    let i = (0, lj.A)(n?.game_id, "cover"),
        { data: l, error: a } = (0, lf.I)(n?.game_id),
        o = (0, u.bG)([lA.A], () => lA.A.hasNoData(n?.game_id)),
        d = null == l && null == a && !o,
        c = (0, lE.H)({ location: "game_server_share_embed" }),
        [m, h] = (0, lp.kn)([lm.M.GAME_SERVER_HOSTING_PORTKEY_TOS]),
        g = m !== lm.M.GAME_SERVER_HOSTING_PORTKEY_TOS,
        A = n?.provider ?? lu.X.SHOCKBYTE,
        x = R.default.getId() ?? "0",
        I =
            null != n
                ? null == n.ip || "" === n.ip
                    ? null
                    : null != n.port && "" !== n.port
                      ? `${n.ip}:${n.port}`
                      : n.ip
                : null,
        { handleCopyServerIp: E, animateCopyIcon: v } = (0, l_.A)(x, "0", f.A.GAME_SERVER_PAGE, I ?? ""),
        C = r.useCallback(() => {
            (0, t$.Cz)({
                tab: tR.G2.GAME_SERVERS,
                analyticsLocations: [f.A.GAME_SERVER_PAGE],
                analyticsSource: f.A.GAME_SERVER_PAGE,
            });
        }, []),
        _ = r.useMemo(
            () =>
                null == n || null == n.sku_id || "" === n.sku_id
                    ? null
                    : {
                          id: "0",
                          gameId: n.game_id,
                          name: n.name,
                          regionId: "",
                          regionName: n.region_name ?? void 0,
                          planId: n.sku_id,
                          planName: n.plan_name ?? "",
                          providerType: A,
                          serverIP: n.ip ?? void 0,
                          port: n.port ?? void 0,
                          entitlementId: "",
                      },
            [n, A],
        ),
        j = r.useCallback(() => {
            null != _ &&
                (g
                    ? (0, lN.A)(x, _)
                    : (0, ly.A)({
                          provider: A,
                          onAccept: () => {
                              (h(lT.i.TAKE_ACTION), (0, lN.A)(x, _));
                          },
                      }));
        }, [_, g, A, h, x]),
        y = r.useCallback(() => {
            (0, ly.A)({
                provider: A,
                onAccept: () => {
                    (h(lT.i.TAKE_ACTION), E());
                },
            });
        }, [A, h, E]);
    if (null == n) return null;
    let b = [l?.name, n.plan_name].filter(lI.Vq).join("  \u2022  ");
    return (0, s.jsxs)("div", {
        className: lk.E6,
        children: [
            (0, s.jsxs)("div", {
                className: lk.FG,
                children: [
                    (0, s.jsxs)("div", {
                        className: lk.wx,
                        children: [
                            (0, s.jsxs)("div", {
                                className: lk.oL,
                                children: [
                                    null != i
                                        ? (0, s.jsx)("img", { className: lk.vT, src: i, alt: "" })
                                        : d
                                          ? (0, s.jsx)("div", { className: lk.ZT, "aria-hidden": !0 })
                                          : (0, s.jsx)("div", {
                                                className: lk.iv,
                                                children: (0, s.jsx)(p.E, {
                                                    variant: "body-xs/semibold",
                                                    color: "text-muted",
                                                    children: n.name,
                                                }),
                                            }),
                                    (0, s.jsx)("div", { className: lk.iB, "aria-hidden": !0 }),
                                ],
                            }),
                            (0, s.jsxs)("div", {
                                className: lk.TK,
                                children: [
                                    (0, s.jsx)(e6.D, {
                                        variant: "heading-sm/semibold",
                                        color: "text-default",
                                        children: n.name,
                                    }),
                                    d
                                        ? (0, s.jsx)("div", { className: lk.g4, "aria-hidden": !0 })
                                        : "" !== b &&
                                          (0, s.jsx)(p.E, {
                                              variant: "body-sm/medium",
                                              color: "text-muted",
                                              children: b,
                                          }),
                                ],
                            }),
                            c &&
                                (0, s.jsx)("div", {
                                    className: lk.xG,
                                    children: (0, s.jsx)(eS.K, {
                                        variant: "secondary",
                                        icon: eT.ShopIcon,
                                        "aria-label": z.intl.string(lS.default.F5W36W),
                                        onClick: C,
                                    }),
                                }),
                        ],
                    }),
                    (0, s.jsxs)("div", {
                        className: lk.$D,
                        children: [
                            (0, s.jsxs)("div", {
                                className: lk.lj,
                                children: [
                                    (0, s.jsx)(p.E, {
                                        variant: "body-xs/semibold",
                                        color: "text-muted",
                                        children: z.intl.string(lS.default.mJlz3T),
                                    }),
                                    (0, s.jsx)(p.E, {
                                        variant: "body-sm/medium",
                                        color: "text-default",
                                        children:
                                            null != n.region_name && "" !== n.region_name ? n.region_name : "\u2014",
                                    }),
                                ],
                            }),
                            (0, s.jsxs)("div", {
                                className: lk.lj,
                                children: [
                                    (0, s.jsx)(p.E, {
                                        variant: "body-xs/semibold",
                                        color: "text-muted",
                                        children: z.intl.string(lS.default["7phwMG"]),
                                    }),
                                    null == I
                                        ? (0, s.jsx)(p.E, {
                                              variant: "body-sm/medium",
                                              color: "text-default",
                                              children: "\u2014",
                                          })
                                        : g
                                          ? (0, s.jsxs)("div", {
                                                className: lk.qy,
                                                children: [
                                                    (0, s.jsx)(p.E, {
                                                        variant: "body-sm/medium",
                                                        color: "text-default",
                                                        selectable: !0,
                                                        children: I,
                                                    }),
                                                    (0, s.jsx)(eL.D, {
                                                        className: lk.cL,
                                                        "aria-label": z.intl.string(z.t.OpuAlK),
                                                        onClick: E,
                                                        children: v
                                                            ? (0, s.jsx)(lh.CheckmarkLargeIcon, { size: "sm" })
                                                            : (0, s.jsx)(lg.CopyIcon, { size: "sm" }),
                                                    }),
                                                ],
                                            })
                                          : (0, s.jsx)(lx.A, {
                                                onClick: y,
                                                children: z.intl.string(lS.default["f+F7H3"]),
                                            }),
                                ],
                            }),
                        ],
                    }),
                    null != _ && (0, s.jsx)("div", { className: lk.PD, children: (0, s.jsx)(lC.l5, { onClick: j }) }),
                ],
            }),
            null != i && (0, s.jsx)("div", { className: lk.uV, children: (0, s.jsx)(lv.T, { imageUrl: i }) }),
        ],
    });
}
class lL extends r.Component {
    state = { hasError: !1 };
    static getDerivedStateFromError() {
        return { hasError: !0 };
    }
    componentDidCatch(e) {
        ni.A.captureException(e);
    }
    render() {
        return this.state.hasError ? null : this.props.children;
    }
}
function lM(e) {
    let { code: t } = e;
    return (0, s.jsx)(lL, { children: (0, s.jsx)(lR, { code: t }) });
}
var lP = n(643612),
    lO = n(607399),
    lD = n(164636),
    lG = n(327891),
    lU = n(503406),
    lw = n(212534),
    lB = n(820496);
function lH(e) {
    let { code: t, message: n } = e,
        [i, l, a] = (0, lD.yK)(
            [lw.A],
            () => [lw.A.getApplication(t), lw.A.isInvalidApplication(t), lw.A.getApplicationFetchState(t)],
            [t],
        ),
        o = (0, lD.bG)([P.A], () => P.A.getGuildId() ?? void 0),
        [d, c] = r.useState(!1),
        u = r.useCallback((e) => {
            e && c(!0);
        }, []),
        m = (0, tP.K)(u),
        h = r.useCallback(() => {
            eH.default.track(es.HAw.APP_DIRECTORY_PROFILE_EMBED_VIEWED, {
                application_id: t,
                device_platform: lO.Fr ? "mobile_web" : "desktop_web",
                sender_user_id: n.author.id,
                guild_id: o,
                channel_id: n.channel_id,
            });
        }, [t, o, n.author.id, n.channel_id]);
    return (r.useEffect(() => {
        (0, lU.eP)(t);
    }, [t]),
    r.useEffect(() => {
        d && a === lw.e.FETCHED && h();
    }, [d, a, h]),
    r.useEffect(() => {
        d &&
            l &&
            eH.default.track(es.HAw.APP_DIRECTORY_PROFILE_INVALID_EMBED_VIEWED, {
                device_platform: lO.Fr ? "mobile_web" : "desktop_web",
                sender_user_id: n.author.id,
                guild_id: o,
                channel_id: n.channel_id,
            });
    }, [d, o, l, n.author.id, n.channel_id]),
    l)
        ? (0, s.jsxs)(iX.A, {
              containerRef: m,
              children: [
                  (0, s.jsx)(iX.A.Header, { text: z.intl.string(z.t.j4KtLa) }),
                  (0, s.jsx)(iX.A.Body, {
                      children: (0, s.jsxs)("div", {
                          className: lB.k,
                          children: [
                              (0, s.jsx)(iX.A.Icon, { expired: !0 }),
                              (0, s.jsx)(iX.A.Info, {
                                  expired: !0,
                                  title: z.intl.string(z.t.NaQLEx),
                                  children: z.intl.string(z.t["0H5OT2"]),
                              }),
                          ],
                      }),
                  }),
              ],
          })
        : null == i || a === lw.e.FETCHING
          ? (0, s.jsxs)(iX.A, {
                containerRef: m,
                children: [
                    (0, s.jsx)(iX.A.Header, { text: z.intl.string(z.t.m9hXGR) }),
                    (0, s.jsx)(iX.A.Body, { resolving: !0 }),
                ],
            })
          : (0, s.jsx)(ee, { app: lG.Ay.createFromServer(i), linkType: $.J.APP_DISCOVERY, onView: h, message: n });
}
var lV = n(229527),
    lF = n(870136),
    lY = n(232296),
    lz = n(412728);
function lK(e) {
    let { code: t } = e,
        [n, i] = t.split("-"),
        l = (0, nQ.Qi)(n, i),
        r = (0, lD.bG)([P.A], () => P.A.getGuildId());
    return ((0, e2.A)(
        {
            type: lz.z.VIEW,
            name: e1.ImpressionNames.GUILD_PRODUCT_LISTING_EMBED,
            properties: { guild_product_listing_id: i, has_entitlement: l?.has_entitlement === !0 },
        },
        { disableTrack: null == l },
    ),
    null == l || r !== n)
        ? null
        : (0, s.jsx)(lY.i, {
              guildProductListing: l,
              guildId: n,
              location: f.A.GUILD_PRODUCT_EMBED_CARD,
              cardWidth: 390,
              thumbnailHeight: 219,
          });
}
var lW = n(484724),
    lJ = n(953727);
function lZ(e) {
    let { width: t = 40, height: n = 40, color: i = "currentColor", ...l } = e;
    return (0, s.jsxs)("svg", {
        ...(0, lJ.A)(l),
        width: t,
        height: n,
        style: { minWidth: t, minHeight: n },
        viewBox: "0 0 40 40",
        children: [
            (0, s.jsx)("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M20 4C15.5817 4 12 7.58172 12 12V20C12 24.4183 15.5817 28 20 28H28C32.4183 28 36 24.4183 36 20V12C36 7.58172 32.4183 4 28 4H20ZM19.5962 21.6084C19.5599 21.8126 19.717 22 19.9244 22H20.5806C20.7422 22 20.8806 21.8841 20.9088 21.7249L21.3333 19.3333H25.3333L24.9295 21.6084C24.8932 21.8126 25.0503 22 25.2577 22H25.9139C26.0756 22 26.2139 21.8841 26.2421 21.7249L26.6667 19.3333H29.0533C29.2152 19.3333 29.3537 19.217 29.3816 19.0575L29.4983 18.3908C29.534 18.1868 29.377 18 29.1699 18H26.9L27.6067 14H29.9933C30.1552 14 30.2937 13.8836 30.3216 13.7241L30.4383 13.0575C30.474 12.8535 30.317 12.6667 30.1099 12.6667H27.84L28.2438 10.3916C28.2801 10.1874 28.123 10 27.9156 10H27.2594C27.0977 10 26.9594 10.1159 26.9312 10.2751L26.5067 12.6667H22.5067L22.9105 10.3916C22.9467 10.1874 22.7897 10 22.5823 10H21.926C21.7644 10 21.6261 10.1159 21.5978 10.2751L21.1733 12.6667H18.7867C18.6248 12.6667 18.4863 12.783 18.4584 12.9425L18.3417 13.6092C18.306 13.8132 18.463 14 18.6701 14H20.94L20.2333 18H17.8467C17.6848 18 17.5463 18.1164 17.5184 18.2759L17.4017 18.9425C17.366 19.1465 17.523 19.3333 17.7301 19.3333H20L19.5962 21.6084ZM21.5669 18L22.2736 14H26.2736L25.5669 18H21.5669Z",
                fill: i,
            }),
            (0, s.jsx)("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M9.33335 14.0208C6.11738 16.1734 4 19.8395 4 24C4 30.6274 9.37258 36 16 36C20.1604 36 23.8262 33.8829 25.979 30.6672H24.3268C22.372 33.1055 19.3683 34.6667 16 34.6667C10.109 34.6667 5.33333 29.8911 5.33333 24C5.33333 20.6315 6.89477 17.6277 9.33335 15.6729V14.0208Z",
                fill: i,
            }),
        ],
    });
}
var lX = n(122906),
    lq = n(401755),
    l$ = n(313977),
    lQ = n(508557);
function l0(e) {
    let { code: t } = e,
        i = (0, u.bG)([lX.A], () => lX.A.getGuildTemplate(t));
    if (null == i || i.state === lq.QB.RESOLVING)
        return (0, s.jsxs)(iX.A, {
            children: [
                (0, s.jsx)(iX.A.Header, { text: z.intl.string(z.t.Xj87Yf) }),
                (0, s.jsx)(iX.A.Body, { resolving: !0 }),
            ],
        });
    if (i.state === lq.QB.EXPIRED)
        return (0, s.jsxs)(iX.A, {
            children: [
                (0, s.jsx)(iX.A.Header, { text: z.intl.string(z.t.C7ZRNw) }),
                (0, s.jsxs)(iX.A.Body, {
                    children: [
                        (0, s.jsx)(iX.A.Icon, { expired: !0 }),
                        (0, s.jsx)(iX.A.Info, { expired: !0, title: z.intl.string(z.t.A6MwXE) }),
                    ],
                }),
            ],
        });
    let l = __OVERLAY__
        ? (0, s.jsx)(eh.$, { disabled: !0, variant: "secondary", text: z.intl.string(z.t.W7NTWm) })
        : (0, s.jsx)(eh.$, {
              onClick: function () {
                  null != i &&
                      i.state !== lq.QB.RESOLVING &&
                      (0, h.mM)(async () => {
                          let { default: e } = await Promise.all([
                              n.e(860350),
                              n.e(122326),
                              n.e(562772),
                              n.e(461123),
                              n.e(734187),
                              n.e(978953),
                              n.e(324866),
                              n.e(144472),
                              n.e(848625),
                              n.e(883952),
                              n.e(582486),
                              n.e(419580),
                              n.e(681009),
                              n.e(592152),
                          ]).then(n.bind(n, 72715));
                          return (t) => (0, s.jsx)(e, { ...t, guildTemplate: i });
                      });
              },
              loading: i.state === lq.QB.ACCEPTING,
              variant: "active",
              text: z.intl.string(z.t["a3Gl+e"]),
          });
    return (0, s.jsxs)(iX.A, {
        children: [
            (0, s.jsx)(iX.A.Header, { text: z.intl.string(z.t.kAvFkO) }),
            (0, s.jsxs)(iX.A.Body, {
                children: [
                    (0, s.jsxs)("div", {
                        className: lQ.iH,
                        children: [
                            (0, s.jsx)(lZ, { className: l$.K }),
                            (0, s.jsx)(iX.A.Info, {
                                title: i.name,
                                children: z.intl.format(z.t.cGXXHL, { usageCount: String(i.usageCount ?? 0) }),
                            }),
                        ],
                    }),
                    l,
                ],
            }),
        ],
    });
}
var l1 = n(21599),
    l2 = n(681154),
    l3 = n(155718);
let l5 = new Set([
    l2.ContentInventoryEntryType.TOP_ARTIST,
    l2.ContentInventoryEntryType.TOP_GAME,
    l2.ContentInventoryEntryType.PLAYED_GAME,
    l2.ContentInventoryEntryType.WATCHED_MEDIA,
    l2.ContentInventoryEntryType.LISTENED_SESSION,
    l2.ContentInventoryEntryType.LAUNCHED_ACTIVITY,
]);
var l6 = n(719936),
    l4 = n(857071),
    l9 = n(46054),
    l8 = n(731068),
    l7 = n(207133),
    se = n(844222),
    st = n(463930),
    sn = n(251391),
    si = n(601255),
    sl = n(562819),
    ss = n(234914),
    sr = n(658760),
    sa = n(273185),
    so = n(21299),
    sd = n(754459),
    sc = n(967144),
    su = n(342296),
    sm = n(696451),
    sh = n(218394);
function sg(e) {
    let { width: t = 14, height: n = 18, color: i = "currentColor", ...l } = e;
    return (0, s.jsx)("svg", {
        ...(0, lJ.A)(l),
        width: t,
        height: n,
        viewBox: "0 0 10 14",
        fill: "none",
        children: (0, s.jsx)("path", {
            d: "M8.33325 6.33301V3.66634C8.33325 1.82834 6.83725 0.333008 4.99992 0.333008C3.16125 0.333008 1.66659 1.82834 1.66659 3.66634V6.33301C0.931252 6.33301 0.333252 6.93034 0.333252 7.66634V12.333C0.333252 13.0683 0.931252 13.6663 1.66659 13.6663H8.33325C9.06859 13.6663 9.66659 13.0683 9.66659 12.333V7.66634C9.66659 6.93034 9.06859 6.33301 8.33325 6.33301ZM4.99992 10.9997C4.44792 10.9997 3.99992 10.5517 3.99992 9.99967C3.99992 9.44767 4.44792 8.99967 4.99992 8.99967C5.55192 8.99967 5.99992 9.44767 5.99992 9.99967C5.99992 10.5517 5.55192 10.9997 4.99992 10.9997ZM6.99992 6.33301H2.99992V3.66634C2.99992 2.56367 3.89725 1.66634 4.99992 1.66634C6.10259 1.66634 6.99992 2.56367 6.99992 3.66634V6.33301Z",
            fill: i,
        }),
    });
}
var sp = n(717125),
    sA = n(376943),
    sf = n(36491),
    sx = n(752755),
    sI = n(461715),
    sE = n(381941),
    sv = n(966101);
function sC(e) {
    let { embedUrl: t, message: n, channel: i } = e,
        l = r.useRef(null),
        a = r.useRef(null),
        d = (function (e, t) {
            let n = (0, sI.CI)(e),
                i = (0, lD.bG)(
                    [sm.Ay, R.default],
                    () => {
                        let e = R.default.getId();
                        return sm.Ay.isMember(n?.guildId, e);
                    },
                    [n],
                ),
                l = (0, lD.bG)(
                    [sp.A],
                    () => null != n && n?.channelId != null && sp.A.isChannelGated(n.guildId, n.channelId),
                    [n],
                ),
                s = t.hasFlag(es.pr7.IS_CROSSPOST),
                {
                    rawMediaPostEmbedData: a,
                    guild: o,
                    parentChannel: d,
                    user: c,
                    selectedGuildId: u,
                    canAccess: m,
                } = (0, lD.cf)(
                    [sx.A, n5.A, L.A, O.default, P.A],
                    () => {
                        let e = sx.A.getMediaPostEmbed(n?.threadId)?.media,
                            t = n5.A.getGuild(n?.guildId),
                            i = L.A.getChannel(n?.channelId),
                            l = O.default.getUser(e?.author_id),
                            s = P.A.getGuildId(),
                            r = null != i && (0, sA.nc)(i);
                        return {
                            rawMediaPostEmbedData: e,
                            guild: t,
                            parentChannel: i,
                            user: l,
                            selectedGuildId: s,
                            canAccess: r,
                        };
                    },
                    [n],
                ),
                h = r.useMemo(() => {
                    let e = (0, sI.tU)({
                        mediaPostEmbedData: a,
                        guild: o,
                        parentChannel: d,
                        user: c,
                        selectedGuildId: u,
                        canAccess: m,
                    });
                    return null == e ? null : { ...e, user: c };
                }, [a, o, d, c, u, m]);
            return (
                r.useEffect(() => {
                    n?.threadId != null &&
                        (sx.A.getEmbedFetchState(n.threadId) !== sx.e.NOT_FETCHED ||
                            (i && !1 === l) ||
                            (!i && s) ||
                            (0, sf.O0)(n?.threadId));
                }, [n, i, l, s]),
                h
            );
        })(t, n),
        { setPopout: c } = (0, sd.A)(n.id, sE.Fd),
        u = (0, so.VL)(n, i, c, !0),
        m = ib.kt.useSetting(),
        h = (0, sh.j)(),
        [g, A] = r.useState(!1),
        [x, I] = r.useState(d?.coverImage == null),
        E = (0, lD.bG)([sm.Ay, O.default], () => sm.Ay.isMember(d?.guildId, O.default.getCurrentUser()?.id), [d]),
        v = (0, lD.bG)([sm.Ay], () => (d?.authorId != null ? sm.Ay.getMember(d.guildId, d.authorId) : null)),
        C = (0, si.A)(v?.avatarDecoration != null ? v?.avatarDecoration : d?.user?.avatarDecoration),
        [_, j, N] = r.useMemo(() => [v?.colorString ?? "inherit", v?.colorStrings ?? null, v?.colorRoleId], [v]),
        y = (0, sc.gn)(v?.guildId, d?.authorId ?? void 0, j),
        { reducedMotion: b } = r.useContext(se.C),
        [T, S] = r.useState(!1),
        k = r.useCallback(() => {
            A(!0);
        }, [A]),
        M = r.useCallback(() => {
            A(!1);
        }, [A]),
        G = r.useCallback(async () => {
            null != d &&
                ((0, nq.zV)(es.HAw.MEDIA_POST_PREVIEW_EMBED_CLICKED, {
                    media_post_id: d.threadId,
                    channel_id: i.id,
                    can_access: d.canAccess,
                    is_member: E,
                }),
                d.canAccess
                    ? (0, n2.A)(es.BVt.CHANNEL(d.guildId, d.threadId, d.messageId))
                    : E
                      ? (0, n2.A)(es.BVt.CHANNEL(d.guildId, d.parentChannelId))
                      : await iD.Z2(d.guildId, {}, { channelId: d.parentChannelId }));
        }, [d, i, E]);
    if (null == d) return null;
    let U = (0, D.F_)({ avatarDecoration: C, size: (0, sl.T)(tA._3.SIZE_40), canAnimate: T }),
        w = d.user?.getAvatarURL(d.guildId, 40, T);
    function B() {
        b.enabled || S((e) => !e);
    }
    let H = d.coverImage,
        V = null != H ? (0, sr.K)(H, "png") : void 0,
        F = null != H && (0, sa.ge)(H);
    return (0, s.jsxs)("div", {
        className: sv.wb,
        children: [
            (0, s.jsxs)("div", {
                className: sv.iT,
                onMouseEnter: k,
                onMouseLeave: M,
                children: [
                    !x &&
                        (!0 === d.shouldShowBlurredThumbnailImage
                            ? (0, s.jsx)("img", {
                                  src: "/assets/a4a6886d9e7caa05.jpg",
                                  alt: z.intl.string(z.t.rIbh8H),
                                  className: o()(sv.xn, { [sv.p6]: d.shouldSpoiler }),
                                  onContextMenu: u,
                                  onError: () => I(!0),
                              })
                            : (0, s.jsx)(ss.A, {
                                  src: !(h && (m || g)) && F ? V : H,
                                  backgroundSrc: V,
                                  alt: z.intl.string(z.t.rIbh8H),
                                  aspectRatio: 16 / 9,
                                  className: o()(sv.xn, { [sv.p6]: d.shouldSpoiler }),
                                  imageChildClassName: sv.q_,
                                  onContextMenu: u,
                                  onError: () => I(!0),
                              })),
                    null != d.coverImageOverlayText &&
                        (0, s.jsx)(eL.D, {
                            onClick: G,
                            children: (0, s.jsx)("div", {
                                className: sv.nx,
                                children: (0, s.jsxs)("div", {
                                    className: sv.BS,
                                    children: [
                                        (0, s.jsx)(sg, { color: nZ.A.colors.WHITE.css }),
                                        (0, s.jsx)(p.E, {
                                            variant: "body-sm/semibold",
                                            color: "text-overlay-light",
                                            children: d.coverImageOverlayText,
                                        }),
                                    ],
                                }),
                            }),
                        }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: sv.iQ,
                children: [
                    (0, s.jsxs)("div", {
                        className: sv.OA,
                        children: [
                            (0, s.jsx)(p.E, {
                                variant: "body-md/semibold",
                                color: "text-default",
                                className: sv.hF,
                                children: d.title,
                            }),
                            (0, s.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                className: o()(sv.hF, sv.Fq),
                                children: d.subtitle,
                            }),
                        ],
                    }),
                    (0, s.jsxs)("div", {
                        className: sv._5,
                        children: [
                            null != d.authorId &&
                                null != w &&
                                (0, s.jsx)(su.A, {
                                    targetElementRef: a,
                                    userId: d.authorId,
                                    guildId: d.guildId,
                                    channelId: i.id,
                                    messageId: n.id,
                                    roleId: N,
                                    avatarUrl: d.avatarUrl,
                                    newAnalyticsLocations: [f.A.AVATAR],
                                    spacing: 12,
                                    children: (e) =>
                                        (0, s.jsx)("div", {
                                            onMouseEnter: B,
                                            onMouseLeave: B,
                                            children: (0, s.jsx)(tp.eu, {
                                                ...e,
                                                ref: a,
                                                size: tA._3.SIZE_40,
                                                src: w,
                                                "aria-label": z.intl.string(z.t.KXz3XB),
                                                avatarDecoration: U,
                                            }),
                                        }),
                                }),
                            (0, s.jsxs)("div", {
                                className: sv.Ny,
                                children: [
                                    (0, s.jsxs)("div", {
                                        className: sv.O9,
                                        children: [
                                            null != d.channelName &&
                                                (0, s.jsx)(sn.ImageSparkleIcon, {
                                                    size: "md",
                                                    color: "currentColor",
                                                    className: sv.Xg,
                                                }),
                                            (0, s.jsx)(eL.D, {
                                                onClick: G,
                                                className: sv.HA,
                                                children: (0, s.jsx)(e6.D, {
                                                    variant: "heading-sm/semibold",
                                                    color: "text-strong",
                                                    children: d.channelName ?? d.guildName,
                                                }),
                                            }),
                                        ],
                                    }),
                                    null != d.authorName &&
                                        (0, s.jsx)(p.E, {
                                            variant: "body-sm/medium",
                                            color: "text-muted",
                                            className: sv.wn,
                                            children: z.intl.format(z.t.voIDKa, {
                                                authorName: d.authorName,
                                                authorNameHook: function () {
                                                    return null == d
                                                        ? null
                                                        : null == d.authorId
                                                          ? (0, s.jsx)(st.V, {
                                                                name: d.authorName,
                                                                colorString: _,
                                                                colorStrings: y,
                                                                className: sv.fh,
                                                            })
                                                          : (0, s.jsx)(
                                                                su.A,
                                                                {
                                                                    targetElementRef: l,
                                                                    userId: d.authorId,
                                                                    guildId: d.guildId,
                                                                    channelId: i.id,
                                                                    messageId: n.id,
                                                                    roleId: N,
                                                                    avatarUrl: d.avatarUrl,
                                                                    newAnalyticsLocations: [f.A.USERNAME],
                                                                    children: (e) =>
                                                                        (0, s.jsx)(st.V, {
                                                                            ...e,
                                                                            ref: l,
                                                                            name: d.authorName,
                                                                            colorString: _,
                                                                            colorStrings: y,
                                                                            className: sv.fh,
                                                                        }),
                                                                },
                                                                (0, tM.A)(),
                                                            );
                                                },
                                            }),
                                        }),
                                ],
                            }),
                            d.canAccess
                                ? (0, s.jsx)(eh.$, { variant: "primary", onClick: G, text: d.ctaText })
                                : (0, s.jsx)(eh.$, { onClick: G, variant: "primary", text: d.ctaText }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var s_ = n(378058),
    sj = n(704413),
    sN = n(119591),
    sy = n(632623),
    sb = n(374710),
    sT = n(803306),
    sS = n(491182),
    sk = n(549587),
    sR = n(54391),
    sL = n(378570),
    sM = n(138298),
    sP = n(799704),
    sO = n(536637),
    sD = n.n(sO),
    sG = n(776579),
    sU = n(943815),
    sw = n(447215),
    sB = n(964079),
    sH = n(832038),
    sV = n(318626),
    sF = n(513653);
let sY = (e) => {
    let { reportingUserId: t, guildId: n, compact: i, channel: l, messageId: a, reportedTimestamp: d } = e,
        c = O.default.getUser(t),
        u = r.useMemo(() => (i ? (0, sU.A)((0, iS.i$)(sD()(), "LT")) : null), [i]),
        m = (0, sw.P)({ user: c, channelId: l.id, guildId: n, messageId: a })((0, tI.m2)(c, l)),
        h = null != c ? c.getAvatarURL(n, (0, tA.FT)(tA._3.SIZE_16)) : sF,
        g =
            null != c
                ? z.intl.format(sB.default["+zqXZs"], { username: c.username, onUserClick: m })
                : z.intl.string(sB.default.xpRjfS);
    return (0, s.jsxs)("div", {
        className: o()(sV.NB, sV.JZ, u),
        children: [
            (0, s.jsx)(tp.eu, { src: h, size: tA._3.SIZE_16, className: sH.my, "aria-label": "" }),
            (0, s.jsx)(p.E, { variant: "body-sm/medium", color: "text-subtle", className: sH.Xh, children: g }),
            (0, s.jsxs)(p.E, {
                variant: "body-sm/medium",
                color: "text-subtle",
                children: [
                    (0, s.jsx)("span", { className: sH.Ek, children: "\u2022" }),
                    (0, s.jsx)(sG.A, { timestamp: d, className: sH.vE }),
                ],
            }),
        ],
    });
};
var sz = n(942925);
function sK(e) {
    let { message: t, snapshot: n, index: i } = e,
        l = r.useMemo(() => new iM(t, n, i), [t, n, i]),
        a = (0, u.bG)(
            [L.A, O.default, M.A, te.A, n5.A, iC.A],
            () => l.getForwardInfo(L.A, O.default, M.A, te.A, n5.A, iC.A).footerInfo,
            [l],
            m.A,
        ),
        o = r.useCallback(() => {
            let e = L.A.getChannel(t.channel_id),
                n = n5.A.getGuild(e?.guild_id),
                i = t.messageReference?.channel_id,
                l = ea.Ay.getCurrentlySelectedChannelId(),
                s = sP.Ay.getCurrentSidebarChannelId(t.messageReference?.channel_id),
                r = l === i && s === e?.id;
            null == e ||
                null == n ||
                r ||
                null == i ||
                (sM.A.openModReportAsSidebar({ channelId: e.id, baseChannelId: i, guildId: e.guild_id }),
                (0, sL.iN)(i),
                eH.default.track(es.HAw.MODERATOR_REPORT_ORIGINAL_MESSAGE_LINK_CLICKED, {
                    moderator_report_id: t.channel_id,
                    destination_channel_id: i,
                    destination_message_id: t.id,
                }));
        }, [t]);
    return null == a
        ? null
        : (0, s.jsxs)(eL.D, {
              className: sz.xQ,
              onClick: o,
              "aria-label": a.accessibilityLabel,
              children: [
                  null != a.originIconUrl
                      ? (0, s.jsx)("img", { className: sz.yl, src: a.originIconUrl, alt: "" })
                      : null,
                  (0, s.jsx)(p.E, {
                      className: sz.PJ,
                      variant: "body-sm/medium",
                      color: "none",
                      children: `${a.originLabel}  \u{2022}  ${a.timestampLabel}`,
                  }),
                  (0, s.jsx)(iv.ChevronSmallRightIcon, { size: "xxs", color: nZ.A.colors.TEXT_MUTED }),
              ],
          });
}
function sW(e) {
    let { mergedMessageRecord: t, content: n, channel: i, reportingUserId: l, reportedTimestamp: a } = e,
        o = (0, tI.m2)(t.author, i),
        {
            onClickUsername: d,
            onClickAvatar: c,
            onPopoutRequestClose: u,
            showUsernamePopout: m,
            showAvatarPopout: h,
        } = (function (e, t) {
            let { popouts: n, setPopout: i } = (0, sd.A)(e.id, sE.Fd),
                { usernameProfile: l, avatarProfile: s } = n,
                a = (0, so.m)(e, t, l, i);
            return {
                onClickUsername: a,
                onClickAvatar: (0, so.Jo)(s, i),
                onPopoutRequestClose: r.useCallback(
                    () => i({ usernameProfile: !1, avatarProfile: !1, referencedUsernameProfile: !1 }),
                    [i],
                ),
                showUsernamePopout: l,
                showAvatarPopout: s,
            };
        })(t, i);
    return (0, s.jsx)(sS.A, {
        childrenExecutedCommand: (0, s.jsx)(sY, {
            reportingUserId: l,
            guildId: i.guild_id,
            channel: i,
            messageId: t.id,
            reportedTimestamp: a,
            compact: !1,
        }),
        childrenHeader: (0, s.jsx)(sk.Ay, {
            message: t,
            channel: i,
            author: o,
            guildId: i.guild_id,
            hideTimestamp: !0,
            onClickUsername: d,
            onClickAvatar: c,
            onPopoutRequestClose: u,
            showUsernamePopout: m,
            showAvatarPopout: h,
            renderPopout: sR.A,
            compact: !1,
            displayCompactAvatars: !1,
        }),
        childrenMessageContent: (0, s.jsx)(iN.Ay, { message: t, content: n, compact: !1 }),
        disableInteraction: !0,
        compact: !1,
        className: sz.iU,
        author: o,
    });
}
function sJ(e) {
    let { message: t, snapshot: n, index: i, renderAccessories: l } = e,
        [a, o] = r.useState(void 0);
    r.useEffect(() => {
        n?.moderatorReport?.reported_user_id != null &&
            (0, sT.wz)(n.moderatorReport.reported_user_id)
                .then((e) => {
                    o(e);
                })
                .catch(() => {});
    }, [n?.moderatorReport?.reported_user_id]);
    let d = r.useMemo(() => {
            let e = (0, iG.A)(t, n);
            return null != a && n?.moderatorReport?.reported_user_id != null ? e.set("author", a) : e;
        }, [t, n, a]),
        c = ib.hD.useSetting(),
        m = ib.rs.useSetting(),
        h = (0, i_.S)((d.editedTimestamp ?? d.timestamp).valueOf()),
        {
            content: g,
            hasSpoilerEmbeds: p,
            hasBailedAst: A,
        } = (0, iy.A)(d, {
            hideSimpleEmbedContent: c && m,
            allowList: h,
            allowHeading: h,
            allowLinks: !0,
            previewLinkTarget: !0,
        }),
        f = (0, u.bG)([L.A], () => L.A.getChannel(t.channel_id));
    return null == f
        ? null
        : (0, s.jsx)(
              "div",
              {
                  className: sz.kL,
                  children: (0, s.jsxs)("div", {
                      className: sz.Qs,
                      children: [
                          (0, s.jsx)(sW, {
                              mergedMessageRecord: d,
                              content: g,
                              channel: f,
                              reportingUserId: n?.moderatorReport?.reporting_user_id,
                              reportedTimestamp: t.timestamp,
                          }),
                          l({
                              channelMessageProps: { message: d, channel: f, compact: !1 },
                              hasSpoilerEmbeds: p,
                              hasBailedAst: A,
                              isInteracting: !1,
                              isMessageSnapshot: !0,
                              renderThreadAccessory: !1,
                              className: sz.Mf,
                          }),
                          (0, s.jsx)(sK, { message: t, snapshot: n, index: i }),
                      ],
                  }),
              },
              i,
          );
}
function sZ(e) {
    let { message: t, renderAccessories: n } = e;
    return (0, s.jsx)(s.Fragment, {
        children: t.messageSnapshots.map((e, i) =>
            (0, s.jsx)(sJ, { message: t, snapshot: e, index: i, renderAccessories: n }, i),
        ),
    });
}
var sX = n(302031),
    sq = n(738188),
    s$ = n(123292);
function sQ(e) {
    return sD()().diff(sD().unix(e), "days");
}
function s0(e, t) {
    return t && e > 30 ? z.intl.string(z.t["8qYr4l"]) : z.intl.formatToPlainString(z.t.eevFb6, { daysAgo: e });
}
var s1 = n(945810);
let s2 = (0, s1.mj)({
    name: "2026-09-safety-warning-age-text",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
function s3(e) {
    return s2.useConfig({ location: e }).enabled;
}
var s5 = n(239093),
    s6 = n(798362);
function s4(e) {
    let t = s3("safety_warning_system_message");
    if (null == e.message.embeds || null == e.message.embeds[0].fields) return null;
    let i = e.message.embeds[0],
        l = i.fields?.find((e) => e.rawName === s5.AT.CLASSIFICATION_ID) ?? void 0,
        r = l?.rawValue ?? void 0,
        a = i.fields?.find((e) => e.rawName === s5.AT.INCIDENT_TIMESTAMP) ?? void 0,
        o = null == a || null == a.rawValue ? void 0 : parseFloat(a.rawValue);
    return null == r || null == o
        ? null
        : (0, s.jsxs)(eL.D, {
              onClick: function () {
                  null != r &&
                      (0, h.mM)(async () => {
                          let { default: e } = await Promise.all([
                              n.e(252964),
                              n.e(324558),
                              n.e(483518),
                              n.e(637867),
                              n.e(51194),
                              n.e(668615),
                          ]).then(n.bind(n, 163002));
                          return (t) =>
                              (0, s.jsx)(e, {
                                  classificationId: r,
                                  source: s5.XN.SystemDM,
                                  transitionState: t.transitionState,
                                  onClose: t.onClose,
                              });
                      });
              },
              className: s6.o3,
              children: [
                  (0, s.jsxs)("div", {
                      className: s6.qZ,
                      children: [
                          (0, s.jsxs)("div", {
                              className: s6.U1,
                              children: [
                                  (0, s.jsx)(sq.WarningIcon, {
                                      className: s6.QW,
                                      color: nZ.A.colors.ICON_FEEDBACK_CRITICAL,
                                  }),
                                  (0, s.jsx)(p.E, {
                                      variant: "body-md/semibold",
                                      children: z.intl.string(z.t["4CxGXi"]),
                                  }),
                              ],
                          }),
                          (0, s.jsx)("div", {
                              className: s6.VU,
                              children: (0, s.jsx)(p.E, { variant: "body-xs/medium", children: s0(sQ(o), t) }),
                          }),
                          (0, s.jsx)("div", {
                              className: s6.vv,
                              children: (0, s.jsx)(p.E, {
                                  variant: "body-md/normal",
                                  color: "text-muted",
                                  children: z.intl.string(z.t["5CLb0A"]),
                              }),
                          }),
                      ],
                  }),
                  (0, s.jsx)("div", {
                      className: s6.xQ,
                      children: (0, s.jsx)(s$.Q, { text: z.intl.string(z.t.zKnzwm), variant: "secondary" }),
                  }),
              ],
          });
}
var s9 = n(28863),
    s8 = n(393033),
    s7 = n(975430);
function re(e) {
    let { classificationId: t } = e;
    return (0, s.jsx)(s9.Anchor, {
        onClick: function () {
            (0, h.mM)(async () => {
                let { default: e } = await Promise.all([
                    n.e(252964),
                    n.e(324558),
                    n.e(483518),
                    n.e(637867),
                    n.e(51194),
                    n.e(668615),
                ]).then(n.bind(n, 163002));
                return (n) =>
                    (0, s.jsx)(e, {
                        classificationId: t,
                        source: s5.XN.SystemDM,
                        transitionState: n.transitionState,
                        onClose: n.onClose,
                    });
            });
        },
        className: s7.zh,
        children: z.intl.string(z.t.QsqdXC),
    });
}
function rt(e) {
    let { learnMoreLink: t } = e;
    return (0, s.jsx)(s9.Anchor, { className: s7.zh, href: t, children: z.intl.string(z.t["8/GdRB"]) });
}
function rn(e) {
    let { ctaType: t, classificationId: n, learnMoreLink: i } = e;
    switch (t) {
        case s5.xw.POLICY_VIOLATION_DETAIL:
            if (null == n) return null;
            return (0, s.jsx)(re, { classificationId: n });
        case s5.xw.LEARN_MORE_LINK:
            if (null == i) return null;
            return (0, s.jsx)(rt, { learnMoreLink: i });
        default:
            return null;
    }
}
function ri(e) {
    let { iconType: t } = e,
        n = {
            default: (0, s.jsx)(e5.AnnouncementsIcon, { size: "xs", color: nZ.A.colors.TEXT_LINK.css }),
            danger: (0, s.jsx)(sq.WarningIcon, { color: nZ.A.colors.ICON_FEEDBACK_CRITICAL }),
        };
    return null != t && t in n ? (0, s.jsx)("div", { className: s7.Kk, children: n[t] }) : null;
}
function rl(e) {
    let { children: t, theme: n } = e,
        i = { default: s7._y, danger: s7.yk };
    return (0, s.jsx)("div", { className: i[n ?? "default"], children: t });
}
function rs(e) {
    let t = s3("safety_warning_system_message");
    if (null == e.embed || null == e.embed.fields) return null;
    let n = (0, s8.f4)(e.embed);
    return null == n
        ? null
        : (0, s.jsxs)("div", {
              className: s7.o3,
              children: [
                  (0, s.jsxs)("div", {
                      className: s7.qZ,
                      children: [
                          (0, s.jsxs)("div", {
                              className: s7.U1,
                              children: [
                                  (0, s.jsx)(ri, { iconType: n.icon }),
                                  (0, s.jsx)(p.E, { variant: "body-md/semibold", children: n.header }),
                              ],
                          }),
                          (0, s.jsx)("div", {
                              className: s7.VU,
                              children: (0, s.jsx)(p.E, {
                                  variant: "body-xs/medium",
                                  children: s0(sQ(n.timestamp ?? 0), t),
                              }),
                          }),
                          (0, s.jsx)("div", {
                              className: s7.vv,
                              children: (0, s.jsx)(p.E, {
                                  variant: "body-md/normal",
                                  color: "text-muted",
                                  children: n.body,
                              }),
                          }),
                      ],
                  }),
                  (0, s.jsx)(rl, {
                      theme: n.theme,
                      children: n.ctas?.map((e) =>
                          (0, s.jsx)(
                              rn,
                              { ctaType: e, classificationId: n.classification_id, learnMoreLink: n.learn_more_link },
                              e,
                          ),
                      ),
                  }),
              ],
          });
}
var rr = n(44724),
    ra = n(227327),
    ro = n(638495),
    rd = n(821609),
    rc = n(429913),
    ru = n(976860),
    rm = n(871123),
    rh = n(439303),
    rg = n(353281),
    rp = n(832163),
    rA = n(637893),
    rf = n(376680),
    rx = n(317560),
    rI = n(897723),
    rE = n(561573),
    rv = n(288106),
    rC = n(906383),
    r_ = n(421108),
    rj = n(69236),
    rN = n(91556);
function ry(e) {
    let t,
        n,
        { applicationId: i, skuIds: l, promotion: r, analyticsLocations: a } = e,
        o =
            ((t = (0, rj.W8)()),
            (n = (0, u.bG)(
                [rE.A],
                () =>
                    (function (e) {
                        let { skuIds: t, promotion: n, getOffersForSkuId: i, hasEligibleNitro: l } = e;
                        if (
                            l ||
                            null == n ||
                            (null != n.endsAt && null == (0, r_.ZH)(n.endsAt)) ||
                            n.rewardStatus === rv.GM.CONSUMED ||
                            !(0, rC.ad)(
                                (0, rC.A)({
                                    flavor: n.flavor,
                                    rewardRequirements: n.rewardRequirements,
                                    hasEligibleNitro: l,
                                    currentPlanId: null,
                                }),
                            )
                        )
                            return null;
                        for (let e of t)
                            for (let t of i(e) ?? [])
                                if (
                                    t.promotionId === n.id &&
                                    t.purchaseTypes.includes(rv.QK.SELF_PURCHASE) &&
                                    t.rewardStatus !== rv.GM.CONSUMED
                                )
                                    return n;
                        return null;
                    })({
                        skuIds: l,
                        promotion: r,
                        getOffersForSkuId: (e) => rE.A.getOffersForSkuId(e),
                        hasEligibleNitro: t,
                    }),
                [l, r, t],
            )),
            (0, r_.tm)(n?.endsAt) ? null : n);
    return null == o
        ? null
        : (0, s.jsx)(rN.T, { applicationId: i, analyticsLocations: a, rewardRequirements: o.rewardRequirements });
}
var rb = n(812095),
    rT = n(240248),
    rS = n(936785),
    rk = n(879043),
    rR = n(647474),
    rL = n(943664);
function rM(e) {
    let { promotion: t } = e,
        n = (0, rk.j)(t, "storefront.headerText"),
        i = (0, r_.tm)((0, rT.uJ)(n) ? null : t?.endsAt);
    if (null == t || (0, rT.uJ)(n) || i) return null;
    let l = "nitro" === t.flavor ? tg.NitroWheelIcon : (0, rS.LZ)(t.pdp?.icon ?? null),
        a = "nitro" === t.flavor;
    return (0, s.jsx)(rR.A, {
        className: rL.vK,
        color: a ? "nitro-pink" : void 0,
        children: (0, s.jsxs)("div", {
            className: rL.Qs,
            children: [
                null != l && r.createElement(l, { size: "xs", color: "currentColor", className: rL.Kk }),
                (0, s.jsx)(p.E, { variant: "body-sm/normal", color: "currentColor", children: (0, rb.U)(n) }),
            ],
        }),
    });
}
var rP = n(661070);
function rO(e) {
    let { guildOrApplication: t, skuIds: n, destinationGuildId: i, channelId: l, messageId: a } = e,
        d = (0, ro.k)(),
        c = (0, rA._)("SocialLayerStorefrontEmbed"),
        m = "guild" === t.type ? t.guildId : void 0,
        h = "application" === t.type ? t.applicationId : void 0,
        g = (0, rf.A)({ applicationId: h, guildId: m }),
        p = g?.storefront,
        A = h ?? p?.applicationId,
        I = (0, rc.h)(A),
        E = p?.application?.name ?? I?.name ?? null,
        v = "guild" === t.type ? t.guildId : ((0, rm.n5)(A) ?? null),
        C = (0, u.yK)([ew.A], () => (null == A ? [] : n.filter((e) => ew.A.get(e)?.applicationId === A)), [n, A]),
        { analyticsLocations: _ } = (0, x.Ay)(f.A.SLAYER_STOREFRONT_EMBED),
        j = r.useMemo(() => ({ pageSection: "storefront_embed", placement: rh.Ye.MULTI_SKU_EMBED }), []),
        N = r.useCallback(() => {
            (null != A &&
                eH.default.track(es.HAw.SLAYER_STOREFRONT_EMBED_SHOP_ALL_CLICKED, {
                    application_id: A,
                    application_name: E,
                    guild_id: v,
                    destination_guild_id: i,
                    channel_id: l,
                    message_id: a,
                    sku_ids: C,
                    sku_count: C.length,
                }),
                (0, rr.default)("guild" === t.type ? { guildId: t.guildId } : { applicationId: t.applicationId }));
        }, [A, E, l, i, t, a, v, C]),
        y = r.useCallback(
            (e, t) => {
                let { skuId: n, applicationId: i } = t;
                (0, rx.R)({ skuId: n, applicationId: i, isStorefront: !1, analyticsLocations: _, contextKey: d });
            },
            [_, d],
        ),
        b = r.useCallback(
            (e, t, n) => {
                if (null == A) return;
                let i = rp.A.getStorefrontState(A)?.activePage ?? 0;
                (0, ru.bG)(es.BVt.COLLECTIBLES_SHOP_GAME_SHOP(A, i, e, n));
            },
            [A],
        );
    if (!c) return null;
    if (g?.state === "loading")
        return (0, s.jsx)("div", { className: o()(rP.kL, rP.g4), children: (0, s.jsx)(tH.y, {}) });
    if (null == p || null == A || 0 === C.length) return null;
    let T = Object.values(p.promotions)[0] ?? null,
        S = (0, rm.NH)(p),
        k = p.logoAssetId ?? p.lightThemeLogoAssetId,
        R = null != k ? (0, n9.YE)(A, k, 128) : null;
    return (0, s.jsx)(rd.N, {
        theme: es.NJ8.DARK,
        children: (e) =>
            (0, s.jsxs)("div", {
                className: o()(rP.kL, e),
                children: [
                    (0, s.jsx)("div", {
                        "aria-hidden": !0,
                        className: rP.Tp,
                        children:
                            null != S &&
                            (0, s.jsx)("div", { className: rP.iL, style: { backgroundImage: `url(${S})` } }),
                    }),
                    (0, s.jsx)("div", {
                        className: rP.wx,
                        children: (0, s.jsxs)("div", {
                            className: rP.VW,
                            children: [
                                null != R && (0, s.jsx)("img", { className: rP.wm, src: R, alt: "" }),
                                (0, s.jsx)(e6.D, {
                                    className: rP.DD,
                                    variant: "heading-sm/semibold",
                                    color: "text-overlay-light",
                                    lineClamp: 1,
                                    children: p.title,
                                }),
                                (0, s.jsxs)("div", {
                                    className: rP.$s,
                                    children: [
                                        (0, s.jsx)(ry, {
                                            applicationId: A,
                                            skuIds: C,
                                            promotion: T,
                                            analyticsLocations: _,
                                        }),
                                        (0, s.jsx)(eh.$, {
                                            variant: "overlay-secondary",
                                            size: "sm",
                                            icon: eT.ShopIcon,
                                            text: z.intl.string(z.t.RSyoZu),
                                            onClick: N,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    }),
                    (0, s.jsx)(rh.E9, {
                        newValue: j,
                        children: (0, s.jsx)(rg.J, {
                            viewProductDetails: b,
                            children: (0, s.jsx)("div", {
                                className: o()(rP.Vg, { [rP.Me]: C.length % 2 == 1 }),
                                children: C.map((e, t) =>
                                    (0, s.jsx)(
                                        "div",
                                        {
                                            className: o()(rP.ux, { [rP.Xv]: 0 === t && C.length % 2 == 1 }),
                                            children: (0, s.jsx)(rI.Ay, {
                                                className: rP.Nr,
                                                skuId: e,
                                                positionInSection: t,
                                                variant: rI.s6.SMALL,
                                                onClick: y,
                                                analyticsLocations: _,
                                                disableMultiSelect: !0,
                                            }),
                                        },
                                        e,
                                    ),
                                ),
                            }),
                        }),
                    }),
                    (0, s.jsx)(rM, { promotion: T }),
                ],
            }),
    });
}
var rD = n(50777),
    rG = n(288254),
    rU = n(319060),
    rw = n(812282),
    rB = n(265872),
    rH = n(383055),
    rV = n(188645),
    rF = n(256449),
    rY = n(832628),
    rz = n(148355),
    rK = n(3026),
    rW = n(862482),
    rJ = n(305866),
    rZ = n(847374),
    rX = n(964486),
    rq = n(235986),
    r$ = n(624793),
    rQ = n(103048),
    r0 = n(87719),
    r1 = n(725807),
    r2 = n(898578),
    r3 = n(850992),
    r5 = n(203982),
    r6 = n(698279),
    r4 = n(665055),
    r9 = n(844749);
function r8(e) {
    (eH.default.track(es.HAw.PREMIUM_PROMOTION_OPENED, {
        location_page: null != e.guild_id ? es.liQ.GUILD_CHANNEL : es.liQ.DM_CHANNEL,
        location_section: es.JJy.STICKER_POPOUT,
    }),
        (0, r0.e)());
}
function r7(e) {
    let { sticker: t, description: n } = e;
    return (0, s.jsxs)(rq.A, {
        children: [
            (0, s.jsx)(rz.A, { sticker: t, size: 48, isInteracting: !0 }),
            (0, s.jsxs)(rq.A, {
                direction: rq.A.Direction.VERTICAL,
                justify: rq.A.Justify.CENTER,
                className: r9.bM,
                children: [
                    (0, s.jsx)(p.E, { variant: "body-md/semibold", children: (0, s.jsx)(rK.A, { children: t.name }) }),
                    null != n && (0, s.jsx)(p.E, { variant: "body-sm/normal", children: n }),
                ],
            }),
        ],
    });
}
function ae(e) {
    let { closePopout: t, sticker: n, channel: i, refreshPositionKey: l } = e,
        [a, o, d] = (0, u.yK)(
            [r2.A],
            () => [r2.A.getStickerPack(n.pack_id), !r2.A.hasLoadedStickerPacks, r2.A.isPremiumPack(n.pack_id)],
            [n],
        ),
        c = (function (e) {
            let { sticker: t, stickerPack: n } = e;
            return r.useMemo(
                () =>
                    null == n
                        ? []
                        : n.stickers
                              .slice(0, 4)
                              .reduce((e, n) => (3 !== e.length && n.id !== t.id ? e.concat(n) : e), []),
                [t, n],
            );
        })({ sticker: n, stickerPack: a });
    (0, rF.Sr)(n.pack_id);
    let m = (0, rF.pD)(i),
        h = { refreshPositionKey: l, channel: i },
        g = r.useRef(h);
    return (r.useEffect(() => {
        g.current = h;
    }),
    r.useEffect(() => {
        let { refreshPositionKey: e } = g.current;
        e();
    }, [o]),
    r.useEffect(() => {
        let { channel: e } = g.current;
        eH.default.track(es.HAw.OPEN_POPOUT, {
            type: es.JJy.STICKER_POPOUT,
            guild_id: e.getGuildId(),
            sticker_pack_id: n.pack_id,
            ...(0, nq.dI)(e),
        });
    }, [n.pack_id]),
    o || null == a)
        ? (0, s.jsx)(rV.Y0, { className: r4.v0 })
        : (0, s.jsx)(rJ.l, {
              "aria-label": n.name,
              children: (0, s.jsxs)(rV.Uq, {
                  className: r4.Bm,
                  children: [
                      (0, s.jsx)(e6.D, { variant: "heading-sm/semibold", children: n.name }),
                      (0, s.jsx)(p.E, {
                          variant: "body-sm/normal",
                          children: d
                              ? z.intl.format(z.t.auckXz, { stickerPackName: a.name })
                              : z.intl.format(z.t.OzB6e3, { stickerPackName: a.name }),
                      }),
                      (0, s.jsx)("ul", {
                          className: r4.pQ,
                          children: c.map((e) => (0, s.jsx)(rz.A, { isInteracting: !0, size: 80, sticker: e }, e.id)),
                      }),
                      d &&
                          (0, s.jsx)("div", {
                              className: r4.j0,
                              children: (0, s.jsx)(
                                  eh.$,
                                  {
                                      variant: "secondary",
                                      size: "sm",
                                      text: z.intl.string(z.t.GPy3Ar),
                                      autoFocus: !0,
                                      onClick: function () {
                                          null != a &&
                                              (d &&
                                                  (function (e) {
                                                      let { stickerPack: t, stickerPickerCategories: n } = e;
                                                      r5._.dispatchToLastSubscribed(es.jej.OPEN_EXPRESSION_PICKER, {
                                                          activeView: r6.kx.STICKER,
                                                      });
                                                      let i = n.findIndex((e) => e.id === t.id);
                                                      -1 !== i && r3.bM.setActiveCategoryIndex(i);
                                                  })({ stickerPack: a, stickerPickerCategories: m }),
                                              t());
                                      },
                                  },
                                  "view-sticker-pack",
                              ),
                          }),
                  ],
              }),
          });
}
function at(e) {
    let t,
        { sticker: n, channel: i, closePopout: l, refreshPositionKey: a } = e,
        [d, c] = r.useState(null),
        [m, h] = r.useState(!1),
        g = O.default.getCurrentUser(),
        A = tX.Ay.canUseCustomStickersEverywhere(g),
        f = (0, u.bG)([n5.A], () => n5.A.getGuild(n.guild_id)),
        x = null != f,
        [I, E] = r.useState(!1),
        [v, C] = r.useState(null),
        _ = r.useMemo(
            () => ({
                page: null != i.guild_id ? es.liQ.GUILD_CHANNEL : es.liQ.DM_CHANNEL,
                section: es.JJy.STICKER_POPOUT,
            }),
            [i.guild_id],
        ),
        { current: j } = r.useRef({ guild_id: i.getGuildId(), ...(0, nq.dI)(i) }),
        N = { stickerSourceGuild: f, refreshPositionKey: a },
        y = r.useRef(N);
    (r.useEffect(() => {
        y.current = N;
    }),
        r.useEffect(() => {
            let { stickerSourceGuild: e } = y.current;
            !(async function () {
                if (null == e || e.features.has(es.GuildFeatures.DISCOVERABLE)) {
                    var t;
                    c(
                        await ((t = n.id),
                        n6.Bo.get({ url: es.Rsh.STICKER_GUILD_DATA(t), oldFormErrors: !0, rejectWithError: !0 })
                            .then((e) => (e?.body != null ? (0, iD.jE)(e.body) : null))
                            .catch(() => null)),
                    );
                }
                h(!0);
            })();
        }, [n.id, x]));
    let b = n.guild_id === i.getGuildId(),
        T = null != d,
        S = !1,
        k = "Custom Sticker Popout";
    A
        ? (t = x
              ? b
                  ? z.intl.string(z.t.fZ0DiG)
                  : z.intl.string(z.t["1f6D9m"])
              : T
                ? z.intl.string(z.t.yHmoR9)
                : z.intl.string(z.t.vZaScH))
        : x
          ? ((t = b ? z.intl.string(z.t.jNphpt) : z.intl.string(z.t.lyD5ZW)),
            (S = !0),
            (k = "Custom Sticker Popout (Upsell)"))
          : T
            ? ((t = z.intl.string(z.t.IuXYch)), (S = !0), (k = "Custom Sticker Popout (Upsell)"))
            : ((t = z.intl.format(z.t.hGWuxU, {
                  openPremiumSettings: () => {
                      (r8(i), l());
                  },
              })),
              (k = "Custom Sticker Popout (Soft Upsell)"));
    let R = !S && !x && T && A;
    return (r.useEffect(() => {
        let { refreshPositionKey: e } = y.current;
        e();
    }, [m, d]),
    (0, rX.Ay)(() => {
        eH.default.track(es.HAw.OPEN_POPOUT, { type: k, ...j });
    }),
    m)
        ? (0, s.jsx)(rJ.l, {
              "aria-label": n.name,
              children: (0, s.jsxs)(rV.Uq, {
                  className: r9.Bm,
                  children: [
                      (function () {
                          async function e() {
                              if (null == d || x) return;
                              l();
                              let e = d.id;
                              try {
                                  (await iP.A.joinGuild(e), iP.A.transitionToGuildSync(e));
                              } catch {}
                          }
                          return (0, s.jsxs)("div", {
                              className: r9.gH,
                              children: [
                                  (0, s.jsx)(r7, { description: t, sticker: n }),
                                  S &&
                                      (0, s.jsx)(r1.A, {
                                          className: r9.lI,
                                          subscriptionTier: nb.pe.TIER_2,
                                          size: rW.$n.Sizes.SMALL,
                                          fullWidth: !0,
                                          textOptions: { textOverride: z.intl.string(z.t["gl/XHJ"]) },
                                          onSubscribeModalClose: (t) => (t ? e() : l()),
                                          postSuccessGuild: x || null == d ? void 0 : d,
                                          premiumModalAnalyticsLocation: _,
                                      }),
                                  R &&
                                      (0, s.jsx)("div", {
                                          "data-button-hoisted-classname-wrapper": !0,
                                          className: r9.lI,
                                          children: (0, s.jsx)(eh.$, {
                                              variant: "primary",
                                              size: "sm",
                                              text: z.intl.string(z.t.riu2R5),
                                              fullWidth: !0,
                                              autoFocus: !0,
                                              onClick: e,
                                          }),
                                      }),
                              ],
                          });
                      })(),
                      (null != f || null != d) &&
                          (function () {
                              if (!T && !x) return;
                              let e = (d?.stickers ?? [])
                                      .slice(0, 13)
                                      .filter((e) => e.id !== n.id)
                                      .slice(0, 12),
                                  t = null != d ? r$.GO.createFromDiscoverableGuild(d) : r$.GO.createFromGuildRecord(f);
                              return (0, s.jsxs)("div", {
                                  className: r9.tl,
                                  children: [
                                      (0, s.jsx)(p.E, {
                                          variant: "body-sm/normal",
                                          color: "text-subtle",
                                          className: r9.YW,
                                          children: x ? z.intl.string(z.t.kx6pEG) : z.intl.string(z.t.pDE7Gb),
                                      }),
                                      (0, s.jsx)(rQ.G7, {
                                          expressionSourceGuild: t,
                                          hasJoinedExpressionSourceGuild: x,
                                          isDisplayingJoinGuildButtonInPopout: R,
                                          closePopout: l,
                                      }),
                                      !x &&
                                          (0, s.jsxs)(s.Fragment, {
                                              children: [
                                                  (0, s.jsx)(eL.D, {
                                                      onClick: function () {
                                                          (a(), E(!I));
                                                      },
                                                      className: r9.wK,
                                                      children: (0, s.jsxs)(rq.A, {
                                                          children: [
                                                              (0, s.jsx)(p.E, {
                                                                  className: r9.__invalid_showMoreEmojisLabel,
                                                                  variant: "body-xs/normal",
                                                                  color: "none",
                                                                  children: z.intl.string(z.t.vtH5hn),
                                                              }),
                                                              (0, s.jsx)(rZ.ChevronSmallDownIcon, {
                                                                  size: "md",
                                                                  color: "currentColor",
                                                                  className: o()(r9.ZB, { [r9.cP]: !I }),
                                                              }),
                                                          ],
                                                      }),
                                                  }),
                                                  I &&
                                                      (0, s.jsx)(rq.A, {
                                                          wrap: rq.A.Wrap.WRAP,
                                                          align: rq.A.Align.START,
                                                          justify: rq.A.Justify.START,
                                                          className: r9.LX,
                                                          children: e.map((e) =>
                                                              (0, s.jsx)(
                                                                  tw.m,
                                                                  {
                                                                      text: e.name,
                                                                      ...rV.Uk,
                                                                      children: (0, s.jsx)(
                                                                          "div",
                                                                          {
                                                                              className: o()(r9.Th, {
                                                                                  [r4.vT]: null != v && v !== e.id,
                                                                              }),
                                                                              onMouseEnter: () => {
                                                                                  C(e.id);
                                                                              },
                                                                              onMouseLeave: () => {
                                                                                  C(null);
                                                                              },
                                                                              children: (0, s.jsx)(rz.A, {
                                                                                  size: 32,
                                                                                  enlargeOnInteraction: !0,
                                                                                  enlargeWithName: !1,
                                                                                  enlargeScaleFactor: 2,
                                                                                  isInteracting: v === e.id,
                                                                                  sticker: e,
                                                                              }),
                                                                          },
                                                                          e.id,
                                                                      ),
                                                                  },
                                                                  e.id,
                                                              ),
                                                          ),
                                                      }),
                                              ],
                                          }),
                                  ],
                              });
                          })(),
                  ],
              }),
          })
        : (0, s.jsx)(rV.Y0, { className: r4.v0 });
}
function an(e) {
    let { channel: t, closePopout: n, sticker: i } = e;
    return (0, s.jsx)(rJ.l, {
        "aria-label": i.name,
        children: (0, s.jsx)(rV.Uq, {
            className: r4.Bm,
            children: (0, s.jsx)(r7, {
                sticker: i,
                description: z.intl.format(z.t.hGWuxU, {
                    openPremiumSettings: () => {
                        (n(), r8(t));
                    },
                }),
            }),
        }),
    });
}
let ai = function (e) {
    let { renderableSticker: t, channel: n, closePopout: i, refreshPositionKey: l } = e,
        [r, a] = (0, rF.Zq)(t, !0);
    return null != r && (0, s_.FD)(r)
        ? (0, s.jsx)(ae, { sticker: r, closePopout: i, channel: n, refreshPositionKey: l })
        : null != r && (0, s_.Xw)(r)
          ? (0, s.jsx)(at, { sticker: r, channel: n, closePopout: i, refreshPositionKey: l })
          : a
            ? (0, s.jsx)(an, { channel: n, closePopout: i, sticker: t })
            : (0, s.jsx)(rV.Y0, {});
};
var al = n(751686);
let as = (0, rT.xI)(rU.A.STICKERS_CONSTANTS_STICKER_DIMENSION),
    ar = (e) => {
        let { renderableSticker: t, channel: n, isInteracting: i } = e,
            l = r.useRef(null),
            [a, o] = r.useState(!0),
            [d, c] = r.useState(String(Date.now())),
            [u] = (0, rF.Zq)(t, i),
            { analyticsLocations: m } = (0, x.Ay)(f.A.STICKER_MESSAGE),
            h = (0, s.jsxs)("span", {
                className: al.Zl,
                children: [
                    (0, s.jsx)(rw.StickerSmallIcon, { size: "xs", color: "currentColor", className: al.lA }),
                    (u ?? t).name,
                ],
            });
        return (0, s.jsx)(x.f5, {
            value: m,
            children: (0, s.jsx)("div", {
                className: al.be,
                children: (0, s.jsx)(rB.Y, {
                    align: "center",
                    animation: rB.Y.Animation.TRANSLATE,
                    positionKey: d,
                    onRequestClose: () => {
                        o(!0);
                    },
                    renderPopout: (e) =>
                        (0, s.jsx)(ai, {
                            ...e,
                            renderableSticker: t,
                            channel: n,
                            refreshPositionKey: () => c(String(Date.now())),
                        }),
                    targetElementRef: l,
                    children: (e) => {
                        let { onClick: n } = e;
                        return (0, s.jsx)(tw.m, {
                            ...rV.Uk,
                            shouldShow: a,
                            __unsupportedReactNodeAsText: (0, rH.yR)(h),
                            "aria-label": !1,
                            onTooltipShow: () => {
                                var e;
                                null != (e = u) &&
                                    nq.Ay.trackWithMetadata(es.HAw.EXPRESSION_TOOLTIP_VIEWED, {
                                        type: nb.e.STICKER_IN_MESSAGE_HOVER,
                                        expression_id: e.id,
                                        expression_name: e.name,
                                        is_animated: (0, rY.Tw)(e.format_type),
                                        is_custom: (0, rY.zN)(e.type),
                                    });
                            },
                            children: (0, s.jsx)(eL.D, {
                                innerRef: l,
                                className: al.q7,
                                onClick: (e) => {
                                    (o(!a), n(e));
                                },
                                tag: "span",
                                children: (0, s.jsx)(rz.A, { isInteracting: i, size: as, sticker: u ?? t }),
                            }),
                        });
                    },
                }),
            }),
        });
    };
var aa = n(406704),
    ao = n(531142),
    ad = n(140735),
    ac = n(442433),
    au = n(143413),
    am = n(321045),
    ah = n(456874),
    ag = n(707539),
    ap = n(80682),
    aA = n(448368),
    af = n(943220);
n(838541);
let ax = { formatInline: !0, allowLinks: !0 };
function aI(e) {
    let { message: t, channel: n } = e,
        { isBlocked: i, isIgnored: l } = (0, u.cf)(
            [M.A],
            () => ({ isBlocked: M.A.isBlockedForMessage(t), isIgnored: M.A.isIgnoredForMessage(t) }),
            [t],
        ),
        a = r.useMemo(() => ({ [n.guild_id]: [t.author.id] }), [n.guild_id, t.author.id]);
    (0, ap.Eq)(a, "ThreadMessageAccessoryMessage");
    let { content: o } = (0, iy.A)(t, ax),
        d = null != t.content && "" !== t.content ? o : null,
        c = (0, rG.IL)(n);
    return (0, s.jsxs)("div", {
        className: sV.up,
        children: [
            (0, s.jsx)("img", { alt: "", src: t.author.getAvatarURL(n.guild_id, 16), className: sV.FJ }),
            (0, s.jsx)(af.A, { message: t, channel: n, compact: !0 }),
            (0, s.jsx)("div", {
                className: sV.Au,
                children: c
                    ? (0, s.jsx)("span", { className: sV.dp, children: z.intl.string(z.t["5uaI/7"]) })
                    : (function (e, t, n, i) {
                          let {
                              contentPlaceholder: l,
                              renderedContent: r,
                              leadingIcon: a,
                              trailingIcon: o,
                          } = (0, aA.o)(e, t, n, i, sV.tP, {
                              trailingIconClass: sV._v,
                              leadingIconClass: sV.a5,
                              iconSize: 20,
                          });
                          return (0, s.jsxs)(s.Fragment, {
                              children: [a, r ?? (0, s.jsx)("span", { className: sV.dp, children: l }), o],
                          });
                      })(t, d, i, l),
            }),
        ],
    });
}
var aE = n(747926),
    av = n(650583),
    aC = n(77462);
function a_(e) {
    let { message: t, compact: n } = e,
        i = (0, u.bG)([L.A], () => L.A.getChannel(ik.default.castMessageIdAsChannelId(t.id)));
    return null == i ? null : (0, s.jsx)(aj, { channel: i, compact: n, isSystemMessage: (0, au.A)(t) });
}
function aj(e) {
    var t;
    let i,
        l,
        r,
        { channel: a, compact: d, isSystemMessage: c } = e,
        m = (0, iT.Ay)(a),
        h = (0, u.bG)([ah.A], () => ah.A.getCount(a.id)),
        g =
            ((t = a),
            (i = (0, u.bG)([ah.A], () => ah.A.getMostRecentMessage(t.id))),
            (l = (0, u.bG)([ah.A], () => ah.A.getCount(t.id))),
            (r = (0, ag.JO)(t)),
            t.threadMetadata?.archived
                ? z.intl.string(z.t.ZTo4HS)
                : null == l || 0 === l
                  ? z.intl.string(z.t.HYtNyE)
                  : null == i
                    ? (0, s.jsxs)(s.Fragment, {
                          children: [
                              (0, s.jsx)("span", { children: z.intl.string(z.t.ZTo4HS) }),
                              (0, s.jsx)("span", { className: aC.vE, children: (0, ag.aK)(r) }),
                          ],
                      })
                    : (0, s.jsxs)(s.Fragment, {
                          children: [
                              (0, s.jsx)(aI, { message: i, channel: t }),
                              (0, s.jsx)("span", { className: aC.vE, children: (0, ag.aK)(r) }),
                          ],
                      })),
        A = null != h && h > 0;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)("div", { className: o()(aC.GI, { [aC.E]: !d, [aC.E_]: c }) }),
            (0, s.jsx)(eL.D, {
                onClick: function (e) {
                    (e.stopPropagation(), (0, aE.JA)(a, e.shiftKey));
                },
                onKeyDown: function (e) {
                    e.stopPropagation();
                    let t = !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey,
                        n = e.shiftKey && !(e.altKey || e.ctrlKey || e.metaKey);
                    (e.key === av.dh.SPACE || e.key === av.dh.ENTER) &&
                        (e.preventDefault(), (t || n) && (0, aE.JA)(a, n));
                },
                onContextMenu: function (e) {
                    (0, ac.L3)(e, async () => {
                        let { default: e } = await Promise.all([
                            n.e(926132),
                            n.e(391763),
                            n.e(491001),
                            n.e(363709),
                            n.e(603998),
                            n.e(691671),
                            n.e(947502),
                            n.e(343266),
                            n.e(965789),
                            n.e(412255),
                            n.e(63340),
                            n.e(896804),
                            n.e(421060),
                            n.e(275289),
                            n.e(697367),
                            n.e(699011),
                            n.e(536478),
                            n.e(703869),
                            n.e(426760),
                            n.e(420105),
                        ]).then(n.bind(n, 949488));
                        return (t) => (0, s.jsx)(e, { channel: a, ...t });
                    });
                },
                "aria-roledescription": z.intl.string(z.t["8ipxiY"]),
                className: o()(aC.kL, { [aC.og]: c }),
                children: (0, s.jsxs)(ao.R, {
                    children: [
                        (0, s.jsxs)("div", {
                            className: aC.kq,
                            children: [
                                (0, s.jsx)(ad.A, { children: z.intl.string(z.t["7Xm5QI"]) }),
                                (0, s.jsx)(p.E, {
                                    variant: "body-sm/semibold",
                                    color: "text-strong",
                                    tag: "span",
                                    className: aC.UU,
                                    children: m,
                                }),
                                (0, s.jsx)("span", {
                                    className: aC.lO,
                                    "aria-hidden": !A,
                                    children: (0, am.ub)(h, a.id),
                                }),
                            ],
                        }),
                        (0, s.jsx)(p.E, {
                            variant: "body-sm/normal",
                            "aria-hidden": !0,
                            lineClamp: 1,
                            color: "text-default",
                            className: aC.sb,
                            children: g,
                        }),
                    ],
                }),
            }),
        ],
    });
}
var aN = n(851767),
    ay = n(215530),
    ab = n(562153),
    aT = n(183555),
    aS = n(527212),
    ak = n(391210),
    aR = n(249790),
    aL = n(254828),
    aM = n(783123),
    aP = n(213994),
    aO = n(753504);
function aD(e) {
    let { userId: t, guildId: n, channelId: i, messageId: l, onReveal: r } = e,
        a = (0, u.bG)([O.default], () => O.default.getUser(t)),
        o = (0, u.bG)([M.A], () => M.A.isBlocked(t)),
        d = ab.Ay.useName(n, i, a),
        c = (0, aS.Ay)(t, n),
        [m, h] = (0, ak.A)(),
        { analyticsLocations: g } = (0, x.Ay)(o ? f.A.BLOCKED_PROFILE_EMBED : f.A.IGNORED_PROFILE_EMBED),
        A = (0, aT.pb)({ layout: "EMBED", userId: t, guildId: n, channelId: i, messageId: l });
    return null == a
        ? null
        : (0, s.jsx)(x.f5, {
              value: g,
              children: (0, s.jsx)(aT.of, {
                  value: A,
                  fetchStartedAt: c?.fetchStartedAt,
                  fetchEndedAt: c?.fetchEndedAt,
                  isLoaded: c?.isLoaded === !0 && m,
                  children: (0, s.jsx)(aP.A, {
                      user: a,
                      displayProfile: null,
                      size: "sm",
                      className: aO.k,
                      containerRef: h,
                      headingText: z.intl.formatToPlainString(z.t["8yRya1"], { name: d }),
                      children: (0, s.jsxs)(iY.B, {
                          align: "center",
                          gap: 16,
                          children: [
                              (0, s.jsxs)(iY.B, {
                                  align: "center",
                                  gap: 8,
                                  children: [
                                      (0, s.jsx)(aR.A, { user: a, guildId: n }),
                                      (0, s.jsx)(e6.D, {
                                          variant: "heading-lg/semibold",
                                          children: z.intl.string(z.t.b33pLD),
                                      }),
                                      (0, s.jsx)(p.E, {
                                          variant: "body-sm/medium",
                                          children: z.intl.format(o ? z.t["8F+WNz"] : z.t["/cZp5s"], { username: d }),
                                      }),
                                  ],
                              }),
                              (0, s.jsxs)(iY.B, {
                                  align: "center",
                                  gap: 8,
                                  children: [
                                      (0, s.jsx)(aM.A, { isBlocked: o, onClick: r }),
                                      (0, s.jsx)(aL.A, { userId: t, onClick: r }),
                                  ],
                              }),
                          ],
                      }),
                  }),
              }),
          });
}
var aG = n(702422),
    aU = (((i = {}).NO_USER_RECORD = "NO_USER_RECORD"), (i.RENDER_ERROR = "RENDER_ERROR"), i);
function aw(e) {
    let { userId: t, reason: n, guildId: i, channelId: l, errorStatus: s } = e;
    nq.Ay.trackWithMetadata(es.HAw.USER_PROFILE_EMBED_RENDER_FAILED, {
        linked_user_id: t,
        failure_reason: n,
        error_status: s,
        guild_id: i ?? void 0,
        channel_id: l ?? void 0,
    });
}
function aB(e) {
    let { userId: t, guildId: n, channelId: i, messageId: l } = e,
        [a, o] = (0, ay.A)(t),
        d = r.useRef(!1),
        c = (0, u.bG)(
            [O.default, aN.A],
            () => {
                if (aN.A.isFetchingProfile(t, n ?? void 0) || null != O.default.getUser(t)) return null;
                let e = aN.A.getUserProfile(t);
                return (e?.fetchEndedAt ?? 0) > 0 ? aU.NO_USER_RECORD : null;
            },
            [t, n],
        ),
        m = r.useRef(!1);
    (r.useEffect(() => {
        m.current = !1;
    }, [t]),
        r.useEffect(() => {
            null == c ||
                m.current ||
                ((m.current = !0),
                aw({
                    userId: t,
                    reason: c,
                    guildId: n,
                    channelId: i,
                    errorStatus: aN.A.getUserProfile(t)?.fetchError?.status,
                }));
        }, [c, t, n, i]));
    let h = r.useCallback((e) => {
            null != e && d.current && ((d.current = !1), e.focus());
        }, []),
        g = r.useCallback(() => {
            ((d.current = !0), o());
        }, [o]);
    return a
        ? (0, s.jsx)(aD, { userId: t, guildId: n, channelId: i, messageId: l, onReveal: g })
        : (0, s.jsx)(aG.G, { userId: t, guildId: n, channelId: i, messageId: l, headingRef: h });
}
class aH extends r.Component {
    state = { hasError: !1 };
    static getDerivedStateFromError() {
        return { hasError: !0 };
    }
    componentDidCatch(e) {
        (ni.A.captureException(e),
            aw({
                userId: this.props.userId,
                reason: aU.RENDER_ERROR,
                guildId: this.props.guildId,
                channelId: this.props.channelId,
            }));
    }
    render() {
        return this.state.hasError ? null : this.props.children;
    }
}
function aV(e) {
    let { userId: t, guildId: n, channelId: i, messageId: l } = e;
    return (0, s.jsx)(aH, {
        userId: t,
        guildId: n,
        channelId: i,
        children: (0, s.jsx)(aB, { userId: t, guildId: n, channelId: i, messageId: l }),
    });
}
var aF = n(383233),
    aY = n(834942),
    az = n(644447),
    aK = n(659674),
    aW = n(998218),
    aJ = n(320889),
    aZ = n(294520),
    aX = n(432005),
    aq = n(697470),
    a$ = n(863439),
    aQ = n(707985),
    a0 = n(597798),
    a1 = n(265422),
    a2 = n(877126);
function a3(e) {
    let { guild: t, channel: n, message: i } = e,
        l = P.A.getGuildId(),
        a = ea.Ay.getChannelId(l),
        o = r.useCallback(() => {
            (eH.default.track(es.HAw.CHANNEL_LINK_PREVIEW_JOINED, {
                author_id: i.author?.id,
                link_guild_id: t.id,
                link_channel_id: n.id,
                link_channel_type: n.type,
                guild_id: l,
                channel_id: a,
            }),
                (0, a1.i)(t.id, n.id),
                a0.default.selectVoiceChannel(n.id));
        }, [i, t, n, l, a]),
        d = (0, s.jsx)(iX.A.Channel, { channel: n });
    return (0, s.jsx)(iX.A, {
        children: (0, s.jsxs)(iX.A.Body, {
            children: [
                (0, s.jsxs)("div", {
                    className: lQ.iH,
                    children: [
                        (0, s.jsx)(iX.A.Icon, { guild: t }),
                        (0, s.jsx)(iX.A.Info, {
                            title: d,
                            onClick: o,
                            children: (0, s.jsxs)("span", {
                                className: lQ.FA,
                                children: [
                                    z.intl.format(z.t["2wimj5"], { guildName: t.name }),
                                    (0, s.jsx)("span", {
                                        className: lQ.E3,
                                        children: (0, s.jsx)(a2.A, { guild: t, isBannerVisible: !1 }),
                                    }),
                                ],
                            }),
                        }),
                    ],
                }),
                (0, s.jsx)("div", {
                    className: lQ.UD,
                    children: (0, s.jsx)(eh.$, {
                        fullWidth: !0,
                        onClick: o,
                        variant: "active",
                        text: n.isGuildStageVoice() ? z.intl.string(z.t["7vb2cc"]) : z.intl.string(z.t["96ANUN"]),
                    }),
                }),
            ],
        }),
    });
}
function a5(e) {
    let { code: t, message: n } = e,
        [i, l] = t.split("/"),
        r = L.A.getChannel(l),
        a = n5.A.getGuild(i);
    return null != r && r.isGuildVocal() && null != a && te.A.can(es.xBc.VIEW_CHANNEL, r) && te.A.can(es.xBc.CONNECT, r)
        ? (0, s.jsx)(a3, { guild: a, channel: r, message: n })
        : null;
}
var a6 = n(789645),
    a4 = n(911408),
    a9 = n(953756),
    a8 = n(564107),
    a7 = n(216763),
    oe = n(359886);
function ot(e) {
    let {
            components: t,
            message: n,
            gifAutoPlay: i,
            getGifFavButton: l,
            getOnMediaItemContextMenu: r,
            shouldHideMediaOptions: a,
            enabledContentHarmTypeFlags: d,
            onSuppressEmbed: c,
            hiddenSpoiler: u = !1,
        } = e,
        [m, h] = (0, a9.zn)();
    return 0 === t.length
        ? null
        : (0, s.jsx)(a8.N, {
              gifAutoPlay: i,
              getGifFavButton: l,
              getOnMediaItemContextMenu: r,
              shouldHideMediaOptions: a,
              enabledContentHarmTypeFlags: d,
              children: (0, s.jsx)(a4.f5, {
                  message: n,
                  shouldDisableInteractiveComponents: !0,
                  children: (0, s.jsx)(a9.O7.Root, {
                      containerInnerWidth: h,
                      children: (0, s.jsx)("div", {
                          style: { width: "100%" },
                          ref: m,
                          children: (0, s.jsx)(a9.O7.AutoMeasuredNestedContainer, {
                              children: (e) =>
                                  (0, s.jsxs)("div", {
                                      ref: e,
                                      "aria-hidden": u,
                                      className: o()(a7.O0, oe.k, oe.z, { [a7.dK]: u }),
                                      children: [
                                          null != c &&
                                              (0, s.jsx)(eL.D, {
                                                  focusProps: { offset: { bottom: 4 } },
                                                  className: a7.PP,
                                                  onClick: c,
                                                  "aria-label": z.intl.string(z.t.GT3fNz),
                                                  children: (0, s.jsx)(a6.XSmallIcon, {
                                                      size: "xs",
                                                      color: "currentColor",
                                                  }),
                                              }),
                                          (0, l6.fD)(t),
                                      ],
                                  }),
                          }),
                      }),
                  }),
              }),
          });
}
var on = n(451988),
    oi = n(261958),
    ol = n(212245),
    os = n(775602),
    or = n(211449),
    oa = n(550151),
    oo = n(392054),
    od = n(853390),
    oc = n(290863),
    ou = n(811024),
    om = n(487887),
    oh = n(555375);
let og = r.memo((e) => {
    let { start: t } = e,
        [n, i] = r.useState(0),
        l = (0, sh.j)(),
        s = (0, u.bG)([os.Ay], () => os.Ay.useReducedMotion),
        a = !1 === l || s;
    return (
        r.useEffect(() => {
            let e = new on.IX();
            return (
                e.start(a ? 15 * np.A.Millis.SECOND : np.A.Millis.SECOND, () => {
                    i((new Date().getTime() - t) / np.A.Millis.SECOND);
                }),
                () => e.stop()
            );
        }, [a, t]),
        (0, od.fU)(n)
    );
});
og.displayName = "ActivityRuntimeCounter";
let op = r.memo(function (e) {
    let t,
        { application: n, channelId: i, guildId: l, message: a } = e,
        { analyticsLocations: d } = (0, x.Ay)(f.A.ACTIVITY_INSTANCE_EMBED),
        c = (0, ol.p)(),
        m = (0, u.bG)([L.A], () => L.A.getChannel(i), [i]),
        h = m?.isThread?.() ? m?.parent_id : i,
        g = (0, u.bG)([R.default], () => R.default.getId()),
        {
            embeddedActivity: A,
            currentEmbeddedActivity: I,
            activityLaunchState: E,
        } = (0, u.cf)(
            [eo.Ay],
            () => ({
                embeddedActivity: eo.Ay.getEmbeddedActivitiesForChannelIncludingHidden(h ?? "").find(
                    (e) => e.applicationId === n.id,
                ),
                currentEmbeddedActivity: eo.Ay.getCurrentEmbeddedActivity(),
                activityLaunchState: eo.Ay.getLaunchState(n.id, h ?? void 0),
            }),
            [h, n.id],
        ),
        v = A?.userIds,
        C = (0, u.yK)(
            [O.default],
            () =>
                Array.from(v ?? [])
                    .map((e) => O.default.getUser(e))
                    .filter(lI.Vq),
            [v],
        ),
        _ = (0, u.bG)(
            [oc.A],
            () => {
                if (null == v) return null;
                for (let e of v) {
                    let t = oc.A.findActivity(e, (e) => e.application_id === n.id);
                    if (null != t) return t;
                }
                return null;
            },
            [n.id, v],
        ),
        j = _?.details,
        y = r.useMemo(() => {
            let e = new lG.Ay(n);
            return (null == e.embeddedActivityConfig && (e.embeddedActivityConfig = om.Gl), e);
        }, [n]),
        b = (0, oa.vG)({ userId: g, channelId: i, application: y }),
        T = null == A,
        S = (function (e) {
            let { embeddedActivity: t, joinability: n, currentEmbeddedActivity: i, channel: l } = e;
            return r.useMemo(
                () =>
                    (function (e) {
                        let { embeddedActivity: t, joinability: n, currentEmbeddedActivity: i, channel: l } = e,
                            s = null == t,
                            r = {
                                disabled: !1,
                                isJoinAction: !s,
                                text: s ? z.intl.string(z.t.RscU7I) : z.intl.string(z.t.sqe0hj),
                                tooltip: void 0,
                            },
                            a = (0, ou.pE)(l);
                        if (null != t && null != i && t.launchId === i.launchId)
                            return { ...r, disabled: !0, text: z.intl.string(z.t.DPfdsq), tooltip: void 0 };
                        if (s) return { ...r, disabled: !a, tooltip: a ? void 0 : z.intl.string(z.t.f41E1g) };
                        if (null != n && n !== oa.Gy.CAN_JOIN) {
                            let e;
                            switch (n) {
                                case oa.Gy.NO_USE_EMBEDDED_ACTIVITIES_PERMISSION:
                                    e = z.intl.string(z.t.hHGrWz);
                                    break;
                                case oa.Gy.ACTIVITY_AGE_GATED:
                                    e = z.intl.string(z.t["4WuFRE"]);
                                    break;
                                case oa.Gy.CHANNEL_CONTENT_GATED:
                                    e = z.intl.string(z.t.pKLV22);
                                    break;
                                case oa.Gy.ACTIVITIES_FEATURE_NOT_ENABLED_FOR_OS:
                                    e = z.intl.string(z.t.uGDCcw);
                                    break;
                                case oa.Gy.ACTIVITY_NOT_SUPPORTED_ON_OS:
                                    e = z.intl.string(z.t.UXoQTp);
                                    break;
                                case oa.Gy.CHANNEL_FULL:
                                    e = z.intl.string(z.t.rZfiNq);
                                    break;
                                case oa.Gy.NO_CHANNEL_CONNECT_PERMISSION:
                                    e = z.intl.string(z.t.w5SAps);
                                    break;
                                case oa.Gy.NO_CHANNEL:
                                case oa.Gy.NO_GUILD:
                                case oa.Gy.NO_USER:
                                case oa.Gy.IS_AFK_CHANNEL:
                                    e = z.intl.string(z.t.Etp6uI);
                            }
                            return { ...r, disabled: !0, tooltip: e };
                        }
                        return r;
                    })({ embeddedActivity: t, joinability: n, currentEmbeddedActivity: i, channel: l }),
                [t, n, i, l],
            );
        })({ embeddedActivity: A, joinability: b, currentEmbeddedActivity: I, channel: m }),
        k = r.useId(),
        M = null != E && E.isLaunching && E.componentId === k,
        P = S.disabled ? z.intl.string(z.t.JBnc7N) : z.intl.string(z.t.cX9uLZ),
        G = (0, q.F)(y, () => {
            eH.default.track(es.HAw.ACTIVITY_INSTANCE_EMBED_CLICKED, {
                application_id: n.id,
                channel_id: i,
                channel_type: m?.type,
                cta: "View",
            });
        }),
        U = D.Ay.getApplicationIconURL({ id: n.id, icon: n.icon, bot: n.bot });
    S.disabled && (t = S.tooltip);
    let Y = C.length,
        K = _?.timestamps?.start ?? _?.created_at,
        Z = (function (e) {
            let { activity: t, activityUsersCount: n } = e;
            switch (t?.type) {
                case B.$.STREAMING:
                    return { text: z.intl.formatToPlainString(z.t.tyCw2q, { count: n }), Icon: H.ScreenStreamIcon };
                case B.$.LISTENING:
                    return { text: z.intl.formatToPlainString(z.t["2l8yka"], { count: n }), Icon: V.MusicIcon };
                default:
                    return { text: z.intl.formatToPlainString(z.t.yJj035, { count: n }), Icon: F.GameControllerIcon };
            }
        })({ activity: _, activityUsersCount: Y }),
        X = [
            {
                label: S.text,
                trackingArea: J.kY.PLAY,
                onClick: async function () {
                    (eH.default.track(es.HAw.ACTIVITY_INSTANCE_EMBED_CLICKED, {
                        application_id: n.id,
                        channel_id: i,
                        channel_type: m?.type,
                        is_activity_start: T,
                        cta: "Play",
                    }),
                        T
                            ? await N.A.launch({
                                  applicationId: n.id,
                                  channelId: i,
                                  locationObject: c.location,
                                  analyticsLocations: d,
                                  componentId: k,
                                  commandOrigin: oo.iw.ACTIVITY_INSTANCE_EMBED,
                              })
                            : await (0, or.A)({
                                  applicationId: A.applicationId,
                                  activityChannelId: i,
                                  locationObject: c.location,
                                  analyticsLocations: d,
                                  componentId: k,
                              }));
                },
                disabled: S.disabled,
                disabledReason: t,
                submitting: M,
            },
        ];
    return (0, s.jsx)(w.h, {
        header: z.intl.string(z.t.pkq6Vq),
        title: n.name,
        iconSrc: U,
        info: (0, s.jsx)("div", {
            className: oh.QR,
            children: T
                ? (0, s.jsx)(p.E, { variant: "body-xs/medium", color: "none", children: P })
                : (0, s.jsxs)(s.Fragment, {
                      children: [
                          null != j &&
                              (0, s.jsxs)("div", {
                                  className: oh.oL,
                                  children: [
                                      null != K &&
                                          (0, s.jsxs)("div", {
                                              className: oh.DT,
                                              children: [
                                                  (0, s.jsx)("div", {
                                                      className: oh.y9,
                                                      children: (0, s.jsx)(Z.Icon, {
                                                          size: "xxs",
                                                          color: "currentColor",
                                                      }),
                                                  }),
                                                  (0, s.jsx)(p.E, {
                                                      variant: "body-xs/medium",
                                                      color: "none",
                                                      children: (0, s.jsx)(og, { start: K }),
                                                  }),
                                              ],
                                          }),
                                      (0, s.jsxs)("div", {
                                          className: o()(oh.DT, oh.PK),
                                          children: [
                                              (0, s.jsx)("div", {
                                                  children: (0, s.jsx)(oi.PaperIcon, {
                                                      size: "xxs",
                                                      color: "currentColor",
                                                  }),
                                              }),
                                              (0, s.jsx)(p.E, {
                                                  variant: "body-xs/medium",
                                                  color: "none",
                                                  lineClamp: 1,
                                                  children: j,
                                              }),
                                          ],
                                      }),
                                  ],
                              }),
                          Y > 0 && (0, s.jsx)(W, { activityUsers: C, guildId: l, activityText: Z.text }),
                      ],
                  }),
        }),
        actions: X,
        onClickContent: G,
        trackingConfig: {
            id: n.id,
            linkType: $.J.ACTIVITY_INSTANCE,
            guildId: l,
            channelId: i,
            messageId: a.id,
            isDeadEnd: T,
        },
    });
});
var oA = n(376767),
    of = n(439401),
    ox = n(657044),
    oI = n(597770),
    oE = n(863574),
    ov = n(707606),
    oC = n(456412),
    o_ = n(86379),
    oj = n(242874),
    oN = n(153626);
let oy = (0, s1.mj)({
    name: "2026-10-dm-gift-back-button",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var ob = n(620301),
    oT = n(499454),
    oS = n(635676),
    ok = n(928550),
    oR = n(30793),
    oL = n(189081);
function oM(e) {
    let { color: t = "currentColor", foreground: n, ...i } = e;
    return (0, s.jsx)("svg", {
        ...(0, lJ.A)(i),
        viewBox: "0 0 136 56",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        children: (0, s.jsxs)("g", {
            className: n,
            fill: t,
            children: [
                (0, s.jsx)("path", {
                    d: "M124.299 22.9512H107.187C106.75 22.9512 106.368 23.2787 106.313 23.7154L105.495 29.3918C105.413 29.9103 105.822 30.4015 106.368 30.4015H109.506C109.834 30.4015 110.025 30.729 109.916 31.0019C109.534 31.9025 109.234 32.9122 109.097 33.9766L107.514 44.9746C106.477 52.343 112.591 56 119.277 56C126.264 56 133.142 52.3157 134.179 44.9746L135.762 33.9766C136.744 26.7719 130.822 23.115 124.299 22.9512ZM127.574 34.0038L125.991 44.7563C125.636 47.2943 122.771 48.4678 120.123 48.4678C117.667 48.4678 115.265 47.2943 115.593 44.9746L117.176 33.9766C117.53 31.575 120.396 30.3469 123.043 30.3469C125.691 30.3469 127.956 31.575 127.574 34.0038Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M29.3491 22.9512H22.9627C22.526 22.9512 22.1439 23.2787 22.0894 23.7154L20.1243 37.7154V37.7427L20.2062 43.1462C20.2062 43.2553 20.1243 43.3645 20.0151 43.3918L18.1866 36.8694V36.8421L12.4825 23.497C12.346 23.1696 12.0185 22.9512 11.6637 22.9512H5.19545C4.75878 22.9512 4.37668 23.2787 4.3221 23.7154L0.00992229 54.5536C-0.0719545 55.0994 0.364722 55.5633 0.883275 55.5633H7.32425C7.76092 55.5633 8.14302 55.2358 8.1976 54.7992L9.88972 42.5458V42.5185L9.80784 36.2417L9.99889 36.1871L11.9366 42.7095V42.7368L17.2586 55.0448C17.3951 55.3723 17.7226 55.5906 18.0774 55.5906H25.0642C25.5009 55.5906 25.883 55.2631 25.9376 54.8265L30.2497 23.9883C30.3316 23.4425 29.8949 22.9512 29.3491 22.9512Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M43.322 22.9512H36.8814C36.4448 22.9512 36.0627 23.2787 36.0081 23.7154L31.6962 54.5263C31.6144 55.0721 32.051 55.536 32.5695 55.536H39.0101C39.4467 55.536 39.8288 55.2085 39.8834 54.7719L44.1953 23.961C44.2771 23.4424 43.8678 22.9512 43.322 22.9512Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M73.5353 22.9512H49.4363C48.9996 22.9512 48.6175 23.2787 48.5629 23.7154L47.7168 29.4736C47.635 30.0194 48.0443 30.4834 48.5902 30.4834H55.3314C55.8772 30.4834 56.2866 30.9473 56.2047 31.4931L53.0388 54.5263C52.957 55.0721 53.3936 55.536 53.9122 55.536H60.435C60.8717 55.536 61.2538 55.2085 61.3084 54.7719L64.5562 31.2475C64.6107 30.8109 64.9928 30.4834 65.4295 30.4834H72.662C73.0986 30.4834 73.4807 30.1559 73.5353 29.7192L74.3814 23.961C74.5178 23.4424 74.0812 22.9512 73.5353 22.9512Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M91.9575 22.9512H79.7033C79.2666 22.9512 78.8845 23.2787 78.8299 23.7154L74.5177 54.5263C74.4359 55.0721 74.8725 55.536 75.3911 55.536H81.9139C82.3506 55.536 82.7327 55.2085 82.7873 54.7719L84.0427 45.575C84.07 45.3567 84.2611 45.1929 84.4794 45.1929H85.3255C85.4892 45.1929 85.6257 45.2748 85.7076 45.4113L91.9302 55.1539C92.0939 55.3996 92.3669 55.5633 92.6944 55.5633H100.773C101.482 55.5633 101.919 54.7446 101.51 54.1715L94.9596 44.8109C94.7959 44.5925 94.8778 44.2651 95.1234 44.1559C99.2991 42.1091 101.728 40.035 102.52 34.1949C103.448 26.5536 98.6714 22.9512 91.9575 22.9512ZM94.1954 34.3313C93.9771 36.2144 92.5033 38.0974 89.9651 38.0974H86.1715C85.6257 38.0974 85.2163 37.6062 85.2982 37.0877L86.1169 31.4113C86.1715 30.9746 86.5536 30.6471 86.9903 30.6471H91.0568C93.4586 30.6471 94.4411 32.3664 94.1954 34.3313Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M29.1035 3.43858H33.7428C34.8617 3.43858 35.8169 3.60233 36.581 3.9571C37.2906 4.2573 37.891 4.77581 38.3276 5.43079C38.7097 6.08576 38.928 6.8226 38.9007 7.55944C38.9007 8.32357 38.7097 9.06041 38.3003 9.71539C37.8637 10.3976 37.2087 10.9162 36.4719 11.2437C35.6532 11.6257 34.6161 11.8167 33.4153 11.8167H29.1035V3.43858V3.43858ZM33.3881 9.66081C34.1522 9.66081 34.7253 9.46977 35.1346 9.08771C35.544 8.67835 35.7623 8.13254 35.735 7.53215C35.7623 6.98634 35.5713 6.46782 35.1892 6.08576C34.8345 5.73098 34.2886 5.53995 33.5518 5.53995H32.1054V9.63351H33.3881V9.66081Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M45.8881 11.7895C45.2877 11.6257 44.6873 11.3801 44.1415 11.0526V9.06043C44.6055 9.4152 45.1513 9.66082 45.6971 9.79727C46.3248 9.9883 46.9525 10.0702 47.6074 10.0975C47.8258 10.0975 48.0441 10.0702 48.2624 9.9883C48.3989 9.90643 48.4807 9.82456 48.4807 9.7154C48.4807 9.60624 48.4534 9.49707 48.3716 9.4152C48.2351 9.30604 48.0714 9.25146 47.9076 9.22417L46.4885 8.89668C45.6698 8.70565 45.0967 8.43275 44.7419 8.10526C44.3872 7.75049 44.1961 7.25926 44.2234 6.76803C44.2234 6.33138 44.3872 5.89473 44.6873 5.56725C45.0421 5.18518 45.4788 4.91228 45.97 4.77583C46.5977 4.58479 47.2527 4.47563 47.9349 4.50292C48.5626 4.50292 49.163 4.5575 49.7634 4.72124C50.2546 4.83041 50.7185 5.02144 51.1552 5.26705V7.1501C50.7458 6.90448 50.3092 6.74074 49.8725 6.63158C49.3813 6.49512 48.8628 6.44054 48.3716 6.44054C47.6347 6.44054 47.2527 6.577 47.2527 6.82261C47.2527 6.93177 47.3072 7.04093 47.4164 7.09551C47.6074 7.17739 47.8258 7.23197 48.0441 7.28655L49.2449 7.50487C50.009 7.64132 50.6094 7.88694 50.9914 8.21442C51.3735 8.54191 51.5645 9.06043 51.5645 9.7154C51.5645 10.4249 51.2098 11.0799 50.6094 11.4347C49.9817 11.8441 49.0811 12.0624 47.9076 12.0624C47.2254 12.0351 46.5431 11.9532 45.8881 11.7895Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M54.3486 11.5438C53.7209 11.2436 53.1751 10.7797 52.7931 10.1793C52.4383 9.60622 52.2745 8.92396 52.2745 8.2417C52.2745 7.55944 52.4383 6.90447 52.8203 6.33137C53.2024 5.73098 53.7482 5.29433 54.4032 4.99413C55.1946 4.66665 56.0406 4.47562 56.8866 4.50291C58.0874 4.50291 59.0699 4.74852 59.8613 5.26704V7.45027C59.5611 7.25924 59.2336 7.0955 58.8788 6.98634C58.4968 6.87718 58.0874 6.7953 57.678 6.7953C56.9412 6.7953 56.3681 6.93176 55.9315 7.20466C55.3311 7.53215 55.14 8.26899 55.4675 8.86938C55.5767 9.06041 55.7404 9.22415 55.9315 9.33332C56.3408 9.60622 56.9139 9.74267 57.7053 9.74267C58.1147 9.74267 58.4968 9.68809 58.8788 9.57893C59.2336 9.46977 59.5611 9.33332 59.8613 9.14228V11.2436C58.9334 11.7895 57.8964 12.0624 56.832 12.0351C55.986 12.0624 55.1127 11.8986 54.3486 11.5438Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M62.8365 11.5439C62.1816 11.2437 61.6358 10.7797 61.2537 10.1793C60.8989 9.60624 60.7079 8.92398 60.7079 8.24171C60.7079 7.55945 60.8716 6.90448 61.2537 6.33138C61.6358 5.75828 62.1816 5.29435 62.8365 5.02144C64.3921 4.39376 66.166 4.39376 67.7215 5.02144C68.3492 5.29435 68.895 5.75828 69.2771 6.33138C69.6319 6.90448 69.8229 7.58674 69.8229 8.24171C69.8229 8.92398 69.6319 9.60624 69.2771 10.1793C68.895 10.7797 68.3492 11.2437 67.7215 11.5439C66.1387 12.1988 64.3921 12.1988 62.8365 11.5439ZM66.4389 9.4152C66.7391 9.11501 66.9028 8.67836 66.8755 8.269C66.9028 7.83236 66.7391 7.423 66.4389 7.12281C66.1114 6.82261 65.6747 6.68616 65.2381 6.68616C64.8015 6.65887 64.3648 6.82261 64.0373 7.12281C63.7371 7.423 63.5734 7.83236 63.6007 8.269C63.5734 8.70565 63.7371 9.11501 64.0373 9.4152C64.3648 9.7154 64.8015 9.87914 65.2381 9.85185C65.702 9.87914 66.1387 9.7154 66.4389 9.4152Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M76.9736 4.93955V7.53214C76.6188 7.31381 76.2095 7.20465 75.8001 7.23194C75.1724 7.23194 74.6812 7.42298 74.3264 7.80504C73.999 8.18711 73.8079 8.7875 73.8079 9.60621V11.7894H70.8878V4.80309H73.7533V7.01362C73.9171 6.19491 74.1627 5.59452 74.5175 5.21245C74.8723 4.83038 75.3635 4.61206 75.882 4.63935C76.2641 4.63935 76.6461 4.74851 76.9736 4.93955Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M86.6895 3.19298V11.7895H83.7694V10.2339C83.5511 10.7797 83.1418 11.2709 82.6505 11.5711C82.0774 11.8986 81.4497 12.0624 80.7948 12.0351C80.1944 12.0624 79.594 11.8713 79.0755 11.5439C78.5842 11.2164 78.1749 10.7524 77.9293 10.2066C77.6564 9.60623 77.5199 8.95126 77.5199 8.29629C77.4926 7.61403 77.6564 6.93177 77.9293 6.33138C78.2022 5.75828 78.6388 5.29434 79.1573 4.96686C79.7032 4.63937 80.3308 4.47563 80.9585 4.47563C82.3503 4.47563 83.2782 5.07602 83.7694 6.2768V3.19298H86.6895ZM83.3328 9.36062C83.633 9.06042 83.7967 8.65107 83.7694 8.24171C83.7694 7.83235 83.6057 7.423 83.3328 7.15009C82.6505 6.57699 81.6681 6.57699 80.9585 7.15009C80.6583 7.45029 80.4946 7.83235 80.5219 8.24171C80.4946 8.65107 80.6583 9.06042 80.9585 9.36062C81.286 9.66081 81.6954 9.79727 82.132 9.79727C82.5959 9.82456 83.0053 9.66081 83.3328 9.36062Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M18.3503 1.36452C16.9311 0.736842 15.4301 0.272904 13.8744 0C13.6561 0.382066 13.465 0.764132 13.3013 1.17349C11.6637 0.927875 9.9716 0.927875 8.33407 1.17349C8.17031 0.764132 7.97927 0.382066 7.76093 0C6.23256 0.272904 4.73149 0.736842 3.285 1.39181C0.473899 5.56725 -0.290284 9.63353 0.0918077 13.6725C1.75664 14.9006 3.61251 15.8285 5.57755 16.4288C6.01423 15.8285 6.42361 15.2008 6.75112 14.5458C6.1234 14.3002 5.49567 14 4.89524 13.6725C5.059 13.5633 5.19546 13.4542 5.35921 13.345C8.82533 14.9825 12.8373 14.9825 16.3307 13.345C16.4672 13.4542 16.6309 13.5906 16.7947 13.6725C16.1942 14.0273 15.5938 14.3275 14.9388 14.5458C15.2663 15.2008 15.6757 15.8285 16.1124 16.4288C18.0774 15.8285 19.9333 14.9006 21.5981 13.6725C22.0348 9.00585 20.8066 4.96686 18.3503 1.36452ZM7.21509 11.1891C6.15069 11.1891 5.25004 10.2066 5.25004 9.03314C5.25004 7.85965 6.0961 6.8499 7.18779 6.8499C8.27948 6.8499 9.15284 7.83236 9.15284 9.03314C9.15284 10.2339 8.30678 11.1891 7.21509 11.1891ZM14.4202 11.1891C13.3558 11.1891 12.4825 10.2066 12.4825 9.03314C12.4825 7.85965 13.3285 6.8499 14.4202 6.8499C15.5119 6.8499 16.3853 7.83236 16.358 9.03314C16.358 10.2339 15.5119 11.1891 14.4202 11.1891Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M41.3849 5.56724C42.1837 5.56724 42.8313 4.98076 42.8313 4.2573C42.8313 3.53384 42.1837 2.94736 41.3849 2.94736C40.5861 2.94736 39.9385 3.53384 39.9385 4.2573C39.9385 4.98076 40.5861 5.56724 41.3849 5.56724Z",
                    fill: t,
                }),
                (0, s.jsx)("path", {
                    d: "M39.9385 6.46785C40.8664 6.84992 41.9307 6.84992 42.8586 6.46785V11.8441H39.9385V6.46785Z",
                    fill: t,
                }),
            ],
        }),
    });
}
var oP = n(292702),
    oO = n(45938),
    oD = n(615396),
    oG = n(427262),
    oU = n(561028),
    ow = n(820284),
    oB = n(674378),
    oH = n(598429),
    oV = n(979604);
function oF(e) {
    let {
            application: t,
            fullWidth: n = !1,
            size: i = "md",
            playButtonVariant: l,
            disabledVariant: r,
            hideNotLaunchable: a,
            tooltipPosition: o,
            onClick: d,
            className: c,
            source: m,
            hover: h,
            innerClassName: g,
        } = e,
        p = {
            fullWidth: n,
            size: i,
            disabledVariant: r,
            tooltipPosition: o,
            onClick: d,
            className: c,
            hover: h,
            innerClassName: g,
        },
        A = (0, u.bG)([oL.A], () => oL.A.getActiveLibraryApplication(t.id)),
        f = null != A ? A.sku.id : null,
        x = null != f ? f : t.primarySkuId,
        I = (0, u.bG)([ew.A], () => null != x && !ew.A.didFetchingSkuFail(x));
    return null != A && (0, oB.XZ)(A)
        ? (0, s.jsx)(oV.A, { ...p, playButtonVariant: l, libraryApplication: A, source: m })
        : I
          ? (0, s.jsx)("div", { children: "deprecated!" })
          : (0, s.jsx)(oH.A, { ...p, variant: l, hideNotLaunchable: a, applicationId: t.id });
}
function oY(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    if (!e.available) return z.intl.string(z.t.RWouSQ);
    if (e.premium && !n) return z.intl.string(z.t["QGUSz/"]);
    let i = e.getPrice(null, t);
    if (null != i)
        if (i.amount > 0) return (0, tq.$g)(i.amount, i.currency);
        else return z.intl.string(z.t.QQsaCc);
    return z.intl.string(z.t.RWouSQ);
}
var oz = n(176140),
    oK =
        (((l = oK || {})[(l.DIRECTORY_HERO = 1)] = "DIRECTORY_HERO"),
        (l[(l.DIRECTORY_TILE = 2)] = "DIRECTORY_TILE"),
        (l[(l.DIRECTORY_SEARCH = 3)] = "DIRECTORY_SEARCH"),
        (l[(l.LISTING = 4)] = "LISTING"),
        (l[(l.EMBED = 5)] = "EMBED"),
        l);
function oW(e) {
    let { className: t } = e;
    return (0, s.jsxs)("div", {
        className: o()(oz.nM, t),
        children: [
            (0, s.jsx)(ox.InventoryIcon, { size: "md", color: "currentColor", className: oz.Kk }),
            z.intl.string(z.t["7eicAO"]),
        ],
    });
}
function oJ(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsxs)("div", {
        className: o()(oz.nM, n),
        children: [(0, s.jsx)(tg.NitroWheelIcon, { size: "md", color: "currentColor", className: oz.Kk }), oY(t)],
    });
}
function oZ(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsx)("div", { className: o()(oz.EQ, n), children: t.getDisplaySalePercentage() });
}
function oX(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsx)("div", { className: o()(oz.I8, n), children: oY(t, !1) });
}
function oq(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsx)("div", { className: n, children: oY(t) });
}
function o$(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsxs)("div", {
        className: o()(oz.nM, n),
        children: [(0, s.jsx)(oZ, { sku: t }), (0, s.jsx)(oX, { sku: t }), (0, s.jsx)(oq, { sku: t })],
    });
}
function oQ(e) {
    let { className: t } = e;
    return (0, s.jsx)("div", { className: t, children: z.intl.string(z.t.QQsaCc) });
}
class o0 extends r.PureComponent {
    static Types = oK;
    getState() {
        let { inLibrary: e, sku: t, hasEntitlementBranch: n } = this.props;
        if (n) return 5;
        if (e) return 1;
        if (!t.available) return 4;
        if (t.premium) return 3;
        if (t.isOnSale) return 2;
        else if (null != t.getPrice()) return 4;
        return null;
    }
    renderGeneric(e, t) {
        let { className: n, sku: i } = this.props;
        switch (e) {
            case 5:
                return (0, s.jsx)(oQ, { className: o()(t, n) });
            case 1:
                return (0, s.jsx)(oW, { className: o()(t, n) });
            case 3:
                return (0, s.jsx)(oJ, { sku: i, className: o()(t, n) });
            case 2:
                return (0, s.jsx)(o$, { sku: i, className: o()(t, n) });
            default:
                return (0, s.jsx)(oq, { className: o()(t, n), sku: i });
        }
    }
    renderDirectoryHero(e) {
        let { className: t, sku: n } = this.props;
        switch (e) {
            case 5:
                return (0, s.jsx)(oQ, { className: t });
            case 3:
                return (0, s.jsx)(oJ, { sku: n, className: o()(oz.OB, t) });
            case 2:
                return (0, s.jsx)(o$, { sku: n, className: o()(oz.dk, t) });
            default:
                return (0, s.jsx)(oq, { className: o()(oz.dk, t), sku: n });
        }
    }
    renderListing(e) {
        let t,
            { className: n, sku: i } = this.props;
        switch (e) {
            case 5:
                t = (0, s.jsx)(oQ, {});
                break;
            case 2:
                t = (0, s.jsxs)(r.Fragment, {
                    children: [
                        (0, s.jsxs)("div", {
                            className: oz.nM,
                            children: [(0, s.jsx)(oq, { sku: i }), (0, s.jsx)(oZ, { sku: i })],
                        }),
                        (0, s.jsx)(oX, { sku: i }),
                    ],
                });
                break;
            default:
                t = (0, s.jsx)(oq, { sku: i });
        }
        return (0, s.jsx)("div", { className: o()(oz.IH, n), children: t });
    }
    render() {
        let e = this.getState();
        if (null == e) return null;
        switch (this.props.type) {
            case 1:
                return this.renderDirectoryHero(e);
            case 2:
                return this.renderGeneric(e, oz.Pl);
            case 3:
                return this.renderGeneric(e, oz.jh);
            case 4:
                return this.renderListing(e);
            case 5:
                return this.renderGeneric(e, oz.bk);
            default:
                throw Error("Invalid Price Unit Type");
        }
    }
}
var o1 = n(301568);
let o2 = {
    [es.uje.WINDOWS]: {
        icon: function (e) {
            let { width: t = 24, height: n = 24, color: i = "currentColor", foreground: l, ...r } = e;
            return (0, s.jsx)("svg", {
                ...(0, lJ.A)(r),
                width: t,
                height: n,
                viewBox: "0 0 24 24",
                children: (0, s.jsxs)("g", {
                    fill: "none",
                    fillRule: "evenodd",
                    children: [
                        (0, s.jsx)("path", {
                            className: l,
                            fill: i,
                            d: "M4 11.526V6.553l5.684-1.25v6.138L4 11.526zM20.105 3v8.29l-9.473.142V5.094L20.105 3zM4 12.474l5.684.085v6.452L4 17.92v-5.447zm16.105.237V21l-9.473-1.81v-6.622l9.473.143z",
                        }),
                        (0, s.jsx)("rect", { width: "24", height: "24" }),
                    ],
                }),
            });
        },
        getLabel: () => z.intl.string(z.t["0/xHFO"]),
    },
    [es.uje.MACOS]: {
        icon: function (e) {
            let { width: t = 24, height: n = 24, color: i = "currentColor", foreground: l, ...r } = e;
            return (0, s.jsx)("svg", {
                ...(0, lJ.A)(r),
                width: t,
                height: n,
                viewBox: "0 0 24 24",
                children: (0, s.jsxs)("g", {
                    fill: "none",
                    fillRule: "evenodd",
                    children: [
                        (0, s.jsx)("path", {
                            className: l,
                            fill: i,
                            d: "M18.64 19.499c-.82 1.24-1.687 2.45-3.008 2.47-1.322.03-1.746-.79-3.245-.79-1.508 0-1.972.77-3.224.82-1.292.05-2.268-1.32-3.097-2.53-1.686-2.47-2.978-7.02-1.242-10.08.858-1.52 2.396-2.48 4.063-2.51 1.262-.02 2.465.87 3.244.87.77 0 2.229-1.07 3.757-.91.64.03 2.436.26 3.59 1.98-.09.06-2.14 1.28-2.12 3.81.029 3.02 2.612 4.03 2.642 4.04-.03.07-.414 1.44-1.36 2.83zm-5.631-16c.72-.829 1.913-1.459 2.899-1.499.128 1.17-.336 2.35-1.026 3.19-.68.85-1.804 1.51-2.909 1.42-.148-1.15.404-2.35 1.036-3.11z",
                        }),
                        (0, s.jsx)("rect", { width: "24", height: "24" }),
                    ],
                }),
            });
        },
        getLabel: () => z.intl.string(z.t.E4u4n5),
    },
    [es.uje.LINUX]: {
        icon: function (e) {
            let { width: t = 24, height: n = 24, color: i = "currentColor", foreground: l, ...r } = e;
            return (0, s.jsx)("svg", {
                ...(0, lJ.A)(r),
                width: t,
                height: n,
                viewBox: "0 0 24 24",
                children: (0, s.jsxs)("g", {
                    fill: "none",
                    fillRule: "evenodd",
                    children: [
                        (0, s.jsx)("path", {
                            className: l,
                            fill: i,
                            d: "M14.62 8.35c-.42.28-1.75 1.04-1.95 1.19-.39.31-.75.29-1.14-.01-.2-.16-1.53-.92-1.95-1.19-.48-.31-.45-.7.08-.92 1.64-.69 3.28-.64 4.91.03.49.21.51.6.05.9m7.22 7.28c-.93-2.09-2.2-3.99-3.84-5.66a4.31 4.31 0 0 1-1.06-1.88c-.1-.33-.17-.67-.24-1.01-.2-.88-.29-1.78-.7-2.61-.73-1.58-2-2.4-3.84-2.47-1.81.05-3.16.81-3.95 2.4-.21.43-.36.88-.46 1.34-.17.76-.32 1.55-.5 2.32-.15.65-.45 1.21-.96 1.71-1.61 1.57-2.9 3.37-3.88 5.35-.14.29-.28.58-.37.88-.19.66.29 1.12.99.96.44-.09.88-.18 1.3-.31.41-.15.57-.05.67.35.65 2.15 2.07 3.66 4.24 4.5 4.12 1.56 8.93-.66 9.97-4.58.07-.27.17-.37.47-.27.46.14.93.24 1.4.35.49.09.85-.16.92-.64.03-.26-.06-.49-.16-.73",
                        }),
                        (0, s.jsx)("rect", { width: "24", height: "24" }),
                    ],
                }),
            });
        },
        getLabel: () => z.intl.string(z.t.tcawo3),
    },
};
function o3(e) {
    let { operatingSystem: t, className: n } = e,
        i = o2[t];
    if (null == i) throw Error(`Unexpected operating system: ${t}`);
    let l = i.icon;
    return (0, s.jsx)(tw.m, { text: i.getLabel(), children: (0, s.jsx)(l, { className: n }) });
}
function o5(e) {
    let { systems: t, className: n, iconClassName: i } = e;
    return (0, s.jsx)("div", {
        className: o()(o1.I, n),
        children: t.map((e) => (0, s.jsx)(o3, { operatingSystem: e, className: o()(o1.A, i) }, e)),
    });
}
var o6 = n(198985);
let o4 = function (e) {
    let { className: t } = e;
    return (0, s.jsx)("div", {
        className: o()(o6.T, t),
        children: (0, s.jsx)("span", { className: o6.Q, children: z.intl.string(z.t["14lP0W"]) }),
    });
};
var o9 = n(992856);
let o8 = function (e) {
    let { className: t } = e;
    return (0, s.jsx)("div", {
        className: o()(o9.T, t),
        children: (0, s.jsx)("span", { className: o9.Q, children: z.intl.string(z.t["8IfYqa"]) }),
    });
};
var o7 = n(615300),
    de = n(628274),
    dt = n(358618),
    dn = n(983851),
    di = n(910915),
    dl = n(607470),
    ds = n(856328);
class dr extends r.Component {
    _animatedValue = new o7.A.Value(1);
    state = { imageLoadError: !1, imageLoading: !0 };
    componentWillEnter = (e) => {
        (this._animatedValue.setValue(0), o7.A.timing(this._animatedValue, { toValue: 1, duration: 400 }).start(e));
    };
    componentWillLeave = (e) => {
        o7.A.timing(this._animatedValue, { toValue: 0, duration: 400 }).start(e);
    };
    getImageStyle = () => ({ opacity: this._animatedValue });
    handleImageError = () => {
        this.setState({ imageLoadError: !0, imageLoading: !1 });
    };
    handleImageLoaded = () => {
        this.setState({ imageLoading: !1 });
    };
    renderMedia() {
        let { src: e, className: t, title: n } = this.props,
            { imageLoading: i } = this.state;
        return (0, s.jsx)(o7.A.img, {
            className: o()({ [ds.YC]: i }, t),
            src: e,
            alt: n,
            style: this.getImageStyle(),
            onError: this.handleImageError,
            onLoad: this.handleImageLoaded,
        });
    }
    render() {
        let { className: e, title: t, src: n } = this.props,
            { imageLoadError: i, imageLoading: l } = this.state;
        return null == n || i
            ? (0, s.jsx)(o7.A.div, { className: o()(ds.gn, e), style: this.getImageStyle(), children: t })
            : (0, s.jsxs)(o7.A.div, {
                  className: o()(l ? ds.g4 : null, e),
                  style: this.getImageStyle(),
                  children: [
                      l
                          ? (0, s.jsx)(tH.y, {
                                className: ds.u1,
                                itemClassName: ds.$N,
                                type: tH.y.Type.PULSING_ELLIPSIS,
                                animated: !0,
                            })
                          : null,
                      this.renderMedia(),
                  ],
              });
    }
}
class da extends r.Component {
    state = { currentIndex: 0, videoLoadError: !1, videoLoaded: !1 };
    _video = r.createRef();
    videoTimeout = new on.Ep();
    videoPlaying = !1;
    componentWillUnmount() {
        this.videoTimeout.stop();
    }
    componentDidUpdate(e) {
        let { playing: t } = this.props,
            n = this._video.current;
        if (null != n)
            if (t && !e.playing) {
                (this.videoTimeout.stop(),
                    isFinite(n.duration) && isFinite(n.currentTime) && (n.currentTime = 0),
                    (n.volume = 0.3));
                let e = n.play();
                null != e &&
                    e.then(() => {
                        this.videoPlaying = !0;
                    });
            } else
                e.playing &&
                    !t &&
                    this.videoTimeout.start(400, () => {
                        this.videoPlaying && (n.pause(), (this.videoPlaying = !1));
                    });
    }
    handleToggleMute = (e) => {
        (e.stopPropagation(), e.preventDefault());
        let { onToggleMute: t } = this.props;
        t?.(e);
    };
    handleVideoError = () => {
        this.setState({ videoLoadError: !0 });
    };
    handleVideoLoaded = () => {
        this.setState({ videoLoaded: !0 });
    };
    renderTypeVideo = () => {
        let { videoLoaded: e } = this.state,
            {
                video: t,
                image: n,
                title: i,
                playing: l,
                muted: a,
                splashClassName: d,
                splashPlaceholderClassName: c,
                renderMediaOverlay: u,
            } = this.props,
            m = a ? dt.VoiceXIcon : dn.VoiceNormalIcon;
        return (0, s.jsxs)(r.Fragment, {
            children: [
                lO.Fr
                    ? null
                    : (0, s.jsx)(dl.A, {
                          className: o()(ds.Yi, d),
                          muted: a,
                          loop: !0,
                          preload: "none",
                          ref: this._video,
                          onLoadedMetadata: this.handleVideoLoaded,
                          onError: this.handleVideoError,
                          children: (0, s.jsx)("source", { src: t, type: "video/mp4" }),
                      }),
                (0, s.jsx)(de.F, {
                    children: l && e ? null : (0, s.jsx)(dr, { className: o()(ds.NB, c), src: n, title: i }, 0),
                }),
                (0, s.jsx)(eL.D, {
                    className: o()(ds.b4, { [ds.HY]: l && e, [ds.Hy]: null != u }),
                    onClick: this.handleToggleMute,
                    children: l && e ? (0, s.jsx)(m, { className: ds.i2 }) : null,
                }),
            ],
        });
    };
    nextItem = () => {
        let { slideImages: e } = this.props;
        null != e && this.setState({ currentIndex: (this.state.currentIndex + 1) % e.length });
    };
    renderSlideItem = (e) => {
        let { image: t, title: n, playing: i, splashClassName: l } = this.props,
            { currentIndex: r } = this.state;
        return i
            ? (0, s.jsx)(dr, { className: o()(ds.Yi, l), src: e[r], title: n }, r)
            : (0, s.jsx)(dr, { className: o()(ds.Yi, l), src: t, title: n }, "image");
    };
    renderTypeImage() {
        let { playing: e, slideImages: t, image: n, title: i, splashClassName: l } = this.props;
        return null == t
            ? (0, s.jsx)(dr, { className: o()(ds.Yi, l), src: n, title: i }, "image")
            : (0, s.jsx)(di.A, {
                  onInterval: this.nextItem,
                  interval: 2e3,
                  className: ds.mZ,
                  disable: !e,
                  children: (0, s.jsx)(de.F, { children: this.renderSlideItem(t) }),
              });
    }
    render() {
        let { video: e, className: t, placeholder: n, renderMediaOverlay: i, playing: l } = this.props,
            { videoLoadError: r, videoLoaded: a } = this.state;
        return n
            ? (0, s.jsx)("div", { className: t })
            : (0, s.jsxs)("figure", {
                  className: o()(ds.__invalid_tileMedia, t),
                  children: [null == e || r ? this.renderTypeImage() : this.renderTypeVideo(), null != i && i(l && a)],
              });
    }
}
var dd = n(366523),
    dc = n(622413),
    du = n(435919);
class dm extends r.PureComponent {
    static defaultProps = {
        showMediaPlaceholder: !1,
        isMouseOver: !1,
        showBuyInline: !1,
        isHorizontal: !1,
        isEmbed: !1,
    };
    renderActions = () => {
        let { inLibrary: e, sku: t, renderCustomActions: n, isMouseOver: i, showBuyInline: l } = this.props,
            r = (l || !t.requiresPayment) && !e;
        return null != n
            ? n()
            : (0, s.jsxs)("div", {
                  className: du.ED,
                  children: [
                      (0, s.jsx)(o0, {
                          type: o0.Types.DIRECTORY_TILE,
                          sku: t,
                          inLibrary: e,
                          className: r && i ? du.ae : du.Ek,
                      }),
                      (0, s.jsx)(o5, { systems: [es.uje.WINDOWS], className: du.iD }),
                      r ? (0, s.jsx)("div", { children: "deprecated!" }) : null,
                  ],
              });
    };
    renderMedia = () => {
        let {
            playing: e,
            muted: t,
            showMediaPlaceholder: n,
            onToggleMute: i,
            sku: l,
            isHorizontal: a,
            storeListing: d,
        } = this.props;
        return (0, rm.bF)(l)
            ? (0, s.jsx)(dd.e, {
                  sku: l,
                  shape: "custom",
                  containerClassName: du.A$,
                  backgroundImageClassName: du.iZ,
                  foregroundImageClassName: du.O7,
              })
            : (0, s.jsxs)(r.Fragment, {
                  children: [
                      (0, s.jsx)(da, {
                          className: o()(du.H1, { [du.ZC]: a }),
                          video: null != d.previewVideo ? (0, n9.YE)(l.applicationId, d.previewVideo) : void 0,
                          image: null != d.thumbnail ? (0, n9.YE)(l.applicationId, d.thumbnail, 600) : void 0,
                          title: l.name,
                          playing: e,
                          muted: t,
                          placeholder: n,
                          onToggleMute: i,
                          splashClassName: du.ZI,
                          splashPlaceholderClassName: du.NB,
                      }),
                      l.exclusive
                          ? (0, s.jsx)(o8, { className: o()(du.LJ, { [du.V9]: e }) })
                          : l.isTheGameAwardsWinner
                            ? (0, s.jsx)(o4, { className: o()(du.LJ, { [du.V9]: e }) })
                            : null,
                  ],
              });
    };
    render() {
        let {
                sku: e,
                storeListing: t,
                isHorizontal: n,
                className: i,
                renderCustomTagline: l,
                renderCustomTitle: r,
                renderCustomMedia: a,
                isEmbed: o,
            } = this.props,
            d = o ? oE.u : dc.A;
        return (0, s.jsx)(d, {
            className: i,
            renderMedia: null != a ? a : this.renderMedia,
            renderTitle: null != r ? r : () => e.name,
            renderTagline: null != l ? l : () => t.tagline,
            renderActions: this.renderActions,
            isHorizontal: n,
        });
    }
}
var dh = n(587895),
    dg = n(976150);
class dp extends r.Component {
    static defaultProps = { renderFallback: es.tEg };
    state = { playing: !1, muted: !0 };
    get analyticsLocation() {
        let {
            analyticsContext: { location: e },
            analyticsSection: t,
        } = this.props;
        return { ...e, section: null != t ? t : es.JJy.APPLICATION_EMBED, object: es.ZSU.CARD };
    }
    componentDidMount() {
        let { sku: e, skuId: t, storeListing: n } = this.props;
        (null == e || null == n) && (0, eP.QB)(t);
    }
    handleToggleMute = () => {
        this.setState({ muted: !this.state.muted });
    };
    handleMouseEnter = () => {
        this.setState({ playing: !0 });
    };
    handleMouseLeave = () => {
        this.setState({ playing: !1 });
    };
    handleActionButtonClick = (e) => e.preventDefault();
    handleBuyButtonClick = (e) => e.preventDefault();
    handleLinkClick = (e) => {
        let { onEmbedClick: t } = this.props;
        null != t && t(e);
    };
    renderViewInStoreButton() {
        return (0, s.jsx)("div", {
            className: dg.h,
            children: (0, s.jsx)(eh.$, {
                role: "link",
                variant: "active",
                size: "sm",
                text: z.intl.string(z.t["W+NB90"]),
                onClick: () => {
                    (0, ru.pX)(es.BVt.APPLICATION_STORE);
                },
            }),
        });
    }
    renderApplicationTile = (e, t) => {
        let {
                inLibrary: n,
                width: i,
                renderCustomTitle: l,
                renderCustomTagline: r,
                renderCustomMedia: a,
                className: o,
            } = this.props,
            { playing: d, muted: c } = this.state;
        return (0, s.jsx)(dm, {
            className: o,
            sku: e,
            storeListing: t,
            playing: d,
            muted: c,
            inLibrary: n,
            onToggleMute: this.handleToggleMute,
            renderCustomActions: () => this.renderActions(e),
            renderCustomTitle: l,
            renderCustomTagline: r,
            renderCustomMedia: a,
            isHorizontal: i > 660,
            isEmbed: !0,
        });
    };
    renderActions = (e) => {
        let { inLibrary: t, application: n, skuId: i, libraryApplication: l, renderCustomActions: r } = this.props;
        if (null != r) return (0, s.jsx)("div", { className: dg.i, children: r() });
        if (null == n) return null;
        let a = null != n && n.primarySkuId === i,
            o = null != l && l.hasFlag(es.hM6.HIDDEN);
        return (0, s.jsxs)("div", {
            className: dg.i,
            children: [
                !a || o
                    ? this.renderViewInStoreButton()
                    : (0, s.jsx)(oF, {
                          application: n,
                          disabledVariant: "primary",
                          size: "sm",
                          className: dg.h,
                          source: es.ThZ.MESSAGE_EMBED,
                          onClick: this.handleActionButtonClick,
                      }),
                (t && !o) || e.premium ? null : (0, s.jsx)(o0, { type: o0.Types.EMBED, sku: e, inLibrary: !1 }),
            ],
        });
    };
    render() {
        let { sku: e, storeListing: t, width: n, fetchFailed: i, renderFallback: l } = this.props;
        return null == e || null == t
            ? i
                ? l()
                : (0, s.jsx)(oE.W, { isHorizontal: n > 660 })
            : e.productLine === es.EZt.PREMIUM
              ? (0, s.jsx)(ow.A, {
                    section: es.JJy.APPLICATION_EMBED,
                    children: (0, s.jsx)(oU.N_, {
                        onClick: this.handleLinkClick,
                        to: es.BVt.APPLICATION_STORE,
                        onMouseEnter: this.handleMouseEnter,
                        onMouseLeave: this.handleMouseLeave,
                        children: this.renderApplicationTile(e, t),
                    }),
                })
              : (0, s.jsx)(ow.A, { section: es.JJy.APPLICATION_EMBED, children: this.renderApplicationTile(e, t) });
    }
}
let dA = [ew.A, oL.A, eB.A];
function df(e) {
    let { skuId: t } = e,
        n = ew.A.get(t),
        i = null != n ? dh.A.getApplication(n.applicationId) : null;
    return {
        sku: n,
        application: i,
        fetchFailed: ew.A.didFetchingSkuFail(t),
        inLibrary: null != n && oL.A.hasApplication(n.applicationId, n.applicationId, !0),
        storeListing: null != n ? eB.A.getForSKU(n.id) : null,
        libraryApplication: null != n ? oL.A.getLibraryApplication(n.applicationId, n.applicationId, !0) : null,
    };
}
let dx = (0, oC.A)((0, ov.A)(dp)),
    dI = u.Ay.connectStores(dA, df)(dx),
    dE = (0, ov.A)(u.Ay.connectStores(dA, df)(dp));
var dv = n(67640),
    dC = n(866022);
function d_(e) {
    let { onClick: t, libraryApplication: n } = e;
    return (0, s.jsxs)(eL.D, {
        className: dC.kP,
        onClick: t,
        children: [
            (0, s.jsx)(ox.InventoryIcon, { size: "md", color: "currentColor", className: dC.dy }),
            (0, s.jsx)("div", { children: n.isHidden() ? z.intl.string(z.t.Wi99Ro) : z.intl.string(z.t["+tXad7"]) }),
        ],
    });
}
let dj = {
        page: es.liQ.DM_CHANNEL,
        section: es.JJy.GIFT_CODE_EMBED,
        object: es.ZSU.BUTTON_CTA,
        objectType: es.btD.GIFT,
    },
    dN = (e) => {
        let { giftRecipient: t, isPrimary: n, onBeforeOpen: i } = e,
            { analyticsLocations: l } = (0, x.Ay)(f.A.GIFT_CODE_EMBED),
            { openGiftModal: a } = (0, ob.$)({
                giftRecipient: t,
                analyticsLocations: l,
                analyticsObject: dj,
                location: "gift-back-button",
            }),
            o = r.useCallback(
                (e) => {
                    (e.preventDefault(), e.stopPropagation(), i(), a());
                },
                [i, a],
            );
        return (0, s.jsx)("div", {
            className: dC.Kq,
            children: (0, s.jsx)(eh.$, {
                variant: n ? "primary" : "secondary",
                size: "sm",
                text: z.intl.string(z.t["8NN5eX"]),
                icon: oI.GiftIcon,
                onClick: o,
            }),
        });
    };
class dy extends r.PureComponent {
    get isHorizontal() {
        let { width: e } = this.props;
        return e >= 660;
    }
    get isClientUpdateRequired() {
        return this.props.resolveErrorCode === es.t02.INVALID_GIFT_REDEMPTION_CLIENT_UPDATE_REQUIRED;
    }
    handleViewInventory() {
        (0, eE.openUserSettings)(eI.X.GIFT_PANEL);
    }
    renderTitle = () => (this.props.isSelfGift ? z.intl.string(z.t.mT9B49) : z.intl.string(z.t.Vo5yHw));
    renderActions = () => {
        let { isSelfGift: e, giftBackButton: t } = this.props,
            n = e
                ? (0, s.jsx)(eh.$, {
                      variant: "primary",
                      size: "sm",
                      text: z.intl.string(z.t["jcSP+g"]),
                      onClick: this.handleViewInventory,
                  })
                : (0, s.jsx)(eh.$, {
                      variant: null != t ? "secondary" : "primary",
                      size: "sm",
                      text: z.intl.string(z.t.bUvv1f),
                      disabled: !0,
                  });
        return null != t ? (0, s.jsxs)(rq.A, { wrap: rq.A.Wrap.WRAP, className: dC.pF, children: [n, t] }) : n;
    };
    renderTagline = () =>
        this.isClientUpdateRequired
            ? z.intl.string(z.t.QXgO5w)
            : this.props.isSelfGift
              ? z.intl.string(z.t.eEM3dq)
              : z.intl.string(z.t.tB8S6u);
    render() {
        return (0, s.jsx)(oE.u, {
            isHorizontal: this.isHorizontal,
            renderTitle: this.renderTitle,
            renderTagline: this.renderTagline,
            renderActions: this.renderActions,
        });
    }
}
class db extends r.Component {
    get analyticsLocation() {
        let {
            analyticsContext: { location: e },
        } = this.props;
        return { ...e, section: es.JJy.GIFT_CODE_EMBED };
    }
    handleViewLibrary = (e) => {
        let { libraryApplication: t } = this.props;
        (e.preventDefault(),
            null != t && t.isHidden()
                ? (0, ru.pX)(es.BVt.APPLICATION_LIBRARY_SETTINGS)
                : (0, ru.pX)(es.BVt.APPLICATION_LIBRARY, { state: { applicationId: null != t ? t.id : void 0 } }));
    };
    handleVerificationClick = (e) => {
        (e.stopPropagation(), e.preventDefault(), (0, eE.openUserSettings)(eI.X.ACCOUNT_PANEL));
    };
    handleAccept = (e) => {
        let { channelId: t, code: n, content: i, type: l, giftInfo: s } = this.props;
        (e.preventDefault(),
            e.stopPropagation(),
            eH.default.track(es.HAw.OPEN_MODAL, {
                type: "gift_accept",
                location: { ...this.analyticsLocation, object: es.ZSU.BUTTON_CTA },
            }));
        let r = l !== es.lAJ.CUSTOM_GIFT ? void 0 : i;
        (0, oT.h)({ processedCode: n, channelContext: t, customGiftMessage: r, giftInfo: s });
    };
    handleGiftBack = () => {
        eH.default.track(es.HAw.OPEN_MODAL, {
            type: "gift_back",
            location: { ...this.analyticsLocation, object: es.ZSU.BUTTON_CTA },
        });
    };
    handleLaunchGame = (e) => {
        (e.preventDefault(), e.stopPropagation());
        let { skuApplication: t, sku: n, isSelfGift: i } = this.props;
        null != t &&
            (eH.default.track(es.HAw.SLAYER_STOREFRONT_GAME_LAUNCH_CLICKED, {
                location_stack: [f.A.GIFT_CODE_EMBED],
                sku_id: n?.id,
                application_id: t.id,
                is_gift: !i,
            }),
            oP.A.launchGame(t.id));
    };
    handleEmbedClick = (e) => {
        let { giftCode: t, sku: n, skuApplication: i } = this.props;
        null != n && (0, rm.bF)(n) && null != i && null != i.guildId
            ? (e.preventDefault(),
              (0, rx.R)({
                  skuId: n.id,
                  applicationId: i.id,
                  isStorefront: !1,
                  analyticsLocations: [f.A.GIFT_CODE_EMBED],
              }))
            : null != t && t.isSubscription && (e.preventDefault(), (0, eE.openUserSettings)(eI.X.NITRO_PANEL));
    };
    handleClaimPromotion = (e) => {
        (e.stopPropagation(), e.preventDefault());
        let t = this.props.giftCode?.code;
        null != t && window.open(es.BVt.BILLING_PROMOTION_REDEMPTION(t));
    };
    renderExpiration(e) {
        let { libraryApplication: t, isSelfGift: n } = this.props;
        if (e.redeemed || e.isClaimed || null != t || null == e.expiresAt) return null;
        let i = n && (0, oN.mn)(e) ? dv.default.P9ZU7b : z.t.nZBvUR;
        return z.intl.format(i, { hours: e.expiresAt.diff(sD()(), "h") });
    }
    renderTagline(e) {
        let t = this.renderBody(e),
            n = null != this.props.giftBackRecipient ? this.renderExpiration(e) : null;
        return null == n
            ? t
            : (0, s.jsxs)(s.Fragment, { children: [t, (0, s.jsx)("div", { className: dC.q0, children: n })] });
    }
    renderActions(e) {
        let { libraryApplication: t, giftBackRecipient: n } = this.props,
            i = null != n,
            l = i ? null : this.renderExpiration(e);
        return (0, s.jsxs)(rq.A, {
            justify: rq.A.Justify.BETWEEN,
            children: [
                (0, s.jsxs)(rq.A, {
                    wrap: i ? rq.A.Wrap.WRAP : rq.A.Wrap.NO_WRAP,
                    className: i ? dC.pF : void 0,
                    children: [
                        this.renderButton(e),
                        this.renderGiftBackButton(this.isGiftBackPrimary(e)),
                        null == t || e.isSubscription
                            ? null
                            : (0, s.jsx)(d_, { onClick: this.handleViewLibrary, libraryApplication: t }),
                    ],
                }),
                (0, s.jsxs)(rq.A, {
                    align: rq.A.Align.END,
                    justify: rq.A.Justify.END,
                    className: dC.yu,
                    direction: rq.A.Direction.VERTICAL,
                    children: [
                        e.hasMultipleCopies ? (0, s.jsx)("div", { children: this.renderGiftCodeCopiesLeft(e) }) : null,
                        null != l ? (0, s.jsx)("div", { children: l }) : null,
                    ],
                }),
            ],
        });
    }
    renderGiftCodeCopiesLeft(e) {
        let t = e.isSubscription ? z.t["4iHwKT"] : z.t.YeLq88;
        return z.intl.format(t, { remaining: e.remainingUses, total: e.maxUses });
    }
    isAcceptDisabled(e) {
        let { libraryApplication: t, currentUser: n, isSelfGift: i } = this.props,
            l =
                (!e.isSubscription && null != t) ||
                (!e.isSelfRedeemable && i) ||
                (e.isExistingPremiumSubscriptionDisallowed && (0, tX.TW)(n));
        return e.redeemed || l || e.isClaimed || !n.verified;
    }
    isGiftBackPrimary(e) {
        let { giftBackRecipient: t, canLaunchRedeemedSlayerGameItem: n } = this.props;
        return null != t && !0 !== n && this.isAcceptDisabled(e);
    }
    renderButton(e) {
        if (this.props.canLaunchRedeemedSlayerGameItem)
            return (0, s.jsx)("div", {
                children: (0, s.jsx)(eh.$, {
                    variant: "primary",
                    size: "sm",
                    text: z.intl.string(z.t["s+J8Dl"]),
                    onClick: this.handleLaunchGame,
                }),
            });
        let t = this.isAcceptDisabled(e),
            n = e.redeemed
                ? z.intl.string(z.t.BTihou)
                : null != e.giftStyle
                  ? z.intl.string(z.t.TiZFqX)
                  : z.intl.string(z.t.bUvv1f),
            i = this.isGiftBackPrimary(e) ? "secondary" : "primary";
        return (0, s.jsx)("div", {
            className: (0, t2.hU)(e) ? dC.UQ : void 0,
            children: (0, s.jsx)(eh.$, { variant: i, size: "sm", text: n, onClick: this.handleAccept, disabled: t }),
        });
    }
    renderGiftBackButton(e) {
        let { giftBackRecipient: t } = this.props;
        return null == t ? null : (0, s.jsx)(dN, { giftRecipient: t, isPrimary: e, onBeforeOpen: this.handleGiftBack });
    }
    isCustomGiftMessage() {
        let { type: e } = this.props;
        return e === es.lAJ.CUSTOM_GIFT;
    }
    renderTitle(e) {
        let { currentUser: t, isSelfGift: n, sku: i } = this.props;
        return this.isCustomGiftMessage() && !n
            ? z.intl.formatToPlainString(z.t.t1SOId, { recipientDisplayName: oG.Ay.getName(t) })
            : null == i
              ? null
              : e.isSubscription
                ? n
                    ? z.intl.string(z.t["2PJ1NP"])
                    : z.intl.string(z.t.hrnGng)
                : n
                  ? z.intl.string(z.t.QLEMld)
                  : z.intl.string(z.t.W4DBcy);
    }
    renderBody(e) {
        let {
            libraryApplication: t,
            isSelfGift: n,
            sku: i,
            gifter: l,
            subscriptionPlan: s,
            currentUser: r,
        } = this.props;
        if (null == i) return z.intl.string(z.t.ZTNur7);
        if (!n && this.isCustomGiftMessage() && !e.redeemed) return (0, rm.bF)(i) ? this.props.content : void 0;
        let a = i.isPreorder() ? z.intl.formatToPlainString(z.t.evinTd, { name: i.name }) : i.name;
        if (e.redeemed)
            return e.isSubscription || (0, t2.hU)(e) || (0, rm.bF)(i)
                ? z.intl.string(z.t.mVC3Cv)
                : z.intl.format(z.t["ss/L+/"], { skuName: a, onViewInLibrary: this.handleViewLibrary });
        if (!e.isSubscription && null != t)
            return z.intl.format(z.t.UdXO8P, { skuName: a, onViewInLibrary: this.handleViewLibrary });
        if (e.isClaimed) return z.intl.string(z.t.ARWFQX);
        if (!r.verified) return z.intl.format(z.t.GQxl7v, { onClick: this.handleVerificationClick });
        if (n)
            return e.isSelfRedeemable
                ? z.intl.string(z.t["lQI+cB"])
                : z.intl.formatToPlainString(z.t["A+etHx"], { skuName: a });
        if (e.isExistingPremiumSubscriptionDisallowed) return z.intl.string(z.t.UCIU9y);
        if (e.hasMultipleCopies)
            return null != l
                ? e.isSubscription
                    ? z.intl.format(z.t.l3VxgG, { username: oG.Ay.getUserTag(l), maxUses: e.maxUses, skuName: a })
                    : z.intl.format(z.t["9cYrw5"], {
                          username: oG.Ay.getUserTag(l),
                          totalCopies: e.maxUses,
                          skuName: a,
                      })
                : e.isSubscription
                  ? z.intl.formatToPlainString(z.t.svrO3W, { maxUses: e.maxUses, skuName: a })
                  : z.intl.formatToPlainString(z.t["3AgAn3"], { totalCopies: e.maxUses, skuName: a });
        if (e.isSubscription) {
            if (null == s) return z.intl.string(z.t.ZTNur7);
            if (null != l) {
                let e = s.interval === nb.WT.MONTH ? z.t["/RDIEA"] : z.t["3CX6Ev"];
                return z.intl.format(e, { username: oG.Ay.getUserTag(l), skuName: a, intervalCount: s.intervalCount });
            }
            let e = s.interval === nb.WT.MONTH ? z.t["2O4lo5"] : z.t["+XjmsR"];
            return z.intl.format(e, { skuName: a, intervalCount: s.intervalCount });
        }
        return null != l ? z.intl.format(z.t["3HsdQ/"], { username: oG.Ay.getUserTag(l) }) : z.intl.string(z.t.Jdnjjj);
    }
    renderCustomGiftBox = (e) => {
        let { width: t } = this.props;
        if (null == e || null == e.giftStyle) return null;
        let n = nb.Wx.includes(e.giftStyle),
            i = o()(dC.gB, { [dC.El]: n, [dC.by]: t >= 660 }),
            l = o()({ [dC.gc]: n, [dC.Ei]: n && t >= 660, [dC.ww]: !n, [dC.wy]: !n && t >= 660 });
        return (0, s.jsxs)("div", {
            className: i,
            children: [
                n && (0, s.jsx)(oM, { className: dC.nr }),
                null != e.giftStyle &&
                    (0, s.jsx)(oS.A, {
                        defaultAnimationState: e.redeemed ? oj.oA.LOOP : oj.oA.IDLE,
                        giftStyle: e.giftStyle,
                        className: l,
                    }),
            ],
        });
    };
    renderPromotionActions() {
        return (0, s.jsx)(eh.$, {
            variant: "primary",
            size: "sm",
            text: z.intl.string(z.t["71nuwc"]),
            onClick: this.handleClaimPromotion,
        });
    }
    renderEmbed() {
        let { giftCode: e, width: t, sku: n, giftBackRecipient: i } = this.props;
        if (null == e) return null;
        let l = null != e.giftStyle && !(0, rm.bF)(n),
            r = null != i,
            a = t > 660,
            d = (0, s.jsx)(dE, {
                className: o()({ [dC.al]: r && !a, [dC.yA]: r && a }),
                skuId: e.skuId,
                onEmbedClick: this.handleEmbedClick,
                analyticsSection: es.JJy.GIFT_CODE_EMBED,
                renderCustomActions: () => this.renderActions(e),
                renderCustomTitle: () => this.renderTitle(e),
                renderCustomTagline: () => this.renderTagline(e),
                renderCustomMedia: l ? () => this.renderCustomGiftBox(e) : void 0,
                width: t,
            });
        return r ? (0, s.jsx)("div", { className: dC.$F, children: d }) : d;
    }
    render() {
        let { giftCode: e, resolved: t, resolveErrorCode: n, width: i, isSelfGift: l } = this.props;
        if (null != e && null != e.promotion)
            return (0, s.jsx)(dE, {
                skuId: e.skuId,
                onEmbedClick: this.handleClaimPromotion,
                analyticsSection: es.JJy.GIFT_CODE_EMBED,
                renderCustomActions: () => this.renderPromotionActions(),
                renderCustomTitle: () => z.intl.string(z.t.X4p5uH),
                renderCustomTagline: () => z.intl.string(z.t.VIuwD7),
                width: i,
            });
        if (null == e || e.revoked)
            if (t)
                return (0, s.jsx)(dy, {
                    isSelfGift: l,
                    width: i,
                    resolveErrorCode: n,
                    giftBackButton: this.renderGiftBackButton(!0),
                });
            else return (0, s.jsx)(oE.W, { isHorizontal: i >= 660 });
        return (0, t2.hU)(e)
            ? (0, s.jsx)("div", { className: dC.mp, children: this.renderEmbed() })
            : this.renderEmbed();
    }
}
let dT = (0, oC.A)((0, ov.A)(db)),
    dS = function (e) {
        let { code: t, author: n, channelId: i } = e,
            {
                giftCode: l,
                resolved: r,
                resolveErrorCode: a,
            } = (0, u.cf)([oR.A], () => {
                let e = oR.A.getError(t);
                return { giftCode: oR.A.get(t), resolved: oR.A.getIsResolved(t), resolveErrorCode: e?.code ?? null };
            }),
            o = (0, u.bG)([O.default], () => (null != l && null != l.userId ? O.default.getUser(l.userId) : null)),
            d = (0, u.bG)([ew.A], () => (null != l ? ew.A.get(l.skuId) : null)),
            c = (0, u.bG)([oL.A], () =>
                null != d && l?.entitlementBranches != null ? oO.YI(l.entitlementBranches, d, oL.A) : null,
            ),
            m = (0, rc.h)(d?.applicationId),
            h = null != d && (0, rm.bF)(d) && l?.redeemed === !0,
            [g] = (0, ok.L_)(h ? m?.id : null),
            p = (0, oD.zz)(l?.subscriptionPlanId),
            A = (0, u.bG)([R.default], () => (null != l ? R.default.getId() === l.userId : R.default.getId() === n.id)),
            f = (0, u.bG)([L.A], () => {
                let e = L.A.getChannel(i);
                return null != e && e.isDM() && !e.isSystemDM() ? e.getRecipientId() : null;
            }),
            x = (0, u.bG)([M.A], () => null != f && M.A.isBlocked(f)),
            I = (0, o_.dw)(),
            E = null != f && n.id === f ? n : null,
            v = null != E && (null != l || r) && l?.promotion == null && !A && !I && !x && (0, tX.Rb)(E),
            { enabled: C } = oy.useConfig({ location: "dm_gift_embed_gift_back" }, { autoTrackExposure: v });
        return (0, s.jsx)(dT, {
            ...e,
            giftBackRecipient: v && C ? E : null,
            skuApplication: m,
            canLaunchRedeemedSlayerGameItem: g,
            giftCode: l,
            resolved: r,
            resolveErrorCode: a,
            gifter: o,
            libraryApplication: c,
            subscriptionPlan: p,
            sku: d,
            isSelfGift: A,
        });
    };
var dk = n(574332),
    dR = n(107123),
    dL = n(698441),
    dM = n(427080),
    dP = n(346542),
    dO = n(916988),
    dD = n(963055),
    dG = n(95701),
    dU = n(299091),
    dw = n(537975),
    dB = n(294630),
    dH = n(713654),
    dV = n(624394);
function dF(e) {
    let { members: t, membersOnline: n, textColor: i } = e,
        l = [];
    return (
        null != n &&
            n > 0 &&
            l.push(
                (0, s.jsxs)(
                    "div",
                    {
                        className: dV.MY,
                        children: [
                            (0, s.jsx)("i", { className: dV.QD }),
                            (0, s.jsx)(p.E, {
                                variant: "body-xs/normal",
                                className: dV.U9,
                                color: i,
                                children: z.intl.format(z.t["LC+S+m"], { membersOnline: n }),
                            }),
                        ],
                    },
                    "onlineCount",
                ),
            ),
        null != t &&
            l.push(
                (0, s.jsxs)(
                    "div",
                    {
                        className: dV.MY,
                        children: [
                            (0, s.jsx)("i", { className: dV.o6 }),
                            (0, s.jsx)(p.E, {
                                variant: "body-xs/normal",
                                className: dV.U9,
                                color: i,
                                children: z.intl.format(z.t.zRl6XR, { count: t }),
                            }),
                        ],
                    },
                    "memberCount",
                ),
            ),
        (0, s.jsx)("div", { className: dV.rc, children: l })
    );
}
function dY(e) {
    let { channel: t, guild: n, hasEnded: i, textColor: l } = e,
        r = (0, iT.Ay)(t);
    if (null != t && null != n) {
        let e = (0, dH.gU)(t, n);
        return (0, s.jsxs)("div", {
            className: o()(dV.Ix, { [dV.v6]: i }),
            children: [
                null != e ? (0, s.jsx)(e, { className: dV.p, size: "xs", color: "currentColor" }) : null,
                (0, s.jsx)(rK.A, {
                    children: (0, s.jsx)(p.E, {
                        variant: "body-xs/normal",
                        color: l,
                        children: z.intl.format(z.t["dc+LW4"], { channelName: r ?? "", serverName: n.name }),
                    }),
                }),
            ],
        });
    }
    return null != n
        ? (0, s.jsx)("div", {
              className: o()(dV.Ix, { [dV.v6]: i }),
              children: (0, s.jsx)(rK.A, {
                  children: (0, s.jsx)(p.E, {
                      variant: "body-xs/normal",
                      color: l,
                      children: z.intl.format(z.t.u0vaDE, { guildName: n.name }),
                  }),
              }),
          })
        : null;
}
function dz(e) {
    let { invite: t, message: n, getAcceptInviteContext: i } = e,
        { target_type: l, target_application: r } = t;
    ey()(l === dB.y.EMBEDDED_APPLICATION && null != r, "invalid application invite");
    let a = t.channel?.id,
        o = (0, u.bG)([L.A], () => L.A.getChannel(a), [a]);
    return null == o
        ? null
        : (0, s.jsx)(e0.O, {
              applicationId: r.id,
              channel: o,
              variant: "game_invite",
              children: (e) =>
                  (0, s.jsx)(dK, { invite: t, message: n, getAcceptInviteContext: i, application: e, channel: o }),
          });
}
function dK(e) {
    let t,
        n,
        { invite: i, message: l, getAcceptInviteContext: a, application: o, channel: d } = e,
        { approximate_member_count: c, approximate_presence_count: m, target_application: h } = i;
    ey()(null != h, "invalid application invite");
    let g = r.useCallback(() => {
            eH.default.track(es.HAw.EMBEDDED_APPLICATION_INVITE_EMBED_VIEWED, {
                application_id: h.id,
                invite_inviter_id: i.inviter?.id,
            });
        }, [i.inviter?.id, h.id]),
        p = (0, u.bG)([n5.A], () => (null != i.guild ? n5.A.getGuild(i.guild.id) : null), [i]),
        A = (0, u.bG)(
            [eo.Ay],
            () => i?.channel != null && eo.Ay.getSelfEmbeddedActivityForChannel(i.channel.id)?.applicationId === h.id,
        ),
        I = (0, u.bG)([eo.Ay], () =>
            (i.channel?.id != null ? eo.Ay.getEmbeddedActivitiesForChannelIncludingHidden(i.channel.id) : []).some(
                (e) => {
                    let { applicationId: t } = e;
                    return h.id === t;
                },
            ),
        ),
        E = (0, u.bG)([te.A], () => null != d && te.A.can(es.xBc.USE_EMBEDDED_ACTIVITIES, d), [d]),
        { analyticsLocations: v } = (0, x.Ay)(f.A.INVITE_EMBED),
        C = (0, u.yK)(
            [eo.Ay],
            () =>
                null != d
                    ? eo.Ay.getEmbeddedActivitiesForChannelIncludingHidden(d.id)
                          .filter((e) => e.applicationId === h.id)
                          .flatMap((e) => Array.from(e.userIds))
                    : [],
            [d, h.id],
        ),
        _ = (0, u.yK)([O.default], () => C.map((e) => O.default.getUser(e)).filter((e) => null != e), [C]),
        j = r.useCallback(() => {
            ((0, dk.he)(
                {
                    invite: i,
                    action: "accept",
                    inviter_id: l.author.id,
                    invite_message_id: l.id,
                    invite_instance_id: (0, l1._U)(i.code, l.id),
                },
                v,
            ),
                dk.Ay.acceptInviteAndTransitionToInviteChannel({
                    inviteKey: i.code,
                    context: a("Invite Button Embed", i.code),
                    analyticsLocations: v,
                }));
        }, [i, l, v, a]),
        N = i.state === es.elq.ACCEPTING,
        y = null != p;
    if (null == p) {
        if (null == i.guild) return (0, s.jsx)(iq, {});
        p = (0, dw.DY)(i.guild);
    }
    t = y
        ? A
            ? z.intl.string(z.t.DPfdsq)
            : I
              ? z.intl.string(z.t.sqe0hj)
              : z.intl.string(z.t.RscU7I)
        : z.intl.string(z.t["2BP08E"]);
    let b = (y && !E) || (y && A);
    return (E || (n = z.intl.string(z.t.hHGrWz)), null == i.code || "" === i.code)
        ? null
        : (0, s.jsx)(x.f5, {
              value: v,
              children: (0, s.jsx)(dW, {
                  app: o,
                  activityUsers: _,
                  isMember: y,
                  channel: d,
                  guild: p,
                  message: l,
                  members: c,
                  membersOnline: m,
                  isActivityActive: I,
                  submitting: N,
                  buttonLabel: t,
                  disabled: b,
                  disabledReason: n,
                  handleAcceptInvite: j,
                  onView: g,
              }),
          });
}
function dW(e) {
    let {
            app: t,
            activityUsers: n,
            isMember: i,
            channel: l,
            guild: a,
            message: o,
            members: d,
            membersOnline: c,
            isActivityActive: u,
            submitting: m,
            buttonLabel: h,
            disabled: g,
            disabledReason: p,
            handleAcceptInvite: A,
            onView: f,
        } = e,
        { bot: x, icon: I } = t,
        E = D.Ay.getApplicationIconURL({ id: t.id, icon: I, bot: x }),
        v = (0, q.F)(t),
        C = (0, X.f)(t),
        _ = n.length,
        j = r.useMemo(
            () => [
                {
                    label: h,
                    trackingArea: i ? J.kY.PLAY : J.kY.JOIN_SERVER,
                    submitting: m,
                    disabled: g,
                    disabledReason: g && null != p ? p : void 0,
                    onClick: A,
                },
            ],
            [h, i, m, g, p, A],
        );
    return (0, s.jsx)(w.h, {
        header: t.name,
        title: z.intl.string(z.t["7vb6nw"]),
        iconSrc: E,
        ...C,
        onClickBanner: v,
        info: (0, s.jsxs)("div", {
            className: dV.QR,
            children: [
                (0, s.jsx)(dY, { channel: l, guild: a, hasEnded: !u, textColor: "none" }),
                i
                    ? _ > 0 &&
                      (0, s.jsx)(W, {
                          activityUsers: n,
                          guildId: a.id,
                          activityText: z.intl.formatToPlainString(z.t.yJj035, { count: _ }),
                      })
                    : (0, s.jsx)(dF, { members: d, membersOnline: c, textColor: "none" }),
            ],
        }),
        actions: j,
        onClickContent: v,
        trackingConfig: {
            id: t.id,
            linkType: $.J.ACTIVITY_INVITE,
            onView: f,
            guildId: a.id,
            channelId: l?.id,
            messageId: o.id,
            isDeadEnd: !u,
        },
    });
}
var dJ = n(4274);
function dZ(e) {
    let { author: t, inviteError: n } = e,
        i =
            (0, u.bG)([R.default], () => R.default.getId()) === t.id
                ? z.intl.string(z.t.C89OLE)
                : z.intl.string(z.t.YVub5y),
        l = (0, dJ.g3)(n?.code);
    return (0, s.jsxs)(iX.A, {
        children: [
            (0, s.jsx)(iX.A.Header, { text: i }),
            (0, s.jsxs)(iX.A.Body, {
                children: [
                    (0, s.jsx)(iX.A.Icon, { expired: !0 }),
                    (0, s.jsx)(iX.A.Info, {
                        expired: !0,
                        title: l?.title ?? z.intl.string(z.t["Jhx/ud"]),
                        children: l?.description ?? n?.message,
                    }),
                ],
            }),
        ],
    });
}
var dX = n(308528),
    dq = n(619019);
function d$(e) {
    let { invite: t, message: n, getAcceptInviteContext: i } = e,
        l = (0, u.bG)([R.default], () => R.default.getId()),
        a = t.inviter?.id === l,
        o = t.state === es.elq.ACCEPTING,
        { analyticsLocations: d } = (0, x.Ay)(f.A.INVITE_EMBED),
        c = (0, u.bG)([M.A], () => null != t.inviter && M.A.isFriend(t.inviter?.id)),
        m = r.useCallback(() => {
            let e = "noop";
            (null != t.inviter &&
                null != L.A.getDMFromUserId(t.inviter.id) &&
                ((e = "transition"), dX.A.openPrivateChannel({ recipientIds: [t.inviter.id] })),
                (0, dk.he)(
                    {
                        invite: t,
                        action: e,
                        inviter_id: n.author.id,
                        invite_message_id: n.id,
                        invite_instance_id: (0, l1._U)(t.code, n.id),
                    },
                    d,
                ));
        }, [t, n, d]),
        h = r.useCallback(() => {
            (0, dk.he)(
                {
                    invite: t,
                    action: "accept",
                    inviter_id: n.author.id,
                    invite_message_id: n.id,
                    invite_instance_id: (0, l1._U)(t.code, n.id),
                },
                d,
            );
            let e = i("Invite Button Embed", t.code);
            dk.Ay.acceptInviteAndTransitionToInviteChannel({ inviteKey: t.code, context: e });
        }, [t, n, d, i]);
    if (null == t.inviter) return null;
    let g = c ? m : h,
        p = z.intl.string(z.t.ib7Ng1),
        A = "active";
    c
        ? ((p = z.intl.string(z.t.xhxnPn)), (A = "secondary"))
        : a && ((p = z.intl.string(z.t.ib7Ng1)), (A = "secondary"));
    let I = a ? z.intl.string(z.t.eQyu1F) : z.intl.string(z.t.PYJHW6),
        E = null != t.inviter ? `${t.inviter.username}` : "",
        v = null != t.inviter ? oG.Ay.getUserTag(t.inviter) : "";
    return (0, s.jsxs)(iX.A, {
        children: [
            (0, s.jsx)(iX.A.Header, { text: I }),
            (0, s.jsxs)(iX.A.Body, {
                children: [
                    (0, s.jsxs)("div", {
                        className: lQ.iH,
                        children: [
                            (0, s.jsx)(iX.A.Icon, { user: new dq.A(t.inviter), onClick: c ? g : void 0 }),
                            (0, s.jsx)(iX.A.Info, { title: E, onClick: c ? g : void 0, children: v }),
                        ],
                    }),
                    (0, s.jsx)(eh.$, { onClick: g, text: p, loading: o, disabled: a, variant: A }),
                ],
            }),
        ],
    });
}
var dQ = n(342952);
function d0(e) {
    let { invite: t, message: n, currentUserId: i, onTransitionToInviteChannel: l, onAcceptInstantInvite: a } = e,
        o = i === n.author.id,
        d = t.state === es.elq.ACCEPTING,
        c = (0, u.bG)([L.A], () => (null != t.channel ? L.A.getChannel(t.channel.id) : null), [t]);
    ey()(null == c || c.isPrivate(), "must be a private channel");
    let { analyticsLocations: m } = (0, x.Ay)(f.A.INVITE_EMBED),
        h = null != c,
        g = r.useRef(null),
        A = r.useCallback(() => {
            let e = "noop";
            (h ? (l(), (e = "transition")) : (a(), (e = "accept")),
                (0, dk.he)(
                    {
                        invite: t,
                        action: e,
                        inviter_id: n.author.id,
                        invite_message_id: n.id,
                        invite_instance_id: (0, l1._U)(t.code, n.id),
                    },
                    m,
                ));
        }, [t, n, m, h, l, a]),
        I = (function (e, t) {
            if (null == t && null == e.channel) return null;
            let n = [];
            if (null == t && null != e.channel) {
                let t = (0, dG.OY)(e.channel),
                    i = (0, iT.Bi)(t);
                return {
                    channel: t,
                    recipients: (n = null != e.channel.recipients ? e.channel.recipients : []),
                    customGroupName: i,
                };
            }
            if (null != t) {
                n =
                    t.recipients?.reduce((e, t) => {
                        let n = O.default.getUser(t);
                        return (null != n && e.push(n), e);
                    }, []) ?? [];
                let e = (0, iT.Bi)(t),
                    i = O.default.getCurrentUser();
                return (null != i && n.push(i), { channel: t, recipients: n, customGroupName: e });
            }
            return null;
        })(t, c ?? null);
    if (null == I) return (0, s.jsx)(iq, {});
    let {
            bodyTitle: E,
            headerText: v,
            buttonText: C,
            buttonVariant: _,
        } = (function (e, t, n) {
            let i,
                { recipients: l, customGroupName: s } = e,
                r =
                    null != s
                        ? s
                        : 0 ===
                            (i = l
                                .map((e) => {
                                    let t = M.A.getNickname(e.id);
                                    if (null != t && "" !== t) return t;
                                    let n = e instanceof dq.A ? e : O.default.getUser(e.id);
                                    if (null != n) {
                                        let e = oG.Ay.getName(n);
                                        if (null != e) return e;
                                    }
                                    return e.username;
                                })
                                .filter((e) => "" !== e)).length
                          ? z.intl.string(z.t.LJpTRF)
                          : 1 === i.length
                            ? i[0]
                            : 2 === i.length
                              ? z.intl.formatToPlainString(z.t.gwRP0Y, { first: i[0], second: i[1] })
                              : 3 === i.length
                                ? z.intl.formatToPlainString(z.t["/KSOKY"], { first: i[0], second: i[1], third: i[2] })
                                : z.intl.formatToPlainString(z.t.m5uYso, { first: i[0], second: i[1] }),
                a = z.intl.string(z.t.gVDdRn),
                o = "active";
            return (
                n && ((a = z.intl.string(z.t.cEnaWx)), (o = "secondary")),
                {
                    bodyTitle: r,
                    headerText: t ? z.intl.string(z.t.Fyamu8) : z.intl.string(z.t["2tr5Qz"]),
                    buttonText: a,
                    buttonVariant: o,
                }
            );
        })(I, o, h),
        { channel: j, recipients: N } = I,
        y = N.map((e) =>
            e instanceof dq.A
                ? e
                : (O.default.getUser(e.id) ?? new dq.A({ id: e.id, username: e.username, avatar: e.avatar ?? null })),
        ),
        b = null != j.icon,
        T = z.intl.format(z.t.zRl6XR, { count: N.length });
    return (0, s.jsxs)(iX.A, {
        className: lQ.TV,
        children: [
            (0, s.jsx)(p.E, {
                variant: "body-sm/medium",
                color: "text-muted",
                className: lQ.JO,
                lineClamp: 1,
                children: v,
            }),
            (0, s.jsxs)(iX.A.Body, {
                children: [
                    (0, s.jsxs)("div", {
                        className: `${lQ.iH} ${lQ.mx}`,
                        children: [
                            b &&
                                (0, s.jsx)(iX.A.Icon, {
                                    channel: j,
                                    onClick: h ? A : void 0,
                                    channelIconSize: tA._3.SIZE_48,
                                }),
                            (0, s.jsx)(iX.A.Info, {
                                title: (0, s.jsx)(rK.A, { children: E }),
                                onClick: h ? A : void 0,
                                titleVariant: "heading-sm/medium",
                                detailVariant: "body-sm/medium",
                                children: (0, s.jsx)("div", {
                                    className: lQ.er,
                                    children:
                                        y.length > 0
                                            ? (0, s.jsx)(eL.D, {
                                                  className: lQ.N_,
                                                  onClick: (e) => {
                                                      g.current?.openUserList(e.currentTarget);
                                                  },
                                                  children: T,
                                              })
                                            : T,
                                }),
                            }),
                            y.length > 0 &&
                                (0, s.jsx)(dQ.A, {
                                    ref: g,
                                    className: lQ.t2,
                                    users: y,
                                    maxUsers: 3,
                                    size: tA._3.SIZE_32,
                                    channelId: j.id,
                                    popoutClassName: lQ.BV,
                                }),
                        ],
                    }),
                    (0, s.jsx)(eh.$, { onClick: A, loading: d, disabled: h, variant: _, text: C, fullWidth: !0 }),
                ],
            }),
        ],
    });
}
var d1 = n(821418),
    d2 = n(340837);
let d3 = function (e, t) {
    let [n] = e,
        { guild: i } = t;
    return (
        !(null != i && (0, c.Lt)(n.getSelfMember(i.id)?.flags ?? 0, d2.D.IS_GUEST)) ||
        (0, c.Lt)(t.flags ?? 0, d1.Q.IS_GUEST_INVITE)
    );
};
var d5 = n(517905);
function d6(e) {
    let t,
        i,
        l,
        {
            onTransitionToInviteChannel: a,
            onAcceptInstantInvite: o,
            guild: d,
            invite: m,
            message: g,
            currentUserId: A,
        } = e,
        I = A === g.author.id,
        { channel: E, approximate_member_count: v, approximate_presence_count: C } = m,
        _ = m.state === es.elq.ACCEPTING,
        j = null != E ? (0, dG.OY)(E) : null,
        N = null != d,
        y = null != j,
        b = null != j && j.isGuildStageVoice(),
        T = (0, c.Lt)(m.flags ?? 0, d1.Q.IS_GUEST_INVITE),
        S = j?.isGuildVoiceOrThread() ?? !1,
        k = d?.features.has(es.GuildFeatures.HUB) ?? !1,
        R = d?.id,
        { analyticsLocations: L } = (0, x.Ay)(f.A.INVITE_EMBED);
    (0, e2.A)({
        name: e1.ImpressionNames.INVITE_EMBED,
        type: e1.ImpressionTypes.VIEW,
        properties: {
            invite_code: m.code,
            invite_guild_id: m.guild?.id,
            invite_channel_id: E?.id,
            invite_instance_id: (0, l1._U)(m.code, g.id),
            invite_channel_type: E?.type,
            embed_type: "guild_invite",
            location_stack: L,
        },
    });
    let [M, P] = r.useState(!1),
        O = r.useCallback(() => P(!1), []),
        D = r.useRef(null),
        G = (0, u.bG)([sm.Ay], () => d3([sm.Ay], m)),
        U = r.useCallback(() => {
            (P(!0), (0, dk.Pq)(R, "show profile", L));
        }, [R, L]),
        w = r.useCallback(() => {
            let e = "noop";
            (N ? (a(), (e = "transition")) : (o(), (e = "accept")),
                (0, dk.he)(
                    {
                        invite: m,
                        action: e,
                        inviter_id: g.author.id,
                        invite_message_id: g.id,
                        invite_instance_id: (0, l1._U)(m.code, g.id),
                    },
                    L,
                ));
        }, [m, g, L, N, a, o]);
    if (null == d) {
        if (null == m.guild) return (0, s.jsx)(iq, {});
        (d = dw.DY(m.guild)).premiumTier = m.guild.premium_tier ?? es.TVA.NONE;
    }
    let B = (function (e) {
        let { isVoiceChannel: t, isHubGuild: n, isOwnInvite: i, isGuest: l, isStage: s, isStream: r } = e;
        if (t)
            if (i)
                if (r) return z.intl.string(z.t.N85DCl);
                else if (s) return z.intl.string(z.t.TJQcNv);
                else if (l) return z.intl.string(z.t.mJyBir);
                else return z.intl.string(z.t.lxTgP9);
            else if (r) return z.intl.string(z.t.Mnvc3C);
            else if (s) return z.intl.string(z.t.FdPNr5);
            else if (l) return z.intl.string(z.t.f4gmrf);
            else return z.intl.string(z.t.H39rEY);
        return n
            ? i
                ? z.intl.string(z.t.UxmnHx)
                : z.intl.string(z.t.sigPEf)
            : i
              ? z.intl.string(z.t["oU/lsl"])
              : z.intl.string(z.t.BoQUFf);
    })({ isVoiceChannel: S, isOwnInvite: I, isGuest: T, isHubGuild: k, isStage: b, isStream: !1 });
    return (
        (i = (0, s.jsxs)("span", {
            className: lQ.FA,
            children: [
                (0, s.jsx)(d5.A, {
                    guildId: d.id,
                    name: d.name,
                    shouldShow: M,
                    onRequestClose: O,
                    targetElementRef: D,
                    children: () => (0, s.jsx)(iX.A.GuildName, { guild: d, ref: D }),
                }),
                (0, s.jsx)("span", {
                    className: lQ.E3,
                    children: (0, s.jsx)(a2.A, { guild: d, isBannerVisible: !1, disableBoostClick: !0 }),
                }),
            ],
        })),
        T &&
            (l = (0, s.jsx)(tw.m, {
                asContainer: !0,
                text: z.intl.string(z.t["/FeTK6"]),
                children: (0, s.jsx)(ig.CircleInformationIcon, { size: "md", color: "currentColor", className: lQ.G }),
            })),
        S
            ? ((i = (0, s.jsx)(iX.A.Channel, { channel: j })),
              (t = (0, s.jsxs)("span", {
                  className: lQ.FA,
                  children: [
                      z.intl.format(z.t["2wimj5"], { guildName: d.name }),
                      (0, s.jsx)("span", {
                          className: lQ.E3,
                          children: (0, s.jsx)(a2.A, { guild: d, isBannerVisible: !1 }),
                      }),
                  ],
              })))
            : (null != v && v >= 5) || (null != C && C > 0)
              ? (t = (0, s.jsx)(iX.A.Data, { members: v, membersOnline: C }))
              : y && (t = (0, s.jsx)(iX.A.Channel, { channel: j, guild: d })),
        (0, s.jsxs)(iX.A, {
            children: [
                (0, s.jsx)(iX.A.GuildSplash, { guild: d }),
                (0, s.jsx)(iX.A.Header, { text: B, extra: l }),
                (0, s.jsxs)(iX.A.Body, {
                    children: [
                        (0, s.jsxs)("div", {
                            className: lQ.iH,
                            children: [
                                (0, s.jsx)(iX.A.Icon, { guild: d }),
                                (0, s.jsx)(iX.A.Info, { title: i, onClick: U, children: t }),
                            ],
                        }),
                        (0, s.jsx)("div", {
                            className: lQ.UD,
                            children: (0, s.jsx)(eh.$, {
                                onClick: w,
                                loading: _,
                                variant: "active",
                                fullWidth: S,
                                disabled: !G,
                                text: S
                                    ? b
                                        ? z.intl.string(z.t["7vb2cc"])
                                        : z.intl.string(z.t.gpqgah)
                                    : N
                                      ? z.intl.string(z.t.cEnaWx)
                                      : z.intl.string(z.t.XpeFYr),
                            }),
                        }),
                    ],
                }),
                d.features.has(es.GuildFeatures.HUB) &&
                    (0, s.jsxs)(s.Fragment, {
                        children: [
                            (0, s.jsx)("div", { className: lQ.me }),
                            (0, s.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-default",
                                children: z.intl.format(z.t["/o1IfA"], {
                                    onClick: () =>
                                        (0, h.mM)(async () => {
                                            let { default: e } = await Promise.all([
                                                n.e(342525),
                                                n.e(197804),
                                                n.e(807265),
                                                n.e(797641),
                                                n.e(169555),
                                            ]).then(n.bind(n, 500126));
                                            return (t) => (0, s.jsx)(e, { ...t });
                                        }),
                                }),
                            }),
                        ],
                    }),
            ],
        })
    );
}
var d4 = n(9994),
    d9 = n(461888),
    d8 = n(136696),
    d7 = n(123213),
    ce = n(86376),
    ct = n(42780),
    cn = n(897288),
    ci = n(151101);
function cl(e) {
    let { invite: t, isMemberOfGuild: n, message: i, onTransitionToInviteChannel: l, onAcceptInstantInvite: a } = e,
        d = r.useRef(null),
        c = r.useId(),
        [m, h] = r.useState(!0),
        [g, p] = r.useState(!1),
        A = t.state === es.elq.ACCEPTING,
        I = (0, u.bG)([os.Ay], () => os.Ay.useReducedMotion),
        { analyticsLocations: E } = (0, x.Ay)(f.A.INVITE_EMBED);
    ((0, e2.A)({
        name: e1.ImpressionNames.INVITE_EMBED,
        type: e1.ImpressionTypes.VIEW,
        properties: {
            invite_code: t.code,
            invite_guild_id: t.guild?.id,
            invite_channel_id: t.channel?.id,
            invite_instance_id: (0, l1._U)(t.code, i.id),
            invite_channel_type: t.channel?.type,
            embed_type: "guild_invite_v2",
            location_stack: E,
        },
    }),
        r.useLayoutEffect(() => {
            p((d.current?.clientHeight ?? 0) > 292);
        }, [p]));
    let v = (0, d4.oO)(t),
        C = r.useCallback(() => {
            !g || (m && h(!1));
        }, [m, g]),
        _ = r.useCallback(() => {
            !g || m || h(!0);
        }, [m, g]),
        j = r.useMemo(
            () =>
                g && d.current?.clientHeight != null
                    ? {
                          height: m ? 292 : d.current.clientHeight + 36 + 48,
                          transition: I ? void 0 : "height 0.2s ease",
                      }
                    : {},
            [m, g, I],
        );
    if (null == v) return (0, s.jsx)(iq, {});
    let N = (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsxs)("div", {
                className: ci.uY,
                ref: d,
                children: [
                    (0, s.jsx)(ct.J$, { profile: v, className: ci.vK }),
                    (0, s.jsx)(ct.CG, { profile: v }),
                    (0, s.jsx)(ce.A, { profile: v, disableGuildNameClick: !g, guildNameId: c }),
                    (0, s.jsx)(d8.P, { profile: v, className: ci.rb }),
                    (0, s.jsx)(cn.A, {
                        guild: null != t.guild ? (0, dw.DY)(t.guild) : null,
                        roles: t.roles,
                        className: ci.Ei,
                    }),
                ],
            }),
            g && !m
                ? (0, s.jsx)("div", {
                      className: ci.Se,
                      children: (0, s.jsx)(s$.Q, {
                          textVariant: "body-xs/medium",
                          variant: "secondary",
                          size: "sm",
                          onClick: _,
                          text: z.intl.string(z.t.xdCLeM),
                      }),
                  })
                : null,
            (0, s.jsxs)("div", {
                className: o()(ci.qr, { [ci.iK]: g }),
                children: [
                    g && m ? (0, s.jsx)("div", { className: ci.D7 }) : null,
                    (0, s.jsx)("div", {
                        className: o()(ci.z8, { [ci.it]: g && m }),
                        children: (0, s.jsx)("div", {
                            className: ci.UD,
                            children: (0, s.jsx)(cs, {
                                invite: t,
                                profile: v,
                                isMemberOfGuild: n,
                                message: i,
                                submitting: A,
                                onTransitionToInviteChannel: l,
                                onAcceptInstantInvite: a,
                            }),
                        }),
                    }),
                ],
            }),
        ],
    });
    return g
        ? (0, s.jsx)(tU.s, {
              className: o()(ci.Gg, { [ci.vk]: m }),
              onClick: C,
              style: j,
              "aria-label": z.intl.string(z.t.dcl9MQ),
              children: N,
          })
        : (0, s.jsx)("div", { className: ci.Gg, role: "group", "aria-labelledby": c, children: N });
}
function cs(e) {
    let {
            invite: t,
            profile: n,
            isMemberOfGuild: i,
            message: l,
            submitting: a,
            onTransitionToInviteChannel: o,
            onAcceptInstantInvite: d,
        } = e,
        { guildId: c, ctaType: u } = (0, d9.Ay)(n, d9.cn.INVITE, t.code),
        { analyticsLocations: m } = (0, x.Ay)(f.A.INVITE_EMBED),
        h = r.useCallback(() => {
            let e = i ? "transition" : "accept";
            (0, dk.he)(
                {
                    invite: t,
                    action: e,
                    inviter_id: l.author.id,
                    invite_message_id: l.id,
                    invite_instance_id: (0, l1._U)(t.code, l.id),
                },
                m,
            );
        }, [t, l, m, i]);
    return null == u
        ? null
        : (0, s.jsx)(d7.Y, {
              guildId: c,
              ctaType: u,
              submitting: a,
              onGoToGuild: o,
              onAcceptInvite: d,
              onStartApplication: d,
              onComplete: h,
          });
}
function cr(e) {
    let t,
        n,
        { author: i, banned: l } = e,
        a = r.useId();
    return (
        (0, u.bG)([R.default], () => R.default.getId()) === i.id
            ? ((n = z.intl.string(z.t.HfUzlI)), (t = z.intl.string(z.t.y7uT5j)))
            : l
              ? ((n = z.intl.string(z.t.OMfs8i)), (t = z.intl.string(z.t["57nBty"])))
              : ((n = z.intl.string(z.t.OMfs8i)), (t = z.intl.string(z.t["p/zTYn"]))),
        (0, s.jsxs)(iX.A, {
            className: lQ.TV,
            role: "group",
            "aria-labelledby": a,
            children: [
                (0, s.jsx)(p.E, {
                    variant: "body-sm/medium",
                    color: "text-muted",
                    className: lQ.JO,
                    lineClamp: 1,
                    children: n,
                }),
                (0, s.jsx)(iX.A.Body, {
                    children: (0, s.jsxs)("div", {
                        className: lQ.iH,
                        children: [
                            (0, s.jsx)(iX.A.Icon, { expired: !0 }),
                            (0, s.jsx)(iX.A.Info, {
                                expired: !0,
                                title: z.intl.string(z.t["Jhx/ud"]),
                                titleId: a,
                                titleVariant: "heading-sm/medium",
                                children: t,
                            }),
                        ],
                    }),
                }),
            ],
        })
    );
}
var ca = n(616356);
function co(e) {
    let t,
        {
            invite: n,
            currentUserId: i,
            guild: l,
            message: a,
            onTransitionToInviteChannel: o,
            onAcceptInstantInvite: d,
        } = e,
        c = l?.id,
        m = (0, u.bG)([P.A], () => P.A.getGuildId()),
        h = (0, u.bG)(
            [ca.A],
            () => (null != n && null != n.target_user ? ca.A.getActiveStreamForUser(n.target_user.id, c) : null),
            [n, c],
        ),
        g = (0, u.bG)(
            [ca.A],
            () => (null != n && null != n.target_user ? ca.A.getStreamForUser(n.target_user.id, c) : null),
            [n, c],
        ),
        { analyticsLocations: p } = (0, x.Ay)(f.A.INVITE_EMBED);
    (0, e2.A)({
        name: e1.ImpressionNames.INVITE_EMBED,
        type: e1.ImpressionTypes.VIEW,
        properties: {
            invite_code: n.code,
            invite_guild_id: n.guild?.id,
            invite_channel_id: n.channel?.id,
            invite_instance_id: (0, l1._U)(n.code, a.id),
            invite_channel_type: n.channel?.type,
            embed_type: "streaming_invite",
            location_stack: p,
        },
    });
    let A = null != n && n.target_type === dB.y.STREAM && null != n.target_user && null != h,
        I =
            null != n &&
            null != g &&
            null != n.channel &&
            null != n.guild &&
            g.channelId === n.channel.id &&
            g.guildId === n.guild.id;
    ey()(null != n, "Invite cannot be null");
    let { target_type: E, target_user: v } = n;
    ey()(E === dB.y.STREAM && null != v, "invalid streaming invite");
    let C = i === v.id,
        _ = n.state === es.elq.ACCEPTING,
        j = r.useCallback(() => {
            let e = "noop";
            (A ? (o(), (e = "transition")) : (d(), (e = "accept")),
                (0, dk.he)(
                    {
                        invite: n,
                        action: e,
                        inviter_id: a.author.id,
                        invite_message_id: a.id,
                        invite_instance_id: (0, l1._U)(n.code, a.id),
                    },
                    p,
                ));
        }, [n, a, p, A, o, d]),
        N = null != l;
    if (null == l) {
        if (null == n.guild) return (0, s.jsx)(iq, {});
        l = (0, dw.DY)(n.guild);
    }
    let y = null != n.channel ? (0, dG.OY)(n.channel) : null,
        b = oG.Ay.getName(v),
        T = A || (!I && N),
        S = z.intl.string(z.t.I6JG46),
        k = "active";
    N && !I
        ? ((t = C ? z.intl.string(z.t.oBLoZJ) : z.intl.formatToPlainString(z.t["0QJmA+"], { name: b })),
          (S = z.intl.string(z.t.Wdi5E1)))
        : ((k = "active"),
          A && ((S = z.intl.string(z.t.Q1W99y)), (k = "secondary")),
          (t = C ? z.intl.string(z.t["4hyaHu"]) : z.intl.formatToPlainString(z.t.QmlLEq, { name: b })));
    let R =
        m === l.id && null != y
            ? (0, s.jsx)(iX.A.Channel, { channel: y })
            : z.intl.formatToPlainString(z.t.u0vaDE, { guildName: l.name });
    return (0, s.jsxs)(iX.A, {
        children: [
            (0, s.jsx)(iX.A.Header, { text: z.intl.string(z.t["wS+5Wb"]) }),
            (0, s.jsxs)(iX.A.Body, {
                children: [
                    (0, s.jsxs)("div", {
                        className: lQ.iH,
                        children: [
                            (0, s.jsx)(iX.A.Icon, { guild: l, onClick: N && I ? j : void 0 }),
                            (0, s.jsx)(iX.A.Info, { title: t, onClick: N && I ? j : void 0, children: R }),
                        ],
                    }),
                    (0, s.jsx)(eh.$, { onClick: j, loading: _, disabled: T, variant: k, text: S }),
                ],
            }),
        ],
    });
}
var cd = n(952270),
    cc = n(652896),
    cu = n(834757),
    cm = n(812020),
    ch = n(607567),
    cg = n(323605);
function cp(e) {
    let { className: t, channel: n, guild: i, onClick: l } = e,
        r = (0, dH.gU)(n, i),
        a = (0, iT.Ay)(n);
    return (0, s.jsxs)(eL.D, {
        onClick: l,
        className: o()(cg.UP, t),
        children: [
            null != r &&
                (0, s.jsx)(r, { className: cg.p, color: "currentColor", size: "custom", width: 12, height: 12 }),
            (0, s.jsx)(p.E, {
                variant: "body-xs/medium",
                lineClamp: 1,
                color: "currentColor",
                children: (0, s.jsxs)(rK.A, { children: [i.name, " / ", a] }),
            }),
            (0, s.jsx)(iv.ChevronSmallRightIcon, {
                className: cg.t4,
                color: "currentColor",
                size: "custom",
                width: 12,
                height: 12,
            }),
        ],
    });
}
var cA = n(156150),
    cf = n(717421),
    cx = n(95362),
    cI = n(297413),
    cE = n(528944);
function cv(e) {
    let { user: t, guildId: n, channelId: i, nick: l } = e,
        a = r.useRef(null);
    return (0, s.jsx)(su.A, {
        targetElementRef: a,
        user: t,
        guildId: n,
        channelId: i,
        position: "left",
        children: (e) => {
            let { onClick: i, ...r } = e;
            return (0, s.jsxs)(eL.D, {
                ...r,
                innerRef: a,
                className: cE.nM,
                onClick: i,
                children: [
                    (0, s.jsx)(tp.eu, {
                        src: t.getAvatarURL(n, (0, tA.FT)(tA._3.SIZE_24)),
                        className: cE.my,
                        "aria-label": t.username,
                        size: tA._3.SIZE_24,
                    }),
                    (0, s.jsx)(p.E, {
                        className: cE.Tc,
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: (0, s.jsx)(cI.A, { user: t, nick: l, hideDiscriminator: !0 }),
                    }),
                ],
            });
        },
    });
}
var cC = n(480887);
function c_(e) {
    let { guildId: t, channelId: n, users: i, onHoverOrFocus: l, ...a } = e,
        o = r.useCallback((e) => (0, s.jsx)(cj, { users: e, guildId: t, channelId: n, onHoverOrFocus: l }), [t, n, l]);
    return (0, s.jsx)(rB.Y, { renderPopout: () => o(i), ...a });
}
function cj(e) {
    let { users: t, guildId: n, channelId: i, onHoverOrFocus: l } = e,
        a = r.useRef(null),
        { isHoveringOrFocusing: o } = (0, tF.A)(a);
    return (
        r.useEffect(() => {
            l?.(o);
        }, [l, o]),
        (0, s.jsx)("div", {
            ref: a,
            className: cC.o,
            style: { "--custom-popover-width": "200px" },
            children: (0, s.jsx)(cx.Ip, {
                className: cC.G,
                children: t.map((e) =>
                    (0, s.jsx)(
                        cv,
                        { user: e, guildId: n ?? void 0, channelId: i, nick: ab.Ay.getNickname(n, i, e) },
                        e.id,
                    ),
                ),
            }),
        })
    );
}
var cN = n(768920);
let cy = { mass: 1, tension: 170, friction: 26 };
function cb(e) {
    let { className: t, guildId: n, channelId: i, members: l, ref: a, motion: d } = e,
        c = l.length > 4,
        u = c ? l.slice(0, 3) : l,
        m = c ? l.length - 4 + 1 : 0,
        h = Math.min(c ? u.length + 1 : u.length, 4),
        g = (d?.percentX ?? 0) * 6,
        p = (d?.percentY ?? 0) * 6,
        A = 1 + ((d?.proximity ?? 0) / 2) * 0.08,
        [f, x] = (0, cf.z)(() => ({ x: 0, y: 0, scale: 1, config: cy }));
    return (
        r.useEffect(() => {
            x({ x: g, y: p, scale: A });
        }, [g, p, A, x]),
        (0, s.jsxs)(cA.animated.div, {
            ref: a,
            className: o()(cN.gg, t),
            "data-count": h,
            "aria-hidden": !0,
            style: {
                transform: (0, cA.to)([f.x, f.y, f.scale], (e, t, n) => `translate3d(${e}px, ${t}px, 0) scale(${n})`),
            },
            children: [
                u.map((e, t) =>
                    (0, s.jsx)(
                        "div",
                        {
                            className: cN.my,
                            children: (0, s.jsx)(tw.m, {
                                text: ab.Ay.getName(n, i, e),
                                asContainer: !0,
                                tag: "div",
                                children: (0, s.jsx)(tp.eu, {
                                    src: (function (e, t, n) {
                                        let i = sm.Ay.getMember(t, e.id);
                                        if (null != i) {
                                            let e = (0, D.xT)(i);
                                            if (null != e) return e;
                                        }
                                        return e.getAvatarURL(t, n);
                                    })(e, n, 0 === t ? 80 : 60),
                                    size:
                                        1 === h
                                            ? tA._3.SIZE_80
                                            : 2 === h && 0 === t
                                              ? tA._3.DEPRECATED_SIZE_60
                                              : 2 === h && 1 === t
                                                ? tA._3.SIZE_40
                                                : h > 2 && 0 === t
                                                  ? tA._3.DEPRECATED_SIZE_60
                                                  : h > 2 && 1 === t
                                                    ? tA._3.SIZE_48
                                                    : h > 2
                                                      ? tA._3.SIZE_40
                                                      : tA._3.SIZE_48,
                                    "aria-hidden": !0,
                                }),
                            }),
                        },
                        e.id,
                    ),
                ),
                c && (0, s.jsx)(cT, { guildId: n, channelId: i, members: l, count: m }, "overflow"),
            ],
        })
    );
}
function cT(e) {
    let { guildId: t, channelId: n, members: i, count: l } = e,
        {
            triggerRef: a,
            shouldShow: d,
            onPopoutHoverOrFocus: c,
        } = (function () {
            let e = r.useRef(null),
                { isHoveringOrFocusing: t } = (0, tF.A)(e),
                [n, i] = r.useState(!1),
                l = t || n,
                [s, a] = r.useState(!1),
                o = r.useRef(null);
            return (
                r.useEffect(
                    () => (l || (o.current = setTimeout(() => a(!1), 300)), () => clearTimeout(o.current)),
                    [l],
                ),
                l && !s && a(!0),
                { triggerRef: e, shouldShow: l || s, onPopoutHoverOrFocus: i }
            );
        })();
    return (0, s.jsx)(c_, {
        targetElementRef: a,
        guildId: t,
        channelId: n,
        users: i,
        shouldShow: d,
        onHoverOrFocus: c,
        children: (e) =>
            (0, s.jsx)("div", {
                className: o()(cN.my, cN.k2),
                ref: a,
                ...e,
                children: (0, s.jsx)(p.E, {
                    variant: "body-sm/semibold",
                    color: "text-default",
                    children: l > 99 ? ">99" : `+${l}`,
                }),
            }),
    });
}
var cS = n(183751);
function ck(e) {
    let { invite: t, message: n, guild: i, onTransitionToInviteChannel: l, onAcceptInstantInvite: a } = e,
        d = r.useRef(null),
        c = i ?? null;
    null == c && null != t.guild && (c = dw.DY(t.guild));
    let m = null != t.channel ? (0, dG.OY)(t.channel) : null;
    (ey()(null != c, "Voice Invite Embed must be used in context of a guild."),
        ey()(null != m, "Voice Invite Embed must be able to resolve an invite channel."));
    let h = (0, u.bG)(
            [te.A, L.A],
            () => {
                let e = L.A.getChannel(m.id);
                return null == e || te.A.canBasicChannel(es.hVb.VIEW_CHANNEL, e);
            },
            [m.id],
        ),
        g = (0, u.bG)([ch.Ay], () => (h ? ch.Ay.getVoiceStatesForChannelAlt(m.id, c.id) : []), [m.id, c.id, h]),
        { label: A, sublabel: I } = (function (e) {
            let { currentUserId: t, author: n, voiceStates: i } = e,
                l = n.id === t,
                s = i.length > 0,
                r = i.some((e) => e.user?.id === n.id),
                a = i.length - !!r;
            if (!s)
                return {
                    label: l ? z.intl.string(z.t.DVDvCD) : z.intl.string(z.t.TY77rq),
                    sublabel: z.intl.string(z.t.wM2WTM),
                };
            let o = r ? z.t["2RWMFV"] : z.t.IWXzHV,
                d = r ? z.t.Da7tZx : z.t["3VbQvv"];
            return { label: l ? z.intl.format(o, { othersCount: a }) : z.intl.format(d, { othersCount: a }) };
        })({ currentUserId: (0, u.bG)([R.default], () => R.default.getId()), author: n.author, voiceStates: g }),
        E = (0, u.bG)([n5.A], () => null != n5.A.getGuild(c.id), [c.id]),
        v = (0, u.bG)([ea.Ay], () => ea.Ay.getVoiceChannelId() === m.id, [m.id]),
        C = (0, u.bG)([sm.Ay], () => d3([sm.Ay], t), [t]),
        _ = t.state === es.elq.ACCEPTING,
        { analyticsLocations: j } = (0, x.Ay)(f.A.INVITE_EMBED),
        N = (0, l1._U)(t.code, n.id),
        y = (function (e) {
            let { invite: t, message: n, voiceStates: i, guildId: l, channelId: s } = e;
            return (0, u.bG)(
                [ca.A, cm.A],
                () => {
                    if ((0, dP.G4)(t) && null != t.target_user) {
                        let e = ca.A.getStreamForUser(t.target_user.id, l);
                        if (null != e && e.channelId === s) return e;
                    }
                    let e = n.author.id;
                    if (i.some((t) => t.voiceState.userId === e && t.voiceState.selfStream)) {
                        let t = ca.A.getStreamForUser(e, l);
                        if (null != t && t.channelId === s) return t;
                    }
                    let r = i
                        .filter((t) => t.voiceState.selfStream && t.voiceState.userId !== e)
                        .map((e) => e.voiceState.userId);
                    if (0 === r.length) return null;
                    for (let e of [...r].sort((e, t) => {
                        let n = cm.A.getUserAffinity(e)?.vcProbability ?? 0;
                        return (cm.A.getUserAffinity(t)?.vcProbability ?? 0) - n;
                    })) {
                        let t = ca.A.getStreamForUser(e, l);
                        if (null != t && t.channelId === s) return t;
                    }
                    return null;
                },
                [t, n, i, l, s],
            );
        })({ invite: t, message: n, voiceStates: g, guildId: c.id, channelId: m.id }),
        b = (0, cu.AO)(y),
        T = null != y,
        S = r.useCallback(() => {
            let e = E ? "transition" : "accept";
            (E ? l() : a(),
                (0, dk.he)(
                    {
                        invite: t,
                        action: e,
                        inviter_id: n.author.id,
                        invite_message_id: n.id,
                        invite_instance_id: N,
                        application_id: b?.id ?? void 0,
                        stream_key: null != y ? (0, cc._z)(y) : void 0,
                        number_of_users_in_channel: g.length,
                    },
                    j,
                ));
        }, [t, n, j, N, E, b, y, g.length, l, a]),
        k = r.useCallback(() => {
            (E ? (0, sL.iN)(m.id) : a({ autoJoin: !1 }),
                eH.default.track(es.HAw.VOICE_INVITE_EMBED_BREADCRUMB_CLICKED, {
                    invite_code: t.code,
                    invite_guild_id: c.id,
                    invite_channel_id: m.id,
                    invite_instance_id: N,
                    is_member: E,
                    application_id: b?.id ?? null,
                    stream_key: null != y ? (0, cc._z)(y) : null,
                    number_of_users_in_channel: g.length,
                    location_stack: j,
                }));
        }, [m.id, c.id, t.code, N, E, b, y, g.length, j, a]);
    (0, e2.A)({
        name: e1.ImpressionNames.VOICE_INVITE_EMBED,
        type: e1.ImpressionTypes.VIEW,
        properties: {
            invite_code: t.code,
            invite_guild_id: c.id,
            invite_channel_id: m.id,
            invite_instance_id: N,
            has_active_stream: T,
            location_stack: j,
        },
    });
    let M = (0, u.bG)([os.Ay], () => os.Ay.useReducedMotion),
        P = r.useRef(null),
        [O, D] = r.useState({ percentX: 0, percentY: 0, proximity: 0 }),
        G = (0, u.bG)(
            [cm.A],
            () => {
                let e = g.map((e) => e.user),
                    t = e.find((e) => e.id === n.author.id),
                    i = e
                        .filter((e) => e.id !== n.author.id)
                        .sort((e, t) => {
                            let n = cm.A.getUserAffinity(e.id)?.vcProbability ?? 0;
                            return (cm.A.getUserAffinity(t.id)?.vcProbability ?? 0) - n;
                        });
                return null != t ? [t, ...i] : i;
            },
            [g, n.author.id],
        ),
        U = r.useMemo(() => tm().throttle(D, 20), [D]);
    r.useEffect(() => () => U.cancel(), [U]);
    let w = r.useCallback(
            (e) => {
                if (M) return;
                let t = P.current?.getBoundingClientRect();
                if (null == t) return;
                let n = ((e.clientX - t.left) / t.width) * 2 - 1,
                    i = ((e.clientY - t.top) / t.height) * 2 - 1,
                    l = 0,
                    s = d.current?.getBoundingClientRect();
                if (null != s) {
                    let n = s.left + s.width / 2,
                        i = s.top + s.height / 2,
                        r = e.clientX - n,
                        a = e.clientY - i;
                    l = 2 * Math.exp(-Math.sqrt(r * r + a * a) / (0.2 * Math.sqrt(t.width ** 2 + t.height ** 2)));
                }
                U({ percentX: n, percentY: i, proximity: l });
            },
            [M, U],
        ),
        B = r.useCallback(() => {
            (U.cancel(), D({ percentX: 0, percentY: 0, proximity: 0 }));
        }, [U]);
    return (0, s.jsxs)("div", {
        className: cS.kL,
        children: [
            (0, s.jsxs)("div", {
                ref: P,
                className: cS.hw,
                onMouseMove: w,
                onMouseLeave: B,
                children: [
                    (0, s.jsx)("div", { className: cS.ys }),
                    (0, s.jsx)("div", { className: cS.r$, style: { "--custom-number-of-dots": 20 } }),
                    (0, s.jsxs)("div", {
                        className: cS.rf,
                        children: [
                            (0, s.jsxs)("div", {
                                className: o()(cS.Qs, { [cS.tE]: 0 === G.length }),
                                children: [
                                    (0, s.jsx)(cp, { channel: m, guild: c, onClick: k }),
                                    (0, s.jsxs)("div", {
                                        className: cS.WD,
                                        children: [
                                            (0, s.jsx)(p.E, {
                                                variant: "body-md/medium",
                                                children: (0, s.jsx)(rK.A, { lineClamp: 3, delay: 150, children: A }),
                                            }),
                                            null != I
                                                ? (0, s.jsx)(p.E, {
                                                      variant: "body-sm/normal",
                                                      className: cS.$B,
                                                      children: (0, s.jsx)(rK.A, { delay: 150, children: I }),
                                                  })
                                                : null,
                                        ],
                                    }),
                                ],
                            }),
                            G.length > 0
                                ? (0, s.jsx)("div", {
                                      className: cS.RE,
                                      children: (0, s.jsx)(cb, {
                                          ref: d,
                                          guildId: c.id,
                                          channelId: m.id,
                                          members: G,
                                          motion: O,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                    (0, s.jsx)("div", {
                        className: cS.xk,
                        children: (0, s.jsx)(eh.$, {
                            onClick: S,
                            loading: _,
                            variant: v ? "secondary" : "active",
                            fullWidth: !0,
                            disabled: !C,
                            text: v ? z.intl.string(z.t["3xjX0U"]) : z.intl.string(z.t.gpqgah),
                        }),
                    }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: cS.qr,
                children: [
                    (0, s.jsx)(cd.EyeSlashIcon, { size: "custom", color: "currentColor", className: cS.Dq }),
                    (0, s.jsx)(p.E, {
                        variant: "body-sm/medium",
                        color: "currentColor",
                        lineClamp: 1,
                        children: z.intl.string(z.t.fkg9mQ),
                    }),
                ],
            }),
        ],
    });
}
function cR(e) {
    let { code: t, message: n, getAcceptInviteContext: i } = e,
        {
            invite: l,
            inviteError: a,
            transientResolveFailure: o,
        } = (0, u.cf)(
            [dU.A],
            () => ({
                invite: dU.A.getInvite(t),
                inviteError: dU.A.getInviteError(t),
                transientResolveFailure: dU.A.isTransientResolveFailure(t),
            }),
            [t],
        ),
        [d, c] = r.useState(() => ({ code: t, pending: (0, dO.Gz)(t) })),
        m = d.pending;
    d.code !== t && ((m = (0, dO.Gz)(t)), c({ code: t, pending: m }));
    let h = r.useEffectEvent(() => ({ inviteInstanceId: (0, l1._U)(t, n.id) })),
        g = r.useRef(null);
    r.useEffect(
        () => () => {
            (g.current?.(), (g.current = null));
        },
        [t],
    );
    let p = null == l;
    r.useEffect(() => {
        if (!p || null != g.current) return;
        function e(e) {
            c((n) => (n.code !== t || n.pending === e ? n : { code: t, pending: e }));
        }
        let n = (0, dO.WL)(
            t,
            h(),
            (t) => {
                t && g.current === n && (e(!1), (g.current = null), n());
            },
            e,
        );
        g.current = n;
    }, [t, p]);
    let A = l ?? { state: es.elq.RESOLVING, code: "" },
        { analyticsLocations: f } = (0, x.Ay)(),
        I = (0, u.bG)([n5.A], () => (l?.guild != null ? n5.A.getGuild(l.guild.id) : null), [l]),
        E = (0, u.bG)(
            [L.A, te.A],
            () => {
                let e = l?.channel?.id;
                if (null == e) return !1;
                let t = L.A.getChannel(e);
                return null != t && te.A.canBasicChannel(es.hVb.VIEW_CHANNEL, t);
            },
            [l],
        ),
        v = (0, u.bG)([R.default], () => R.default.getId()),
        C = (0, u.bG)([dL.Ay], () => dL.Ay.getGuildScheduledEvent(A.guild_scheduled_event?.id), [A]);
    function _() {
        null != A.channel && dk.Ay.transitionToInvite(A, { forceTransition: !0 });
    }
    function j() {
        let { autoJoin: e } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        function n() {
            dk.Ay.acceptInviteAndTransitionToInviteChannel({
                inviteKey: t,
                context: i("Invite Button Embed", t),
                autoJoin: e,
            });
        }
        let s = null == I && l?.guild != null ? dw.DY(l.guild) : I;
        (0, dD.g0)({
            guildId: l?.guild?.id ?? null,
            guild: s,
            isMember: null != I,
            analyticsLocations: f,
            onGateConfirm: n,
        }) === dD.Wx.PROCEED && n();
    }
    let N = (0, s.jsx)(d6, {
        onTransitionToInviteChannel: _,
        onAcceptInstantInvite: j,
        currentUserId: v,
        guild: I,
        invite: A,
        message: n,
    });
    switch (A.state) {
        case es.elq.RESOLVING:
            N = (0, s.jsx)(iq, {});
            break;
        case es.elq.EXPIRED:
        case es.elq.BANNED:
            N = (0, s.jsx)(cr, { banned: A.state === es.elq.BANNED, author: n.author });
            break;
        case es.elq.ERROR:
            if (o) return null;
            N = (0, s.jsx)(dZ, { author: n.author, inviteError: a });
            break;
        default:
            switch ((0, dP.On)(A)) {
                case dP.Xd.GROUP_DM:
                    N = (0, s.jsx)(d0, {
                        onTransitionToInviteChannel: _,
                        onAcceptInstantInvite: j,
                        currentUserId: v,
                        invite: A,
                        message: n,
                    });
                    break;
                case dP.Xd.FRIEND:
                    N = (0, s.jsx)(d$, { invite: A, message: n, getAcceptInviteContext: i });
                    break;
                default:
                    if ((0, dP.G4)(A)) {
                        if (null != A.channel && (0, dG.OY)(A.channel).isGuildVoice() && null != A.guild && E) {
                            N = (0, s.jsx)(ck, {
                                onTransitionToInviteChannel: _,
                                onAcceptInstantInvite: j,
                                guild: I,
                                invite: A,
                                message: n,
                            });
                            break;
                        }
                        N = (0, s.jsx)(co, {
                            onTransitionToInviteChannel: _,
                            onAcceptInstantInvite: j,
                            currentUserId: v,
                            message: n,
                            guild: I,
                            invite: A,
                        });
                        break;
                    }
                    if ((0, dP.ly)(A)) {
                        N = (0, s.jsx)(dM.Ay, {
                            guildScheduledEvent: C,
                            guild: A.guild,
                            channel: A.channel,
                            isMember: null != I,
                            onAcceptInstantInvite: j,
                            onTransitionToInviteChannel: _,
                        });
                        break;
                    }
                    if ((0, dP.oK)(A)) {
                        N = (0, s.jsx)(dz, { invite: A, getAcceptInviteContext: i, message: n });
                        break;
                    }
                    if (null != A.channel && (0, dG.OY)(A.channel).isGuildVoice() && null != A.guild && E) {
                        N = (0, s.jsx)(ck, {
                            onTransitionToInviteChannel: _,
                            onAcceptInstantInvite: j,
                            guild: I,
                            invite: A,
                            message: n,
                        });
                        break;
                    }
                    (0, dR.v)(A) &&
                        (N = (0, s.jsx)(cl, {
                            onTransitionToInviteChannel: _,
                            onAcceptInstantInvite: j,
                            isMemberOfGuild: null != I,
                            invite: A,
                            message: n,
                        }));
            }
    }
    return null != l || m ? (0, s.jsx)(ow.A, { section: es.JJy.INVITE_LINK, children: N }) : null;
}
var cL = n(450568),
    cM = n(860227),
    cP = n(656941),
    cO = n(503002),
    cD = n(123791),
    cG = n(627363);
function cU(e) {
    let { applicationId: t, guildId: n } = e,
        { data: i } = (0, cG.YY)(t);
    return null == i ? null : (0, s.jsx)(cw, { app: i, guildId: n });
}
function cw(e) {
    let { app: t, guildId: i } = e;
    (0, cD.C)(t.id);
    let l = r.useCallback(() => {
        (0, h.mM)(async () => {
            let { default: e } = await Promise.all([
                n.e(538855),
                n.e(406322),
                n.e(309702),
                n.e(168031),
                n.e(99534),
                n.e(320428),
            ]).then(n.bind(n, 719847));
            return (n) => (0, s.jsx)(e, { appId: t.id, guildId: i, ...n });
        });
    }, [t, i]);
    return (0, s.jsx)(eh.$, {
        size: "sm",
        onClick: l,
        icon: cO.ShopSparkleIcon,
        text: z.intl.format(z.t.XDRjs5, { appName: t.name }),
    });
}
var cB = n(349878),
    cH = n(96782),
    cV = n(367790),
    cF = n(861986),
    cY = n(87221),
    cz = n(313433);
function cK(e) {
    let { count: t } = e;
    return (0, s.jsxs)("div", {
        className: cz.kL,
        children: [
            Array.from({ length: t }, (e, t) =>
                (0, s.jsxs)(
                    "div",
                    {
                        className: cz.Yf,
                        children: [
                            (0, s.jsx)(cY.ImageWarningIcon, { size: "lg", color: nZ.A.colors.TEXT_MUTED }),
                            (0, s.jsx)(p.E, {
                                variant: "body-sm/medium",
                                color: "text-muted",
                                children: z.intl.string(z.t.B2xSxL),
                            }),
                        ],
                    },
                    t,
                ),
            ),
            (0, s.jsxs)("div", {
                className: cz.Fj,
                children: [
                    (0, s.jsx)(ig.CircleInformationIcon, { size: "sm", color: nZ.A.colors.TEXT_MUTED }),
                    (0, s.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: z.intl.string(z.t["VGf+K3"]),
                    }),
                ],
            }),
        ],
    });
}
var cW = n(269849),
    cJ = n(343552),
    cZ = n(371803),
    cX = n(581619),
    cq = n(803931);
function c$(e) {
    return (0, rH.$o)({ ...e, showPlaybackSpeedControl: !0 });
}
let cQ = [es.Auw.GIFV],
    c0 = 15 * np.A.Millis.MINUTE,
    c1 = new Set(["discord-developers", "discord-testers", "discord-townhall", "discordgameslab"]),
    c2 = (e) => () => {
        let t = (0, cZ.A)(e);
        return null == t
            ? null
            : (0, s.jsx)(of.A, {
                  width: t.width,
                  height: t.height,
                  src: t.src,
                  url: t.url,
                  format: t.format,
                  className: cq.jj,
              });
    };
function c3(e) {
    let { url: t, image: n, video: i, thumbnail: l, providerName: a, children: o } = e,
        d = r.useMemo(() => (0, cJ.bu)(t, n, i, l, a), [t, n, i, l, a]);
    return (0, s.jsx)(lP.G.Provider, { value: d, children: o });
}
class c5 extends r.Component {
    static defaultProps = { renderEmbeds: !0, compact: !1, hideInviteEmbedBanner: !1, hideActivityInvite: !1 };
    state = { showSuppressModal: !1, showRemoveAttachmentModal: !1, attachmentToDelete: null };
    getAcceptInviteContext = (e, t) => {
        let { channel: n, message: i } = this.props;
        return {
            location: e,
            location_guild_id: n.getGuildId(),
            location_channel_id: n.id,
            location_channel_type: n.type,
            location_message_id: i.id,
            ...(null != t ? { invite_instance_id: (0, l1._U)(t, i.id) } : {}),
        };
    };
    shouldRenderInvite(e) {
        let { channel: t } = this.props;
        return !(t.isDM() && !t.isSystemDM() && !t.isGroupDM() && c1.has(e));
    }
    shouldComponentUpdate(e, t) {
        var n, i;
        let { channel: l, message: s, poll: r } = this.props,
            { channel: a, message: o, poll: d } = e;
        return (
            !(0, m.A)(this.state, t) ||
            !(0, m.A)(this.props, e, ["message", "channel"]) ||
            l.type !== a.type ||
            d !== r ||
            o.codedLinks !== s.codedLinks ||
            o.flags !== s.flags ||
            o.giftCodes !== s.giftCodes ||
            o.attachments !== s.attachments ||
            o.embeds !== s.embeds ||
            o.components !== s.components ||
            o.activity !== s.activity ||
            ((n = o.reactions) !== (i = s.reactions) &&
                (n.length !== i.length ||
                    !!n.some((e, t) => {
                        let { emoji: n, count: l, burst_count: s } = e,
                            { emoji: r, count: a, burst_count: o } = i[t];
                        return s !== o || l !== a || n.id !== r.id || n.name !== r.name;
                    })))
        );
    }
    renderCtaButtons() {
        let { message: e, channel: t, ctaButtonType: n } = this.props,
            i = null;
        switch (n) {
            case aJ.xC.MARK_AS_FALSE_POSITIVE:
                i = (0, s.jsx)(iE, { messageId: e.id, channelId: t.id });
                break;
            case aJ.xC.AGE_VERIFICATION_RETRY:
                i = (0, s.jsxs)(s.Fragment, {
                    children: [
                        (0, s.jsx)(ef, { channelId: t.id, messageId: e.id }),
                        (0, em.cc)(t.id, e.id) ? (0, s.jsx)(ej, { channelId: t.id }) : null,
                    ],
                });
                break;
            case aJ.xC.CONNECT_TO_TEEN:
                i = (0, s.jsx)(ev, { channelId: t.id });
                break;
            default:
                return null;
        }
        return (0, s.jsx)("div", { className: cq.od, children: i });
    }
    renderCodedLinks(e) {
        if (0 === e.codedLinks.length) return null;
        let { channel: t } = this.props;
        return e.codedLinks.map((n) => {
            let { type: i, code: l, url: r } = n;
            if ((0, tS.Yf)(i)) {
                let n = (0, tS.kK)(i, l, r);
                if (null == n) return null;
                let { applicationId: a } = n;
                return (0, s.jsx)(
                    e0.O,
                    {
                        applicationId: a,
                        channel: t,
                        variant: "app_embed",
                        children: (t) => {
                            switch (n.type) {
                                case tk.I.APP_DIRECTORY_PROFILE:
                                    return (0, s.jsx)(lH, { code: a, message: e });
                                case tk.I.ACTIVITY_BOOKMARK:
                                    let { params: i } = n;
                                    return (0, s.jsx)(eu, { application: t, message: e, params: i });
                                case tk.I.APP_DIRECTORY_STOREFRONT:
                                    return (0, s.jsx)(eq, { application: t, message: e });
                                case tk.I.APP_DIRECTORY_STOREFRONT_SKU:
                                    let { skuId: l } = n;
                                    return (0, s.jsx)(e$, { application: t, message: e, skuId: l });
                                case tk.I.APP_OAUTH2_LINK:
                                    return (0, s.jsx)(e3, { application: t, message: e });
                                default:
                                    return null;
                            }
                        },
                    },
                    l,
                );
            }
            switch (i) {
                case tk.I.INVITE:
                    if (!this.shouldRenderInvite(l)) return null;
                    return (0, s.jsx)(
                        cR,
                        { code: l, message: e, getAcceptInviteContext: this.getAcceptInviteContext },
                        l,
                    );
                case tk.I.TEMPLATE:
                    return (0, s.jsx)(l0, { code: l }, l);
                case tk.I.EVENT:
                    return (0, s.jsx)(lW.A, { code: l }, l);
                case tk.I.CHANNEL_LINK:
                    return (0, s.jsx)(a5, { code: l, message: e }, l);
                case tk.I.GUILD_PRODUCT:
                    return (0, s.jsx)(lK, { code: l }, l);
                case tk.I.SERVER_SHOP:
                    return (0, s.jsx)(ic, { guildId: l }, l);
                case tk.I.SOCIAL_LAYER_STOREFRONT: {
                    let n = (0, ra.rg)(l);
                    if (null == n) return null;
                    let i = n.scopeId;
                    if (n.skuIds.length > 1)
                        return (0, s.jsx)(
                            rO,
                            {
                                guildOrApplication: { type: "guild", guildId: i },
                                skuIds: n.skuIds,
                                destinationGuildId: t.getGuildId() ?? null,
                                channelId: t.id,
                                messageId: e.id,
                            },
                            l,
                        );
                    let [r] = n.skuIds;
                    return (0, s.jsx)(
                        rD.A,
                        {
                            guildId: i,
                            skuId: r,
                            channel: t,
                            customNavigateToSocialLayerStorefront: () => {
                                (0, rr.navigateToSocialLayerStorefrontWithGuildPreview)({ guildId: i });
                            },
                        },
                        l,
                    );
                }
                case tk.I.SOCIAL_LAYER_STOREFRONT_APP: {
                    let n = (0, ra.rg)(l);
                    if (null == n) return null;
                    let i = n.scopeId;
                    if (n.skuIds.length > 1)
                        return (0, s.jsx)(
                            rO,
                            {
                                guildOrApplication: { type: "application", applicationId: i },
                                skuIds: n.skuIds,
                                destinationGuildId: t.getGuildId() ?? null,
                                channelId: t.id,
                                messageId: e.id,
                            },
                            l,
                        );
                    let [r] = n.skuIds;
                    return (0, s.jsx)(rD.I, { applicationId: i, skuId: r, channel: t }, l);
                }
                case tk.I.QUESTS_EMBED:
                    return (0, s.jsx)(sy.A, { questId: l }, l);
                case tk.I.GAME_PROFILE:
                    return (0, s.jsx)(lc, { gameId: l, sourceUserId: e.author.id }, l);
                case tk.I.GAME_SERVER_SHARE:
                    return (0, s.jsx)(lM, { code: l }, l);
                case tk.I.USER_PROFILE:
                    return (0, s.jsx)(aV, { userId: l, guildId: t.guild_id, channelId: t.id, messageId: e.id }, l);
                case tk.I.COLLECTIBLES_SHOP: {
                    if (!t.isPrivate()) return null;
                    let e = (function (e) {
                        let t = e.lastIndexOf("-"),
                            n = t >= 0 ? e.slice(t + 1) : "";
                        if ("" === n) return null;
                        let i = t > 0 ? e.slice(0, t) : "";
                        return { skuId: n, tab: tL.has(i) ? i : void 0 };
                    })(l);
                    if (null == e) return null;
                    return (0, s.jsx)(nO, { skuId: e.skuId, tab: e.tab, channel: t }, l);
                }
                case tk.I.EXPERIMENT:
                case tk.I.USER_WISHLIST:
                    return null;
                case tk.I.GAME_ORGANIZATION_INVITE:
                    return (0, s.jsx)(lt, { code: l }, l);
                case tk.I.CONJURE_PROJECT:
                    return (0, s.jsx)(
                        nz,
                        { applicationId: l, guildId: t.guild_id ?? null, channelId: t.id, ticket: (0, nD.iW)(r) },
                        l,
                    );
                default:
                    throw Error(`Unknown coded link type: ${i}`);
            }
        });
    }
    renderGiftCodes(e) {
        let { giftCodes: t, author: n, channel_id: i, type: l, content: r, giftInfo: a } = e,
            o = O.default.getCurrentUser();
        return null != o && t.length > 0
            ? t.map((e) =>
                  (0, s.jsx)(
                      "div",
                      {
                          className: cq.zv,
                          children: (0, s.jsx)(dS, {
                              code: e,
                              author: n,
                              channelId: i,
                              currentUser: o,
                              type: l,
                              content: r,
                              giftInfo: a,
                          }),
                      },
                      e,
                  ),
              )
            : null;
    }
    renderReactions(e) {
        let {
            disableReactionCreates: t,
            disableReactionReads: n,
            disableReactionUpdates: i,
            isLurking: l,
            isPendingMember: r,
            channel: a,
        } = this.props;
        return n
            ? null
            : (0, s.jsx)(cV.A, {
                  message: e,
                  channel: a,
                  disableReactionCreates: t,
                  disableReactionUpdates: i,
                  isLurking: l,
                  isPendingMember: r,
                  useChatFontScaling: !0,
              });
    }
    renderAttachments(e) {
        var t;
        let n,
            i,
            {
                channel: l,
                gifAutoPlay: r,
                canDeleteAttachments: a,
                inlineAttachmentMedia: o,
                onMediaItemContextMenu: d,
                enabledContentHarmTypeFlags: u,
                shouldHideMediaOptions: m,
            } = this.props,
            { attachments: h, flags: g } = e;
        if (0 === h.length || e.isPoll() || (0, aF._c)(e)) return null;
        let p = h.filter((e) => null == e.flags || !(0, c.Lt)(e.flags, es.sbO.IS_THUMBNAIL));
        if (0 === p.length) return null;
        let {
                srcToOnClickOverride: A,
                srcToHandlePreloadImage: f,
                srcToSeekOverride: x,
                srcToOpenAtTime: I,
            } = ((t = { enabledContentHarmTypeFlags: u, shouldHideMediaOptions: m }),
            (n = p
                .map((t) => ({
                    ...(0, l8.Rr)(t, e),
                    original: t.url,
                    srcIsAnimated: (0, c.Lt)(t.flags ?? 0, es.sbO.IS_ANIMATED),
                }))
                .filter((e) => "INVALID" !== e.type)),
            (i = (0, cW.o)(n, t, "Media Mosaic")),
            { ...(n.length > 1 ? i : (0, cW.o)([], t, "Media Mosaic")), srcToOpenAtTime: i.srcToSeekOverride }),
            E = (0, c.Lt)(g, es.pr7.IS_VOICE_MESSAGE);
        function v(e, t) {
            let n = (0, c.Lt)(e.originalItem.flags ?? 0, es.sbO.IS_SPOILER) || (0, rG.BV)(l);
            return (0, aZ.iW)(e.originalItem, t, n);
        }
        let C = p.map((t) => {
            let n = (0, l8.aG)(t),
                i = {
                    message: e,
                    item: (0, cH.rC)(t, o),
                    autoPlayGif: r,
                    canRemoveItem: a && (p.length > 1 || "" !== e.content),
                    onRemoveItem: this.handleRemoveAttachment,
                    canEditItem: a,
                    onEditItem: this.handleEditAttachment,
                    getObscureReason: v,
                    onContextMenu:
                        null != d
                            ? (e) => {
                                  (e.stopPropagation(), e.preventDefault(), d(e, n));
                              }
                            : void 0,
                    renderAudioComponent: E ? cL.SX : cL.Nj,
                    renderImageComponent: cL.Cr,
                    renderVideoComponent: cL.I1,
                    renderPlaintextFilePreview: cL.R6,
                    renderGenericFileComponent: cL.UB,
                    onPlay: function (n, i, s) {
                        eH.default.track(es.HAw.MEDIA_ATTACHMENT_PLAYBACK_STARTED, {
                            guild_id: l.guild_id,
                            channel_id: l.id,
                            channel_type: l.type,
                            type: t.content_type,
                            flags: t.flags,
                            size: t.size,
                            attachment_id: t.id,
                            message_id: e.id,
                            duration: s,
                        });
                    },
                    gifFavoriteButton: c2(n),
                    allowFullScreen: this.props.allowFullScreen ?? !this.props.disableComponentInteractivity,
                },
                s = (0, az.E)({ proxyURL: t.proxy_url, url: t.url });
            return (
                (i.onOpenInMediaViewer = I[s]),
                s in A && ((i.onClick = A[s]), (i.handlePreloadImage = f[s]), (i.onSeekRequest = x[s])),
                i
            );
        });
        return (0, s.jsx)(cB.A, { items: C });
    }
    renderEmbed = (e, t, n, i) => {
        let {
                gifAutoPlay: l,
                inlineEmbedMedia: r,
                canSuppressEmbeds: a,
                hasSpoilerEmbeds: o,
                enabledContentHarmTypeFlags: d,
                shouldAgeVerify: c,
            } = this.props,
            u = (0, aZ.sC)(e, i, o, d);
        if (e.type === es.Auw.GIFT) return null;
        let m = cQ.includes(e.type) ? e.url : (e.image?.url ?? e.video?.url);
        return (0, s.jsx)(
            c3,
            {
                url: m,
                image: e.image,
                video: e.video,
                thumbnail: e.thumbnail,
                providerName: e.provider?.name,
                children: (0, s.jsx)(tc.Ay, {
                    embed: e,
                    obscureReason: u ?? void 0,
                    autoPlayGif: l,
                    hideMedia: !r,
                    allowFullScreen: this.props.allowFullScreen ?? !this.props.disableComponentInteractivity,
                    onSuppressEmbed: a ? this.handleEmbedSuppressed : void 0,
                    onMediaContextMenu:
                        null != this.props.onMediaItemContextMenu ? this.handleEmbedMediaContextMenu : void 0,
                    renderTitle: this.renderEmbedTitle,
                    renderDescription: this.renderEmbedDescription,
                    message: i,
                    embedIndex: t,
                    shouldAgeVerify: c ?? !1,
                    ...n,
                }),
            },
            e.id,
        );
    };
    handleEmbedMediaContextMenu = (e) => {
        (e.stopPropagation(), e.preventDefault(), this.props.onMediaItemContextMenu?.(e));
    };
    renderEmbedTitle = (e, t) =>
        e.type !== es.Auw.RICH
            ? t
            : (null != e.url && "" !== e.url ? l9.A.parseEmbedTitleWithoutLinks : l9.A.parseEmbedTitle)(t, !0, {
                  channelId: this.props.channel.id,
              });
    renderEmbedDescription = (e, t, n) =>
        e.type === es.Auw.RICH
            ? l9.A.parseRichEmbedText(t, !0, {
                  channelId: this.props.channel.id,
                  allowLinks: !0,
                  allowEmojiLinks: !0,
                  allowList: this.props.showListsAndHeaders,
                  allowHeading: !n && this.props.showListsAndHeaders,
                  previewLinkTarget: this.props.showMaskedLinks,
              })
            : t;
    handleEmbedSuppressed = (e) => {
        let { channel: t, message: n } = this.props;
        e.shiftKey ? A.A.suppressEmbeds(t.id, n.id) : this.setState({ showSuppressModal: !0 });
    };
    handleRemoveAttachment = (e) => {
        let t = e.originalItem;
        this.setState({ showRemoveAttachmentModal: !0, attachmentToDelete: t });
    };
    handleEditAttachment = (e) => {
        let t = e.originalItem;
        (0, h.mM)(async () => {
            let { ModifyMosaicAttachmentModal: i } = await Promise.all([n.e(547827), n.e(570698)]).then(
                n.bind(n, 427281),
            );
            return (n) =>
                (0, s.jsx)(i, {
                    ...n,
                    item: e,
                    onSubmit: (e) => {
                        let { description: n, spoiler: i } = e,
                            { channel: l, message: s } = this.props,
                            r = s.attachments.map((e) => ({ id: e.id })),
                            a = r.find((e) => e.id === t.id);
                        null != a &&
                            ((a.description = n), (a.is_spoiler = i), A.A.patchMessageAttachments(l.id, s.id, r));
                    },
                });
        });
    };
    renderEmbeds(e) {
        let { renderEmbeds: t, hasBailedAst: n } = this.props;
        return 0 === e.embeds.length || !t || n
            ? null
            : e.embeds.map((t, n) => {
                  let i;
                  if (
                      cX.zx.has(t.type) ||
                      (0, aK.p6)(t) ||
                      ((0, c.Lt)(t.flags ?? 0, es.iSj.IS_CONTENT_INVENTORY_ENTRY) &&
                          !(
                              0 ===
                                  (i = (e.components ?? []).filter((e) => e.type === l3.I5.CONTENT_INVENTORY_ENTRY))
                                      .length ||
                              i.some((e) => {
                                  let { contentInventoryEntry: t } = e;
                                  return !l5.has(t.content_type);
                              })
                          )) ||
                      (0, aK.V)(t) ||
                      (0, aK.G8)(t) ||
                      (0, aK.Xk)(t) ||
                      (function (e) {
                          let { type: t, url: n } = e;
                          if (t === es.Auw.RICH || null == n) return !1;
                          try {
                              return null != (0, nD.tY)(new URL(n));
                          } catch {
                              return !1;
                          }
                      })(t) ||
                      (0, aK.nL)(t)
                  )
                      return null;
                  if (t.type === es.Auw.COMPONENTS && null != t.components && t.components.length > 0) {
                      var l = this;
                      let {
                              gifAutoPlay: n,
                              enabledContentHarmTypeFlags: i,
                              shouldHideMediaOptions: r,
                              onMediaItemContextMenu: a,
                              canSuppressEmbeds: o,
                              hasSpoilerEmbeds: d,
                          } = this.props,
                          c = (0, aZ.sC)(t, e, d, i),
                          u = function () {
                              let d = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                              return (0, s.jsx)(
                                  ot,
                                  {
                                      components: t.components ?? [],
                                      message: e,
                                      gifAutoPlay: n,
                                      getGifFavButton: c2,
                                      getOnMediaItemContextMenu:
                                          null == a
                                              ? void 0
                                              : (e) => (t) => {
                                                    (t.stopPropagation(), t.preventDefault(), a?.(t, e));
                                                },
                                      shouldHideMediaOptions: r,
                                      enabledContentHarmTypeFlags: i,
                                      onSuppressEmbed: o ? l.handleEmbedSuppressed : void 0,
                                      hiddenSpoiler: d,
                                  },
                                  t.id,
                              );
                          };
                      return null != c
                          ? (0, s.jsx)(
                                sX.Ay,
                                {
                                    type: sX.Ay.Types.EMBED,
                                    reason: c,
                                    isSingleMosaicItem: !0,
                                    containerStyles: { width: "fit-content" },
                                    children: (e) => u(e),
                                },
                                t.id,
                            )
                          : u();
                  }
                  let r = { renderImageComponent: rH.LL, renderVideoComponent: c$, renderLinkComponent: rH.bU };
                  if (
                      t.type === es.Auw.ARTICLE &&
                      null != t.url &&
                      /^https?:\/\/(?:canary|ptb|www)?\.discord(?:app)?\.com\/store\/skus\/(?:[0-9]+)/.test(t.url) &&
                      null != t.provider &&
                      "Discord" === t.provider.name
                  ) {
                      let i = aW.A.safeParseWithQuery(t.url);
                      if (null != i && null != i.pathname) {
                          let l = i.pathname.split("/")[3];
                          if (null != l)
                              return (0, s.jsx)(
                                  dI,
                                  { skuId: l, renderFallback: () => this.renderEmbed(t, n, r, e) },
                                  t.id,
                              );
                      }
                  }
                  return this.renderEmbed(t, n, r, e);
              });
    }
    renderComponentAccessories(e) {
        if (0 === e.components.length) return null;
        let {
            gifAutoPlay: t,
            enabledContentHarmTypeFlags: n,
            shouldHideMediaOptions: i,
            disableComponentInteractivity: l,
            onMediaItemContextMenu: r,
        } = this.props;
        return (0, s.jsx)(a8.N, {
            gifAutoPlay: t,
            getGifFavButton: c2,
            getOnMediaItemContextMenu:
                null == r
                    ? void 0
                    : (e) => (t) => {
                          (t.stopPropagation(), t.preventDefault(), r?.(t, e));
                      },
            shouldHideMediaOptions: i,
            enabledContentHarmTypeFlags: n,
            children: (0, s.jsx)(l6.Ay, { message: e, shouldDisableInteractiveComponents: l }),
        });
    }
    renderActivityInvite(e) {
        if (null == e.activity) return null;
        let { channel: t, hideInviteEmbedBanner: n, hideActivityInvite: i } = this.props;
        return i ? null : (0, s.jsx)(cP.A, { channel: t, message: e, hideParty: !1, hideInviteEmbedBanner: n });
    }
    renderPublishBump(e) {
        return this.props.channel.type !== es.rbe.GUILD_ANNOUNCEMENT || this.props.isMessageSnapshot
            ? null
            : (0, s.jsx)(td, { channelId: e.channel_id, messageId: e.id });
    }
    renderEphemeralAccessories(e) {
        return (0, aX.ec)(e)
            ? (0, s.jsx)(oA.A, {
                  message: e,
                  onDeleteMessage: () => {
                      A.A.dismissAutomatedMessage(e);
                  },
              })
            : null;
    }
    renderStickersAccessories(e) {
        let t = (0, s_.o6)(e),
            { channel: n, isInteracting: i } = this.props;
        return 0 === t.length
            ? null
            : t.map((e) => (0, s.jsx)(ar, { channel: n, isInteracting: i, renderableSticker: e }, e.id));
    }
    renderThreadAccessories(e) {
        if (e.hasFlag(es.pr7.HAS_THREAD) && !1 !== this.props.renderThreadAccessory)
            return (0, s.jsx)(a_, { message: e, compact: this.props.compact });
    }
    renderThreadRoleMentionWarning(e) {
        if (
            e.hasFlag(es.pr7.FAILED_TO_MENTION_SOME_ROLES_IN_THREAD) &&
            this.props.isCurrentUser &&
            !(Date.now() - ik.default.extractTimestamp(e.id) >= c0)
        )
            return (0, s.jsx)("div", { className: cq.xM, children: z.intl.string(z.t.ma8Rs0) });
    }
    renderSuppressConfirmModal() {
        let { channel: e, message: t } = this.props;
        return (0, s.jsxs)(g.M, {
            dismissable: !0,
            header: z.intl.string(z.t.VL1KOk),
            confirmText: z.intl.string(z.t.YEHppG),
            cancelText: z.intl.string(z.t["ETE/oC"]),
            onCancel: () => this.setState({ showSuppressModal: !1 }),
            onConfirm: () => {
                (A.A.suppressEmbeds(e.id, t.id), this.setState({ showSuppressModal: !1 }));
            },
            children: [
                (0, s.jsx)(p.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    className: cq.IX,
                    children: z.intl.string(z.t["vXZ+Fo"]),
                }),
                (0, s.jsx)(p.E, {
                    variant: "body-md/normal",
                    color: "text-muted",
                    children: z.intl.string(z.t["5j2by3"]),
                }),
            ],
        });
    }
    renderRemoveAttachmentConfirmModal() {
        let { channel: e, message: t } = this.props,
            { attachmentToDelete: n } = this.state;
        return null == n
            ? void this.setState({ showRemoveAttachmentModal: !1 })
            : (0, s.jsx)(g.M, {
                  dismissable: !0,
                  header: z.intl.string(z.t.CbTIEo),
                  confirmText: z.intl.string(z.t.kFwAsa),
                  cancelText: z.intl.string(z.t["ETE/oC"]),
                  onCancel: () => this.setState({ showRemoveAttachmentModal: !1, attachmentToDelete: null }),
                  onConfirm: () => {
                      let i = t.attachments.filter((e) => e.id !== n.id);
                      (A.A.patchMessageAttachments(e.id, t.id, i),
                          this.setState({ showRemoveAttachmentModal: !1, attachmentToDelete: null }));
                  },
                  children: (0, s.jsx)(p.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      className: cq.IX,
                      children: z.intl.string(z.t.faHmO3),
                  }),
              });
    }
    renderInteractionPremiumUpsell(e) {
        let t = e.applicationId;
        return e.type !== d.l.INTERACTION_PREMIUM_UPSELL || null == t
            ? null
            : (0, s.jsx)(cU, { applicationId: t, guildId: this.props.channel.guild_id });
    }
    renderEmbeddedApplicationInstanceEmbed(e) {
        let { application: t, activityInstance: n } = e;
        return null == t || null == n
            ? null
            : (0, s.jsx)(e0.c, {
                  contentClassification: t.content_classification,
                  channel: this.props.channel,
                  variant: "app_embed",
                  children: (0, s.jsx)(op, {
                      application: t,
                      channelId: this.props.channel.id,
                      guildId: this.props.channel.guild_id,
                      message: e,
                  }),
              });
    }
    renderMediaPostEmbeds(e) {
        return e.embeds.flatMap((t) =>
            t.type !== es.Auw.POST_PREVIEW || null == t.url
                ? []
                : (0, s.jsx)(sC, { embedUrl: t.url, message: e, channel: this.props.channel }, t.id),
        );
    }
    renderSafetyPolicyNotice(e) {
        return 1 === e.embeds.length && e.embeds[0].type === es.Auw.SAFETY_POLICY_NOTICE
            ? (0, s.jsx)(s4, { message: e })
            : null;
    }
    renderSafetySystemNotification(e) {
        return 1 === e.embeds.length && e.embeds[0].type === es.Auw.SAFETY_SYSTEM_NOTIFICATION
            ? (0, s.jsx)(rs, { embed: e.embeds[0] })
            : null;
    }
    renderMediaObscureNotice(e) {
        return (0 !== e.attachments.length || 0 !== e.embeds.length) && (0, im.KM)(e)
            ? (0, s.jsx)(iA, { message: e })
            : null;
    }
    renderPoll(e, t) {
        if (null != t) return (0, s.jsx)(sN.A, { message: e, poll: t, className: cq.PM });
    }
    renderShareClientTheme(e) {
        return null != e.sharedClientTheme ? (0, s.jsx)(tb, { message: e }) : null;
    }
    renderReportedMessage(e) {
        if (e.messageSnapshots.length > 0 && (0, sb.Mn)(e, this.props.channel))
            return (0, s.jsx)(sZ, { message: e, renderAccessories: this.props.renderAccessories });
    }
    renderForwardedMessage(e) {
        if (e.messageSnapshots.length > 0 && !(0, sb.Mn)(e, this.props.channel))
            return (0, s.jsx)(iV, {
                message: e,
                renderAccessories: this.props.renderAccessories,
                disableComponentInteractivity: this.props.disableComponentInteractivity,
                allowFullScreen: this.props.allowFullScreen,
                onMediaItemContextMenu: this.props.onMediaItemContextMenu,
            });
    }
    renderEditedTag(e, t) {
        return (0, s.jsx)(cF.A, { message: e, compact: t, location: cF.O.AFTER_ACCESSORIES });
    }
    renderRestrictedHiddenMedia(e) {
        let t,
            n,
            i =
                (n =
                    null !=
                    (t = (function (e) {
                        if (!(0, iR.A)(e)) return;
                        let t = e.messageSnapshots[0];
                        if (null != t) return new iM(e, t, 0);
                    })(e))
                        ? t.messageSnapshot.message
                        : e).attachments.length +
                n.embeds.length +
                (0, s_.o6)(n).length;
        return 0 === i
            ? null
            : (0, s.jsx)("div", {
                  id: (0, cM.XL)(e),
                  className: o()(this.props.className, cq.kL),
                  children: (0, s.jsx)(cK, { count: i }),
              });
    }
    render() {
        let { className: e, message: t, poll: n, compact: i } = this.props,
            { showSuppressModal: l, showRemoveAttachmentModal: r } = this.state;
        if (!0 === this.props.restrictedPreview) {
            let n = this.renderForwardedMessage(t);
            return null != n
                ? (0, s.jsx)("div", { id: (0, cM.XL)(t), className: o()(e, cq.kL), children: n })
                : this.renderRestrictedHiddenMedia(t);
        }
        let a = this.renderEditedTag(t, i),
            d = this.renderCodedLinks(t),
            c = this.renderGiftCodes(t),
            u = this.renderAttachments(t),
            m = this.renderCtaButtons(),
            h = this.renderEmbeds(t),
            g = this.renderActivityInvite(t),
            p = this.renderReactions(t),
            A = this.renderPublishBump(t),
            f = this.renderEphemeralAccessories(t),
            x = this.renderStickersAccessories(t),
            I = this.renderThreadAccessories(t),
            E = this.renderComponentAccessories(t),
            v = this.renderThreadRoleMentionWarning(t),
            C = this.renderEmbeddedApplicationInstanceEmbed(t),
            _ = this.renderInteractionPremiumUpsell(t),
            j = this.renderMediaPostEmbeds(t),
            N = this.renderSafetyPolicyNotice(t),
            y = this.renderSafetySystemNotification(t),
            b = this.renderMediaObscureNotice(t),
            T = this.renderPoll(t, n),
            S = this.renderForwardedMessage(t),
            k = this.renderReportedMessage(t),
            R = this.renderShareClientTheme(t);
        return null == d &&
            null == u &&
            null == h &&
            null == g &&
            null == p &&
            null == c &&
            null == A &&
            null == f &&
            null == x &&
            null == I &&
            null == E &&
            null == C &&
            null == v &&
            null == j &&
            null == N &&
            null != _ &&
            null == T &&
            null == S &&
            null == k &&
            null == R
            ? null
            : (0, s.jsxs)("div", {
                  id: (0, cM.XL)(t),
                  className: o()(e, cq.kL),
                  children: [
                      k,
                      S,
                      v,
                      T,
                      R,
                      d,
                      c,
                      j,
                      u,
                      m,
                      h,
                      b,
                      g,
                      x,
                      E,
                      C,
                      _,
                      a,
                      p,
                      A,
                      f,
                      l && this.renderSuppressConfirmModal(),
                      r && this.renderRemoveAttachmentConfirmModal(),
                      I,
                      N,
                      y,
                  ],
              });
    }
}
function c6(e) {
    let t,
        {
            channel: n,
            message: i,
            renderSuppressEmbeds: l,
            isMessageSnapshot: r,
            hideInviteEmbedBanner: a,
            hideActivityInvite: o,
        } = e,
        d = (0, u.bG)([R.default], () => R.default.getId()),
        m = ib.X6.useSetting(),
        h = ib.hD.useSetting(),
        g = ib.rs.useSetting() && !(0, au.A)(e.message),
        p = ib.jW.useSetting() && !1 !== e.renderReactions,
        A = ib.kt.useSetting(),
        f = (0, u.bG)([aY.A], () => null == n.guild_id || aY.A.canChatInGuild(n.guild_id), [n]),
        x = (0, u.bG)([l4.A], () => null != n.guild_id && l4.A.isLurking(n.guild_id), [n]),
        I = (0, u.bG)([sm.Ay, O.default], () => {
            let e = O.default.getCurrentUser();
            return (null != n.guild_id && null != e ? sm.Ay.getMember(n.guild_id, e.id)?.isPending : null) ?? !1;
        }),
        { canAddNewReactions: E, canManageMessages: v } = (0, u.cf)(
            [te.A],
            () => ({
                canAddNewReactions: f && te.A.can(es.xBc.ADD_REACTIONS, n),
                canManageMessages: te.A.can(es.xBc.MANAGE_MESSAGES, n),
            }),
            [f, n],
        ),
        C = (0, lV.ix)(n.guild_id),
        [, _] = (0, lF.c)(n.guild_id),
        j = (0, aa.Id)(n),
        N =
            (d === i.author.id || v) &&
            "1" !== i.author.id &&
            !1 !== l &&
            !(0, c.Lt)(i.flags, es.pr7.EPHEMERAL) &&
            j &&
            ((t = 0),
            "" !== i.content && t++,
            null != i.activity && t++,
            (i.stickers.length > 0 || i.stickerItems.length > 0) && t++,
            i.components.length > 0 && t++,
            i.messageSnapshots.length > 0 && t++,
            null != i.poll && t++,
            t >= 1),
        y = d === i.author.id && j && !r && !(0, aq.x)(i),
        b = i.author.id === d,
        T = i.isFirstMessageInForumPost(n),
        S = (0, aQ.A)({
            channel: n,
            canChat: f,
            renderReactions: p,
            canAddNewReactions: E,
            isLurking: x,
            communicationDisabled: _,
            isActiveChannelOrUnarchivableThread: j,
            isAutomodQuarantined: C,
        }),
        k = (0, i_.S)((i.editedTimestamp ?? i.timestamp).valueOf()),
        L = (0, l7.A)(n?.id),
        M = (0, sj.A)(i),
        P = (0, ih.P)(i),
        D = (0, a$.z)(n),
        G = (0, aJ._f)(i.id, i.channel_id),
        U = (0, iu._R)(),
        w = (0, ij.U)();
    return (0, s.jsx)(c5, {
        canSuppressEmbeds: N,
        canDeleteAttachments: y,
        ...S,
        disableReactionReads: !!T || S.disableReactionReads,
        ...e,
        hasSpoilerEmbeds: e.hasSpoilerEmbeds && D,
        hasBailedAst: e.hasBailedAst,
        isLurking: x && f,
        isPendingMember: I && f,
        isCurrentUser: b,
        inlineAttachmentMedia: m,
        inlineEmbedMedia: h,
        renderEmbeds: g,
        gifAutoPlay: A,
        canRenderReferralEmbed: n.isDM(),
        poll: M,
        showListsAndHeaders: k,
        showMaskedLinks: k,
        shouldHideMediaOptions: L,
        enabledContentHarmTypeFlags: P,
        ctaButtonType: G,
        shouldAgeVerify: U,
        hideInviteEmbedBanner: a,
        hideActivityInvite: o,
        restrictedPreview: w,
    });
}
function c4(e) {
    let {
            message: t,
            channel: n,
            disableReactionReads: i = !1,
            renderThreadAccessory: l = !1,
            disableReactionCreates: r = !0,
            disableReactionUpdates: a = !0,
            disableComponentInteractivity: o = !0,
            ...d
        } = e,
        c = ib.X6.useSetting(),
        u = ib.hD.useSetting(),
        m = ib.rs.useSetting(),
        h = ib.kt.useSetting(),
        g = (0, ij.U)(),
        p = (0, i_.S)((t.editedTimestamp ?? t.timestamp).valueOf()),
        A = (0, l7.A)(n?.id),
        f = (0, ih.P)(t),
        x = (0, aJ._f)(t.id, t.channel_id),
        I = (0, sj.A)(t);
    return (0, s.jsx)(c5, {
        ...d,
        message: t,
        channel: n,
        disableReactionReads: i,
        disableReactionCreates: r,
        disableReactionUpdates: a,
        disableComponentInteractivity: o,
        canSuppressEmbeds: !1,
        canDeleteAttachments: !1,
        renderThreadAccessory: l,
        inlineAttachmentMedia: c,
        inlineEmbedMedia: u,
        renderEmbeds: m,
        gifAutoPlay: h,
        poll: I,
        showListsAndHeaders: p,
        showMaskedLinks: p,
        shouldHideMediaOptions: A,
        enabledContentHarmTypeFlags: f,
        ctaButtonType: x,
        restrictedPreview: g,
    });
}
