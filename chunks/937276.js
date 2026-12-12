(n.d(t, { iV: () => c$, OC: () => c0, Ay: () => cQ }), n(938796));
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
    z = n(104171),
    Y = n(146587),
    K = n(852575);
function W(e) {
    let { activityUsers: t, guildId: n, activityText: i } = e;
    return (0, s.jsxs)("div", {
        className: K.i,
        children: [
            (0, s.jsx)(z.Ay, { guildId: n, users: t, max: 6, size: z.DN.SIZE_16 }),
            (0, s.jsx)(p.E, { variant: "body-xs/normal", color: "none", children: i }),
        ],
    });
}
var Z = n(354287),
    J = n(138175),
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
        { name: c, bot: m } = (t = (0, J.b)(t)),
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
                              label: Y.intl.string(Y.t.RscU7I),
                              trackingArea: Z.kY.PLAY,
                              onClick() {
                                  n(null);
                              },
                          })
                        : (O &&
                              e.push({
                                  label:
                                      null == b
                                          ? Y.intl.string(Y.t.RscU7I)
                                          : S
                                            ? Y.intl.string(Y.t.DPfdsq)
                                            : Y.intl.string(Y.t.sqe0hj),
                                  trackingArea: Z.kY.PLAY,
                                  onClick() {
                                      n(j);
                                  },
                                  disabled: S,
                              }),
                          !O &&
                              P &&
                              e.push({
                                  label: Y.intl.string(Y.t.JeK1Wg),
                                  trackingArea: Z.kY.PLAY,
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
            return 0 === l ? null : Y.intl.format(Y.t["6IW6Wi"], { guildCount: e.format(l) });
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
                    activityText: Y.intl.formatToPlainString(Y.t["IJa+46"], { count: o.length }),
                });
            if (a.some((e) => (0, b.CZ)(e) === v.m.GLOBAL))
                return (0, s.jsxs)(s.Fragment, {
                    children: [
                        (0, s.jsx)(_.FireIcon, { size: "xxs", color: "currentColor" }),
                        Y.intl.string(Y.t.TsWCdW),
                    ],
                });
            let e = i > 0 ? Y.intl.format(Y.t.z8EAJW, { count: i }) : Y.intl.string(Y.t.RjceQU);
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
              label: Y.intl.string(Y.t.RscU7I),
              trackingArea: Z.kY.PLAY,
              onClick() {
                  _(h);
              },
          })
        : (E &&
              j.push({
                  label:
                      null == p ? Y.intl.string(Y.t.RscU7I) : v ? Y.intl.string(Y.t.DPfdsq) : Y.intl.string(Y.t.sqe0hj),
                  trackingArea: Z.kY.PLAY,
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
                  label: Y.intl.string(Y.t.JeK1Wg),
                  trackingArea: Z.kY.PLAY,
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
        text: Y.intl.string((0, em.FQ)(t, n) ? Y.t.DVywUB : Y.t["/nicWo"]),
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
    return (0, s.jsx)(eh.$, { variant: "primary", text: Y.intl.string(Y.t.n8a49k), onClick: n });
}
var eC = n(277861),
    e_ = n(508420);
function ej(e) {
    let { channelId: t } = e,
        n = (0, eA.n2)(),
        i = r.useCallback(() => {
            ((0, eC.Vq)(), (0, ep.UT)(ep.Im.MANUAL_REVIEW, t));
        }, [t]);
    return (0, s.jsx)(eh.$, { variant: "secondary", text: Y.intl.string(e_.default.Z61nkt), onClick: i, disabled: !n });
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
    ez = n(997997),
    eY = n(658575),
    eK = n(376374),
    eW = n(435220),
    eZ = n(140046);
let eJ = (0, u.UT)([ew.A, eB.A, eG.A], {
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
        a = (0, eY.G)(l),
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
                    ? Y.intl.formatToPlainString(Y.t["jA648+"], { subCount: g, itemCount: p })
                    : g > 0
                      ? Y.intl.formatToPlainString(Y.t.GSfibA, { count: g })
                      : p > 0
                        ? Y.intl.formatToPlainString(Y.t.j7Go5A, { count: p })
                        : Y.intl.string(Y.t.rMA98g),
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
        title: Y.intl.formatToPlainString(Y.t.XDRjs5, { appName: t.name }),
        description: A,
        link: `${location.protocol}//${location.host}${es.BVt.GLOBAL_DISCOVERY_APPS_PROFILE_SECTION(t.id, eW.GlobalDiscoveryAppsSections.STORE)}`,
        onLinkCopy: function () {
            (0, ez.K)(l, ez.C.STORE_EMBED);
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
            className: eZ.mZ,
            children: (0, s.jsx)(eh.$, {
                onClick: function () {
                    (f(),
                        eH.default.track(es.HAw.STOREFRONT_STORE_MESSAGE_EMBED_CLICKED, {
                            application_id: l,
                            area: "open_store_button",
                        }));
                },
                text: Y.intl.string(Y.t.kRvlKJ),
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
            let { data: n } = eJ(e),
                i = n?.sku,
                l = n?.subscriptionPlan,
                s = n?.storeListing,
                { data: r } = eX(e, i?.application?.id ?? i?.applicationId);
            return { parentSku: r, sku: i?.applicationId === t ? i : null, storeListing: s, subscriptionPlan: l };
        })(i, t.id),
        m = (0, u.bG)([L.A], () => L.A.getBasicChannel(l.channel_id)?.guild_id, [l]),
        g = r.useMemo(() => (0, eF.A)(t, 45), [t]),
        p = (0, eY.G)(t.id),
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
                          Y.intl.string(Y.t.wnifjC),
                      ],
                  })
                : (0, s.jsxs)(s.Fragment, {
                      children: [
                          (0, s.jsx)(eb.ServerIcon, { size: "custom", width: 12, height: 12 }),
                          " ",
                          Y.intl.string(Y.t.NRC3ar),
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
                (0, ez.K)(t.id, ez.C.SKU_EMBED, i);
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
                className: eZ.w,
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
                        text: Y.intl.string(Y.t.DXYfjO),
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
                            : (0, s.jsx)(eh.$, { variant: "primary", text: Y.intl.string(Y.t.uuzaAK), onClick: v })
                        : (0, s.jsx)(eK.$P, { appId: t.id, sku: o, icon: eT.ShopIcon, onHasClicked: _ }),
                ],
            }),
        })
    );
}
function eQ(e) {
    let { appName: t, title: n, description: i, link: l, iconSrc: r, onIconClick: a, onLinkCopy: o, children: d } = e;
    return (0, s.jsxs)("div", {
        className: eZ.iE,
        children: [
            (0, s.jsxs)("div", {
                className: eZ.wx,
                children: [
                    (0, s.jsxs)("div", {
                        className: eZ.qd,
                        children: [
                            (0, s.jsx)(eT.ShopIcon, { size: "xxs" }),
                            (0, s.jsx)(p.E, { variant: "body-sm/medium", color: "text-muted", children: t }),
                        ],
                    }),
                    eV.p5 &&
                        (0, s.jsx)(eS.K, {
                            "aria-label": Y.intl.string(Y.t.WqhZss),
                            icon: () => (0, s.jsx)(ek.LinkIcon, { size: "xs" }),
                            size: "sm",
                            onClick: () => {
                                (0, eV.C)(l, () => {
                                    ((0, eR.P0)({ text: Y.intl.string(Y.t["L/PwZf"]), variant: "success" }), o());
                                });
                            },
                            variant: "icon-only",
                        }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: eZ.Qs,
                children: [
                    (0, s.jsxs)("div", {
                        className: eZ.oB,
                        children: [
                            null != r &&
                                (0, s.jsx)(eL.D, {
                                    onClick: a,
                                    children: (0, s.jsx)("img", { src: r.href, alt: "", className: eZ.Z2 }),
                                }),
                            (0, s.jsxs)("div", {
                                className: eZ.Tf,
                                style: null == i ? { justifyContent: "space-evenly" } : void 0,
                                children: [
                                    (0, s.jsx)(p.E, { variant: "heading-sm/semibold", tag: "div", children: n }),
                                    null != i &&
                                        (0, s.jsx)(p.E, {
                                            variant: "heading-sm/medium",
                                            color: "text-muted",
                                            tag: "div",
                                            className: eZ.h_,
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
                              children: Y.intl.string(Y.t.hasZoU),
                          }),
                          (0, s.jsx)(p.E, {
                              color: "text-brand",
                              className: to.mk,
                              variant: "body-sm/normal",
                              children: (0, s.jsx)(eL.D, { onClick: l, children: Y.intl.string(Y.t.MFGE51) }),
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
                      children: (0, s.jsx)(eL.D, { onClick: o, children: Y.intl.string(Y.t.efSkDm) }),
                  }),
              ],
          })
        : null;
};
var tc = n(188040),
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
                      text: Y.intl.string(Y.t.SKNnqq),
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
                              children: [Y.intl.string(tj.default.KSBBpC), " ", (0, s.jsx)(tg.NitroWheelIcon, {})],
                          }),
                          (0, s.jsx)(p.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              className: tN.Tb,
                              children:
                                  ((t = `${Y.intl.format(tj.default.fQPSEf, { username: "__USERNAME__" })}`),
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
    tz = n(427209),
    tY = n(44120),
    tK = n(821925),
    tW = n(744082),
    tZ = n(309954),
    tJ = n(652165),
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
var ns = n(878112),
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
    return ((0, tZ.W)({ disableFetch: t }), null);
}
function nR(e) {
    let { product: t, hasShopDiscount: n, analyticsLocations: i } = e,
        { shouldCheckoutWithOrbs: l, checkoutEligiblePrices: a } = (0, nj.F)({ product: t, hasShopDiscount: n }),
        o = a[0],
        d = t.skuId,
        c = r.useCallback(() => {
            l
                ? (0, tJ.B4)({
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
                : (0, tY.A)({
                      skuId: d,
                      analyticsLocations: i,
                      onClose: (e) => {
                          e && (0, t$.gB)();
                      },
                  });
        }, [t, d, l, i]);
    if (null == o) return null;
    let u = l
        ? Y.intl.format(Y.t.JC15qj, {
              orbPrice: o.amount,
              orbIconHook: () => (0, s.jsx)(tG.OrbsIcon, { className: nT.fN, size: "sm", color: "currentColor" }),
          })
        : Y.intl.formatToPlainString(Y.t["cNSL/j"], { price: (0, tq.$g)(o.amount, o.currency) });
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
        w = (0, s.jsx)(eh.$, { variant: "secondary", onClick: M, text: Y.intl.string(Y.t.KLBTgF), fullWidth: !0 }),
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
                                                    text: Y.intl.string(Y.t.RDE0Sc),
                                                    ariaHidden: !0,
                                                    children: (0, s.jsx)(eL.D, {
                                                        "aria-label": Y.intl.string(Y.t.Ej3B3Y),
                                                        onClick: L,
                                                        className: o()(nT.VD, { [nT.Hk]: !h }),
                                                        children: (0, s.jsx)(tz.A, {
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
    nw = n(459931),
    nB = n(499466),
    nH = n(95264),
    nV = n(18112),
    nF = n(746569),
    nz = n(463930),
    nY = n(967144),
    nK = n(342296),
    nW = n(696451),
    nZ = n(427262),
    nJ = n(611555),
    nX = n(104299),
    nq = n(258576),
    n$ = n(83246);
function nQ(e) {
    return e.getCoverImageURL(640) ?? null;
}
function n0(e) {
    let { application: t, className: n } = e,
        i = nQ(t);
    return null == i ? null : (0, s.jsx)("img", { alt: "", src: i, className: o()(n$.Iv, n) });
}
function n1(e) {
    let { application: t, children: n } = e,
        i = t.getIconURL(80),
        l = t.description?.trim() ?? "";
    return (0, s.jsxs)("div", {
        className: n$.D_,
        children: [
            null != i
                ? (0, s.jsx)("img", { alt: "", src: i, className: o()(n$.Kk, n$.Dp) })
                : (0, s.jsx)("div", {
                      className: o()(n$.Kk, n$.dO),
                      children: (0, s.jsx)(nX.A, {
                          applicationId: t.id,
                          name: t.name,
                          glyphSize: 20,
                          className: n$.Kk,
                      }),
                  }),
            (0, s.jsxs)("div", {
                className: n$.Qq,
                children: [
                    (0, s.jsx)(p.E, {
                        variant: "body-md/medium",
                        color: "text-strong",
                        lineClamp: 1,
                        children: t.name,
                    }),
                    l.length > 0 ? (0, s.jsx)(n2, { description: l }) : null,
                ],
            }),
            n,
        ],
    });
}
function n2(e) {
    let { description: t } = e,
        n = r.useRef(null),
        [i, l] = r.useState(!1),
        [a, d] = r.useState(!1);
    r.useLayoutEffect(() => {
        let e = n.current;
        if (null == e || i) return;
        let t = () => {
            0 === e.getAnimations().length && d(e.scrollHeight - e.clientHeight > 1);
        };
        t();
        let l = new ResizeObserver(t);
        return (
            l.observe(e),
            e.addEventListener("transitionend", t),
            e.addEventListener("transitioncancel", t),
            () => {
                (l.disconnect(),
                    e.removeEventListener("transitionend", t),
                    e.removeEventListener("transitioncancel", t));
            }
        );
    }, [t, i, a]);
    let c = (0, s.jsx)(p.E, {
        ref: n,
        className: o()(n$.ij, { [n$.C4]: i }),
        variant: "body-sm/normal",
        color: "text-subtle",
        lineClamp: i ? void 0 : 2,
        children: t,
    });
    return a ? (0, s.jsx)(eL.D, { className: n$.h_, "aria-expanded": i, onClick: () => l((e) => !e), children: c }) : c;
}
function n3(e) {
    let { project: t, guildId: n } = e,
        i = r.useRef(null),
        { creator: l } = (0, nJ.y)(t),
        a = l?.id,
        o = (0, u.bG)([nW.Ay], () => (null != n && null != a ? nW.Ay.getMember(n, a) : null), [n, a]),
        d = (0, nY.gn)(n ?? void 0, a, o?.colorStrings ?? null);
    return null == l
        ? null
        : (0, s.jsxs)("div", {
              className: n$.xL,
              children: [
                  (0, s.jsx)(tp.eu, { src: l.getAvatarURL(n, 48), size: tA._3.SIZE_24, "aria-hidden": !0 }),
                  (0, s.jsx)(p.E, {
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      lineClamp: 1,
                      children: Y.intl.format(nq.default.ThorDA, {
                          name: (0, s.jsx)(nK.A, {
                              targetElementRef: i,
                              user: l,
                              guildId: n ?? void 0,
                              roleId: o?.colorRoleId,
                              clickTrap: !0,
                              children: (e) =>
                                  (0, s.jsx)(eL.D, {
                                      ...e,
                                      innerRef: i,
                                      tag: "span",
                                      className: n$.Sq,
                                      children: (0, s.jsx)(p.E, {
                                          tag: "span",
                                          variant: "body-sm/normal",
                                          color: "text-strong",
                                          children: (0, s.jsx)(nz.g, {
                                              name: o?.nick ?? (0, nZ.mG)(l),
                                              colorString: o?.colorString ?? null,
                                              colorStrings: d,
                                              nameTextClassName: n$.ph,
                                              displayInline: !0,
                                          }),
                                      }),
                                  }),
                          }),
                      }),
                  }),
              ],
          });
}
var n5 = n(471066);
function n6(e) {
    return (0, nB.TW)("ConjureProjectLinkEmbed") ? (0, s.jsx)(n4, { ...e }) : null;
}
function n4(e) {
    let { applicationId: t, guildId: n, ticket: i = null } = e,
        l = (0, nV.A)(t, i);
    switch (l.type) {
        case "loading":
        case "unavailable":
            return null;
        case "no_access":
        case "expired":
            return (0, s.jsx)("div", {
                className: n5.Nr,
                children: (0, s.jsxs)("div", {
                    className: n5.lm,
                    children: [
                        (0, s.jsx)(nG.LockIcon, { size: "sm", color: "currentColor", "aria-hidden": !0 }),
                        (0, s.jsx)(p.E, {
                            variant: "body-sm/medium",
                            color: "text-muted",
                            children: Y.intl.string("expired" === l.type ? nq.default.wahvH2 : nq.default.mQma36),
                        }),
                    ],
                }),
            });
        case "info_only":
            return (0, s.jsx)(n9, {
                application: l.application,
                project: null,
                guildId: n,
                children: (0, s.jsx)(p.E, {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    children: Y.intl.string(nq.default["2DSRxV"]),
                }),
            });
        case "ready":
            return (0, s.jsx)(n9, {
                application: l.application,
                project: l.project,
                guildId: n,
                children: (0, s.jsxs)(tB.e, {
                    size: "sm",
                    fullWidth: !0,
                    children: [
                        l.canRemix
                            ? (0, s.jsx)(eh.$, {
                                  variant: "primary",
                                  text: Y.intl.string(nq.default.XWgAfc),
                                  onClick: () => (0, nH.A)(l.project, n, i ?? void 0),
                              })
                            : null,
                        (0, s.jsx)(eh.$, {
                            variant: "secondary",
                            text: Y.intl.string(nq.default.ORN9V2),
                            onClick: () => (0, nw.A)(n),
                        }),
                    ],
                }),
            });
    }
}
function n9(e) {
    let { application: t, project: n, guildId: i, children: l } = e,
        r = null != nQ(t),
        { owner: a, isSettled: d } = (0, nU.A)(n, !0);
    return (0, s.jsxs)("div", {
        className: o()(n5.Nr, { [n5.Oo]: r }),
        "data-conjure-project-id": t.conjureProjectId,
        children: [
            (0, s.jsx)(n0, { application: t, className: n5.Iv }),
            (0, s.jsx)(nF.A, { projectId: t.conjureProjectId, size: "sm", onCover: r, className: n5._A }),
            (0, s.jsx)("div", { className: n5.rf, children: (0, s.jsx)(n1, { application: t, children: l }) }),
            null == n || (d && null == a)
                ? null
                : (0, s.jsx)("div", { className: n5.qr, children: (0, s.jsx)(n3, { project: n, guildId: i }) }),
        ],
    });
}
var n8 = n(646514),
    n7 = n(696986),
    ie = n(149468),
    it = n(682163),
    ii = n(250627),
    il = n(871109),
    is = n(599941),
    ir = n(362280),
    ia = n(202501),
    io = n(71393),
    id = n(620632),
    ic = n(254160),
    iu = n(371794);
let im = new Map(),
    ih = new Set(),
    ig = 0,
    ip = 0,
    iA = new AbortController(),
    ix = new Set();
function iI() {
    return ip;
}
function iE(e) {
    return (
        ix.add(e),
        () => {
            ix.delete(e);
        }
    );
}
(e7.h.subscribe("LOGOUT", () => {
    (ig++, iA.abort(), (iA = new AbortController()), im.clear(), ih.clear());
}),
    e7.h.subscribe("CONNECTION_OPEN", () => {
        (ip++, ix.forEach((e) => e()));
    }));
var iv = n(43136),
    iC = n(575926),
    i_ = n(775429);
function ij(e) {
    let { guildId: t } = e,
        n = (0, u.bG)([io.A], () => io.A.getGuild(t)),
        i = null != n,
        l = (0, is.Tq)(t),
        a = r.useSyncExternalStore(iE, iI),
        d = (0, ii.fZ)(t, { publishedOnly: !0 }),
        c = (0, u.bG)(
            [il.A],
            () => (il.A.hasLoadedGuildProductsForGuild(t) ? il.A.getGuildProductsRevision(t) : null),
            [t],
        ),
        [m, h] = r.useState(null);
    r.useEffect(() => {
        if (!i) return;
        let e = !1;
        return (
            !(async function () {
                let n = await (function (e) {
                    let t = im.get(e);
                    if (null != t && ("loaded" !== t.status || t.connection === ip)) return t.promise;
                    if (!ih.has(e)) {
                        if (ih.size >= 50) return Promise.resolve(null);
                        ih.add(e);
                    }
                    let n = { promise: Promise.resolve(null), status: "pending", connection: ip };
                    return (
                        (n.promise = (async function (e, t) {
                            let n = ig,
                                { signal: i } = iA;
                            for (;;) {
                                let l = ip;
                                try {
                                    let s = await (0, ic.fZ)(
                                        () =>
                                            (async function (e, t) {
                                                let { body: n } = await id.Bo.get({
                                                    url: es.Rsh.GUILD_ROLE_SUBSCRIPTIONS_SETTINGS(e),
                                                    signal: t,
                                                    failImmediatelyWhenRateLimited: !0,
                                                    rejectWithError: !1,
                                                });
                                                return n;
                                            })(e, i),
                                        i,
                                    );
                                    if (n !== ig) return null;
                                    l === ip &&
                                        e7.h.dispatch({
                                            type: "GUILD_ROLE_SUBSCRIPTIONS_UPDATE_SUBSCRIPTIONS_SETTINGS",
                                            settings: s,
                                        });
                                    let r = null,
                                        a = 0;
                                    try {
                                        r = await (0, ic.fZ)(
                                            () => (
                                                (a = il.A.getGuildProductsRevision(e)),
                                                (async function (e, t) {
                                                    let { body: n } = await (0, iu.aP)(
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
                                    if (n !== ig) return null;
                                    if (l !== ip) continue;
                                    return (
                                        (t.connection = l),
                                        (t.status = null != r ? "loaded" : "failed"),
                                        { listings: r, storeRevision: a }
                                    );
                                } catch {
                                    if (n === ig && !i.aborted && l !== ip) continue;
                                    return ((t.status = "failed"), null);
                                }
                            }
                        })(e, n)),
                        im.set(e, n),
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
            (eH.default.track(es.HAw.GUILD_SHOP_EMBED_CLICKED, { ...(0, ie.H$)(t) }),
                await (0, ir.A)(es.BVt.SERVER_SHOP(t)));
        }, [t]);
    (0, e2.A)(
        { type: e1.ImpressionTypes.VIEW, name: e1.ImpressionNames.GUILD_SHOP_EMBED },
        { disableTrack: null == n },
    );
    let I = f.length > 0 ? new Date(Math.min(...f.map((e) => Date.parse(e.published_at)))) : void 0;
    return null == n
        ? null
        : g
          ? (0, s.jsx)("div", { className: o()(i_.lm, i_.dc), children: (0, s.jsx)(tH.y, {}) })
          : null == l
            ? null
            : (0, s.jsxs)("div", {
                  className: i_.lm,
                  children: [
                      (0, s.jsx)(iv.C, { coverImageAsset: l.cover_image_asset ?? null }),
                      (0, s.jsx)(n7.h, { size: 16 }),
                      (0, s.jsxs)("div", {
                          className: i_.qs,
                          children: [
                              (0, s.jsx)(iC.h, {
                                  height: "16px",
                                  width: "16px",
                                  color: n8.A.colors.INTERACTIVE_TEXT_DEFAULT.css,
                              }),
                              (0, s.jsx)(e6.D, {
                                  variant: "heading-xs/semibold",
                                  color: "interactive-text-default",
                                  className: i_.Nl,
                                  children: Y.intl.string(Y.t.al5EXL),
                              }),
                          ],
                      }),
                      (0, s.jsx)(n7.h, { size: 16 }),
                      (0, s.jsx)(e6.D, {
                          variant: "heading-sm/semibold",
                          color: "text-default",
                          children: Y.intl.format(Y.t.NZeik9, { guildName: n.name }),
                      }),
                      (0, s.jsx)(n7.h, { size: 4 }),
                      (0, s.jsx)(p.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          lineClamp: 2,
                          children: l.description,
                      }),
                      (0, s.jsx)(n7.h, { size: 16 }),
                      (0, s.jsx)(ia.A, {}),
                      (0, s.jsx)(n7.h, { size: 16 }),
                      (0, s.jsxs)("div", {
                          className: i_.kS,
                          children: [
                              (0, s.jsx)(it.Ay, { guild: n }),
                              (0, s.jsxs)("ul", {
                                  className: i_.q6,
                                  children: [
                                      (0, s.jsx)("li", {
                                          children: (0, s.jsx)(p.E, {
                                              variant: "body-sm/normal",
                                              color: "text-muted",
                                              children: Y.intl.format(Y.t.tKZNlb, { listingCount: f.length }),
                                          }),
                                      }),
                                      null != I &&
                                          (0, s.jsx)("li", {
                                              children: (0, s.jsx)(p.E, {
                                                  variant: "body-sm/normal",
                                                  color: "text-muted",
                                                  children: Y.intl.format(Y.t["kXr8+b"], {
                                                      createdYear: I.getFullYear(),
                                                  }),
                                              }),
                                          }),
                                  ],
                              }),
                              (0, s.jsx)("div", {
                                  className: i_.$h,
                                  children: (0, s.jsx)(eh.$, {
                                      onClick: x,
                                      icon: iC.A,
                                      text: Y.intl.string(Y.t.jXx1CC),
                                  }),
                              }),
                          ],
                      }),
                  ],
              });
}
var iN = n(390248),
    iy = n(282108),
    ib = n(33358),
    iT = n(885574),
    iS = n(874840);
function ik(e) {
    let { message: t } = e;
    return (0, s.jsxs)(eL.D, {
        onClick: function () {
            (0, h.mM)(async () => {
                let { default: e } = await Promise.all([n.e(377804), n.e(486381), n.e(635270)]).then(n.bind(n, 743461));
                return (n) => (0, s.jsx)(e, { channelId: t.channel_id, messageId: t.id, ...n });
            });
        },
        className: iS.L,
        children: [
            (0, s.jsx)(iT.CircleInformationIcon, { size: "xs", color: "currentColor" }),
            (0, s.jsx)(p.E, { variant: "body-xs/normal", className: iS.m, children: Y.intl.string(Y.t["2aXnfa"]) }),
        ],
    });
}
var iR = n(974875),
    iL = n(705833);
function iM(e) {
    let { messageId: t, channelId: n } = e,
        i = (0, u.bG)([iL.A], () => iL.A.canSubmitFpReport(t)),
        l = r.useCallback(() => {
            (0, iR.Q)(n, t);
        }, [n, t]);
    return (0, s.jsx)(eh.$, { variant: "secondary", text: Y.intl.string(Y.t["4q1Elf"]), onClick: l, disabled: !i });
}
var iP = n(320448),
    iO = n(958340),
    iD = n(384231),
    iG = n(959698),
    iU = n(74096),
    iw = n(538355),
    iB = n(253932),
    iH = n(47167),
    iV = n(5377),
    iF = n(661191),
    iz = n(427930);
function iY(e, t) {
    return {
        originLabel: e.name,
        originIconUrl: D.Ay.getGuildIconURL({ id: e.id, size: 16, icon: e.icon, canAnimate: !1 }),
        timestampLabel: t,
        accessibilityLabel: Y.intl.formatToPlainString(Y.t["+l04BN"], { origin: e.name, timestamp: t }),
    };
}
class iK {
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
            l = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : io.A,
            s = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : iO.A,
            { snapshotIndex: r, parentMessage: a, messageSnapshot: o } = this,
            d = (0, iz.A)(a) ? a.messageReference?.message_id : void 0,
            c = (0, iV.Fe)(null != d ? new Date(iF.default.extractTimestamp(d)) : o.message.timestamp),
            u = e.getChannel(this.parentMessage.channel_id);
        if (null != u && u.guild_id === a.messageReference?.guild_id) {
            var m;
            let s = e.getChannel(a.messageReference?.channel_id);
            if (null == s) {
                let e = l.getGuild(u.guild_id);
                return null == e ? { snapshotIndex: r } : { snapshotIndex: r, footerInfo: iY(e, c) };
            }
            return i.can(s.accessPermissions, s)
                ? {
                      snapshotIndex: r,
                      footerInfo: {
                          originLabel: (m = (0, iH.m1)(s, t, n, !0)),
                          timestampLabel: c,
                          accessibilityLabel: Y.intl.formatToPlainString(Y.t["+l04BN"], { origin: m, timestamp: c }),
                      },
                  }
                : { snapshotIndex: r };
        }
        let h = a.messageReference?.guild_id;
        if (null == h) return { snapshotIndex: r };
        let g = l.getGuild(h) ?? s.getGuild(h);
        return null == g ? { snapshotIndex: r } : { snapshotIndex: r, footerInfo: iY(g, c) };
    }
}
var iW = n(778858),
    iZ = n(448741),
    iJ = n(449054),
    iX = n(387408),
    iq = n(352106);
function i$() {
    return (0, s.jsxs)("div", {
        className: iq.N1,
        children: [
            (0, s.jsx)(tz.A, { size: "xs", className: iq.nr, color: n8.A.colors.TEXT_MUTED }),
            (0, s.jsx)(p.E, {
                className: iq.TK,
                variant: "body-sm/semibold",
                color: "text-muted",
                children: Y.intl.string(Y.t.ToyvLk),
            }),
        ],
    });
}
function iQ(e) {
    let { message: t, snapshot: n, index: i } = e,
        l = r.useMemo(() => new iK(t, n, i), [t, n, i]),
        a = (0, u.bG)(
            [L.A, O.default, M.A, te.A, io.A, iO.A],
            () => l.getForwardInfo(L.A, O.default, M.A, te.A, io.A, iO.A).footerInfo,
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
                if (null == l && null != t && null == io.A.getGuild(t))
                    try {
                        (await (0, iJ.Z2)(t, { object: es.ZSU.FORWARD_BREADCRUMB }, { shouldNavigate: !1 }),
                            (s = !0),
                            await (0, iW.k)(t),
                            (l = L.A.getChannel(n)));
                    } catch (e) {
                        r = e instanceof iZ.w;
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
                (0, ir.A)(es.BVt.CHANNEL(t, n, i), { welcomeModalChannelId: a });
            })(t);
        }, [t]);
    return null == a
        ? null
        : (0, s.jsxs)(eL.D, {
              className: iq.xQ,
              onClick: o,
              "aria-label": a.accessibilityLabel,
              children: [
                  null != a.originIconUrl
                      ? (0, s.jsx)("img", { className: iq.yl, src: a.originIconUrl, alt: "" })
                      : null,
                  (0, s.jsx)(p.E, {
                      className: iq.PJ,
                      variant: "body-sm/medium",
                      color: "none",
                      children: `${a.originLabel}  \u{2022}  ${a.timestampLabel}`,
                  }),
                  (0, s.jsx)(iP.ChevronSmallRightIcon, { size: "xxs", color: n8.A.colors.TEXT_MUTED }),
              ],
          });
}
function i0(e) {
    let {
            message: t,
            renderAccessories: n,
            snapshot: i,
            index: l,
            disableComponentInteractivity: a,
            allowFullScreen: o,
            onMediaItemContextMenu: d,
        } = e,
        c = r.useMemo(() => (0, iX.A)(t, i), [t, i]),
        m = iB.hD.useSetting(),
        h = iB.rs.useSetting(),
        g = (0, iG.U)(),
        p = (0, iD.S)((c.editedTimestamp ?? c.timestamp).valueOf()),
        {
            content: A,
            hasSpoilerEmbeds: f,
            hasBailedAst: x,
        } = (0, iw.A)(c, {
            hideSimpleEmbedContent: m && h,
            allowList: p,
            allowHeading: p,
            allowLinks: !0,
            previewLinkTarget: !0,
        }),
        I = (0, u.bG)([L.A], () => L.A.getChannel(t.channel_id)),
        E = iB.hH.useSetting();
    return null == I
        ? null
        : (0, s.jsxs)(
              "div",
              {
                  className: iq.kL,
                  children: [
                      (0, s.jsx)("div", { className: iq.hD }),
                      (0, s.jsxs)("div", {
                          className: iq.Qs,
                          children: [
                              (0, s.jsx)(i$, {}),
                              (0, s.jsx)(iU.Ay, { message: c, content: A, compact: E }),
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
                              !g && (0, s.jsx)(iQ, { message: t, snapshot: i, index: l }),
                          ],
                      }),
                  ],
              },
              l,
          );
}
function i1(e) {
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
                i0,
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
var i2 = n(315629),
    i3 = n(331322),
    i5 = n(177953),
    i6 = n(4901),
    i4 = n(839516),
    i9 = n(112614),
    i8 = n(546614),
    i7 = n(529200);
function le() {
    return (0, s.jsxs)(i7.A, {
        children: [
            (0, s.jsx)(i7.A.Header, { text: Y.intl.string(Y.t["N/g9Z4"]) }),
            (0, s.jsx)(i7.A.Body, { resolving: !0 }),
        ],
    });
}
var lt = n(345942),
    ln = n(580583),
    li = n(372058),
    ll = n(452753),
    ls = n(291848),
    lr = n(708465),
    la = n(892672),
    lo = n(591022),
    ld = n(673383),
    lc = n(222951),
    lu = n(276228);
function lm(e) {
    let { code: t } = e,
        n = r.useId(),
        { analyticsLocations: i } = (0, x.Ay)(f.A.GAME_ORGANIZATION_INVITE_EMBED);
    return (
        (0, e2.A)({
            name: e1.ImpressionNames.GAME_ORGANIZATION_INVITE_EMBED,
            type: e1.ImpressionTypes.VIEW,
            properties: { invite_code: t, error_state: "invalid", location_stack: i },
        }),
        (0, s.jsxs)(i7.A, {
            role: "group",
            "aria-labelledby": n,
            children: [
                (0, s.jsx)(i7.A.Header, {
                    text: Y.intl.formatToPlainString(ls.default["jKi+kc"], { displayNoun: ld.XG.GUILD }),
                }),
                (0, s.jsxs)(i7.A.Body, {
                    children: [
                        (0, s.jsx)(i7.A.Icon, { expired: !0 }),
                        (0, s.jsx)(i7.A.Info, {
                            expired: !0,
                            title: Y.intl.string(ls.default["2/aTr2"]),
                            titleId: n,
                            titleVariant: "heading-sm/medium",
                            children: Y.intl.formatToPlainString(ls.default["L/fHgw"], { displayNoun: ld.XG.GUILD }),
                        }),
                    ],
                }),
            ],
        })
    );
}
function lh(e) {
    let { invite: t } = e,
        i = (0, i9.A)(t.application.id),
        l = (0, i8.A)(t.application.id),
        a = r.useId(),
        o = (0, u.bG)([R.default], () => R.default.getId()),
        d = (0, u.bG)([io.A], () => null != io.A.getGuild(t.guildId)),
        c = t.accepted && t.inviterId !== o && d,
        { code: m, organization: g, application: A, accepted: I, inviterId: E, guildId: v } = t,
        C = i.displayNoun,
        { memberCount: _, maxMembers: j, description: N } = g,
        y = null != _ && null != j,
        b = null != N && "" !== N,
        T = (0, i6.z)(A, l),
        S = (0, i6.S)(A, l, 16),
        k = (function (e) {
            let { accepted: t, isInviter: n, canGoToGuild: i, displayNoun: l, isGameOrganizationFull: s } = e;
            return t
                ? i
                    ? { kind: "go_to_server", label: Y.intl.string(ls.default.H1wMHV), actionable: !0 }
                    : { kind: "joined", label: Y.intl.string(Y.t.cEnaWx), actionable: !1 }
                : s
                  ? {
                        kind: "full",
                        label: Y.intl.formatToPlainString(ls.default.rMimTG, { displayNoun: l }),
                        actionable: !1,
                    }
                  : n
                    ? { kind: "awaiting", label: Y.intl.string(ls.default.OkMPbI), actionable: !1 }
                    : {
                          kind: "join",
                          label: Y.intl.formatToPlainString(ls.default["Cz/ZUM"], { displayNoun: l }),
                          actionable: !0,
                      };
        })({ accepted: I, isInviter: o === E, canGoToGuild: c, displayNoun: C, isGameOrganizationFull: (0, i4.A)(g) }),
        L = (0, u.bG)([ln.A], () => ln.A.isJoinFlowPending(m)),
        { analyticsLocations: M } = (0, x.Ay)(f.A.GAME_ORGANIZATION_INVITE_EMBED);
    return (
        (0, e2.A)(
            {
                name: e1.ImpressionNames.GAME_ORGANIZATION_INVITE_EMBED,
                type: e1.ImpressionTypes.VIEW,
                properties: { ...(0, ll.A)(t), is_inviter: o === E, cta_state: k.kind, location_stack: M },
            },
            { trackOnInitialLoad: !0 },
        ),
        (0, s.jsx)(i2.h, {
            color: "purple",
            className: lu.Nr,
            role: "group",
            "aria-labelledby": a,
            children: (0, s.jsxs)(i3.B, {
                gap: 12,
                children: [
                    (0, s.jsx)(p.E, {
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        lineClamp: 1,
                        children: Y.intl.formatToPlainString(ls.default["jKi+kc"], { displayNoun: C }),
                    }),
                    (0, s.jsxs)(i3.B, {
                        direction: "horizontal",
                        align: "center",
                        gap: 12,
                        children: [
                            (0, s.jsx)(la.A, { iconUrl: g.iconUrl, size: 64, fallback: "guild" }),
                            (0, s.jsxs)(i3.B, {
                                gap: 4,
                                className: lu.Ky,
                                children: [
                                    (0, s.jsx)(e6.D, {
                                        id: a,
                                        variant: "body-md/semibold",
                                        color: "text-strong",
                                        lineClamp: 1,
                                        children: g.name,
                                    }),
                                    (0, s.jsxs)(i3.B, {
                                        direction: "horizontal",
                                        align: "center",
                                        gap: 8,
                                        children: [
                                            (0, s.jsxs)(i3.B, {
                                                direction: "horizontal",
                                                align: "center",
                                                gap: 4,
                                                fullWidth: !1,
                                                className: lu.Nz,
                                                children: [
                                                    null != S
                                                        ? (0, s.jsx)("img", { src: S, alt: "", className: lu.Gt })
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
                                                ? (0, s.jsxs)(i3.B, {
                                                      direction: "horizontal",
                                                      align: "center",
                                                      gap: 4,
                                                      fullWidth: !1,
                                                      className: lu.Nz,
                                                      children: [
                                                          (0, s.jsx)(i5.GroupIcon, {
                                                              size: "xs",
                                                              color: n8.A.colors.ICON_MUTED,
                                                          }),
                                                          (0, s.jsx)(p.E, {
                                                              variant: "body-xs/normal",
                                                              color: "text-strong",
                                                              children: Y.intl.formatToPlainString(ls.default.VuENGl, {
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
                                  (0, s.jsx)("div", { className: lu.yF }),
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
                                    (0, lt.u)(v);
                                    return;
                                case "join":
                                    (ie.Ay.trackWithMetadata(es.HAw.GAME_ORGANIZATION_INVITE_JOIN_CLICKED, {
                                        ...(0, ll.A)(t),
                                        is_inviter: t.inviterId === R.default.getId(),
                                        location_stack: M,
                                    }),
                                        (function (e) {
                                            let t = ln.A.getInvite(e);
                                            if (t?.state === ld.Zb.RESOLVED) {
                                                var i;
                                                if ("linked" === (0, lo.n)(t.application.id)) return (0, lc.A)(e);
                                                ((i = [f.A.GAME_ORGANIZATION_INVITE_EMBED]),
                                                    (0, h.mM)(
                                                        async () => {
                                                            let { default: t } = await Promise.all([
                                                                n.e(721080),
                                                                n.e(358082),
                                                                n.e(75893),
                                                            ]).then(n.bind(n, 137556));
                                                            return (n) =>
                                                                (0, s.jsx)(t, { code: e, analyticsLocations: i, ...n });
                                                        },
                                                        { modalKey: ld.MC },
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
function lg(e) {
    let { code: t } = e,
        n = (0, li.E9)("web_coded_link_embed");
    (0, lr.i)(n ? t : null);
    let i = (0, u.bG)([ln.A], () => ln.A.getInvite(t));
    if (!n) return null;
    if (null == i) return (0, s.jsx)(le, {});
    switch (i.state) {
        case ld.Zb.RESOLVING:
            return (0, s.jsx)(le, {});
        case ld.Zb.ERROR:
            return (0, s.jsx)(lm, { code: t });
        case ld.Zb.RESOLVED:
            return (0, s.jsx)(lh, { invite: i });
    }
}
var lp = n(109112),
    lA = n(805251),
    lf = n(369606),
    lx = n(980822),
    lI = n(409626),
    lE = n(49491),
    lv = n(692969),
    lC = n(575568);
function l_(e) {
    let { gameId: t, sourceUserId: n } = e,
        {
            game: i,
            iconUrl: l,
            bannerUrl: r,
            openGameProfile: a,
            shouldRender: o,
        } = (function (e) {
            let { gameId: t, sourceUserId: n } = e,
                { gameId: i, gameRecord: l, isLoading: s } = (0, lx.A)({ gameId: t }),
                r = (0, lv.A)({ gameId: t, source: lI.GameProfileSources.GameProfileEmbed, sourceUserId: n }),
                a = (0, lE.A)(l),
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
              className: lC.E6,
              onClick: a,
              "aria-label": Y.intl.formatToPlainString(Y.t["8QLQB+"], { gameName: i.name }),
              children: [
                  (0, s.jsxs)("div", {
                      "aria-hidden": !0,
                      className: lC.yl,
                      children: [
                          null != r &&
                              (0, s.jsx)("div", { className: lC.Tp, style: { backgroundImage: `url("${r}")` } }),
                          (0, s.jsx)("div", { className: lC.N4 }),
                      ],
                  }),
                  (0, s.jsxs)("div", {
                      className: lC.rf,
                      children: [
                          null != l
                              ? (0, s.jsx)("img", { src: l, alt: "", className: lC.Kk, draggable: !1 })
                              : (0, s.jsx)("div", {
                                    "aria-hidden": !0,
                                    className: lC.EU,
                                    children: (0, s.jsx)(lp.UnknownGameIcon, { size: "lg", color: "currentColor" }),
                                }),
                          (0, s.jsxs)("div", {
                              className: lC.Qs,
                              children: [
                                  (0, s.jsx)(e6.D, {
                                      variant: "heading-sm/semibold",
                                      color: "text-strong",
                                      lineClamp: 1,
                                      children: i.name,
                                  }),
                                  null != i.l30Rank &&
                                      (0, s.jsx)("div", {
                                          className: lC.k3,
                                          children: (0, s.jsx)(lA.E, {
                                              variant: "secondary",
                                              type: {
                                                  text: Y.intl.formatToPlainString(Y.t.ehZXlZ, { rank: i.l30Rank }),
                                              },
                                              icon: lf.TrophyIcon,
                                          }),
                                      }),
                              ],
                          }),
                          (0, s.jsx)(eS.K, {
                              icon: iP.ChevronSmallRightIcon,
                              variant: "overlay-secondary",
                              size: "sm",
                              "aria-label": Y.intl.formatToPlainString(Y.t["8QLQB+"], { gameName: i.name }),
                              onClick: a,
                          }),
                      ],
                  }),
              ],
          })
        : null;
}
var lj = n(281445),
    lN = n(554146),
    ly = n(933832),
    lb = n(624479),
    lT = n(263775),
    lS = n(311043),
    lk = n(454908),
    lR = n(95035),
    lL = n(403362),
    lM = n(196736),
    lP = n(614393),
    lO = n(143407),
    lD = n(685743),
    lG = n(349085),
    lU = n(581453),
    lw = n(342942),
    lB = n(174861),
    lH = n(49999),
    lV = n(53776),
    lF = n(116947);
function lz(e) {
    let { code: t } = e,
        n = r.useMemo(() => (0, lB.GF)(t), [t]);
    r.useEffect(() => {
        N.A.getDetectableGames();
    }, []);
    let i = (0, lG.A)(n?.game_id, "cover"),
        { data: l, error: a } = (0, lk.I)(n?.game_id),
        o = (0, u.bG)([lS.A], () => lS.A.hasNoData(n?.game_id)),
        d = null == l && null == a && !o,
        c = (0, lM.H)({ location: "game_server_share_embed" }),
        [m, h] = (0, lT.kn)([lN.M.GAME_SERVER_HOSTING_PORTKEY_TOS]),
        g = m !== lN.M.GAME_SERVER_HOSTING_PORTKEY_TOS,
        A = n?.provider ?? lj.X.SHOCKBYTE,
        x = R.default.getId() ?? "0",
        I =
            null != n
                ? null == n.ip || "" === n.ip
                    ? null
                    : null != n.port && "" !== n.port
                      ? `${n.ip}:${n.port}`
                      : n.ip
                : null,
        { handleCopyServerIp: E, animateCopyIcon: v } = (0, lD.A)(x, "0", f.A.GAME_SERVER_PAGE, I ?? ""),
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
                    ? (0, lU.A)(x, _)
                    : (0, lw.A)({
                          provider: A,
                          onAccept: () => {
                              (h(lH.i.TAKE_ACTION), (0, lU.A)(x, _));
                          },
                      }));
        }, [_, g, A, h, x]),
        y = r.useCallback(() => {
            (0, lw.A)({
                provider: A,
                onAccept: () => {
                    (h(lH.i.TAKE_ACTION), E());
                },
            });
        }, [A, h, E]);
    if (null == n) return null;
    let b = [l?.name, n.plan_name].filter(lL.Vq).join("  \u2022  ");
    return (0, s.jsxs)("div", {
        className: lF.E6,
        children: [
            (0, s.jsxs)("div", {
                className: lF.FG,
                children: [
                    (0, s.jsxs)("div", {
                        className: lF.wx,
                        children: [
                            (0, s.jsxs)("div", {
                                className: lF.oL,
                                children: [
                                    null != i
                                        ? (0, s.jsx)("img", { className: lF.vT, src: i, alt: "" })
                                        : d
                                          ? (0, s.jsx)("div", { className: lF.ZT, "aria-hidden": !0 })
                                          : (0, s.jsx)("div", {
                                                className: lF.iv,
                                                children: (0, s.jsx)(p.E, {
                                                    variant: "body-xs/semibold",
                                                    color: "text-muted",
                                                    children: n.name,
                                                }),
                                            }),
                                    (0, s.jsx)("div", { className: lF.iB, "aria-hidden": !0 }),
                                ],
                            }),
                            (0, s.jsxs)("div", {
                                className: lF.TK,
                                children: [
                                    (0, s.jsx)(e6.D, {
                                        variant: "heading-sm/semibold",
                                        color: "text-default",
                                        children: n.name,
                                    }),
                                    d
                                        ? (0, s.jsx)("div", { className: lF.g4, "aria-hidden": !0 })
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
                                    className: lF.xG,
                                    children: (0, s.jsx)(eS.K, {
                                        variant: "secondary",
                                        icon: eT.ShopIcon,
                                        "aria-label": Y.intl.string(lV.default.F5W36W),
                                        onClick: C,
                                    }),
                                }),
                        ],
                    }),
                    (0, s.jsxs)("div", {
                        className: lF.$D,
                        children: [
                            (0, s.jsxs)("div", {
                                className: lF.lj,
                                children: [
                                    (0, s.jsx)(p.E, {
                                        variant: "body-xs/semibold",
                                        color: "text-muted",
                                        children: Y.intl.string(lV.default.mJlz3T),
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
                                className: lF.lj,
                                children: [
                                    (0, s.jsx)(p.E, {
                                        variant: "body-xs/semibold",
                                        color: "text-muted",
                                        children: Y.intl.string(lV.default["7phwMG"]),
                                    }),
                                    null == I
                                        ? (0, s.jsx)(p.E, {
                                              variant: "body-sm/medium",
                                              color: "text-default",
                                              children: "\u2014",
                                          })
                                        : g
                                          ? (0, s.jsxs)("div", {
                                                className: lF.qy,
                                                children: [
                                                    (0, s.jsx)(p.E, {
                                                        variant: "body-sm/medium",
                                                        color: "text-default",
                                                        selectable: !0,
                                                        children: I,
                                                    }),
                                                    (0, s.jsx)(eL.D, {
                                                        className: lF.cL,
                                                        "aria-label": Y.intl.string(Y.t.OpuAlK),
                                                        onClick: E,
                                                        children: v
                                                            ? (0, s.jsx)(ly.CheckmarkLargeIcon, { size: "sm" })
                                                            : (0, s.jsx)(lb.CopyIcon, { size: "sm" }),
                                                    }),
                                                ],
                                            })
                                          : (0, s.jsx)(lR.A, {
                                                onClick: y,
                                                children: Y.intl.string(lV.default["f+F7H3"]),
                                            }),
                                ],
                            }),
                        ],
                    }),
                    null != _ && (0, s.jsx)("div", { className: lF.PD, children: (0, s.jsx)(lO.l5, { onClick: j }) }),
                ],
            }),
            null != i && (0, s.jsx)("div", { className: lF.uV, children: (0, s.jsx)(lP.T, { imageUrl: i }) }),
        ],
    });
}
class lY extends r.Component {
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
function lK(e) {
    let { code: t } = e;
    return (0, s.jsx)(lY, { children: (0, s.jsx)(lz, { code: t }) });
}
var lW = n(643612),
    lZ = n(607399),
    lJ = n(164636),
    lX = n(327891),
    lq = n(503406),
    l$ = n(212534),
    lQ = n(820496);
function l0(e) {
    let { code: t, message: n } = e,
        [i, l, a] = (0, lJ.yK)(
            [l$.A],
            () => [l$.A.getApplication(t), l$.A.isInvalidApplication(t), l$.A.getApplicationFetchState(t)],
            [t],
        ),
        o = (0, lJ.bG)([P.A], () => P.A.getGuildId() ?? void 0),
        [d, c] = r.useState(!1),
        u = r.useCallback((e) => {
            e && c(!0);
        }, []),
        m = (0, tP.K)(u),
        h = r.useCallback(() => {
            eH.default.track(es.HAw.APP_DIRECTORY_PROFILE_EMBED_VIEWED, {
                application_id: t,
                device_platform: lZ.Fr ? "mobile_web" : "desktop_web",
                sender_user_id: n.author.id,
                guild_id: o,
                channel_id: n.channel_id,
            });
        }, [t, o, n.author.id, n.channel_id]);
    return (r.useEffect(() => {
        (0, lq.eP)(t);
    }, [t]),
    r.useEffect(() => {
        d && a === l$.e.FETCHED && h();
    }, [d, a, h]),
    r.useEffect(() => {
        d &&
            l &&
            eH.default.track(es.HAw.APP_DIRECTORY_PROFILE_INVALID_EMBED_VIEWED, {
                device_platform: lZ.Fr ? "mobile_web" : "desktop_web",
                sender_user_id: n.author.id,
                guild_id: o,
                channel_id: n.channel_id,
            });
    }, [d, o, l, n.author.id, n.channel_id]),
    l)
        ? (0, s.jsxs)(i7.A, {
              containerRef: m,
              children: [
                  (0, s.jsx)(i7.A.Header, { text: Y.intl.string(Y.t.j4KtLa) }),
                  (0, s.jsx)(i7.A.Body, {
                      children: (0, s.jsxs)("div", {
                          className: lQ.k,
                          children: [
                              (0, s.jsx)(i7.A.Icon, { expired: !0 }),
                              (0, s.jsx)(i7.A.Info, {
                                  expired: !0,
                                  title: Y.intl.string(Y.t.NaQLEx),
                                  children: Y.intl.string(Y.t["0H5OT2"]),
                              }),
                          ],
                      }),
                  }),
              ],
          })
        : null == i || a === l$.e.FETCHING
          ? (0, s.jsxs)(i7.A, {
                containerRef: m,
                children: [
                    (0, s.jsx)(i7.A.Header, { text: Y.intl.string(Y.t.m9hXGR) }),
                    (0, s.jsx)(i7.A.Body, { resolving: !0 }),
                ],
            })
          : (0, s.jsx)(ee, { app: lX.Ay.createFromServer(i), linkType: $.J.APP_DISCOVERY, onView: h, message: n });
}
var l1 = n(229527),
    l2 = n(870136),
    l3 = n(232296),
    l5 = n(412728);
function l6(e) {
    let { code: t } = e,
        [n, i] = t.split("-"),
        l = (0, ii.Qi)(n, i),
        r = (0, lJ.bG)([P.A], () => P.A.getGuildId());
    return ((0, e2.A)(
        {
            type: l5.z.VIEW,
            name: e1.ImpressionNames.GUILD_PRODUCT_LISTING_EMBED,
            properties: { guild_product_listing_id: i, has_entitlement: l?.has_entitlement === !0 },
        },
        { disableTrack: null == l },
    ),
    null == l || r !== n)
        ? null
        : (0, s.jsx)(l3.i, {
              guildProductListing: l,
              guildId: n,
              location: f.A.GUILD_PRODUCT_EMBED_CARD,
              cardWidth: 390,
              thumbnailHeight: 219,
          });
}
var l4 = n(484724),
    l9 = n(953727);
function l8(e) {
    let { width: t = 40, height: n = 40, color: i = "currentColor", ...l } = e;
    return (0, s.jsxs)("svg", {
        ...(0, l9.A)(l),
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
var l7 = n(122906),
    se = n(401755),
    st = n(313977),
    sn = n(508557);
function si(e) {
    let { code: t } = e,
        i = (0, u.bG)([l7.A], () => l7.A.getGuildTemplate(t));
    if (null == i || i.state === se.QB.RESOLVING)
        return (0, s.jsxs)(i7.A, {
            children: [
                (0, s.jsx)(i7.A.Header, { text: Y.intl.string(Y.t.Xj87Yf) }),
                (0, s.jsx)(i7.A.Body, { resolving: !0 }),
            ],
        });
    if (i.state === se.QB.EXPIRED)
        return (0, s.jsxs)(i7.A, {
            children: [
                (0, s.jsx)(i7.A.Header, { text: Y.intl.string(Y.t.C7ZRNw) }),
                (0, s.jsxs)(i7.A.Body, {
                    children: [
                        (0, s.jsx)(i7.A.Icon, { expired: !0 }),
                        (0, s.jsx)(i7.A.Info, { expired: !0, title: Y.intl.string(Y.t.A6MwXE) }),
                    ],
                }),
            ],
        });
    let l = __OVERLAY__
        ? (0, s.jsx)(eh.$, { disabled: !0, variant: "secondary", text: Y.intl.string(Y.t.W7NTWm) })
        : (0, s.jsx)(eh.$, {
              onClick: function () {
                  null != i &&
                      i.state !== se.QB.RESOLVING &&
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
              loading: i.state === se.QB.ACCEPTING,
              variant: "active",
              text: Y.intl.string(Y.t["a3Gl+e"]),
          });
    return (0, s.jsxs)(i7.A, {
        children: [
            (0, s.jsx)(i7.A.Header, { text: Y.intl.string(Y.t.kAvFkO) }),
            (0, s.jsxs)(i7.A.Body, {
                children: [
                    (0, s.jsxs)("div", {
                        className: sn.iH,
                        children: [
                            (0, s.jsx)(l8, { className: st.K }),
                            (0, s.jsx)(i7.A.Info, {
                                title: i.name,
                                children: Y.intl.format(Y.t.cGXXHL, { usageCount: String(i.usageCount ?? 0) }),
                            }),
                        ],
                    }),
                    l,
                ],
            }),
        ],
    });
}
var sl = n(21599),
    ss = n(681154),
    sr = n(155718);
let sa = new Set([
    ss.ContentInventoryEntryType.TOP_ARTIST,
    ss.ContentInventoryEntryType.TOP_GAME,
    ss.ContentInventoryEntryType.PLAYED_GAME,
    ss.ContentInventoryEntryType.WATCHED_MEDIA,
    ss.ContentInventoryEntryType.LISTENED_SESSION,
    ss.ContentInventoryEntryType.LAUNCHED_ACTIVITY,
]);
var so = n(719936),
    sd = n(857071),
    sc = n(46054),
    su = n(731068),
    sm = n(207133),
    sh = n(844222),
    sg = n(251391),
    sp = n(601255),
    sA = n(562819),
    sf = n(234914),
    sx = n(658760),
    sI = n(273185),
    sE = n(21299),
    sv = n(754459),
    sC = n(218394);
function s_(e) {
    let { width: t = 14, height: n = 18, color: i = "currentColor", ...l } = e;
    return (0, s.jsx)("svg", {
        ...(0, l9.A)(l),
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
var sj = n(717125),
    sN = n(376943),
    sy = n(36491),
    sb = n(752755),
    sT = n(461715),
    sS = n(381941),
    sk = n(966101);
function sR(e) {
    let { embedUrl: t, message: n, channel: i } = e,
        l = r.useRef(null),
        a = r.useRef(null),
        d = (function (e, t) {
            let n = (0, sT.CI)(e),
                i = (0, lJ.bG)(
                    [nW.Ay, R.default],
                    () => {
                        let e = R.default.getId();
                        return nW.Ay.isMember(n?.guildId, e);
                    },
                    [n],
                ),
                l = (0, lJ.bG)(
                    [sj.A],
                    () => null != n && n?.channelId != null && sj.A.isChannelGated(n.guildId, n.channelId),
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
                } = (0, lJ.cf)(
                    [sb.A, io.A, L.A, O.default, P.A],
                    () => {
                        let e = sb.A.getMediaPostEmbed(n?.threadId)?.media,
                            t = io.A.getGuild(n?.guildId),
                            i = L.A.getChannel(n?.channelId),
                            l = O.default.getUser(e?.author_id),
                            s = P.A.getGuildId(),
                            r = null != i && (0, sN.nc)(i);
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
                    let e = (0, sT.tU)({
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
                        (sb.A.getEmbedFetchState(n.threadId) !== sb.e.NOT_FETCHED ||
                            (i && !1 === l) ||
                            (!i && s) ||
                            (0, sy.O0)(n?.threadId));
                }, [n, i, l, s]),
                h
            );
        })(t, n),
        { setPopout: c } = (0, sv.A)(n.id, sS.Fd),
        u = (0, sE.VL)(n, i, c, !0),
        m = iB.kt.useSetting(),
        h = (0, sC.j)(),
        [g, A] = r.useState(!1),
        [x, I] = r.useState(d?.coverImage == null),
        E = (0, lJ.bG)([nW.Ay, O.default], () => nW.Ay.isMember(d?.guildId, O.default.getCurrentUser()?.id), [d]),
        v = (0, lJ.bG)([nW.Ay], () => (d?.authorId != null ? nW.Ay.getMember(d.guildId, d.authorId) : null)),
        C = (0, sp.A)(v?.avatarDecoration != null ? v?.avatarDecoration : d?.user?.avatarDecoration),
        [_, j, N] = r.useMemo(() => [v?.colorString ?? "inherit", v?.colorStrings ?? null, v?.colorRoleId], [v]),
        y = (0, nY.gn)(v?.guildId, d?.authorId ?? void 0, j),
        { reducedMotion: b } = r.useContext(sh.C),
        [T, S] = r.useState(!1),
        k = r.useCallback(() => {
            A(!0);
        }, [A]),
        M = r.useCallback(() => {
            A(!1);
        }, [A]),
        G = r.useCallback(async () => {
            null != d &&
                ((0, ie.zV)(es.HAw.MEDIA_POST_PREVIEW_EMBED_CLICKED, {
                    media_post_id: d.threadId,
                    channel_id: i.id,
                    can_access: d.canAccess,
                    is_member: E,
                }),
                d.canAccess
                    ? (0, ir.A)(es.BVt.CHANNEL(d.guildId, d.threadId, d.messageId))
                    : E
                      ? (0, ir.A)(es.BVt.CHANNEL(d.guildId, d.parentChannelId))
                      : await iJ.Z2(d.guildId, {}, { channelId: d.parentChannelId }));
        }, [d, i, E]);
    if (null == d) return null;
    let U = (0, D.F_)({ avatarDecoration: C, size: (0, sA.Te)(tA._3.SIZE_40), canAnimate: T }),
        w = d.user?.getAvatarURL(d.guildId, 40, T);
    function B() {
        b.enabled || S((e) => !e);
    }
    let H = d.coverImage,
        V = null != H ? (0, sx.K)(H, "png") : void 0,
        F = null != H && (0, sI.ge)(H);
    return (0, s.jsxs)("div", {
        className: sk.wb,
        children: [
            (0, s.jsxs)("div", {
                className: sk.iT,
                onMouseEnter: k,
                onMouseLeave: M,
                children: [
                    !x &&
                        (!0 === d.shouldShowBlurredThumbnailImage
                            ? (0, s.jsx)("img", {
                                  src: "/assets/a4a6886d9e7caa05.jpg",
                                  alt: Y.intl.string(Y.t.rIbh8H),
                                  className: o()(sk.xn, { [sk.p6]: d.shouldSpoiler }),
                                  onContextMenu: u,
                                  onError: () => I(!0),
                              })
                            : (0, s.jsx)(sf.A, {
                                  src: !(h && (m || g)) && F ? V : H,
                                  backgroundSrc: V,
                                  alt: Y.intl.string(Y.t.rIbh8H),
                                  aspectRatio: 16 / 9,
                                  className: o()(sk.xn, { [sk.p6]: d.shouldSpoiler }),
                                  imageChildClassName: sk.q_,
                                  onContextMenu: u,
                                  onError: () => I(!0),
                              })),
                    null != d.coverImageOverlayText &&
                        (0, s.jsx)(eL.D, {
                            onClick: G,
                            children: (0, s.jsx)("div", {
                                className: sk.nx,
                                children: (0, s.jsxs)("div", {
                                    className: sk.BS,
                                    children: [
                                        (0, s.jsx)(s_, { color: n8.A.colors.WHITE.css }),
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
                className: sk.iQ,
                children: [
                    (0, s.jsxs)("div", {
                        className: sk.OA,
                        children: [
                            (0, s.jsx)(p.E, {
                                variant: "body-md/semibold",
                                color: "text-default",
                                className: sk.hF,
                                children: d.title,
                            }),
                            (0, s.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                className: o()(sk.hF, sk.Fq),
                                children: d.subtitle,
                            }),
                        ],
                    }),
                    (0, s.jsxs)("div", {
                        className: sk._5,
                        children: [
                            null != d.authorId &&
                                null != w &&
                                (0, s.jsx)(nK.A, {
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
                                                "aria-label": Y.intl.string(Y.t.KXz3XB),
                                                avatarDecoration: U,
                                            }),
                                        }),
                                }),
                            (0, s.jsxs)("div", {
                                className: sk.Ny,
                                children: [
                                    (0, s.jsxs)("div", {
                                        className: sk.O9,
                                        children: [
                                            null != d.channelName &&
                                                (0, s.jsx)(sg.ImageSparkleIcon, {
                                                    size: "md",
                                                    color: "currentColor",
                                                    className: sk.Xg,
                                                }),
                                            (0, s.jsx)(eL.D, {
                                                onClick: G,
                                                className: sk.HA,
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
                                            className: sk.wn,
                                            children: Y.intl.format(Y.t.voIDKa, {
                                                authorName: d.authorName,
                                                authorNameHook: function () {
                                                    return null == d
                                                        ? null
                                                        : null == d.authorId
                                                          ? (0, s.jsx)(nz.V, {
                                                                name: d.authorName,
                                                                colorString: _,
                                                                colorStrings: y,
                                                                className: sk.fh,
                                                            })
                                                          : (0, s.jsx)(
                                                                nK.A,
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
                                                                        (0, s.jsx)(nz.V, {
                                                                            ...e,
                                                                            ref: l,
                                                                            name: d.authorName,
                                                                            colorString: _,
                                                                            colorStrings: y,
                                                                            className: sk.fh,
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
var sL = n(378058),
    sM = n(704413),
    sP = n(119591),
    sO = n(632623),
    sD = n(374710),
    sG = n(803306),
    sU = n(491182),
    sw = n(549587),
    sB = n(54391),
    sH = n(378570),
    sV = n(138298),
    sF = n(799704),
    sz = n(536637),
    sY = n.n(sz),
    sK = n(776579),
    sW = n(943815),
    sZ = n(447215),
    sJ = n(964079),
    sX = n(832038),
    sq = n(318626),
    s$ = n(513653);
let sQ = (e) => {
    let { reportingUserId: t, guildId: n, compact: i, channel: l, messageId: a, reportedTimestamp: d } = e,
        c = O.default.getUser(t),
        u = r.useMemo(() => (i ? (0, sW.A)((0, iV.i$)(sY()(), "LT")) : null), [i]),
        m = (0, sZ.P)({ user: c, channelId: l.id, guildId: n, messageId: a })((0, tI.m2)(c, l)),
        h = null != c ? c.getAvatarURL(n, (0, tA.FT)(tA._3.SIZE_16)) : s$,
        g =
            null != c
                ? Y.intl.format(sJ.default["+zqXZs"], { username: c.username, onUserClick: m })
                : Y.intl.string(sJ.default.xpRjfS);
    return (0, s.jsxs)("div", {
        className: o()(sq.NB, sq.JZ, u),
        children: [
            (0, s.jsx)(tp.eu, { src: h, size: tA._3.SIZE_16, className: sX.my, "aria-label": "" }),
            (0, s.jsx)(p.E, { variant: "body-sm/medium", color: "text-subtle", className: sX.Xh, children: g }),
            (0, s.jsxs)(p.E, {
                variant: "body-sm/medium",
                color: "text-subtle",
                children: [
                    (0, s.jsx)("span", { className: sX.Ek, children: "\u2022" }),
                    (0, s.jsx)(sK.A, { timestamp: d, className: sX.vE }),
                ],
            }),
        ],
    });
};
var s0 = n(942925);
function s1(e) {
    let { message: t, snapshot: n, index: i } = e,
        l = r.useMemo(() => new iK(t, n, i), [t, n, i]),
        a = (0, u.bG)(
            [L.A, O.default, M.A, te.A, io.A, iO.A],
            () => l.getForwardInfo(L.A, O.default, M.A, te.A, io.A, iO.A).footerInfo,
            [l],
            m.A,
        ),
        o = r.useCallback(() => {
            let e = L.A.getChannel(t.channel_id),
                n = io.A.getGuild(e?.guild_id),
                i = t.messageReference?.channel_id,
                l = ea.Ay.getCurrentlySelectedChannelId(),
                s = sF.Ay.getCurrentSidebarChannelId(t.messageReference?.channel_id),
                r = l === i && s === e?.id;
            null == e ||
                null == n ||
                r ||
                null == i ||
                (sV.A.openModReportAsSidebar({ channelId: e.id, baseChannelId: i, guildId: e.guild_id }),
                (0, sH.iN)(i),
                eH.default.track(es.HAw.MODERATOR_REPORT_ORIGINAL_MESSAGE_LINK_CLICKED, {
                    moderator_report_id: t.channel_id,
                    destination_channel_id: i,
                    destination_message_id: t.id,
                }));
        }, [t]);
    return null == a
        ? null
        : (0, s.jsxs)(eL.D, {
              className: s0.xQ,
              onClick: o,
              "aria-label": a.accessibilityLabel,
              children: [
                  null != a.originIconUrl
                      ? (0, s.jsx)("img", { className: s0.yl, src: a.originIconUrl, alt: "" })
                      : null,
                  (0, s.jsx)(p.E, {
                      className: s0.PJ,
                      variant: "body-sm/medium",
                      color: "none",
                      children: `${a.originLabel}  \u{2022}  ${a.timestampLabel}`,
                  }),
                  (0, s.jsx)(iP.ChevronSmallRightIcon, { size: "xxs", color: n8.A.colors.TEXT_MUTED }),
              ],
          });
}
function s2(e) {
    let { mergedMessageRecord: t, content: n, channel: i, reportingUserId: l, reportedTimestamp: a } = e,
        o = (0, tI.m2)(t.author, i),
        {
            onClickUsername: d,
            onClickAvatar: c,
            onPopoutRequestClose: u,
            showUsernamePopout: m,
            showAvatarPopout: h,
        } = (function (e, t) {
            let { popouts: n, setPopout: i } = (0, sv.A)(e.id, sS.Fd),
                { usernameProfile: l, avatarProfile: s } = n,
                a = (0, sE.m)(e, t, l, i);
            return {
                onClickUsername: a,
                onClickAvatar: (0, sE.Jo)(s, i),
                onPopoutRequestClose: r.useCallback(
                    () => i({ usernameProfile: !1, avatarProfile: !1, referencedUsernameProfile: !1 }),
                    [i],
                ),
                showUsernamePopout: l,
                showAvatarPopout: s,
            };
        })(t, i);
    return (0, s.jsx)(sU.A, {
        childrenExecutedCommand: (0, s.jsx)(sQ, {
            reportingUserId: l,
            guildId: i.guild_id,
            channel: i,
            messageId: t.id,
            reportedTimestamp: a,
            compact: !1,
        }),
        childrenHeader: (0, s.jsx)(sw.Ay, {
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
            renderPopout: sB.A,
            compact: !1,
            displayCompactAvatars: !1,
        }),
        childrenMessageContent: (0, s.jsx)(iU.Ay, { message: t, content: n, compact: !1 }),
        disableInteraction: !0,
        compact: !1,
        className: s0.iU,
        author: o,
    });
}
function s3(e) {
    let { message: t, snapshot: n, index: i, renderAccessories: l } = e,
        [a, o] = r.useState(void 0);
    r.useEffect(() => {
        n?.moderatorReport?.reported_user_id != null &&
            (0, sG.wz)(n.moderatorReport.reported_user_id)
                .then((e) => {
                    o(e);
                })
                .catch(() => {});
    }, [n?.moderatorReport?.reported_user_id]);
    let d = r.useMemo(() => {
            let e = (0, iX.A)(t, n);
            return null != a && n?.moderatorReport?.reported_user_id != null ? e.set("author", a) : e;
        }, [t, n, a]),
        c = iB.hD.useSetting(),
        m = iB.rs.useSetting(),
        h = (0, iD.S)((d.editedTimestamp ?? d.timestamp).valueOf()),
        {
            content: g,
            hasSpoilerEmbeds: p,
            hasBailedAst: A,
        } = (0, iw.A)(d, {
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
                  className: s0.kL,
                  children: (0, s.jsxs)("div", {
                      className: s0.Qs,
                      children: [
                          (0, s.jsx)(s2, {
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
                              className: s0.Mf,
                          }),
                          (0, s.jsx)(s1, { message: t, snapshot: n, index: i }),
                      ],
                  }),
              },
              i,
          );
}
function s5(e) {
    let { message: t, renderAccessories: n } = e;
    return (0, s.jsx)(s.Fragment, {
        children: t.messageSnapshots.map((e, i) =>
            (0, s.jsx)(s3, { message: t, snapshot: e, index: i, renderAccessories: n }, i),
        ),
    });
}
var s6 = n(302031),
    s4 = n(738188),
    s9 = n(123292);
function s8(e) {
    return sY()().diff(sY().unix(e), "days");
}
function s7(e, t) {
    return t && e > 30 ? Y.intl.string(Y.t["8qYr4l"]) : Y.intl.formatToPlainString(Y.t.eevFb6, { daysAgo: e });
}
var re = n(945810);
let rt = (0, re.mj)({
    name: "2026-09-safety-warning-age-text",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
function rn(e) {
    return rt.useConfig({ location: e }).enabled;
}
var ri = n(239093),
    rl = n(798362);
function rs(e) {
    let t = rn("safety_warning_system_message");
    if (null == e.message.embeds || null == e.message.embeds[0].fields) return null;
    let i = e.message.embeds[0],
        l = i.fields?.find((e) => e.rawName === ri.AT.CLASSIFICATION_ID) ?? void 0,
        r = l?.rawValue ?? void 0,
        a = i.fields?.find((e) => e.rawName === ri.AT.INCIDENT_TIMESTAMP) ?? void 0,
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
                                  source: ri.XN.SystemDM,
                                  transitionState: t.transitionState,
                                  onClose: t.onClose,
                              });
                      });
              },
              className: rl.o3,
              children: [
                  (0, s.jsxs)("div", {
                      className: rl.qZ,
                      children: [
                          (0, s.jsxs)("div", {
                              className: rl.U1,
                              children: [
                                  (0, s.jsx)(s4.WarningIcon, {
                                      className: rl.QW,
                                      color: n8.A.colors.ICON_FEEDBACK_CRITICAL,
                                  }),
                                  (0, s.jsx)(p.E, {
                                      variant: "body-md/semibold",
                                      children: Y.intl.string(Y.t["4CxGXi"]),
                                  }),
                              ],
                          }),
                          (0, s.jsx)("div", {
                              className: rl.VU,
                              children: (0, s.jsx)(p.E, { variant: "body-xs/medium", children: s7(s8(o), t) }),
                          }),
                          (0, s.jsx)("div", {
                              className: rl.vv,
                              children: (0, s.jsx)(p.E, {
                                  variant: "body-md/normal",
                                  color: "text-muted",
                                  children: Y.intl.string(Y.t["5CLb0A"]),
                              }),
                          }),
                      ],
                  }),
                  (0, s.jsx)("div", {
                      className: rl.xQ,
                      children: (0, s.jsx)(s9.Q, { text: Y.intl.string(Y.t.zKnzwm), variant: "secondary" }),
                  }),
              ],
          });
}
var rr = n(28863),
    ra = n(393033),
    ro = n(975430);
function rd(e) {
    let { classificationId: t } = e;
    return (0, s.jsx)(rr.Anchor, {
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
                        source: ri.XN.SystemDM,
                        transitionState: n.transitionState,
                        onClose: n.onClose,
                    });
            });
        },
        className: ro.zh,
        children: Y.intl.string(Y.t.QsqdXC),
    });
}
function rc(e) {
    let { learnMoreLink: t } = e;
    return (0, s.jsx)(rr.Anchor, { className: ro.zh, href: t, children: Y.intl.string(Y.t["8/GdRB"]) });
}
function ru(e) {
    let { ctaType: t, classificationId: n, learnMoreLink: i } = e;
    switch (t) {
        case ri.xw.POLICY_VIOLATION_DETAIL:
            if (null == n) return null;
            return (0, s.jsx)(rd, { classificationId: n });
        case ri.xw.LEARN_MORE_LINK:
            if (null == i) return null;
            return (0, s.jsx)(rc, { learnMoreLink: i });
        default:
            return null;
    }
}
function rm(e) {
    let { iconType: t } = e,
        n = {
            default: (0, s.jsx)(e5.AnnouncementsIcon, { size: "xs", color: n8.A.colors.TEXT_LINK.css }),
            danger: (0, s.jsx)(s4.WarningIcon, { color: n8.A.colors.ICON_FEEDBACK_CRITICAL }),
        };
    return null != t && t in n ? (0, s.jsx)("div", { className: ro.Kk, children: n[t] }) : null;
}
function rh(e) {
    let { children: t, theme: n } = e,
        i = { default: ro._y, danger: ro.yk };
    return (0, s.jsx)("div", { className: i[n ?? "default"], children: t });
}
function rg(e) {
    let t = rn("safety_warning_system_message");
    if (null == e.embed || null == e.embed.fields) return null;
    let n = (0, ra.f4)(e.embed);
    return null == n
        ? null
        : (0, s.jsxs)("div", {
              className: ro.o3,
              children: [
                  (0, s.jsxs)("div", {
                      className: ro.qZ,
                      children: [
                          (0, s.jsxs)("div", {
                              className: ro.U1,
                              children: [
                                  (0, s.jsx)(rm, { iconType: n.icon }),
                                  (0, s.jsx)(p.E, { variant: "body-md/semibold", children: n.header }),
                              ],
                          }),
                          (0, s.jsx)("div", {
                              className: ro.VU,
                              children: (0, s.jsx)(p.E, {
                                  variant: "body-xs/medium",
                                  children: s7(s8(n.timestamp ?? 0), t),
                              }),
                          }),
                          (0, s.jsx)("div", {
                              className: ro.vv,
                              children: (0, s.jsx)(p.E, {
                                  variant: "body-md/normal",
                                  color: "text-muted",
                                  children: n.body,
                              }),
                          }),
                      ],
                  }),
                  (0, s.jsx)(rh, {
                      theme: n.theme,
                      children: n.ctas?.map((e) =>
                          (0, s.jsx)(
                              ru,
                              { ctaType: e, classificationId: n.classification_id, learnMoreLink: n.learn_more_link },
                              e,
                          ),
                      ),
                  }),
              ],
          });
}
var rp = n(44724),
    rA = n(227327),
    rf = n(638495),
    rx = n(821609),
    rI = n(429913),
    rE = n(976860),
    rv = n(871123),
    rC = n(439303),
    r_ = n(353281),
    rj = n(832163),
    rN = n(637893),
    ry = n(376680),
    rb = n(317560),
    rT = n(897723),
    rS = n(661070);
function rk(e) {
    let { guildOrApplication: t, skuIds: n, destinationGuildId: i, channelId: l, messageId: a } = e,
        d = (0, rf.k)(),
        c = (0, rN._)("SocialLayerStorefrontEmbed"),
        m = "guild" === t.type ? t.guildId : void 0,
        h = "application" === t.type ? t.applicationId : void 0,
        g = (0, ry.A)({ applicationId: h, guildId: m }),
        p = g?.storefront,
        A = h ?? p?.applicationId,
        I = (0, rI.h)(A),
        E = p?.application?.name ?? I?.name ?? null,
        v = "guild" === t.type ? t.guildId : ((0, rv.n5)(A) ?? null),
        C = (0, u.yK)([ew.A], () => (null == A ? [] : n.filter((e) => ew.A.get(e)?.applicationId === A)), [n, A]),
        { analyticsLocations: _ } = (0, x.Ay)(f.A.SLAYER_STOREFRONT_EMBED),
        j = r.useMemo(() => ({ pageSection: "storefront_embed", placement: rC.Ye.MULTI_SKU_EMBED }), []),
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
                (0, rp.default)("guild" === t.type ? { guildId: t.guildId } : { applicationId: t.applicationId }));
        }, [A, E, l, i, t, a, v, C]),
        y = r.useCallback(
            (e, t) => {
                let { skuId: n, applicationId: i } = t;
                (0, rb.R)({ skuId: n, applicationId: i, isStorefront: !1, analyticsLocations: _, contextKey: d });
            },
            [_, d],
        ),
        b = r.useCallback(
            (e, t, n) => {
                if (null == A) return;
                let i = rj.A.getStorefrontState(A)?.activePage ?? 0;
                (0, rE.bG)(es.BVt.COLLECTIBLES_SHOP_GAME_SHOP(A, i, e, n));
            },
            [A],
        );
    if (!c) return null;
    if (g?.state === "loading")
        return (0, s.jsx)("div", { className: o()(rS.kL, rS.g4), children: (0, s.jsx)(tH.y, {}) });
    if (null == p || null == A || 0 === C.length) return null;
    let T = (0, rv.NH)(p),
        S = p.logoAssetId ?? p.lightThemeLogoAssetId,
        k = null != S ? (0, iu.YE)(A, S, 128) : null;
    return (0, s.jsx)(rx.N, {
        theme: es.NJ8.DARK,
        children: (e) =>
            (0, s.jsxs)("div", {
                className: o()(rS.kL, e),
                children: [
                    (0, s.jsx)("div", {
                        "aria-hidden": !0,
                        className: rS.Tp,
                        children:
                            null != T &&
                            (0, s.jsx)("div", { className: rS.iL, style: { backgroundImage: `url(${T})` } }),
                    }),
                    (0, s.jsx)("div", {
                        className: rS.wx,
                        children: (0, s.jsxs)("div", {
                            className: rS.VW,
                            children: [
                                null != k && (0, s.jsx)("img", { className: rS.wm, src: k, alt: "" }),
                                (0, s.jsx)(e6.D, {
                                    className: rS.DD,
                                    variant: "heading-sm/semibold",
                                    color: "text-overlay-light",
                                    lineClamp: 1,
                                    children: p.title,
                                }),
                                (0, s.jsx)(eh.$, {
                                    variant: "overlay-primary",
                                    size: "sm",
                                    icon: eT.ShopIcon,
                                    text: Y.intl.string(Y.t.RSyoZu),
                                    onClick: N,
                                }),
                            ],
                        }),
                    }),
                    (0, s.jsx)(rC.E9, {
                        newValue: j,
                        children: (0, s.jsx)(r_.J, {
                            viewProductDetails: b,
                            children: (0, s.jsx)("div", {
                                className: o()(rS.Vg, { [rS.Me]: C.length % 2 == 1 }),
                                children: C.map((e, t) =>
                                    (0, s.jsx)(
                                        "div",
                                        {
                                            className: o()(rS.ux, { [rS.Xv]: 0 === t && C.length % 2 == 1 }),
                                            children: (0, s.jsx)(rT.Ay, {
                                                className: rS.Nr,
                                                skuId: e,
                                                positionInSection: t,
                                                variant: rT.s6.SMALL,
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
                ],
            }),
    });
}
var rR = n(50777),
    rL = n(288254),
    rM = n(319060),
    rP = n(812282),
    rO = n(265872),
    rD = n(383055),
    rG = n(188645),
    rU = n(240248),
    rw = n(256449),
    rB = n(832628),
    rH = n(148355),
    rV = n(3026),
    rF = n(862482),
    rz = n(305866),
    rY = n(847374),
    rK = n(964486),
    rW = n(235986),
    rZ = n(624793),
    rJ = n(103048),
    rX = n(87719),
    rq = n(725807),
    r$ = n(898578),
    rQ = n(850992),
    r0 = n(203982),
    r1 = n(698279),
    r2 = n(665055),
    r3 = n(844749);
function r5(e) {
    (eH.default.track(es.HAw.PREMIUM_PROMOTION_OPENED, {
        location_page: null != e.guild_id ? es.liQ.GUILD_CHANNEL : es.liQ.DM_CHANNEL,
        location_section: es.JJy.STICKER_POPOUT,
    }),
        (0, rX.e)());
}
function r6(e) {
    let { sticker: t, description: n } = e;
    return (0, s.jsxs)(rW.A, {
        children: [
            (0, s.jsx)(rH.A, { sticker: t, size: 48, isInteracting: !0 }),
            (0, s.jsxs)(rW.A, {
                direction: rW.A.Direction.VERTICAL,
                justify: rW.A.Justify.CENTER,
                className: r3.bM,
                children: [
                    (0, s.jsx)(p.E, { variant: "body-md/semibold", children: (0, s.jsx)(rV.A, { children: t.name }) }),
                    null != n && (0, s.jsx)(p.E, { variant: "body-sm/normal", children: n }),
                ],
            }),
        ],
    });
}
function r4(e) {
    let { closePopout: t, sticker: n, channel: i, refreshPositionKey: l } = e,
        [a, o, d] = (0, u.yK)(
            [r$.A],
            () => [r$.A.getStickerPack(n.pack_id), !r$.A.hasLoadedStickerPacks, r$.A.isPremiumPack(n.pack_id)],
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
    (0, rw.Sr)(n.pack_id);
    let m = (0, rw.pD)(i),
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
            ...(0, ie.dI)(e),
        });
    }, [n.pack_id]),
    o || null == a)
        ? (0, s.jsx)(rG.Y0, { className: r2.v0 })
        : (0, s.jsx)(rz.l, {
              "aria-label": n.name,
              children: (0, s.jsxs)(rG.Uq, {
                  className: r2.Bm,
                  children: [
                      (0, s.jsx)(e6.D, { variant: "heading-sm/semibold", children: n.name }),
                      (0, s.jsx)(p.E, {
                          variant: "body-sm/normal",
                          children: d
                              ? Y.intl.format(Y.t.auckXz, { stickerPackName: a.name })
                              : Y.intl.format(Y.t.OzB6e3, { stickerPackName: a.name }),
                      }),
                      (0, s.jsx)("ul", {
                          className: r2.pQ,
                          children: c.map((e) => (0, s.jsx)(rH.A, { isInteracting: !0, size: 80, sticker: e }, e.id)),
                      }),
                      d &&
                          (0, s.jsx)("div", {
                              className: r2.j0,
                              children: (0, s.jsx)(
                                  eh.$,
                                  {
                                      variant: "secondary",
                                      size: "sm",
                                      text: Y.intl.string(Y.t.GPy3Ar),
                                      autoFocus: !0,
                                      onClick: function () {
                                          null != a &&
                                              (d &&
                                                  (function (e) {
                                                      let { stickerPack: t, stickerPickerCategories: n } = e;
                                                      r0._.dispatchToLastSubscribed(es.jej.OPEN_EXPRESSION_PICKER, {
                                                          activeView: r1.kx.STICKER,
                                                      });
                                                      let i = n.findIndex((e) => e.id === t.id);
                                                      -1 !== i && rQ.bM.setActiveCategoryIndex(i);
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
function r9(e) {
    let t,
        { sticker: n, channel: i, closePopout: l, refreshPositionKey: a } = e,
        [d, c] = r.useState(null),
        [m, h] = r.useState(!1),
        g = O.default.getCurrentUser(),
        A = tX.Ay.canUseCustomStickersEverywhere(g),
        f = (0, u.bG)([io.A], () => io.A.getGuild(n.guild_id)),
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
        { current: j } = r.useRef({ guild_id: i.getGuildId(), ...(0, ie.dI)(i) }),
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
                        id.Bo.get({ url: es.Rsh.STICKER_GUILD_DATA(t), oldFormErrors: !0, rejectWithError: !0 })
                            .then((e) => (e?.body != null ? (0, iJ.jE)(e.body) : null))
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
                  ? Y.intl.string(Y.t.fZ0DiG)
                  : Y.intl.string(Y.t["1f6D9m"])
              : T
                ? Y.intl.string(Y.t.yHmoR9)
                : Y.intl.string(Y.t.vZaScH))
        : x
          ? ((t = b ? Y.intl.string(Y.t.jNphpt) : Y.intl.string(Y.t.lyD5ZW)),
            (S = !0),
            (k = "Custom Sticker Popout (Upsell)"))
          : T
            ? ((t = Y.intl.string(Y.t.IuXYch)), (S = !0), (k = "Custom Sticker Popout (Upsell)"))
            : ((t = Y.intl.format(Y.t.hGWuxU, {
                  openPremiumSettings: () => {
                      (r5(i), l());
                  },
              })),
              (k = "Custom Sticker Popout (Soft Upsell)"));
    let R = !S && !x && T && A;
    return (r.useEffect(() => {
        let { refreshPositionKey: e } = y.current;
        e();
    }, [m, d]),
    (0, rK.Ay)(() => {
        eH.default.track(es.HAw.OPEN_POPOUT, { type: k, ...j });
    }),
    m)
        ? (0, s.jsx)(rz.l, {
              "aria-label": n.name,
              children: (0, s.jsxs)(rG.Uq, {
                  className: r3.Bm,
                  children: [
                      (function () {
                          async function e() {
                              if (null == d || x) return;
                              l();
                              let e = d.id;
                              try {
                                  (await iW.A.joinGuild(e), iW.A.transitionToGuildSync(e));
                              } catch {}
                          }
                          return (0, s.jsxs)("div", {
                              className: r3.gH,
                              children: [
                                  (0, s.jsx)(r6, { description: t, sticker: n }),
                                  S &&
                                      (0, s.jsx)(rq.A, {
                                          className: r3.lI,
                                          subscriptionTier: nb.pe.TIER_2,
                                          size: rF.$n.Sizes.SMALL,
                                          fullWidth: !0,
                                          textOptions: { textOverride: Y.intl.string(Y.t["gl/XHJ"]) },
                                          onSubscribeModalClose: (t) => (t ? e() : l()),
                                          postSuccessGuild: x || null == d ? void 0 : d,
                                          premiumModalAnalyticsLocation: _,
                                      }),
                                  R &&
                                      (0, s.jsx)("div", {
                                          "data-button-hoisted-classname-wrapper": !0,
                                          className: r3.lI,
                                          children: (0, s.jsx)(eh.$, {
                                              variant: "primary",
                                              size: "sm",
                                              text: Y.intl.string(Y.t.riu2R5),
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
                                  t = null != d ? rZ.GO.createFromDiscoverableGuild(d) : rZ.GO.createFromGuildRecord(f);
                              return (0, s.jsxs)("div", {
                                  className: r3.tl,
                                  children: [
                                      (0, s.jsx)(p.E, {
                                          variant: "body-sm/normal",
                                          color: "text-subtle",
                                          className: r3.YW,
                                          children: x ? Y.intl.string(Y.t.kx6pEG) : Y.intl.string(Y.t.pDE7Gb),
                                      }),
                                      (0, s.jsx)(rJ.G7, {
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
                                                      className: r3.wK,
                                                      children: (0, s.jsxs)(rW.A, {
                                                          children: [
                                                              (0, s.jsx)(p.E, {
                                                                  className: r3.__invalid_showMoreEmojisLabel,
                                                                  variant: "body-xs/normal",
                                                                  color: "none",
                                                                  children: Y.intl.string(Y.t.vtH5hn),
                                                              }),
                                                              (0, s.jsx)(rY.ChevronSmallDownIcon, {
                                                                  size: "md",
                                                                  color: "currentColor",
                                                                  className: o()(r3.ZB, { [r3.cP]: !I }),
                                                              }),
                                                          ],
                                                      }),
                                                  }),
                                                  I &&
                                                      (0, s.jsx)(rW.A, {
                                                          wrap: rW.A.Wrap.WRAP,
                                                          align: rW.A.Align.START,
                                                          justify: rW.A.Justify.START,
                                                          className: r3.LX,
                                                          children: e.map((e) =>
                                                              (0, s.jsx)(
                                                                  tw.m,
                                                                  {
                                                                      text: e.name,
                                                                      ...rG.Uk,
                                                                      children: (0, s.jsx)(
                                                                          "div",
                                                                          {
                                                                              className: o()(r3.Th, {
                                                                                  [r2.vT]: null != v && v !== e.id,
                                                                              }),
                                                                              onMouseEnter: () => {
                                                                                  C(e.id);
                                                                              },
                                                                              onMouseLeave: () => {
                                                                                  C(null);
                                                                              },
                                                                              children: (0, s.jsx)(rH.A, {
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
        : (0, s.jsx)(rG.Y0, { className: r2.v0 });
}
function r8(e) {
    let { channel: t, closePopout: n, sticker: i } = e;
    return (0, s.jsx)(rz.l, {
        "aria-label": i.name,
        children: (0, s.jsx)(rG.Uq, {
            className: r2.Bm,
            children: (0, s.jsx)(r6, {
                sticker: i,
                description: Y.intl.format(Y.t.hGWuxU, {
                    openPremiumSettings: () => {
                        (n(), r5(t));
                    },
                }),
            }),
        }),
    });
}
let r7 = function (e) {
    let { renderableSticker: t, channel: n, closePopout: i, refreshPositionKey: l } = e,
        [r, a] = (0, rw.Zq)(t, !0);
    return null != r && (0, sL.FD)(r)
        ? (0, s.jsx)(r4, { sticker: r, closePopout: i, channel: n, refreshPositionKey: l })
        : null != r && (0, sL.Xw)(r)
          ? (0, s.jsx)(r9, { sticker: r, channel: n, closePopout: i, refreshPositionKey: l })
          : a
            ? (0, s.jsx)(r8, { channel: n, closePopout: i, sticker: t })
            : (0, s.jsx)(rG.Y0, {});
};
var ae = n(751686);
let at = (0, rU.xI)(rM.A.STICKERS_CONSTANTS_STICKER_DIMENSION),
    an = (e) => {
        let { renderableSticker: t, channel: n, isInteracting: i } = e,
            l = r.useRef(null),
            [a, o] = r.useState(!0),
            [d, c] = r.useState(String(Date.now())),
            [u] = (0, rw.Zq)(t, i),
            { analyticsLocations: m } = (0, x.Ay)(f.A.STICKER_MESSAGE),
            h = (0, s.jsxs)("span", {
                className: ae.Zl,
                children: [
                    (0, s.jsx)(rP.StickerSmallIcon, { size: "xs", color: "currentColor", className: ae.lA }),
                    (u ?? t).name,
                ],
            });
        return (0, s.jsx)(x.f5, {
            value: m,
            children: (0, s.jsx)("div", {
                className: ae.be,
                children: (0, s.jsx)(rO.Y, {
                    align: "center",
                    animation: rO.Y.Animation.TRANSLATE,
                    positionKey: d,
                    onRequestClose: () => {
                        o(!0);
                    },
                    renderPopout: (e) =>
                        (0, s.jsx)(r7, {
                            ...e,
                            renderableSticker: t,
                            channel: n,
                            refreshPositionKey: () => c(String(Date.now())),
                        }),
                    targetElementRef: l,
                    children: (e) => {
                        let { onClick: n } = e;
                        return (0, s.jsx)(tw.m, {
                            ...rG.Uk,
                            shouldShow: a,
                            __unsupportedReactNodeAsText: (0, rD.yR)(h),
                            "aria-label": !1,
                            onTooltipShow: () => {
                                var e;
                                null != (e = u) &&
                                    ie.Ay.trackWithMetadata(es.HAw.EXPRESSION_TOOLTIP_VIEWED, {
                                        type: nb.e.STICKER_IN_MESSAGE_HOVER,
                                        expression_id: e.id,
                                        expression_name: e.name,
                                        is_animated: (0, rB.Tw)(e.format_type),
                                        is_custom: (0, rB.zN)(e.type),
                                    });
                            },
                            children: (0, s.jsx)(eL.D, {
                                innerRef: l,
                                className: ae.q7,
                                onClick: (e) => {
                                    (o(!a), n(e));
                                },
                                tag: "span",
                                children: (0, s.jsx)(rH.A, { isInteracting: i, size: at, sticker: u ?? t }),
                            }),
                        });
                    },
                }),
            }),
        });
    };
var ai = n(406704),
    al = n(531142),
    as = n(140735),
    ar = n(442433),
    aa = n(143413),
    ao = n(321045),
    ad = n(456874),
    ac = n(707539),
    au = n(80682),
    am = n(448368),
    ah = n(943220);
n(838541);
let ag = { formatInline: !0, allowLinks: !0 };
function ap(e) {
    let { message: t, channel: n } = e,
        { isBlocked: i, isIgnored: l } = (0, u.cf)(
            [M.A],
            () => ({ isBlocked: M.A.isBlockedForMessage(t), isIgnored: M.A.isIgnoredForMessage(t) }),
            [t],
        ),
        a = r.useMemo(() => ({ [n.guild_id]: [t.author.id] }), [n.guild_id, t.author.id]);
    (0, au.Eq)(a, "ThreadMessageAccessoryMessage");
    let { content: o } = (0, iw.A)(t, ag),
        d = null != t.content && "" !== t.content ? o : null,
        c = (0, rL.IL)(n);
    return (0, s.jsxs)("div", {
        className: sq.up,
        children: [
            (0, s.jsx)("img", { alt: "", src: t.author.getAvatarURL(n.guild_id, 16), className: sq.FJ }),
            (0, s.jsx)(ah.A, { message: t, channel: n, compact: !0 }),
            (0, s.jsx)("div", {
                className: sq.Au,
                children: c
                    ? (0, s.jsx)("span", { className: sq.dp, children: Y.intl.string(Y.t["5uaI/7"]) })
                    : (function (e, t, n, i) {
                          let {
                              contentPlaceholder: l,
                              renderedContent: r,
                              leadingIcon: a,
                              trailingIcon: o,
                          } = (0, am.o)(e, t, n, i, sq.tP, {
                              trailingIconClass: sq._v,
                              leadingIconClass: sq.a5,
                              iconSize: 20,
                          });
                          return (0, s.jsxs)(s.Fragment, {
                              children: [a, r ?? (0, s.jsx)("span", { className: sq.dp, children: l }), o],
                          });
                      })(t, d, i, l),
            }),
        ],
    });
}
var aA = n(747926),
    af = n(650583),
    ax = n(77462);
function aI(e) {
    let { message: t, compact: n } = e,
        i = (0, u.bG)([L.A], () => L.A.getChannel(iF.default.castMessageIdAsChannelId(t.id)));
    return null == i ? null : (0, s.jsx)(aE, { channel: i, compact: n, isSystemMessage: (0, aa.A)(t) });
}
function aE(e) {
    var t;
    let i,
        l,
        r,
        { channel: a, compact: d, isSystemMessage: c } = e,
        m = (0, iH.Ay)(a),
        h = (0, u.bG)([ad.A], () => ad.A.getCount(a.id)),
        g =
            ((t = a),
            (i = (0, u.bG)([ad.A], () => ad.A.getMostRecentMessage(t.id))),
            (l = (0, u.bG)([ad.A], () => ad.A.getCount(t.id))),
            (r = (0, ac.JO)(t)),
            t.threadMetadata?.archived
                ? Y.intl.string(Y.t.ZTo4HS)
                : null == l || 0 === l
                  ? Y.intl.string(Y.t.HYtNyE)
                  : null == i
                    ? (0, s.jsxs)(s.Fragment, {
                          children: [
                              (0, s.jsx)("span", { children: Y.intl.string(Y.t.ZTo4HS) }),
                              (0, s.jsx)("span", { className: ax.vE, children: (0, ac.aK)(r) }),
                          ],
                      })
                    : (0, s.jsxs)(s.Fragment, {
                          children: [
                              (0, s.jsx)(ap, { message: i, channel: t }),
                              (0, s.jsx)("span", { className: ax.vE, children: (0, ac.aK)(r) }),
                          ],
                      })),
        A = null != h && h > 0;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)("div", { className: o()(ax.GI, { [ax.E]: !d, [ax.E_]: c }) }),
            (0, s.jsx)(eL.D, {
                onClick: function (e) {
                    (e.stopPropagation(), (0, aA.JA)(a, e.shiftKey));
                },
                onKeyDown: function (e) {
                    e.stopPropagation();
                    let t = !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey,
                        n = e.shiftKey && !(e.altKey || e.ctrlKey || e.metaKey);
                    (e.key === af.dh.SPACE || e.key === af.dh.ENTER) &&
                        (e.preventDefault(), (t || n) && (0, aA.JA)(a, n));
                },
                onContextMenu: function (e) {
                    (0, ar.L3)(e, async () => {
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
                "aria-roledescription": Y.intl.string(Y.t["8ipxiY"]),
                className: o()(ax.kL, { [ax.og]: c }),
                children: (0, s.jsxs)(al.R, {
                    children: [
                        (0, s.jsxs)("div", {
                            className: ax.kq,
                            children: [
                                (0, s.jsx)(as.A, { children: Y.intl.string(Y.t["7Xm5QI"]) }),
                                (0, s.jsx)(p.E, {
                                    variant: "body-sm/semibold",
                                    color: "text-strong",
                                    tag: "span",
                                    className: ax.UU,
                                    children: m,
                                }),
                                (0, s.jsx)("span", {
                                    className: ax.lO,
                                    "aria-hidden": !A,
                                    children: (0, ao.ub)(h, a.id),
                                }),
                            ],
                        }),
                        (0, s.jsx)(p.E, {
                            variant: "body-sm/normal",
                            "aria-hidden": !0,
                            lineClamp: 1,
                            color: "text-default",
                            className: ax.sb,
                            children: g,
                        }),
                    ],
                }),
            }),
        ],
    });
}
var av = n(851767),
    aC = n(215530),
    a_ = n(562153),
    aj = n(183555),
    aN = n(527212),
    ay = n(391210),
    ab = n(249790),
    aT = n(254828),
    aS = n(783123),
    ak = n(213994),
    aR = n(753504);
function aL(e) {
    let { userId: t, guildId: n, channelId: i, messageId: l, onReveal: r } = e,
        a = (0, u.bG)([O.default], () => O.default.getUser(t)),
        o = (0, u.bG)([M.A], () => M.A.isBlocked(t)),
        d = a_.Ay.useName(n, i, a),
        c = (0, aN.Ay)(t, n),
        [m, h] = (0, ay.A)(),
        { analyticsLocations: g } = (0, x.Ay)(o ? f.A.BLOCKED_PROFILE_EMBED : f.A.IGNORED_PROFILE_EMBED),
        A = (0, aj.pb)({ layout: "EMBED", userId: t, guildId: n, channelId: i, messageId: l });
    return null == a
        ? null
        : (0, s.jsx)(x.f5, {
              value: g,
              children: (0, s.jsx)(aj.of, {
                  value: A,
                  fetchStartedAt: c?.fetchStartedAt,
                  fetchEndedAt: c?.fetchEndedAt,
                  isLoaded: c?.isLoaded === !0 && m,
                  children: (0, s.jsx)(ak.A, {
                      user: a,
                      displayProfile: null,
                      size: "sm",
                      className: aR.k,
                      containerRef: h,
                      headingText: Y.intl.formatToPlainString(Y.t["8yRya1"], { name: d }),
                      children: (0, s.jsxs)(i3.B, {
                          align: "center",
                          gap: 16,
                          children: [
                              (0, s.jsxs)(i3.B, {
                                  align: "center",
                                  gap: 8,
                                  children: [
                                      (0, s.jsx)(ab.A, { user: a, guildId: n }),
                                      (0, s.jsx)(e6.D, {
                                          variant: "heading-lg/semibold",
                                          children: Y.intl.string(Y.t.b33pLD),
                                      }),
                                      (0, s.jsx)(p.E, {
                                          variant: "body-sm/medium",
                                          children: Y.intl.format(o ? Y.t["8F+WNz"] : Y.t["/cZp5s"], { username: d }),
                                      }),
                                  ],
                              }),
                              (0, s.jsxs)(i3.B, {
                                  align: "center",
                                  gap: 8,
                                  children: [
                                      (0, s.jsx)(aS.A, { isBlocked: o, onClick: r }),
                                      (0, s.jsx)(aT.A, { userId: t, onClick: r }),
                                  ],
                              }),
                          ],
                      }),
                  }),
              }),
          });
}
var aM = n(702422),
    aP = (((i = {}).NO_USER_RECORD = "NO_USER_RECORD"), (i.RENDER_ERROR = "RENDER_ERROR"), i);
function aO(e) {
    let { userId: t, reason: n, guildId: i, channelId: l, errorStatus: s } = e;
    ie.Ay.trackWithMetadata(es.HAw.USER_PROFILE_EMBED_RENDER_FAILED, {
        linked_user_id: t,
        failure_reason: n,
        error_status: s,
        guild_id: i ?? void 0,
        channel_id: l ?? void 0,
    });
}
function aD(e) {
    let { userId: t, guildId: n, channelId: i, messageId: l } = e,
        [a, o] = (0, aC.A)(t),
        d = r.useRef(!1),
        c = (0, u.bG)(
            [O.default, av.A],
            () => {
                if (av.A.isFetchingProfile(t, n ?? void 0) || null != O.default.getUser(t)) return null;
                let e = av.A.getUserProfile(t);
                return (e?.fetchEndedAt ?? 0) > 0 ? aP.NO_USER_RECORD : null;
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
                aO({
                    userId: t,
                    reason: c,
                    guildId: n,
                    channelId: i,
                    errorStatus: av.A.getUserProfile(t)?.fetchError?.status,
                }));
        }, [c, t, n, i]));
    let h = r.useCallback((e) => {
            null != e && d.current && ((d.current = !1), e.focus());
        }, []),
        g = r.useCallback(() => {
            ((d.current = !0), o());
        }, [o]);
    return a
        ? (0, s.jsx)(aL, { userId: t, guildId: n, channelId: i, messageId: l, onReveal: g })
        : (0, s.jsx)(aM.G, { userId: t, guildId: n, channelId: i, messageId: l, headingRef: h });
}
class aG extends r.Component {
    state = { hasError: !1 };
    static getDerivedStateFromError() {
        return { hasError: !0 };
    }
    componentDidCatch(e) {
        (ni.A.captureException(e),
            aO({
                userId: this.props.userId,
                reason: aP.RENDER_ERROR,
                guildId: this.props.guildId,
                channelId: this.props.channelId,
            }));
    }
    render() {
        return this.state.hasError ? null : this.props.children;
    }
}
function aU(e) {
    let { userId: t, guildId: n, channelId: i, messageId: l } = e;
    return (0, s.jsx)(aG, {
        userId: t,
        guildId: n,
        channelId: i,
        children: (0, s.jsx)(aD, { userId: t, guildId: n, channelId: i, messageId: l }),
    });
}
var aw = n(383233),
    aB = n(834942),
    aH = n(644447),
    aV = n(659674),
    aF = n(998218),
    az = n(320889),
    aY = n(294520),
    aK = n(432005),
    aW = n(863439),
    aZ = n(707985),
    aJ = n(597798),
    aX = n(265422),
    aq = n(877126);
function a$(e) {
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
                (0, aX.i)(t.id, n.id),
                aJ.default.selectVoiceChannel(n.id));
        }, [i, t, n, l, a]),
        d = (0, s.jsx)(i7.A.Channel, { channel: n });
    return (0, s.jsx)(i7.A, {
        children: (0, s.jsxs)(i7.A.Body, {
            children: [
                (0, s.jsxs)("div", {
                    className: sn.iH,
                    children: [
                        (0, s.jsx)(i7.A.Icon, { guild: t }),
                        (0, s.jsx)(i7.A.Info, {
                            title: d,
                            onClick: o,
                            children: (0, s.jsxs)("span", {
                                className: sn.FA,
                                children: [
                                    Y.intl.format(Y.t["2wimj5"], { guildName: t.name }),
                                    (0, s.jsx)("span", {
                                        className: sn.E3,
                                        children: (0, s.jsx)(aq.A, { guild: t, isBannerVisible: !1 }),
                                    }),
                                ],
                            }),
                        }),
                    ],
                }),
                (0, s.jsx)("div", {
                    className: sn.UD,
                    children: (0, s.jsx)(eh.$, {
                        fullWidth: !0,
                        onClick: o,
                        variant: "active",
                        text: n.isGuildStageVoice() ? Y.intl.string(Y.t["7vb2cc"]) : Y.intl.string(Y.t["96ANUN"]),
                    }),
                }),
            ],
        }),
    });
}
function aQ(e) {
    let { code: t, message: n } = e,
        [i, l] = t.split("/"),
        r = L.A.getChannel(l),
        a = io.A.getGuild(i);
    return null != r && r.isGuildVocal() && null != a && te.A.can(es.xBc.VIEW_CHANNEL, r) && te.A.can(es.xBc.CONNECT, r)
        ? (0, s.jsx)(a$, { guild: a, channel: r, message: n })
        : null;
}
var a0 = n(789645),
    a1 = n(911408),
    a2 = n(953756),
    a3 = n(564107),
    a5 = n(216763),
    a6 = n(359886);
function a4(e) {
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
        [m, h] = (0, a2.zn)();
    return 0 === t.length
        ? null
        : (0, s.jsx)(a3.N, {
              gifAutoPlay: i,
              getGifFavButton: l,
              getOnMediaItemContextMenu: r,
              shouldHideMediaOptions: a,
              enabledContentHarmTypeFlags: d,
              children: (0, s.jsx)(a1.f5, {
                  message: n,
                  shouldDisableInteractiveComponents: !0,
                  children: (0, s.jsx)(a2.O7.Root, {
                      containerInnerWidth: h,
                      children: (0, s.jsx)("div", {
                          style: { width: "100%" },
                          ref: m,
                          children: (0, s.jsx)(a2.O7.AutoMeasuredNestedContainer, {
                              children: (e) =>
                                  (0, s.jsxs)("div", {
                                      ref: e,
                                      "aria-hidden": u,
                                      className: o()(a5.O0, a6.k, a6.z, { [a5.dK]: u }),
                                      children: [
                                          null != c &&
                                              (0, s.jsx)(eL.D, {
                                                  focusProps: { offset: { bottom: 4 } },
                                                  className: a5.PP,
                                                  onClick: c,
                                                  "aria-label": Y.intl.string(Y.t.GT3fNz),
                                                  children: (0, s.jsx)(a0.XSmallIcon, {
                                                      size: "xs",
                                                      color: "currentColor",
                                                  }),
                                              }),
                                          (0, so.fD)(t),
                                      ],
                                  }),
                          }),
                      }),
                  }),
              }),
          });
}
var a9 = n(451988),
    a8 = n(261958),
    a7 = n(212245),
    oe = n(775602),
    ot = n(211449),
    on = n(550151),
    oi = n(392054),
    ol = n(853390),
    os = n(290863),
    or = n(811024),
    oa = n(487887),
    oo = n(555375);
let od = r.memo((e) => {
    let { start: t } = e,
        [n, i] = r.useState(0),
        l = (0, sC.j)(),
        s = (0, u.bG)([oe.Ay], () => oe.Ay.useReducedMotion),
        a = !1 === l || s;
    return (
        r.useEffect(() => {
            let e = new a9.IX();
            return (
                e.start(a ? 15 * np.A.Millis.SECOND : np.A.Millis.SECOND, () => {
                    i((new Date().getTime() - t) / np.A.Millis.SECOND);
                }),
                () => e.stop()
            );
        }, [a, t]),
        (0, ol.fU)(n)
    );
});
od.displayName = "ActivityRuntimeCounter";
let oc = r.memo(function (e) {
    let t,
        { application: n, channelId: i, guildId: l, message: a } = e,
        { analyticsLocations: d } = (0, x.Ay)(f.A.ACTIVITY_INSTANCE_EMBED),
        c = (0, a7.p)(),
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
                    .filter(lL.Vq),
            [v],
        ),
        _ = (0, u.bG)(
            [os.A],
            () => {
                if (null == v) return null;
                for (let e of v) {
                    let t = os.A.findActivity(e, (e) => e.application_id === n.id);
                    if (null != t) return t;
                }
                return null;
            },
            [n.id, v],
        ),
        j = _?.details,
        y = r.useMemo(() => {
            let e = new lX.Ay(n);
            return (null == e.embeddedActivityConfig && (e.embeddedActivityConfig = oa.Gl), e);
        }, [n]),
        b = (0, on.vG)({ userId: g, channelId: i, application: y }),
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
                                text: s ? Y.intl.string(Y.t.RscU7I) : Y.intl.string(Y.t.sqe0hj),
                                tooltip: void 0,
                            },
                            a = (0, or.pE)(l);
                        if (null != t && null != i && t.launchId === i.launchId)
                            return { ...r, disabled: !0, text: Y.intl.string(Y.t.DPfdsq), tooltip: void 0 };
                        if (s) return { ...r, disabled: !a, tooltip: a ? void 0 : Y.intl.string(Y.t.f41E1g) };
                        if (null != n && n !== on.Gy.CAN_JOIN) {
                            let e;
                            switch (n) {
                                case on.Gy.NO_USE_EMBEDDED_ACTIVITIES_PERMISSION:
                                    e = Y.intl.string(Y.t.hHGrWz);
                                    break;
                                case on.Gy.ACTIVITY_AGE_GATED:
                                    e = Y.intl.string(Y.t["4WuFRE"]);
                                    break;
                                case on.Gy.CHANNEL_CONTENT_GATED:
                                    e = Y.intl.string(Y.t.pKLV22);
                                    break;
                                case on.Gy.ACTIVITIES_FEATURE_NOT_ENABLED_FOR_OS:
                                    e = Y.intl.string(Y.t.uGDCcw);
                                    break;
                                case on.Gy.ACTIVITY_NOT_SUPPORTED_ON_OS:
                                    e = Y.intl.string(Y.t.UXoQTp);
                                    break;
                                case on.Gy.CHANNEL_FULL:
                                    e = Y.intl.string(Y.t.rZfiNq);
                                    break;
                                case on.Gy.NO_CHANNEL_CONNECT_PERMISSION:
                                    e = Y.intl.string(Y.t.w5SAps);
                                    break;
                                case on.Gy.NO_CHANNEL:
                                case on.Gy.NO_GUILD:
                                case on.Gy.NO_USER:
                                case on.Gy.IS_AFK_CHANNEL:
                                    e = Y.intl.string(Y.t.Etp6uI);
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
        P = S.disabled ? Y.intl.string(Y.t.JBnc7N) : Y.intl.string(Y.t.cX9uLZ),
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
    let z = C.length,
        K = _?.timestamps?.start ?? _?.created_at,
        J = (function (e) {
            let { activity: t, activityUsersCount: n } = e;
            switch (t?.type) {
                case B.$.STREAMING:
                    return { text: Y.intl.formatToPlainString(Y.t.tyCw2q, { count: n }), Icon: H.ScreenStreamIcon };
                case B.$.LISTENING:
                    return { text: Y.intl.formatToPlainString(Y.t["2l8yka"], { count: n }), Icon: V.MusicIcon };
                default:
                    return { text: Y.intl.formatToPlainString(Y.t.yJj035, { count: n }), Icon: F.GameControllerIcon };
            }
        })({ activity: _, activityUsersCount: z }),
        X = [
            {
                label: S.text,
                trackingArea: Z.kY.PLAY,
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
                                  commandOrigin: oi.iw.ACTIVITY_INSTANCE_EMBED,
                              })
                            : await (0, ot.A)({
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
        header: Y.intl.string(Y.t.pkq6Vq),
        title: n.name,
        iconSrc: U,
        info: (0, s.jsx)("div", {
            className: oo.QR,
            children: T
                ? (0, s.jsx)(p.E, { variant: "body-xs/medium", color: "none", children: P })
                : (0, s.jsxs)(s.Fragment, {
                      children: [
                          null != j &&
                              (0, s.jsxs)("div", {
                                  className: oo.oL,
                                  children: [
                                      null != K &&
                                          (0, s.jsxs)("div", {
                                              className: oo.DT,
                                              children: [
                                                  (0, s.jsx)("div", {
                                                      className: oo.y9,
                                                      children: (0, s.jsx)(J.Icon, {
                                                          size: "xxs",
                                                          color: "currentColor",
                                                      }),
                                                  }),
                                                  (0, s.jsx)(p.E, {
                                                      variant: "body-xs/medium",
                                                      color: "none",
                                                      children: (0, s.jsx)(od, { start: K }),
                                                  }),
                                              ],
                                          }),
                                      (0, s.jsxs)("div", {
                                          className: o()(oo.DT, oo.PK),
                                          children: [
                                              (0, s.jsx)("div", {
                                                  children: (0, s.jsx)(a8.PaperIcon, {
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
                          z > 0 && (0, s.jsx)(W, { activityUsers: C, guildId: l, activityText: J.text }),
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
var ou = n(376767),
    om = n(439401),
    oh = n(657044),
    og = n(597770),
    op = n(863574),
    oA = n(707606),
    of = n(456412),
    ox = n(86379),
    oI = n(242874),
    oE = n(153626);
let ov = (0, re.mj)({
    name: "2026-10-dm-gift-back-button",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var oC = n(620301),
    o_ = n(499454),
    oj = n(635676),
    oN = n(928550),
    oy = n(30793),
    ob = n(189081);
function oT(e) {
    let { color: t = "currentColor", foreground: n, ...i } = e;
    return (0, s.jsx)("svg", {
        ...(0, l9.A)(i),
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
var oS = n(292702),
    ok = n(45938),
    oR = n(615396),
    oL = n(561028),
    oM = n(820284),
    oP = n(674378),
    oO = n(598429),
    oD = n(979604);
function oG(e) {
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
        A = (0, u.bG)([ob.A], () => ob.A.getActiveLibraryApplication(t.id)),
        f = null != A ? A.sku.id : null,
        x = null != f ? f : t.primarySkuId,
        I = (0, u.bG)([ew.A], () => null != x && !ew.A.didFetchingSkuFail(x));
    return null != A && (0, oP.XZ)(A)
        ? (0, s.jsx)(oD.A, { ...p, playButtonVariant: l, libraryApplication: A, source: m })
        : I
          ? (0, s.jsx)("div", { children: "deprecated!" })
          : (0, s.jsx)(oO.A, { ...p, variant: l, hideNotLaunchable: a, applicationId: t.id });
}
function oU(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    if (!e.available) return Y.intl.string(Y.t.RWouSQ);
    if (e.premium && !n) return Y.intl.string(Y.t["QGUSz/"]);
    let i = e.getPrice(null, t);
    if (null != i)
        if (i.amount > 0) return (0, tq.$g)(i.amount, i.currency);
        else return Y.intl.string(Y.t.QQsaCc);
    return Y.intl.string(Y.t.RWouSQ);
}
var ow = n(176140),
    oB =
        (((l = oB || {})[(l.DIRECTORY_HERO = 1)] = "DIRECTORY_HERO"),
        (l[(l.DIRECTORY_TILE = 2)] = "DIRECTORY_TILE"),
        (l[(l.DIRECTORY_SEARCH = 3)] = "DIRECTORY_SEARCH"),
        (l[(l.LISTING = 4)] = "LISTING"),
        (l[(l.EMBED = 5)] = "EMBED"),
        l);
function oH(e) {
    let { className: t } = e;
    return (0, s.jsxs)("div", {
        className: o()(ow.nM, t),
        children: [
            (0, s.jsx)(oh.InventoryIcon, { size: "md", color: "currentColor", className: ow.Kk }),
            Y.intl.string(Y.t["7eicAO"]),
        ],
    });
}
function oV(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsxs)("div", {
        className: o()(ow.nM, n),
        children: [(0, s.jsx)(tg.NitroWheelIcon, { size: "md", color: "currentColor", className: ow.Kk }), oU(t)],
    });
}
function oF(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsx)("div", { className: o()(ow.EQ, n), children: t.getDisplaySalePercentage() });
}
function oz(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsx)("div", { className: o()(ow.I8, n), children: oU(t, !1) });
}
function oY(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsx)("div", { className: n, children: oU(t) });
}
function oK(e) {
    let { sku: t, className: n } = e;
    return (0, s.jsxs)("div", {
        className: o()(ow.nM, n),
        children: [(0, s.jsx)(oF, { sku: t }), (0, s.jsx)(oz, { sku: t }), (0, s.jsx)(oY, { sku: t })],
    });
}
function oW(e) {
    let { className: t } = e;
    return (0, s.jsx)("div", { className: t, children: Y.intl.string(Y.t.QQsaCc) });
}
class oZ extends r.PureComponent {
    static Types = oB;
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
                return (0, s.jsx)(oW, { className: o()(t, n) });
            case 1:
                return (0, s.jsx)(oH, { className: o()(t, n) });
            case 3:
                return (0, s.jsx)(oV, { sku: i, className: o()(t, n) });
            case 2:
                return (0, s.jsx)(oK, { sku: i, className: o()(t, n) });
            default:
                return (0, s.jsx)(oY, { className: o()(t, n), sku: i });
        }
    }
    renderDirectoryHero(e) {
        let { className: t, sku: n } = this.props;
        switch (e) {
            case 5:
                return (0, s.jsx)(oW, { className: t });
            case 3:
                return (0, s.jsx)(oV, { sku: n, className: o()(ow.OB, t) });
            case 2:
                return (0, s.jsx)(oK, { sku: n, className: o()(ow.dk, t) });
            default:
                return (0, s.jsx)(oY, { className: o()(ow.dk, t), sku: n });
        }
    }
    renderListing(e) {
        let t,
            { className: n, sku: i } = this.props;
        switch (e) {
            case 5:
                t = (0, s.jsx)(oW, {});
                break;
            case 2:
                t = (0, s.jsxs)(r.Fragment, {
                    children: [
                        (0, s.jsxs)("div", {
                            className: ow.nM,
                            children: [(0, s.jsx)(oY, { sku: i }), (0, s.jsx)(oF, { sku: i })],
                        }),
                        (0, s.jsx)(oz, { sku: i }),
                    ],
                });
                break;
            default:
                t = (0, s.jsx)(oY, { sku: i });
        }
        return (0, s.jsx)("div", { className: o()(ow.IH, n), children: t });
    }
    render() {
        let e = this.getState();
        if (null == e) return null;
        switch (this.props.type) {
            case 1:
                return this.renderDirectoryHero(e);
            case 2:
                return this.renderGeneric(e, ow.Pl);
            case 3:
                return this.renderGeneric(e, ow.jh);
            case 4:
                return this.renderListing(e);
            case 5:
                return this.renderGeneric(e, ow.bk);
            default:
                throw Error("Invalid Price Unit Type");
        }
    }
}
var oJ = n(301568);
let oX = {
    [es.uje.WINDOWS]: {
        icon: function (e) {
            let { width: t = 24, height: n = 24, color: i = "currentColor", foreground: l, ...r } = e;
            return (0, s.jsx)("svg", {
                ...(0, l9.A)(r),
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
        getLabel: () => Y.intl.string(Y.t["0/xHFO"]),
    },
    [es.uje.MACOS]: {
        icon: function (e) {
            let { width: t = 24, height: n = 24, color: i = "currentColor", foreground: l, ...r } = e;
            return (0, s.jsx)("svg", {
                ...(0, l9.A)(r),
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
        getLabel: () => Y.intl.string(Y.t.E4u4n5),
    },
    [es.uje.LINUX]: {
        icon: function (e) {
            let { width: t = 24, height: n = 24, color: i = "currentColor", foreground: l, ...r } = e;
            return (0, s.jsx)("svg", {
                ...(0, l9.A)(r),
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
        getLabel: () => Y.intl.string(Y.t.tcawo3),
    },
};
function oq(e) {
    let { operatingSystem: t, className: n } = e,
        i = oX[t];
    if (null == i) throw Error(`Unexpected operating system: ${t}`);
    let l = i.icon;
    return (0, s.jsx)(tw.m, { text: i.getLabel(), children: (0, s.jsx)(l, { className: n }) });
}
function o$(e) {
    let { systems: t, className: n, iconClassName: i } = e;
    return (0, s.jsx)("div", {
        className: o()(oJ.I, n),
        children: t.map((e) => (0, s.jsx)(oq, { operatingSystem: e, className: o()(oJ.A, i) }, e)),
    });
}
var oQ = n(198985);
let o0 = function (e) {
    let { className: t } = e;
    return (0, s.jsx)("div", {
        className: o()(oQ.T, t),
        children: (0, s.jsx)("span", { className: oQ.Q, children: Y.intl.string(Y.t["14lP0W"]) }),
    });
};
var o1 = n(992856);
let o2 = function (e) {
    let { className: t } = e;
    return (0, s.jsx)("div", {
        className: o()(o1.T, t),
        children: (0, s.jsx)("span", { className: o1.Q, children: Y.intl.string(Y.t["8IfYqa"]) }),
    });
};
var o3 = n(615300),
    o5 = n(628274),
    o6 = n(358618),
    o4 = n(983851),
    o9 = n(910915),
    o8 = n(607470),
    o7 = n(856328);
class de extends r.Component {
    _animatedValue = new o3.A.Value(1);
    state = { imageLoadError: !1, imageLoading: !0 };
    componentWillEnter = (e) => {
        (this._animatedValue.setValue(0), o3.A.timing(this._animatedValue, { toValue: 1, duration: 400 }).start(e));
    };
    componentWillLeave = (e) => {
        o3.A.timing(this._animatedValue, { toValue: 0, duration: 400 }).start(e);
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
        return (0, s.jsx)(o3.A.img, {
            className: o()({ [o7.YC]: i }, t),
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
            ? (0, s.jsx)(o3.A.div, { className: o()(o7.gn, e), style: this.getImageStyle(), children: t })
            : (0, s.jsxs)(o3.A.div, {
                  className: o()(l ? o7.g4 : null, e),
                  style: this.getImageStyle(),
                  children: [
                      l
                          ? (0, s.jsx)(tH.y, {
                                className: o7.u1,
                                itemClassName: o7.$N,
                                type: tH.y.Type.PULSING_ELLIPSIS,
                                animated: !0,
                            })
                          : null,
                      this.renderMedia(),
                  ],
              });
    }
}
class dt extends r.Component {
    state = { currentIndex: 0, videoLoadError: !1, videoLoaded: !1 };
    _video = r.createRef();
    videoTimeout = new a9.Ep();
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
            m = a ? o6.VoiceXIcon : o4.VoiceNormalIcon;
        return (0, s.jsxs)(r.Fragment, {
            children: [
                lZ.Fr
                    ? null
                    : (0, s.jsx)(o8.A, {
                          className: o()(o7.Yi, d),
                          muted: a,
                          loop: !0,
                          preload: "none",
                          ref: this._video,
                          onLoadedMetadata: this.handleVideoLoaded,
                          onError: this.handleVideoError,
                          children: (0, s.jsx)("source", { src: t, type: "video/mp4" }),
                      }),
                (0, s.jsx)(o5.F, {
                    children: l && e ? null : (0, s.jsx)(de, { className: o()(o7.NB, c), src: n, title: i }, 0),
                }),
                (0, s.jsx)(eL.D, {
                    className: o()(o7.b4, { [o7.HY]: l && e, [o7.Hy]: null != u }),
                    onClick: this.handleToggleMute,
                    children: l && e ? (0, s.jsx)(m, { className: o7.i2 }) : null,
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
            ? (0, s.jsx)(de, { className: o()(o7.Yi, l), src: e[r], title: n }, r)
            : (0, s.jsx)(de, { className: o()(o7.Yi, l), src: t, title: n }, "image");
    };
    renderTypeImage() {
        let { playing: e, slideImages: t, image: n, title: i, splashClassName: l } = this.props;
        return null == t
            ? (0, s.jsx)(de, { className: o()(o7.Yi, l), src: n, title: i }, "image")
            : (0, s.jsx)(o9.A, {
                  onInterval: this.nextItem,
                  interval: 2e3,
                  className: o7.mZ,
                  disable: !e,
                  children: (0, s.jsx)(o5.F, { children: this.renderSlideItem(t) }),
              });
    }
    render() {
        let { video: e, className: t, placeholder: n, renderMediaOverlay: i, playing: l } = this.props,
            { videoLoadError: r, videoLoaded: a } = this.state;
        return n
            ? (0, s.jsx)("div", { className: t })
            : (0, s.jsxs)("figure", {
                  className: o()(o7.__invalid_tileMedia, t),
                  children: [null == e || r ? this.renderTypeImage() : this.renderTypeVideo(), null != i && i(l && a)],
              });
    }
}
var dn = n(366523),
    di = n(622413),
    dl = n(435919);
class ds extends r.PureComponent {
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
                  className: dl.ED,
                  children: [
                      (0, s.jsx)(oZ, {
                          type: oZ.Types.DIRECTORY_TILE,
                          sku: t,
                          inLibrary: e,
                          className: r && i ? dl.ae : dl.Ek,
                      }),
                      (0, s.jsx)(o$, { systems: [es.uje.WINDOWS], className: dl.iD }),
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
        return (0, rv.bF)(l)
            ? (0, s.jsx)(dn.e, {
                  sku: l,
                  shape: "custom",
                  containerClassName: dl.A$,
                  backgroundImageClassName: dl.iZ,
                  foregroundImageClassName: dl.O7,
              })
            : (0, s.jsxs)(r.Fragment, {
                  children: [
                      (0, s.jsx)(dt, {
                          className: o()(dl.H1, { [dl.ZC]: a }),
                          video: null != d.previewVideo ? (0, iu.YE)(l.applicationId, d.previewVideo) : void 0,
                          image: null != d.thumbnail ? (0, iu.YE)(l.applicationId, d.thumbnail, 600) : void 0,
                          title: l.name,
                          playing: e,
                          muted: t,
                          placeholder: n,
                          onToggleMute: i,
                          splashClassName: dl.ZI,
                          splashPlaceholderClassName: dl.NB,
                      }),
                      l.exclusive
                          ? (0, s.jsx)(o2, { className: o()(dl.LJ, { [dl.V9]: e }) })
                          : l.isTheGameAwardsWinner
                            ? (0, s.jsx)(o0, { className: o()(dl.LJ, { [dl.V9]: e }) })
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
            d = o ? op.u : di.A;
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
var dr = n(587895),
    da = n(976150);
class dd extends r.Component {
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
            className: da.h,
            children: (0, s.jsx)(eh.$, {
                role: "link",
                variant: "active",
                size: "sm",
                text: Y.intl.string(Y.t["W+NB90"]),
                onClick: () => {
                    (0, rE.pX)(es.BVt.APPLICATION_STORE);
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
        return (0, s.jsx)(ds, {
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
        if (null != r) return (0, s.jsx)("div", { className: da.i, children: r() });
        if (null == n) return null;
        let a = null != n && n.primarySkuId === i,
            o = null != l && l.hasFlag(es.hM6.HIDDEN);
        return (0, s.jsxs)("div", {
            className: da.i,
            children: [
                !a || o
                    ? this.renderViewInStoreButton()
                    : (0, s.jsx)(oG, {
                          application: n,
                          disabledVariant: "primary",
                          size: "sm",
                          className: da.h,
                          source: es.ThZ.MESSAGE_EMBED,
                          onClick: this.handleActionButtonClick,
                      }),
                (t && !o) || e.premium ? null : (0, s.jsx)(oZ, { type: oZ.Types.EMBED, sku: e, inLibrary: !1 }),
            ],
        });
    };
    render() {
        let { sku: e, storeListing: t, width: n, fetchFailed: i, renderFallback: l } = this.props;
        return null == e || null == t
            ? i
                ? l()
                : (0, s.jsx)(op.W, { isHorizontal: n > 660 })
            : e.productLine === es.EZt.PREMIUM
              ? (0, s.jsx)(oM.A, {
                    section: es.JJy.APPLICATION_EMBED,
                    children: (0, s.jsx)(oL.N_, {
                        onClick: this.handleLinkClick,
                        to: es.BVt.APPLICATION_STORE,
                        onMouseEnter: this.handleMouseEnter,
                        onMouseLeave: this.handleMouseLeave,
                        children: this.renderApplicationTile(e, t),
                    }),
                })
              : (0, s.jsx)(oM.A, { section: es.JJy.APPLICATION_EMBED, children: this.renderApplicationTile(e, t) });
    }
}
let dc = [ew.A, ob.A, eB.A];
function du(e) {
    let { skuId: t } = e,
        n = ew.A.get(t),
        i = null != n ? dr.A.getApplication(n.applicationId) : null;
    return {
        sku: n,
        application: i,
        fetchFailed: ew.A.didFetchingSkuFail(t),
        inLibrary: null != n && ob.A.hasApplication(n.applicationId, n.applicationId, !0),
        storeListing: null != n ? eB.A.getForSKU(n.id) : null,
        libraryApplication: null != n ? ob.A.getLibraryApplication(n.applicationId, n.applicationId, !0) : null,
    };
}
let dm = (0, of.A)((0, oA.A)(dd)),
    dh = u.Ay.connectStores(dc, du)(dm),
    dg = (0, oA.A)(u.Ay.connectStores(dc, du)(dd));
var dp = n(67640),
    dA = n(866022);
function df(e) {
    let { onClick: t, libraryApplication: n } = e;
    return (0, s.jsxs)(eL.D, {
        className: dA.kP,
        onClick: t,
        children: [
            (0, s.jsx)(oh.InventoryIcon, { size: "md", color: "currentColor", className: dA.dy }),
            (0, s.jsx)("div", { children: n.isHidden() ? Y.intl.string(Y.t.Wi99Ro) : Y.intl.string(Y.t["+tXad7"]) }),
        ],
    });
}
let dx = {
        page: es.liQ.DM_CHANNEL,
        section: es.JJy.GIFT_CODE_EMBED,
        object: es.ZSU.BUTTON_CTA,
        objectType: es.btD.GIFT,
    },
    dI = (e) => {
        let { giftRecipient: t, isPrimary: n, onBeforeOpen: i } = e,
            { analyticsLocations: l } = (0, x.Ay)(f.A.GIFT_CODE_EMBED),
            { openGiftModal: a } = (0, oC.$)({
                giftRecipient: t,
                analyticsLocations: l,
                analyticsObject: dx,
                location: "gift-back-button",
            }),
            o = r.useCallback(
                (e) => {
                    (e.preventDefault(), e.stopPropagation(), i(), a());
                },
                [i, a],
            );
        return (0, s.jsx)("div", {
            className: dA.Kq,
            children: (0, s.jsx)(eh.$, {
                variant: n ? "primary" : "secondary",
                size: "sm",
                text: Y.intl.string(Y.t["8NN5eX"]),
                icon: og.GiftIcon,
                onClick: o,
            }),
        });
    };
class dE extends r.PureComponent {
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
    renderTitle = () => (this.props.isSelfGift ? Y.intl.string(Y.t.mT9B49) : Y.intl.string(Y.t.Vo5yHw));
    renderActions = () => {
        let { isSelfGift: e, giftBackButton: t } = this.props,
            n = e
                ? (0, s.jsx)(eh.$, {
                      variant: "primary",
                      size: "sm",
                      text: Y.intl.string(Y.t["jcSP+g"]),
                      onClick: this.handleViewInventory,
                  })
                : (0, s.jsx)(eh.$, {
                      variant: null != t ? "secondary" : "primary",
                      size: "sm",
                      text: Y.intl.string(Y.t.bUvv1f),
                      disabled: !0,
                  });
        return null != t ? (0, s.jsxs)(rW.A, { wrap: rW.A.Wrap.WRAP, className: dA.pF, children: [n, t] }) : n;
    };
    renderTagline = () =>
        this.isClientUpdateRequired
            ? Y.intl.string(Y.t.QXgO5w)
            : this.props.isSelfGift
              ? Y.intl.string(Y.t.eEM3dq)
              : Y.intl.string(Y.t.tB8S6u);
    render() {
        return (0, s.jsx)(op.u, {
            isHorizontal: this.isHorizontal,
            renderTitle: this.renderTitle,
            renderTagline: this.renderTagline,
            renderActions: this.renderActions,
        });
    }
}
class dv extends r.Component {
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
                ? (0, rE.pX)(es.BVt.APPLICATION_LIBRARY_SETTINGS)
                : (0, rE.pX)(es.BVt.APPLICATION_LIBRARY, { state: { applicationId: null != t ? t.id : void 0 } }));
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
        (0, o_.h)({ processedCode: n, channelContext: t, customGiftMessage: r, giftInfo: s });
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
            oS.A.launchGame(t.id));
    };
    handleEmbedClick = (e) => {
        let { giftCode: t, sku: n, skuApplication: i } = this.props;
        null != n && (0, rv.bF)(n) && null != i && null != i.guildId
            ? (e.preventDefault(),
              (0, rb.R)({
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
        let i = n && (0, oE.mn)(e) ? dp.default.P9ZU7b : Y.t.nZBvUR;
        return Y.intl.format(i, { hours: e.expiresAt.diff(sY()(), "h") });
    }
    renderTagline(e) {
        let t = this.renderBody(e),
            n = null != this.props.giftBackRecipient ? this.renderExpiration(e) : null;
        return null == n
            ? t
            : (0, s.jsxs)(s.Fragment, { children: [t, (0, s.jsx)("div", { className: dA.q0, children: n })] });
    }
    renderActions(e) {
        let { libraryApplication: t, giftBackRecipient: n } = this.props,
            i = null != n,
            l = i ? null : this.renderExpiration(e);
        return (0, s.jsxs)(rW.A, {
            justify: rW.A.Justify.BETWEEN,
            children: [
                (0, s.jsxs)(rW.A, {
                    wrap: i ? rW.A.Wrap.WRAP : rW.A.Wrap.NO_WRAP,
                    className: i ? dA.pF : void 0,
                    children: [
                        this.renderButton(e),
                        this.renderGiftBackButton(this.isGiftBackPrimary(e)),
                        null == t || e.isSubscription
                            ? null
                            : (0, s.jsx)(df, { onClick: this.handleViewLibrary, libraryApplication: t }),
                    ],
                }),
                (0, s.jsxs)(rW.A, {
                    align: rW.A.Align.END,
                    justify: rW.A.Justify.END,
                    className: dA.yu,
                    direction: rW.A.Direction.VERTICAL,
                    children: [
                        e.hasMultipleCopies ? (0, s.jsx)("div", { children: this.renderGiftCodeCopiesLeft(e) }) : null,
                        null != l ? (0, s.jsx)("div", { children: l }) : null,
                    ],
                }),
            ],
        });
    }
    renderGiftCodeCopiesLeft(e) {
        let t = e.isSubscription ? Y.t["4iHwKT"] : Y.t.YeLq88;
        return Y.intl.format(t, { remaining: e.remainingUses, total: e.maxUses });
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
                    text: Y.intl.string(Y.t["s+J8Dl"]),
                    onClick: this.handleLaunchGame,
                }),
            });
        let t = this.isAcceptDisabled(e),
            n = e.redeemed
                ? Y.intl.string(Y.t.BTihou)
                : null != e.giftStyle
                  ? Y.intl.string(Y.t.TiZFqX)
                  : Y.intl.string(Y.t.bUvv1f),
            i = this.isGiftBackPrimary(e) ? "secondary" : "primary";
        return (0, s.jsx)("div", {
            className: (0, t2.hU)(e) ? dA.UQ : void 0,
            children: (0, s.jsx)(eh.$, { variant: i, size: "sm", text: n, onClick: this.handleAccept, disabled: t }),
        });
    }
    renderGiftBackButton(e) {
        let { giftBackRecipient: t } = this.props;
        return null == t ? null : (0, s.jsx)(dI, { giftRecipient: t, isPrimary: e, onBeforeOpen: this.handleGiftBack });
    }
    isCustomGiftMessage() {
        let { type: e } = this.props;
        return e === es.lAJ.CUSTOM_GIFT;
    }
    renderTitle(e) {
        let { currentUser: t, isSelfGift: n, sku: i } = this.props;
        return this.isCustomGiftMessage() && !n
            ? Y.intl.formatToPlainString(Y.t.t1SOId, { recipientDisplayName: nZ.Ay.getName(t) })
            : null == i
              ? null
              : e.isSubscription
                ? n
                    ? Y.intl.string(Y.t["2PJ1NP"])
                    : Y.intl.string(Y.t.hrnGng)
                : n
                  ? Y.intl.string(Y.t.QLEMld)
                  : Y.intl.string(Y.t.W4DBcy);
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
        if (null == i) return Y.intl.string(Y.t.ZTNur7);
        if (!n && this.isCustomGiftMessage() && !e.redeemed) return (0, rv.bF)(i) ? this.props.content : void 0;
        let a = i.isPreorder() ? Y.intl.formatToPlainString(Y.t.evinTd, { name: i.name }) : i.name;
        if (e.redeemed)
            return e.isSubscription || (0, t2.hU)(e) || (0, rv.bF)(i)
                ? Y.intl.string(Y.t.mVC3Cv)
                : Y.intl.format(Y.t["ss/L+/"], { skuName: a, onViewInLibrary: this.handleViewLibrary });
        if (!e.isSubscription && null != t)
            return Y.intl.format(Y.t.UdXO8P, { skuName: a, onViewInLibrary: this.handleViewLibrary });
        if (e.isClaimed) return Y.intl.string(Y.t.ARWFQX);
        if (!r.verified) return Y.intl.format(Y.t.GQxl7v, { onClick: this.handleVerificationClick });
        if (n)
            return e.isSelfRedeemable
                ? Y.intl.string(Y.t["lQI+cB"])
                : Y.intl.formatToPlainString(Y.t["A+etHx"], { skuName: a });
        if (e.isExistingPremiumSubscriptionDisallowed) return Y.intl.string(Y.t.UCIU9y);
        if (e.hasMultipleCopies)
            return null != l
                ? e.isSubscription
                    ? Y.intl.format(Y.t.l3VxgG, { username: nZ.Ay.getUserTag(l), maxUses: e.maxUses, skuName: a })
                    : Y.intl.format(Y.t["9cYrw5"], {
                          username: nZ.Ay.getUserTag(l),
                          totalCopies: e.maxUses,
                          skuName: a,
                      })
                : e.isSubscription
                  ? Y.intl.formatToPlainString(Y.t.svrO3W, { maxUses: e.maxUses, skuName: a })
                  : Y.intl.formatToPlainString(Y.t["3AgAn3"], { totalCopies: e.maxUses, skuName: a });
        if (e.isSubscription) {
            if (null == s) return Y.intl.string(Y.t.ZTNur7);
            if (null != l) {
                let e = s.interval === nb.WT.MONTH ? Y.t["/RDIEA"] : Y.t["3CX6Ev"];
                return Y.intl.format(e, { username: nZ.Ay.getUserTag(l), skuName: a, intervalCount: s.intervalCount });
            }
            let e = s.interval === nb.WT.MONTH ? Y.t["2O4lo5"] : Y.t["+XjmsR"];
            return Y.intl.format(e, { skuName: a, intervalCount: s.intervalCount });
        }
        return null != l ? Y.intl.format(Y.t["3HsdQ/"], { username: nZ.Ay.getUserTag(l) }) : Y.intl.string(Y.t.Jdnjjj);
    }
    renderCustomGiftBox = (e) => {
        let { width: t } = this.props;
        if (null == e || null == e.giftStyle) return null;
        let n = nb.Wx.includes(e.giftStyle),
            i = o()(dA.gB, { [dA.El]: n, [dA.by]: t >= 660 }),
            l = o()({ [dA.gc]: n, [dA.Ei]: n && t >= 660, [dA.ww]: !n, [dA.wy]: !n && t >= 660 });
        return (0, s.jsxs)("div", {
            className: i,
            children: [
                n && (0, s.jsx)(oT, { className: dA.nr }),
                null != e.giftStyle &&
                    (0, s.jsx)(oj.A, {
                        defaultAnimationState: e.redeemed ? oI.oA.LOOP : oI.oA.IDLE,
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
            text: Y.intl.string(Y.t["71nuwc"]),
            onClick: this.handleClaimPromotion,
        });
    }
    renderEmbed() {
        let { giftCode: e, width: t, sku: n, giftBackRecipient: i } = this.props;
        if (null == e) return null;
        let l = null != e.giftStyle && !(0, rv.bF)(n),
            r = null != i,
            a = t > 660,
            d = (0, s.jsx)(dg, {
                className: o()({ [dA.al]: r && !a, [dA.yA]: r && a }),
                skuId: e.skuId,
                onEmbedClick: this.handleEmbedClick,
                analyticsSection: es.JJy.GIFT_CODE_EMBED,
                renderCustomActions: () => this.renderActions(e),
                renderCustomTitle: () => this.renderTitle(e),
                renderCustomTagline: () => this.renderTagline(e),
                renderCustomMedia: l ? () => this.renderCustomGiftBox(e) : void 0,
                width: t,
            });
        return r ? (0, s.jsx)("div", { className: dA.$F, children: d }) : d;
    }
    render() {
        let { giftCode: e, resolved: t, resolveErrorCode: n, width: i, isSelfGift: l } = this.props;
        if (null != e && null != e.promotion)
            return (0, s.jsx)(dg, {
                skuId: e.skuId,
                onEmbedClick: this.handleClaimPromotion,
                analyticsSection: es.JJy.GIFT_CODE_EMBED,
                renderCustomActions: () => this.renderPromotionActions(),
                renderCustomTitle: () => Y.intl.string(Y.t.X4p5uH),
                renderCustomTagline: () => Y.intl.string(Y.t.VIuwD7),
                width: i,
            });
        if (null == e || e.revoked)
            if (t)
                return (0, s.jsx)(dE, {
                    isSelfGift: l,
                    width: i,
                    resolveErrorCode: n,
                    giftBackButton: this.renderGiftBackButton(!0),
                });
            else return (0, s.jsx)(op.W, { isHorizontal: i >= 660 });
        return (0, t2.hU)(e)
            ? (0, s.jsx)("div", { className: dA.mp, children: this.renderEmbed() })
            : this.renderEmbed();
    }
}
let dC = (0, of.A)((0, oA.A)(dv)),
    d_ = function (e) {
        let { code: t, author: n, channelId: i } = e,
            {
                giftCode: l,
                resolved: r,
                resolveErrorCode: a,
            } = (0, u.cf)([oy.A], () => {
                let e = oy.A.getError(t);
                return { giftCode: oy.A.get(t), resolved: oy.A.getIsResolved(t), resolveErrorCode: e?.code ?? null };
            }),
            o = (0, u.bG)([O.default], () => (null != l && null != l.userId ? O.default.getUser(l.userId) : null)),
            d = (0, u.bG)([ew.A], () => (null != l ? ew.A.get(l.skuId) : null)),
            c = (0, u.bG)([ob.A], () =>
                null != d && l?.entitlementBranches != null ? ok.YI(l.entitlementBranches, d, ob.A) : null,
            ),
            m = (0, rI.h)(d?.applicationId),
            h = null != d && (0, rv.bF)(d) && l?.redeemed === !0,
            [g] = (0, oN.L_)(h ? m?.id : null),
            p = (0, oR.zz)(l?.subscriptionPlanId),
            A = (0, u.bG)([R.default], () => (null != l ? R.default.getId() === l.userId : R.default.getId() === n.id)),
            f = (0, u.bG)([L.A], () => {
                let e = L.A.getChannel(i);
                return null != e && e.isDM() && !e.isSystemDM() ? e.getRecipientId() : null;
            }),
            x = (0, u.bG)([M.A], () => null != f && M.A.isBlocked(f)),
            I = (0, ox.dw)(),
            E = null != f && n.id === f ? n : null,
            v = null != E && (null != l || r) && l?.promotion == null && !A && !I && !x && (0, tX.Rb)(E),
            { enabled: C } = ov.useConfig({ location: "dm_gift_embed_gift_back" }, { autoTrackExposure: v });
        return (0, s.jsx)(dC, {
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
var dj = n(574332),
    dN = n(107123),
    dy = n(698441),
    db = n(427080),
    dT = n(346542),
    dS = n(916988),
    dk = n(963055),
    dR = n(95701),
    dL = n(299091),
    dM = n(537975),
    dP = n(294630),
    dO = n(713654),
    dD = n(624394);
function dG(e) {
    let { members: t, membersOnline: n, textColor: i } = e,
        l = [];
    return (
        null != n &&
            n > 0 &&
            l.push(
                (0, s.jsxs)(
                    "div",
                    {
                        className: dD.MY,
                        children: [
                            (0, s.jsx)("i", { className: dD.QD }),
                            (0, s.jsx)(p.E, {
                                variant: "body-xs/normal",
                                className: dD.U9,
                                color: i,
                                children: Y.intl.format(Y.t["LC+S+m"], { membersOnline: n }),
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
                        className: dD.MY,
                        children: [
                            (0, s.jsx)("i", { className: dD.o6 }),
                            (0, s.jsx)(p.E, {
                                variant: "body-xs/normal",
                                className: dD.U9,
                                color: i,
                                children: Y.intl.format(Y.t.zRl6XR, { count: t }),
                            }),
                        ],
                    },
                    "memberCount",
                ),
            ),
        (0, s.jsx)("div", { className: dD.rc, children: l })
    );
}
function dU(e) {
    let { channel: t, guild: n, hasEnded: i, textColor: l } = e,
        r = (0, iH.Ay)(t);
    if (null != t && null != n) {
        let e = (0, dO.gU)(t, n);
        return (0, s.jsxs)("div", {
            className: o()(dD.Ix, { [dD.v6]: i }),
            children: [
                null != e ? (0, s.jsx)(e, { className: dD.p, size: "xs", color: "currentColor" }) : null,
                (0, s.jsx)(rV.A, {
                    children: (0, s.jsx)(p.E, {
                        variant: "body-xs/normal",
                        color: l,
                        children: Y.intl.format(Y.t["dc+LW4"], { channelName: r ?? "", serverName: n.name }),
                    }),
                }),
            ],
        });
    }
    return null != n
        ? (0, s.jsx)("div", {
              className: o()(dD.Ix, { [dD.v6]: i }),
              children: (0, s.jsx)(rV.A, {
                  children: (0, s.jsx)(p.E, {
                      variant: "body-xs/normal",
                      color: l,
                      children: Y.intl.format(Y.t.u0vaDE, { guildName: n.name }),
                  }),
              }),
          })
        : null;
}
function dw(e) {
    let { invite: t, message: n, getAcceptInviteContext: i } = e,
        { target_type: l, target_application: r } = t;
    ey()(l === dP.y.EMBEDDED_APPLICATION && null != r, "invalid application invite");
    let a = t.channel?.id,
        o = (0, u.bG)([L.A], () => L.A.getChannel(a), [a]);
    return null == o
        ? null
        : (0, s.jsx)(e0.O, {
              applicationId: r.id,
              channel: o,
              variant: "game_invite",
              children: (e) =>
                  (0, s.jsx)(dB, { invite: t, message: n, getAcceptInviteContext: i, application: e, channel: o }),
          });
}
function dB(e) {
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
        p = (0, u.bG)([io.A], () => (null != i.guild ? io.A.getGuild(i.guild.id) : null), [i]),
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
            ((0, dj.he)(
                {
                    invite: i,
                    action: "accept",
                    inviter_id: l.author.id,
                    invite_message_id: l.id,
                    invite_instance_id: (0, sl._U)(i.code, l.id),
                },
                v,
            ),
                dj.Ay.acceptInviteAndTransitionToInviteChannel({
                    inviteKey: i.code,
                    context: a("Invite Button Embed", i.code),
                    analyticsLocations: v,
                }));
        }, [i, l, v, a]),
        N = i.state === es.elq.ACCEPTING,
        y = null != p;
    if (null == p) {
        if (null == i.guild) return (0, s.jsx)(le, {});
        p = (0, dM.DY)(i.guild);
    }
    t = y
        ? A
            ? Y.intl.string(Y.t.DPfdsq)
            : I
              ? Y.intl.string(Y.t.sqe0hj)
              : Y.intl.string(Y.t.RscU7I)
        : Y.intl.string(Y.t["2BP08E"]);
    let b = (y && !E) || (y && A);
    return (E || (n = Y.intl.string(Y.t.hHGrWz)), null == i.code || "" === i.code)
        ? null
        : (0, s.jsx)(x.f5, {
              value: v,
              children: (0, s.jsx)(dH, {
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
function dH(e) {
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
                    trackingArea: i ? Z.kY.PLAY : Z.kY.JOIN_SERVER,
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
        title: Y.intl.string(Y.t["7vb6nw"]),
        iconSrc: E,
        ...C,
        onClickBanner: v,
        info: (0, s.jsxs)("div", {
            className: dD.QR,
            children: [
                (0, s.jsx)(dU, { channel: l, guild: a, hasEnded: !u, textColor: "none" }),
                i
                    ? _ > 0 &&
                      (0, s.jsx)(W, {
                          activityUsers: n,
                          guildId: a.id,
                          activityText: Y.intl.formatToPlainString(Y.t.yJj035, { count: _ }),
                      })
                    : (0, s.jsx)(dG, { members: d, membersOnline: c, textColor: "none" }),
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
var dV = n(4274);
function dF(e) {
    let { author: t, inviteError: n } = e,
        i =
            (0, u.bG)([R.default], () => R.default.getId()) === t.id
                ? Y.intl.string(Y.t.C89OLE)
                : Y.intl.string(Y.t.YVub5y),
        l = (0, dV.g3)(n?.code);
    return (0, s.jsxs)(i7.A, {
        children: [
            (0, s.jsx)(i7.A.Header, { text: i }),
            (0, s.jsxs)(i7.A.Body, {
                children: [
                    (0, s.jsx)(i7.A.Icon, { expired: !0 }),
                    (0, s.jsx)(i7.A.Info, {
                        expired: !0,
                        title: l?.title ?? Y.intl.string(Y.t["Jhx/ud"]),
                        children: l?.description ?? n?.message,
                    }),
                ],
            }),
        ],
    });
}
var dz = n(308528),
    dY = n(619019);
function dK(e) {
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
                ((e = "transition"), dz.A.openPrivateChannel({ recipientIds: [t.inviter.id] })),
                (0, dj.he)(
                    {
                        invite: t,
                        action: e,
                        inviter_id: n.author.id,
                        invite_message_id: n.id,
                        invite_instance_id: (0, sl._U)(t.code, n.id),
                    },
                    d,
                ));
        }, [t, n, d]),
        h = r.useCallback(() => {
            (0, dj.he)(
                {
                    invite: t,
                    action: "accept",
                    inviter_id: n.author.id,
                    invite_message_id: n.id,
                    invite_instance_id: (0, sl._U)(t.code, n.id),
                },
                d,
            );
            let e = i("Invite Button Embed", t.code);
            dj.Ay.acceptInviteAndTransitionToInviteChannel({ inviteKey: t.code, context: e });
        }, [t, n, d, i]);
    if (null == t.inviter) return null;
    let g = c ? m : h,
        p = Y.intl.string(Y.t.ib7Ng1),
        A = "active";
    c
        ? ((p = Y.intl.string(Y.t.xhxnPn)), (A = "secondary"))
        : a && ((p = Y.intl.string(Y.t.ib7Ng1)), (A = "secondary"));
    let I = a ? Y.intl.string(Y.t.eQyu1F) : Y.intl.string(Y.t.PYJHW6),
        E = null != t.inviter ? `${t.inviter.username}` : "",
        v = null != t.inviter ? nZ.Ay.getUserTag(t.inviter) : "";
    return (0, s.jsxs)(i7.A, {
        children: [
            (0, s.jsx)(i7.A.Header, { text: I }),
            (0, s.jsxs)(i7.A.Body, {
                children: [
                    (0, s.jsxs)("div", {
                        className: sn.iH,
                        children: [
                            (0, s.jsx)(i7.A.Icon, { user: new dY.A(t.inviter), onClick: c ? g : void 0 }),
                            (0, s.jsx)(i7.A.Info, { title: E, onClick: c ? g : void 0, children: v }),
                        ],
                    }),
                    (0, s.jsx)(eh.$, { onClick: g, text: p, loading: o, disabled: a, variant: A }),
                ],
            }),
        ],
    });
}
var dW = n(342952);
function dZ(e) {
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
                (0, dj.he)(
                    {
                        invite: t,
                        action: e,
                        inviter_id: n.author.id,
                        invite_message_id: n.id,
                        invite_instance_id: (0, sl._U)(t.code, n.id),
                    },
                    m,
                ));
        }, [t, n, m, h, l, a]),
        I = (function (e, t) {
            if (null == t && null == e.channel) return null;
            let n = [];
            if (null == t && null != e.channel) {
                let t = (0, dR.OY)(e.channel),
                    i = (0, iH.Bi)(t);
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
                let e = (0, iH.Bi)(t),
                    i = O.default.getCurrentUser();
                return (null != i && n.push(i), { channel: t, recipients: n, customGroupName: e });
            }
            return null;
        })(t, c ?? null);
    if (null == I) return (0, s.jsx)(le, {});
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
                                    let n = e instanceof dY.A ? e : O.default.getUser(e.id);
                                    if (null != n) {
                                        let e = nZ.Ay.getName(n);
                                        if (null != e) return e;
                                    }
                                    return e.username;
                                })
                                .filter((e) => "" !== e)).length
                          ? Y.intl.string(Y.t.LJpTRF)
                          : 1 === i.length
                            ? i[0]
                            : 2 === i.length
                              ? Y.intl.formatToPlainString(Y.t.gwRP0Y, { first: i[0], second: i[1] })
                              : 3 === i.length
                                ? Y.intl.formatToPlainString(Y.t["/KSOKY"], { first: i[0], second: i[1], third: i[2] })
                                : Y.intl.formatToPlainString(Y.t.m5uYso, { first: i[0], second: i[1] }),
                a = Y.intl.string(Y.t.gVDdRn),
                o = "active";
            return (
                n && ((a = Y.intl.string(Y.t.cEnaWx)), (o = "secondary")),
                {
                    bodyTitle: r,
                    headerText: t ? Y.intl.string(Y.t.Fyamu8) : Y.intl.string(Y.t["2tr5Qz"]),
                    buttonText: a,
                    buttonVariant: o,
                }
            );
        })(I, o, h),
        { channel: j, recipients: N } = I,
        y = N.map((e) =>
            e instanceof dY.A
                ? e
                : (O.default.getUser(e.id) ?? new dY.A({ id: e.id, username: e.username, avatar: e.avatar ?? null })),
        ),
        b = null != j.icon,
        T = Y.intl.format(Y.t.zRl6XR, { count: N.length });
    return (0, s.jsxs)(i7.A, {
        className: sn.TV,
        children: [
            (0, s.jsx)(p.E, {
                variant: "body-sm/medium",
                color: "text-muted",
                className: sn.JO,
                lineClamp: 1,
                children: v,
            }),
            (0, s.jsxs)(i7.A.Body, {
                children: [
                    (0, s.jsxs)("div", {
                        className: `${sn.iH} ${sn.mx}`,
                        children: [
                            b &&
                                (0, s.jsx)(i7.A.Icon, {
                                    channel: j,
                                    onClick: h ? A : void 0,
                                    channelIconSize: tA._3.SIZE_48,
                                }),
                            (0, s.jsx)(i7.A.Info, {
                                title: (0, s.jsx)(rV.A, { children: E }),
                                onClick: h ? A : void 0,
                                titleVariant: "heading-sm/medium",
                                detailVariant: "body-sm/medium",
                                children: (0, s.jsx)("div", {
                                    className: sn.er,
                                    children:
                                        y.length > 0
                                            ? (0, s.jsx)(eL.D, {
                                                  className: sn.N_,
                                                  onClick: (e) => {
                                                      g.current?.openUserList(e.currentTarget);
                                                  },
                                                  children: T,
                                              })
                                            : T,
                                }),
                            }),
                            y.length > 0 &&
                                (0, s.jsx)(dW.A, {
                                    ref: g,
                                    className: sn.t2,
                                    users: y,
                                    maxUsers: 3,
                                    size: tA._3.SIZE_32,
                                    channelId: j.id,
                                    popoutClassName: sn.BV,
                                }),
                        ],
                    }),
                    (0, s.jsx)(eh.$, { onClick: A, loading: d, disabled: h, variant: _, text: C, fullWidth: !0 }),
                ],
            }),
        ],
    });
}
var dJ = n(821418),
    dX = n(340837);
let dq = function (e, t) {
    let [n] = e,
        { guild: i } = t;
    return (
        !(null != i && (0, c.Lt)(n.getSelfMember(i.id)?.flags ?? 0, dX.D.IS_GUEST)) ||
        (0, c.Lt)(t.flags ?? 0, dJ.Q.IS_GUEST_INVITE)
    );
};
var d$ = n(517905);
function dQ(e) {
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
        j = null != E ? (0, dR.OY)(E) : null,
        N = null != d,
        y = null != j,
        b = null != j && j.isGuildStageVoice(),
        T = (0, c.Lt)(m.flags ?? 0, dJ.Q.IS_GUEST_INVITE),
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
            invite_instance_id: (0, sl._U)(m.code, g.id),
            invite_channel_type: E?.type,
            embed_type: "guild_invite",
            location_stack: L,
        },
    });
    let [M, P] = r.useState(!1),
        O = r.useCallback(() => P(!1), []),
        D = r.useRef(null),
        G = (0, u.bG)([nW.Ay], () => dq([nW.Ay], m)),
        U = r.useCallback(() => {
            (P(!0), (0, dj.Pq)(R, "show profile", L));
        }, [R, L]),
        w = r.useCallback(() => {
            let e = "noop";
            (N ? (a(), (e = "transition")) : (o(), (e = "accept")),
                (0, dj.he)(
                    {
                        invite: m,
                        action: e,
                        inviter_id: g.author.id,
                        invite_message_id: g.id,
                        invite_instance_id: (0, sl._U)(m.code, g.id),
                    },
                    L,
                ));
        }, [m, g, L, N, a, o]);
    if (null == d) {
        if (null == m.guild) return (0, s.jsx)(le, {});
        (d = dM.DY(m.guild)).premiumTier = m.guild.premium_tier ?? es.TVA.NONE;
    }
    let B = (function (e) {
        let { isVoiceChannel: t, isHubGuild: n, isOwnInvite: i, isGuest: l, isStage: s, isStream: r } = e;
        if (t)
            if (i)
                if (r) return Y.intl.string(Y.t.N85DCl);
                else if (s) return Y.intl.string(Y.t.TJQcNv);
                else if (l) return Y.intl.string(Y.t.mJyBir);
                else return Y.intl.string(Y.t.lxTgP9);
            else if (r) return Y.intl.string(Y.t.Mnvc3C);
            else if (s) return Y.intl.string(Y.t.FdPNr5);
            else if (l) return Y.intl.string(Y.t.f4gmrf);
            else return Y.intl.string(Y.t.H39rEY);
        return n
            ? i
                ? Y.intl.string(Y.t.UxmnHx)
                : Y.intl.string(Y.t.sigPEf)
            : i
              ? Y.intl.string(Y.t["oU/lsl"])
              : Y.intl.string(Y.t.BoQUFf);
    })({ isVoiceChannel: S, isOwnInvite: I, isGuest: T, isHubGuild: k, isStage: b, isStream: !1 });
    return (
        (i = (0, s.jsxs)("span", {
            className: sn.FA,
            children: [
                (0, s.jsx)(d$.A, {
                    guildId: d.id,
                    name: d.name,
                    shouldShow: M,
                    onRequestClose: O,
                    targetElementRef: D,
                    children: () => (0, s.jsx)(i7.A.GuildName, { guild: d, ref: D }),
                }),
                (0, s.jsx)("span", {
                    className: sn.E3,
                    children: (0, s.jsx)(aq.A, { guild: d, isBannerVisible: !1, disableBoostClick: !0 }),
                }),
            ],
        })),
        T &&
            (l = (0, s.jsx)(tw.m, {
                asContainer: !0,
                text: Y.intl.string(Y.t["/FeTK6"]),
                children: (0, s.jsx)(iT.CircleInformationIcon, { size: "md", color: "currentColor", className: sn.G }),
            })),
        S
            ? ((i = (0, s.jsx)(i7.A.Channel, { channel: j })),
              (t = (0, s.jsxs)("span", {
                  className: sn.FA,
                  children: [
                      Y.intl.format(Y.t["2wimj5"], { guildName: d.name }),
                      (0, s.jsx)("span", {
                          className: sn.E3,
                          children: (0, s.jsx)(aq.A, { guild: d, isBannerVisible: !1 }),
                      }),
                  ],
              })))
            : (null != v && v >= 5) || (null != C && C > 0)
              ? (t = (0, s.jsx)(i7.A.Data, { members: v, membersOnline: C }))
              : y && (t = (0, s.jsx)(i7.A.Channel, { channel: j, guild: d })),
        (0, s.jsxs)(i7.A, {
            children: [
                (0, s.jsx)(i7.A.GuildSplash, { guild: d }),
                (0, s.jsx)(i7.A.Header, { text: B, extra: l }),
                (0, s.jsxs)(i7.A.Body, {
                    children: [
                        (0, s.jsxs)("div", {
                            className: sn.iH,
                            children: [
                                (0, s.jsx)(i7.A.Icon, { guild: d }),
                                (0, s.jsx)(i7.A.Info, { title: i, onClick: U, children: t }),
                            ],
                        }),
                        (0, s.jsx)("div", {
                            className: sn.UD,
                            children: (0, s.jsx)(eh.$, {
                                onClick: w,
                                loading: _,
                                variant: "active",
                                fullWidth: S,
                                disabled: !G,
                                text: S
                                    ? b
                                        ? Y.intl.string(Y.t["7vb2cc"])
                                        : Y.intl.string(Y.t.gpqgah)
                                    : N
                                      ? Y.intl.string(Y.t.cEnaWx)
                                      : Y.intl.string(Y.t.XpeFYr),
                            }),
                        }),
                    ],
                }),
                d.features.has(es.GuildFeatures.HUB) &&
                    (0, s.jsxs)(s.Fragment, {
                        children: [
                            (0, s.jsx)("div", { className: sn.me }),
                            (0, s.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-default",
                                children: Y.intl.format(Y.t["/o1IfA"], {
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
var d0 = n(9994),
    d1 = n(461888),
    d2 = n(136696),
    d3 = n(123213),
    d5 = n(86376),
    d6 = n(42780),
    d4 = n(897288),
    d9 = n(151101);
function d8(e) {
    let { invite: t, isMemberOfGuild: n, message: i, onTransitionToInviteChannel: l, onAcceptInstantInvite: a } = e,
        d = r.useRef(null),
        c = r.useId(),
        [m, h] = r.useState(!0),
        [g, p] = r.useState(!1),
        A = t.state === es.elq.ACCEPTING,
        I = (0, u.bG)([oe.Ay], () => oe.Ay.useReducedMotion),
        { analyticsLocations: E } = (0, x.Ay)(f.A.INVITE_EMBED);
    ((0, e2.A)({
        name: e1.ImpressionNames.INVITE_EMBED,
        type: e1.ImpressionTypes.VIEW,
        properties: {
            invite_code: t.code,
            invite_guild_id: t.guild?.id,
            invite_channel_id: t.channel?.id,
            invite_instance_id: (0, sl._U)(t.code, i.id),
            invite_channel_type: t.channel?.type,
            embed_type: "guild_invite_v2",
            location_stack: E,
        },
    }),
        r.useLayoutEffect(() => {
            p((d.current?.clientHeight ?? 0) > 292);
        }, [p]));
    let v = (0, d0.oO)(t),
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
    if (null == v) return (0, s.jsx)(le, {});
    let N = (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsxs)("div", {
                className: d9.uY,
                ref: d,
                children: [
                    (0, s.jsx)(d6.J$, { profile: v, className: d9.vK }),
                    (0, s.jsx)(d6.CG, { profile: v }),
                    (0, s.jsx)(d5.A, { profile: v, disableGuildNameClick: !g, guildNameId: c }),
                    (0, s.jsx)(d2.P, { profile: v, className: d9.rb }),
                    (0, s.jsx)(d4.A, {
                        guild: null != t.guild ? (0, dM.DY)(t.guild) : null,
                        roles: t.roles,
                        className: d9.Ei,
                    }),
                ],
            }),
            g && !m
                ? (0, s.jsx)("div", {
                      className: d9.Se,
                      children: (0, s.jsx)(s9.Q, {
                          textVariant: "body-xs/medium",
                          variant: "secondary",
                          size: "sm",
                          onClick: _,
                          text: Y.intl.string(Y.t.xdCLeM),
                      }),
                  })
                : null,
            (0, s.jsxs)("div", {
                className: o()(d9.qr, { [d9.iK]: g }),
                children: [
                    g && m ? (0, s.jsx)("div", { className: d9.D7 }) : null,
                    (0, s.jsx)("div", {
                        className: o()(d9.z8, { [d9.it]: g && m }),
                        children: (0, s.jsx)("div", {
                            className: d9.UD,
                            children: (0, s.jsx)(d7, {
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
              className: o()(d9.Gg, { [d9.vk]: m }),
              onClick: C,
              style: j,
              "aria-label": Y.intl.string(Y.t.dcl9MQ),
              children: N,
          })
        : (0, s.jsx)("div", { className: d9.Gg, role: "group", "aria-labelledby": c, children: N });
}
function d7(e) {
    let {
            invite: t,
            profile: n,
            isMemberOfGuild: i,
            message: l,
            submitting: a,
            onTransitionToInviteChannel: o,
            onAcceptInstantInvite: d,
        } = e,
        { guildId: c, ctaType: u } = (0, d1.Ay)(n, d1.cn.INVITE, t.code),
        { analyticsLocations: m } = (0, x.Ay)(f.A.INVITE_EMBED),
        h = r.useCallback(() => {
            let e = i ? "transition" : "accept";
            (0, dj.he)(
                {
                    invite: t,
                    action: e,
                    inviter_id: l.author.id,
                    invite_message_id: l.id,
                    invite_instance_id: (0, sl._U)(t.code, l.id),
                },
                m,
            );
        }, [t, l, m, i]);
    return null == u
        ? null
        : (0, s.jsx)(d3.Y, {
              guildId: c,
              ctaType: u,
              submitting: a,
              onGoToGuild: o,
              onAcceptInvite: d,
              onStartApplication: d,
              onComplete: h,
          });
}
function ce(e) {
    let t,
        n,
        { author: i, banned: l } = e,
        a = r.useId();
    return (
        (0, u.bG)([R.default], () => R.default.getId()) === i.id
            ? ((n = Y.intl.string(Y.t.HfUzlI)), (t = Y.intl.string(Y.t.y7uT5j)))
            : l
              ? ((n = Y.intl.string(Y.t.OMfs8i)), (t = Y.intl.string(Y.t["57nBty"])))
              : ((n = Y.intl.string(Y.t.OMfs8i)), (t = Y.intl.string(Y.t["p/zTYn"]))),
        (0, s.jsxs)(i7.A, {
            className: sn.TV,
            role: "group",
            "aria-labelledby": a,
            children: [
                (0, s.jsx)(p.E, {
                    variant: "body-sm/medium",
                    color: "text-muted",
                    className: sn.JO,
                    lineClamp: 1,
                    children: n,
                }),
                (0, s.jsx)(i7.A.Body, {
                    children: (0, s.jsxs)("div", {
                        className: sn.iH,
                        children: [
                            (0, s.jsx)(i7.A.Icon, { expired: !0 }),
                            (0, s.jsx)(i7.A.Info, {
                                expired: !0,
                                title: Y.intl.string(Y.t["Jhx/ud"]),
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
var ct = n(616356);
function cn(e) {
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
            [ct.A],
            () => (null != n && null != n.target_user ? ct.A.getActiveStreamForUser(n.target_user.id, c) : null),
            [n, c],
        ),
        g = (0, u.bG)(
            [ct.A],
            () => (null != n && null != n.target_user ? ct.A.getStreamForUser(n.target_user.id, c) : null),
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
            invite_instance_id: (0, sl._U)(n.code, a.id),
            invite_channel_type: n.channel?.type,
            embed_type: "streaming_invite",
            location_stack: p,
        },
    });
    let A = null != n && n.target_type === dP.y.STREAM && null != n.target_user && null != h,
        I =
            null != n &&
            null != g &&
            null != n.channel &&
            null != n.guild &&
            g.channelId === n.channel.id &&
            g.guildId === n.guild.id;
    ey()(null != n, "Invite cannot be null");
    let { target_type: E, target_user: v } = n;
    ey()(E === dP.y.STREAM && null != v, "invalid streaming invite");
    let C = i === v.id,
        _ = n.state === es.elq.ACCEPTING,
        j = r.useCallback(() => {
            let e = "noop";
            (A ? (o(), (e = "transition")) : (d(), (e = "accept")),
                (0, dj.he)(
                    {
                        invite: n,
                        action: e,
                        inviter_id: a.author.id,
                        invite_message_id: a.id,
                        invite_instance_id: (0, sl._U)(n.code, a.id),
                    },
                    p,
                ));
        }, [n, a, p, A, o, d]),
        N = null != l;
    if (null == l) {
        if (null == n.guild) return (0, s.jsx)(le, {});
        l = (0, dM.DY)(n.guild);
    }
    let y = null != n.channel ? (0, dR.OY)(n.channel) : null,
        b = nZ.Ay.getName(v),
        T = A || (!I && N),
        S = Y.intl.string(Y.t.I6JG46),
        k = "active";
    N && !I
        ? ((t = C ? Y.intl.string(Y.t.oBLoZJ) : Y.intl.formatToPlainString(Y.t["0QJmA+"], { name: b })),
          (S = Y.intl.string(Y.t.Wdi5E1)))
        : ((k = "active"),
          A && ((S = Y.intl.string(Y.t.Q1W99y)), (k = "secondary")),
          (t = C ? Y.intl.string(Y.t["4hyaHu"]) : Y.intl.formatToPlainString(Y.t.QmlLEq, { name: b })));
    let R =
        m === l.id && null != y
            ? (0, s.jsx)(i7.A.Channel, { channel: y })
            : Y.intl.formatToPlainString(Y.t.u0vaDE, { guildName: l.name });
    return (0, s.jsxs)(i7.A, {
        children: [
            (0, s.jsx)(i7.A.Header, { text: Y.intl.string(Y.t["wS+5Wb"]) }),
            (0, s.jsxs)(i7.A.Body, {
                children: [
                    (0, s.jsxs)("div", {
                        className: sn.iH,
                        children: [
                            (0, s.jsx)(i7.A.Icon, { guild: l, onClick: N && I ? j : void 0 }),
                            (0, s.jsx)(i7.A.Info, { title: t, onClick: N && I ? j : void 0, children: R }),
                        ],
                    }),
                    (0, s.jsx)(eh.$, { onClick: j, loading: _, disabled: T, variant: k, text: S }),
                ],
            }),
        ],
    });
}
var ci = n(952270),
    cl = n(652896),
    cs = n(834757),
    cr = n(812020),
    ca = n(607567),
    co = n(323605);
function cd(e) {
    let { className: t, channel: n, guild: i, onClick: l } = e,
        r = (0, dO.gU)(n, i),
        a = (0, iH.Ay)(n);
    return (0, s.jsxs)(eL.D, {
        onClick: l,
        className: o()(co.UP, t),
        children: [
            null != r &&
                (0, s.jsx)(r, { className: co.p, color: "currentColor", size: "custom", width: 12, height: 12 }),
            (0, s.jsx)(p.E, {
                variant: "body-xs/medium",
                lineClamp: 1,
                color: "currentColor",
                children: (0, s.jsxs)(rV.A, { children: [i.name, " / ", a] }),
            }),
            (0, s.jsx)(iP.ChevronSmallRightIcon, {
                className: co.t4,
                color: "currentColor",
                size: "custom",
                width: 12,
                height: 12,
            }),
        ],
    });
}
var cc = n(156150),
    cu = n(717421),
    cm = n(95362),
    ch = n(297413),
    cg = n(528944);
function cp(e) {
    let { user: t, guildId: n, channelId: i, nick: l } = e,
        a = r.useRef(null);
    return (0, s.jsx)(nK.A, {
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
                className: cg.nM,
                onClick: i,
                children: [
                    (0, s.jsx)(tp.eu, {
                        src: t.getAvatarURL(n, (0, tA.FT)(tA._3.SIZE_24)),
                        className: cg.my,
                        "aria-label": t.username,
                        size: tA._3.SIZE_24,
                    }),
                    (0, s.jsx)(p.E, {
                        className: cg.Tc,
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: (0, s.jsx)(ch.A, { user: t, nick: l, hideDiscriminator: !0 }),
                    }),
                ],
            });
        },
    });
}
var cA = n(480887);
function cf(e) {
    let { guildId: t, channelId: n, users: i, onHoverOrFocus: l, ...a } = e,
        o = r.useCallback((e) => (0, s.jsx)(cx, { users: e, guildId: t, channelId: n, onHoverOrFocus: l }), [t, n, l]);
    return (0, s.jsx)(rO.Y, { renderPopout: () => o(i), ...a });
}
function cx(e) {
    let { users: t, guildId: n, channelId: i, onHoverOrFocus: l } = e,
        a = r.useRef(null),
        { isHoveringOrFocusing: o } = (0, tF.A)(a);
    return (
        r.useEffect(() => {
            l?.(o);
        }, [l, o]),
        (0, s.jsx)("div", {
            ref: a,
            className: cA.o,
            style: { "--custom-popover-width": "200px" },
            children: (0, s.jsx)(cm.Ip, {
                className: cA.G,
                children: t.map((e) =>
                    (0, s.jsx)(
                        cp,
                        { user: e, guildId: n ?? void 0, channelId: i, nick: a_.Ay.getNickname(n, i, e) },
                        e.id,
                    ),
                ),
            }),
        })
    );
}
var cI = n(768920);
let cE = { mass: 1, tension: 170, friction: 26 };
function cv(e) {
    let { className: t, guildId: n, channelId: i, members: l, ref: a, motion: d } = e,
        c = l.length > 4,
        u = c ? l.slice(0, 3) : l,
        m = c ? l.length - 4 + 1 : 0,
        h = Math.min(c ? u.length + 1 : u.length, 4),
        g = (d?.percentX ?? 0) * 6,
        p = (d?.percentY ?? 0) * 6,
        A = 1 + ((d?.proximity ?? 0) / 2) * 0.08,
        [f, x] = (0, cu.z)(() => ({ x: 0, y: 0, scale: 1, config: cE }));
    return (
        r.useEffect(() => {
            x({ x: g, y: p, scale: A });
        }, [g, p, A, x]),
        (0, s.jsxs)(cc.animated.div, {
            ref: a,
            className: o()(cI.gg, t),
            "data-count": h,
            "aria-hidden": !0,
            style: {
                transform: (0, cc.to)([f.x, f.y, f.scale], (e, t, n) => `translate3d(${e}px, ${t}px, 0) scale(${n})`),
            },
            children: [
                u.map((e, t) =>
                    (0, s.jsx)(
                        "div",
                        {
                            className: cI.my,
                            children: (0, s.jsx)(tw.m, {
                                text: a_.Ay.getName(n, i, e),
                                asContainer: !0,
                                tag: "div",
                                children: (0, s.jsx)(tp.eu, {
                                    src: (function (e, t, n) {
                                        let i = nW.Ay.getMember(t, e.id);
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
                c && (0, s.jsx)(cC, { guildId: n, channelId: i, members: l, count: m }, "overflow"),
            ],
        })
    );
}
function cC(e) {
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
    return (0, s.jsx)(cf, {
        targetElementRef: a,
        guildId: t,
        channelId: n,
        users: i,
        shouldShow: d,
        onHoverOrFocus: c,
        children: (e) =>
            (0, s.jsx)("div", {
                className: o()(cI.my, cI.k2),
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
var c_ = n(183751);
function cj(e) {
    let { invite: t, message: n, guild: i, onTransitionToInviteChannel: l, onAcceptInstantInvite: a } = e,
        d = r.useRef(null),
        c = i ?? null;
    null == c && null != t.guild && (c = dM.DY(t.guild));
    let m = null != t.channel ? (0, dR.OY)(t.channel) : null;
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
        g = (0, u.bG)([ca.Ay], () => (h ? ca.Ay.getVoiceStatesForChannelAlt(m.id, c.id) : []), [m.id, c.id, h]),
        { label: A, sublabel: I } = (function (e) {
            let { currentUserId: t, author: n, voiceStates: i } = e,
                l = n.id === t,
                s = i.length > 0,
                r = i.some((e) => e.user?.id === n.id),
                a = i.length - !!r;
            if (!s)
                return {
                    label: l ? Y.intl.string(Y.t.DVDvCD) : Y.intl.string(Y.t.TY77rq),
                    sublabel: Y.intl.string(Y.t.wM2WTM),
                };
            let o = r ? Y.t["2RWMFV"] : Y.t.IWXzHV,
                d = r ? Y.t.Da7tZx : Y.t["3VbQvv"];
            return { label: l ? Y.intl.format(o, { othersCount: a }) : Y.intl.format(d, { othersCount: a }) };
        })({ currentUserId: (0, u.bG)([R.default], () => R.default.getId()), author: n.author, voiceStates: g }),
        E = (0, u.bG)([io.A], () => null != io.A.getGuild(c.id), [c.id]),
        v = (0, u.bG)([ea.Ay], () => ea.Ay.getVoiceChannelId() === m.id, [m.id]),
        C = (0, u.bG)([nW.Ay], () => dq([nW.Ay], t), [t]),
        _ = t.state === es.elq.ACCEPTING,
        { analyticsLocations: j } = (0, x.Ay)(f.A.INVITE_EMBED),
        N = (0, sl._U)(t.code, n.id),
        y = (function (e) {
            let { invite: t, message: n, voiceStates: i, guildId: l, channelId: s } = e;
            return (0, u.bG)(
                [ct.A, cr.A],
                () => {
                    if ((0, dT.G4)(t) && null != t.target_user) {
                        let e = ct.A.getStreamForUser(t.target_user.id, l);
                        if (null != e && e.channelId === s) return e;
                    }
                    let e = n.author.id;
                    if (i.some((t) => t.voiceState.userId === e && t.voiceState.selfStream)) {
                        let t = ct.A.getStreamForUser(e, l);
                        if (null != t && t.channelId === s) return t;
                    }
                    let r = i
                        .filter((t) => t.voiceState.selfStream && t.voiceState.userId !== e)
                        .map((e) => e.voiceState.userId);
                    if (0 === r.length) return null;
                    for (let e of [...r].sort((e, t) => {
                        let n = cr.A.getUserAffinity(e)?.vcProbability ?? 0;
                        return (cr.A.getUserAffinity(t)?.vcProbability ?? 0) - n;
                    })) {
                        let t = ct.A.getStreamForUser(e, l);
                        if (null != t && t.channelId === s) return t;
                    }
                    return null;
                },
                [t, n, i, l, s],
            );
        })({ invite: t, message: n, voiceStates: g, guildId: c.id, channelId: m.id }),
        b = (0, cs.AO)(y),
        T = null != y,
        S = r.useCallback(() => {
            let e = E ? "transition" : "accept";
            (E ? l() : a(),
                (0, dj.he)(
                    {
                        invite: t,
                        action: e,
                        inviter_id: n.author.id,
                        invite_message_id: n.id,
                        invite_instance_id: N,
                        application_id: b?.id ?? void 0,
                        stream_key: null != y ? (0, cl._z)(y) : void 0,
                        number_of_users_in_channel: g.length,
                    },
                    j,
                ));
        }, [t, n, j, N, E, b, y, g.length, l, a]),
        k = r.useCallback(() => {
            (E ? (0, sH.iN)(m.id) : a({ autoJoin: !1 }),
                eH.default.track(es.HAw.VOICE_INVITE_EMBED_BREADCRUMB_CLICKED, {
                    invite_code: t.code,
                    invite_guild_id: c.id,
                    invite_channel_id: m.id,
                    invite_instance_id: N,
                    is_member: E,
                    application_id: b?.id ?? null,
                    stream_key: null != y ? (0, cl._z)(y) : null,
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
    let M = (0, u.bG)([oe.Ay], () => oe.Ay.useReducedMotion),
        P = r.useRef(null),
        [O, D] = r.useState({ percentX: 0, percentY: 0, proximity: 0 }),
        G = (0, u.bG)(
            [cr.A],
            () => {
                let e = g.map((e) => e.user),
                    t = e.find((e) => e.id === n.author.id),
                    i = e
                        .filter((e) => e.id !== n.author.id)
                        .sort((e, t) => {
                            let n = cr.A.getUserAffinity(e.id)?.vcProbability ?? 0;
                            return (cr.A.getUserAffinity(t.id)?.vcProbability ?? 0) - n;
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
        className: c_.kL,
        children: [
            (0, s.jsxs)("div", {
                ref: P,
                className: c_.hw,
                onMouseMove: w,
                onMouseLeave: B,
                children: [
                    (0, s.jsx)("div", { className: c_.ys }),
                    (0, s.jsx)("div", { className: c_.r$, style: { "--custom-number-of-dots": 20 } }),
                    (0, s.jsxs)("div", {
                        className: c_.rf,
                        children: [
                            (0, s.jsxs)("div", {
                                className: o()(c_.Qs, { [c_.tE]: 0 === G.length }),
                                children: [
                                    (0, s.jsx)(cd, { channel: m, guild: c, onClick: k }),
                                    (0, s.jsxs)("div", {
                                        className: c_.WD,
                                        children: [
                                            (0, s.jsx)(p.E, {
                                                variant: "body-md/medium",
                                                children: (0, s.jsx)(rV.A, { lineClamp: 3, delay: 150, children: A }),
                                            }),
                                            null != I
                                                ? (0, s.jsx)(p.E, {
                                                      variant: "body-sm/normal",
                                                      className: c_.$B,
                                                      children: (0, s.jsx)(rV.A, { delay: 150, children: I }),
                                                  })
                                                : null,
                                        ],
                                    }),
                                ],
                            }),
                            G.length > 0
                                ? (0, s.jsx)("div", {
                                      className: c_.RE,
                                      children: (0, s.jsx)(cv, {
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
                        className: c_.xk,
                        children: (0, s.jsx)(eh.$, {
                            onClick: S,
                            loading: _,
                            variant: v ? "secondary" : "active",
                            fullWidth: !0,
                            disabled: !C,
                            text: v ? Y.intl.string(Y.t["3xjX0U"]) : Y.intl.string(Y.t.gpqgah),
                        }),
                    }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: c_.qr,
                children: [
                    (0, s.jsx)(ci.EyeSlashIcon, { size: "custom", color: "currentColor", className: c_.Dq }),
                    (0, s.jsx)(p.E, {
                        variant: "body-sm/medium",
                        color: "currentColor",
                        lineClamp: 1,
                        children: Y.intl.string(Y.t.fkg9mQ),
                    }),
                ],
            }),
        ],
    });
}
function cN(e) {
    let { code: t, message: n, getAcceptInviteContext: i } = e,
        {
            invite: l,
            inviteError: a,
            transientResolveFailure: o,
        } = (0, u.cf)(
            [dL.A],
            () => ({
                invite: dL.A.getInvite(t),
                inviteError: dL.A.getInviteError(t),
                transientResolveFailure: dL.A.isTransientResolveFailure(t),
            }),
            [t],
        ),
        [d, c] = r.useState(() => ({ code: t, pending: (0, dS.Gz)(t) })),
        m = d.pending;
    d.code !== t && ((m = (0, dS.Gz)(t)), c({ code: t, pending: m }));
    let h = r.useEffectEvent(() => ({ inviteInstanceId: (0, sl._U)(t, n.id) })),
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
        let n = (0, dS.WL)(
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
        I = (0, u.bG)([io.A], () => (l?.guild != null ? io.A.getGuild(l.guild.id) : null), [l]),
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
        C = (0, u.bG)([dy.Ay], () => dy.Ay.getGuildScheduledEvent(A.guild_scheduled_event?.id), [A]);
    function _() {
        null != A.channel && dj.Ay.transitionToInvite(A, { forceTransition: !0 });
    }
    function j() {
        let { autoJoin: e } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        function n() {
            dj.Ay.acceptInviteAndTransitionToInviteChannel({
                inviteKey: t,
                context: i("Invite Button Embed", t),
                autoJoin: e,
            });
        }
        let s = null == I && l?.guild != null ? dM.DY(l.guild) : I;
        (0, dk.g0)({
            guildId: l?.guild?.id ?? null,
            guild: s,
            isMember: null != I,
            analyticsLocations: f,
            onGateConfirm: n,
        }) === dk.Wx.PROCEED && n();
    }
    let N = (0, s.jsx)(dQ, {
        onTransitionToInviteChannel: _,
        onAcceptInstantInvite: j,
        currentUserId: v,
        guild: I,
        invite: A,
        message: n,
    });
    switch (A.state) {
        case es.elq.RESOLVING:
            N = (0, s.jsx)(le, {});
            break;
        case es.elq.EXPIRED:
        case es.elq.BANNED:
            N = (0, s.jsx)(ce, { banned: A.state === es.elq.BANNED, author: n.author });
            break;
        case es.elq.ERROR:
            if (o) return null;
            N = (0, s.jsx)(dF, { author: n.author, inviteError: a });
            break;
        default:
            switch ((0, dT.On)(A)) {
                case dT.Xd.GROUP_DM:
                    N = (0, s.jsx)(dZ, {
                        onTransitionToInviteChannel: _,
                        onAcceptInstantInvite: j,
                        currentUserId: v,
                        invite: A,
                        message: n,
                    });
                    break;
                case dT.Xd.FRIEND:
                    N = (0, s.jsx)(dK, { invite: A, message: n, getAcceptInviteContext: i });
                    break;
                default:
                    if ((0, dT.G4)(A)) {
                        if (null != A.channel && (0, dR.OY)(A.channel).isGuildVoice() && null != A.guild && E) {
                            N = (0, s.jsx)(cj, {
                                onTransitionToInviteChannel: _,
                                onAcceptInstantInvite: j,
                                guild: I,
                                invite: A,
                                message: n,
                            });
                            break;
                        }
                        N = (0, s.jsx)(cn, {
                            onTransitionToInviteChannel: _,
                            onAcceptInstantInvite: j,
                            currentUserId: v,
                            message: n,
                            guild: I,
                            invite: A,
                        });
                        break;
                    }
                    if ((0, dT.ly)(A)) {
                        N = (0, s.jsx)(db.Ay, {
                            guildScheduledEvent: C,
                            guild: A.guild,
                            channel: A.channel,
                            isMember: null != I,
                            onAcceptInstantInvite: j,
                            onTransitionToInviteChannel: _,
                        });
                        break;
                    }
                    if ((0, dT.oK)(A)) {
                        N = (0, s.jsx)(dw, { invite: A, getAcceptInviteContext: i, message: n });
                        break;
                    }
                    if (null != A.channel && (0, dR.OY)(A.channel).isGuildVoice() && null != A.guild && E) {
                        N = (0, s.jsx)(cj, {
                            onTransitionToInviteChannel: _,
                            onAcceptInstantInvite: j,
                            guild: I,
                            invite: A,
                            message: n,
                        });
                        break;
                    }
                    (0, dN.v)(A) &&
                        (N = (0, s.jsx)(d8, {
                            onTransitionToInviteChannel: _,
                            onAcceptInstantInvite: j,
                            isMemberOfGuild: null != I,
                            invite: A,
                            message: n,
                        }));
            }
    }
    return null != l || m ? (0, s.jsx)(oM.A, { section: es.JJy.INVITE_LINK, children: N }) : null;
}
var cy = n(450568),
    cb = n(860227),
    cT = n(656941),
    cS = n(503002),
    ck = n(123791),
    cR = n(627363);
function cL(e) {
    let { applicationId: t, guildId: n } = e,
        { data: i } = (0, cR.YY)(t);
    return null == i ? null : (0, s.jsx)(cM, { app: i, guildId: n });
}
function cM(e) {
    let { app: t, guildId: i } = e;
    (0, ck.C)(t.id);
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
        icon: cS.ShopSparkleIcon,
        text: Y.intl.format(Y.t.XDRjs5, { appName: t.name }),
    });
}
var cP = n(349878),
    cO = n(96782),
    cD = n(367790),
    cG = n(861986),
    cU = n(87221),
    cw = n(313433);
function cB(e) {
    let { count: t } = e;
    return (0, s.jsxs)("div", {
        className: cw.kL,
        children: [
            Array.from({ length: t }, (e, t) =>
                (0, s.jsxs)(
                    "div",
                    {
                        className: cw.Yf,
                        children: [
                            (0, s.jsx)(cU.ImageWarningIcon, { size: "lg", color: n8.A.colors.TEXT_MUTED }),
                            (0, s.jsx)(p.E, {
                                variant: "body-sm/medium",
                                color: "text-muted",
                                children: Y.intl.string(Y.t.B2xSxL),
                            }),
                        ],
                    },
                    t,
                ),
            ),
            (0, s.jsxs)("div", {
                className: cw.Fj,
                children: [
                    (0, s.jsx)(iT.CircleInformationIcon, { size: "sm", color: n8.A.colors.TEXT_MUTED }),
                    (0, s.jsx)(p.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: Y.intl.string(Y.t["VGf+K3"]),
                    }),
                ],
            }),
        ],
    });
}
var cH = n(269849),
    cV = n(343552),
    cF = n(371803),
    cz = n(581619),
    cY = n(803931);
function cK(e) {
    return (0, rD.$o)({ ...e, showPlaybackSpeedControl: !0 });
}
let cW = [es.Auw.GIFV],
    cZ = 15 * np.A.Millis.MINUTE,
    cJ = new Set(["discord-developers", "discord-testers", "discord-townhall", "discordgameslab"]),
    cX = (e) => () => {
        let t = (0, cF.A)(e);
        return null == t
            ? null
            : (0, s.jsx)(om.A, {
                  width: t.width,
                  height: t.height,
                  src: t.src,
                  url: t.url,
                  format: t.format,
                  className: cY.jj,
              });
    };
function cq(e) {
    let { url: t, image: n, video: i, thumbnail: l, providerName: a, children: o } = e,
        d = r.useMemo(() => (0, cV.bu)(t, n, i, l, a), [t, n, i, l, a]);
    return (0, s.jsx)(lW.G.Provider, { value: d, children: o });
}
class c$ extends r.Component {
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
            ...(null != t ? { invite_instance_id: (0, sl._U)(t, i.id) } : {}),
        };
    };
    shouldRenderInvite(e) {
        let { channel: t } = this.props;
        return !(t.isDM() && !t.isSystemDM() && !t.isGroupDM() && cJ.has(e));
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
            case az.xC.MARK_AS_FALSE_POSITIVE:
                i = (0, s.jsx)(iM, { messageId: e.id, channelId: t.id });
                break;
            case az.xC.AGE_VERIFICATION_RETRY:
                i = (0, s.jsxs)(s.Fragment, {
                    children: [
                        (0, s.jsx)(ef, { channelId: t.id, messageId: e.id }),
                        (0, em.cc)(t.id, e.id) ? (0, s.jsx)(ej, { channelId: t.id }) : null,
                    ],
                });
                break;
            case az.xC.CONNECT_TO_TEEN:
                i = (0, s.jsx)(ev, { channelId: t.id });
                break;
            default:
                return null;
        }
        return (0, s.jsx)("div", { className: cY.od, children: i });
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
                                    return (0, s.jsx)(l0, { code: a, message: e });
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
                        cN,
                        { code: l, message: e, getAcceptInviteContext: this.getAcceptInviteContext },
                        l,
                    );
                case tk.I.TEMPLATE:
                    return (0, s.jsx)(si, { code: l }, l);
                case tk.I.EVENT:
                    return (0, s.jsx)(l4.A, { code: l }, l);
                case tk.I.CHANNEL_LINK:
                    return (0, s.jsx)(aQ, { code: l, message: e }, l);
                case tk.I.GUILD_PRODUCT:
                    return (0, s.jsx)(l6, { code: l }, l);
                case tk.I.SERVER_SHOP:
                    return (0, s.jsx)(ij, { guildId: l }, l);
                case tk.I.SOCIAL_LAYER_STOREFRONT: {
                    let n = (0, rA.rg)(l);
                    if (null == n) return null;
                    let i = n.scopeId;
                    if (n.skuIds.length > 1)
                        return (0, s.jsx)(
                            rk,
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
                        rR.A,
                        {
                            guildId: i,
                            skuId: r,
                            channel: t,
                            customNavigateToSocialLayerStorefront: () => {
                                (0, rp.navigateToSocialLayerStorefrontWithGuildPreview)({ guildId: i });
                            },
                        },
                        l,
                    );
                }
                case tk.I.SOCIAL_LAYER_STOREFRONT_APP: {
                    let n = (0, rA.rg)(l);
                    if (null == n) return null;
                    let i = n.scopeId;
                    if (n.skuIds.length > 1)
                        return (0, s.jsx)(
                            rk,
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
                    return (0, s.jsx)(rR.I, { applicationId: i, skuId: r, channel: t }, l);
                }
                case tk.I.QUESTS_EMBED:
                    return (0, s.jsx)(sO.A, { questId: l }, l);
                case tk.I.GAME_PROFILE:
                    return (0, s.jsx)(l_, { gameId: l, sourceUserId: e.author.id }, l);
                case tk.I.GAME_SERVER_SHARE:
                    return (0, s.jsx)(lK, { code: l }, l);
                case tk.I.USER_PROFILE:
                    return (0, s.jsx)(aU, { userId: l, guildId: t.guild_id, channelId: t.id, messageId: e.id }, l);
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
                    return (0, s.jsx)(lg, { code: l }, l);
                case tk.I.CONJURE_PROJECT:
                    return (0, s.jsx)(n6, { applicationId: l, guildId: t.guild_id ?? null, ticket: (0, nD.iW)(r) }, l);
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
                          className: cY.zv,
                          children: (0, s.jsx)(d_, {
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
            : (0, s.jsx)(cD.A, {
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
        if (0 === h.length || e.isPoll() || (0, aw._c)(e)) return null;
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
                    ...(0, su.Rr)(t, e),
                    original: t.url,
                    srcIsAnimated: (0, c.Lt)(t.flags ?? 0, es.sbO.IS_ANIMATED),
                }))
                .filter((e) => "INVALID" !== e.type)),
            (i = (0, cH.o)(n, t, "Media Mosaic")),
            { ...(n.length > 1 ? i : (0, cH.o)([], t, "Media Mosaic")), srcToOpenAtTime: i.srcToSeekOverride }),
            E = (0, c.Lt)(g, es.pr7.IS_VOICE_MESSAGE);
        function v(e, t) {
            let n = (0, c.Lt)(e.originalItem.flags ?? 0, es.sbO.IS_SPOILER) || (0, rL.BV)(l);
            return (0, aY.iW)(e.originalItem, t, n);
        }
        let C = p.map((t) => {
            let n = (0, su.aG)(t),
                i = {
                    message: e,
                    item: (0, cO.rC)(t, o),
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
                    renderAudioComponent: E ? cy.SX : cy.Nj,
                    renderImageComponent: cy.Cr,
                    renderVideoComponent: cy.I1,
                    renderPlaintextFilePreview: cy.R6,
                    renderGenericFileComponent: cy.UB,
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
                    gifFavoriteButton: cX(n),
                    allowFullScreen: this.props.allowFullScreen ?? !this.props.disableComponentInteractivity,
                },
                s = (0, aH.E)({ proxyURL: t.proxy_url, url: t.url });
            return (
                (i.onOpenInMediaViewer = I[s]),
                s in A && ((i.onClick = A[s]), (i.handlePreloadImage = f[s]), (i.onSeekRequest = x[s])),
                i
            );
        });
        return (0, s.jsx)(cP.A, { items: C });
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
            u = (0, aY.sC)(e, i, o, d);
        if (e.type === es.Auw.GIFT) return null;
        let m = cW.includes(e.type) ? e.url : (e.image?.url ?? e.video?.url);
        return (0, s.jsx)(
            cq,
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
            : (null != e.url && "" !== e.url ? sc.A.parseEmbedTitleWithoutLinks : sc.A.parseEmbedTitle)(t, !0, {
                  channelId: this.props.channel.id,
              });
    renderEmbedDescription = (e, t, n) =>
        e.type === es.Auw.RICH
            ? sc.A.parseRichEmbedText(t, !0, {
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
                      cz.zx.has(t.type) ||
                      (0, aV.p6)(t) ||
                      ((0, c.Lt)(t.flags ?? 0, es.iSj.IS_CONTENT_INVENTORY_ENTRY) &&
                          !(
                              0 ===
                                  (i = (e.components ?? []).filter((e) => e.type === sr.I5.CONTENT_INVENTORY_ENTRY))
                                      .length ||
                              i.some((e) => {
                                  let { contentInventoryEntry: t } = e;
                                  return !sa.has(t.content_type);
                              })
                          )) ||
                      (0, aV.V)(t) ||
                      (0, aV.G8)(t) ||
                      (0, aV.Xk)(t) ||
                      (function (e) {
                          let { type: t, url: n } = e;
                          if (t === es.Auw.RICH || null == n) return !1;
                          try {
                              return null != (0, nD.tY)(new URL(n));
                          } catch {
                              return !1;
                          }
                      })(t) ||
                      (0, aV.nL)(t)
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
                          c = (0, aY.sC)(t, e, d, i),
                          u = function () {
                              let d = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                              return (0, s.jsx)(
                                  a4,
                                  {
                                      components: t.components ?? [],
                                      message: e,
                                      gifAutoPlay: n,
                                      getGifFavButton: cX,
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
                                s6.Ay,
                                {
                                    type: s6.Ay.Types.EMBED,
                                    reason: c,
                                    isSingleMosaicItem: !0,
                                    containerStyles: { width: "fit-content" },
                                    children: (e) => u(e),
                                },
                                t.id,
                            )
                          : u();
                  }
                  let r = { renderImageComponent: rD.LL, renderVideoComponent: cK, renderLinkComponent: rD.bU };
                  if (
                      t.type === es.Auw.ARTICLE &&
                      null != t.url &&
                      /^https?:\/\/(?:canary|ptb|www)?\.discord(?:app)?\.com\/store\/skus\/(?:[0-9]+)/.test(t.url) &&
                      null != t.provider &&
                      "Discord" === t.provider.name
                  ) {
                      let i = aF.A.safeParseWithQuery(t.url);
                      if (null != i && null != i.pathname) {
                          let l = i.pathname.split("/")[3];
                          if (null != l)
                              return (0, s.jsx)(
                                  dh,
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
        return (0, s.jsx)(a3.N, {
            gifAutoPlay: t,
            getGifFavButton: cX,
            getOnMediaItemContextMenu:
                null == r
                    ? void 0
                    : (e) => (t) => {
                          (t.stopPropagation(), t.preventDefault(), r?.(t, e));
                      },
            shouldHideMediaOptions: i,
            enabledContentHarmTypeFlags: n,
            children: (0, s.jsx)(so.Ay, { message: e, shouldDisableInteractiveComponents: l }),
        });
    }
    renderActivityInvite(e) {
        if (null == e.activity) return null;
        let { channel: t, hideInviteEmbedBanner: n, hideActivityInvite: i } = this.props;
        return i ? null : (0, s.jsx)(cT.A, { channel: t, message: e, hideParty: !1, hideInviteEmbedBanner: n });
    }
    renderPublishBump(e) {
        return this.props.channel.type !== es.rbe.GUILD_ANNOUNCEMENT || this.props.isMessageSnapshot
            ? null
            : (0, s.jsx)(td, { channelId: e.channel_id, messageId: e.id });
    }
    renderEphemeralAccessories(e) {
        return (0, aK.ec)(e)
            ? (0, s.jsx)(ou.A, {
                  message: e,
                  onDeleteMessage: () => {
                      A.A.dismissAutomatedMessage(e);
                  },
              })
            : null;
    }
    renderStickersAccessories(e) {
        let t = (0, sL.o6)(e),
            { channel: n, isInteracting: i } = this.props;
        return 0 === t.length
            ? null
            : t.map((e) => (0, s.jsx)(an, { channel: n, isInteracting: i, renderableSticker: e }, e.id));
    }
    renderThreadAccessories(e) {
        if (e.hasFlag(es.pr7.HAS_THREAD) && !1 !== this.props.renderThreadAccessory)
            return (0, s.jsx)(aI, { message: e, compact: this.props.compact });
    }
    renderThreadRoleMentionWarning(e) {
        if (
            e.hasFlag(es.pr7.FAILED_TO_MENTION_SOME_ROLES_IN_THREAD) &&
            this.props.isCurrentUser &&
            !(Date.now() - iF.default.extractTimestamp(e.id) >= cZ)
        )
            return (0, s.jsx)("div", { className: cY.xM, children: Y.intl.string(Y.t.ma8Rs0) });
    }
    renderSuppressConfirmModal() {
        let { channel: e, message: t } = this.props;
        return (0, s.jsxs)(g.M, {
            dismissable: !0,
            header: Y.intl.string(Y.t.VL1KOk),
            confirmText: Y.intl.string(Y.t.YEHppG),
            cancelText: Y.intl.string(Y.t["ETE/oC"]),
            onCancel: () => this.setState({ showSuppressModal: !1 }),
            onConfirm: () => {
                (A.A.suppressEmbeds(e.id, t.id), this.setState({ showSuppressModal: !1 }));
            },
            children: [
                (0, s.jsx)(p.E, {
                    variant: "body-md/normal",
                    color: "text-default",
                    className: cY.IX,
                    children: Y.intl.string(Y.t["vXZ+Fo"]),
                }),
                (0, s.jsx)(p.E, {
                    variant: "body-md/normal",
                    color: "text-muted",
                    children: Y.intl.string(Y.t["5j2by3"]),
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
                  header: Y.intl.string(Y.t.CbTIEo),
                  confirmText: Y.intl.string(Y.t.kFwAsa),
                  cancelText: Y.intl.string(Y.t["ETE/oC"]),
                  onCancel: () => this.setState({ showRemoveAttachmentModal: !1, attachmentToDelete: null }),
                  onConfirm: () => {
                      let i = t.attachments.filter((e) => e.id !== n.id);
                      (A.A.patchMessageAttachments(e.id, t.id, i),
                          this.setState({ showRemoveAttachmentModal: !1, attachmentToDelete: null }));
                  },
                  children: (0, s.jsx)(p.E, {
                      variant: "body-md/normal",
                      color: "text-default",
                      className: cY.IX,
                      children: Y.intl.string(Y.t.faHmO3),
                  }),
              });
    }
    renderInteractionPremiumUpsell(e) {
        let t = e.applicationId;
        return e.type !== d.l.INTERACTION_PREMIUM_UPSELL || null == t
            ? null
            : (0, s.jsx)(cL, { applicationId: t, guildId: this.props.channel.guild_id });
    }
    renderEmbeddedApplicationInstanceEmbed(e) {
        let { application: t, activityInstance: n } = e;
        return null == t || null == n
            ? null
            : (0, s.jsx)(e0.c, {
                  contentClassification: t.content_classification,
                  channel: this.props.channel,
                  variant: "app_embed",
                  children: (0, s.jsx)(oc, {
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
                : (0, s.jsx)(sR, { embedUrl: t.url, message: e, channel: this.props.channel }, t.id),
        );
    }
    renderSafetyPolicyNotice(e) {
        return 1 === e.embeds.length && e.embeds[0].type === es.Auw.SAFETY_POLICY_NOTICE
            ? (0, s.jsx)(rs, { message: e })
            : null;
    }
    renderSafetySystemNotification(e) {
        return 1 === e.embeds.length && e.embeds[0].type === es.Auw.SAFETY_SYSTEM_NOTIFICATION
            ? (0, s.jsx)(rg, { embed: e.embeds[0] })
            : null;
    }
    renderMediaObscureNotice(e) {
        return (0 !== e.attachments.length || 0 !== e.embeds.length) && (0, iy.KM)(e)
            ? (0, s.jsx)(ik, { message: e })
            : null;
    }
    renderPoll(e, t) {
        if (null != t) return (0, s.jsx)(sP.A, { message: e, poll: t, className: cY.PM });
    }
    renderShareClientTheme(e) {
        return null != e.sharedClientTheme ? (0, s.jsx)(tb, { message: e }) : null;
    }
    renderReportedMessage(e) {
        if (e.messageSnapshots.length > 0 && (0, sD.Mn)(e, this.props.channel))
            return (0, s.jsx)(s5, { message: e, renderAccessories: this.props.renderAccessories });
    }
    renderForwardedMessage(e) {
        if (e.messageSnapshots.length > 0 && !(0, sD.Mn)(e, this.props.channel))
            return (0, s.jsx)(i1, {
                message: e,
                renderAccessories: this.props.renderAccessories,
                disableComponentInteractivity: this.props.disableComponentInteractivity,
                allowFullScreen: this.props.allowFullScreen,
                onMediaItemContextMenu: this.props.onMediaItemContextMenu,
            });
    }
    renderEditedTag(e, t) {
        return (0, s.jsx)(cG.A, { message: e, compact: t, location: cG.O.AFTER_ACCESSORIES });
    }
    renderRestrictedHiddenMedia(e) {
        let t,
            n,
            i =
                (n =
                    null !=
                    (t = (function (e) {
                        if (!(0, iz.A)(e)) return;
                        let t = e.messageSnapshots[0];
                        if (null != t) return new iK(e, t, 0);
                    })(e))
                        ? t.messageSnapshot.message
                        : e).attachments.length +
                n.embeds.length +
                (0, sL.o6)(n).length;
        return 0 === i
            ? null
            : (0, s.jsx)("div", {
                  id: (0, cb.XL)(e),
                  className: o()(this.props.className, cY.kL),
                  children: (0, s.jsx)(cB, { count: i }),
              });
    }
    render() {
        let { className: e, message: t, poll: n, compact: i } = this.props,
            { showSuppressModal: l, showRemoveAttachmentModal: r } = this.state;
        if (!0 === this.props.restrictedPreview) {
            let n = this.renderForwardedMessage(t);
            return null != n
                ? (0, s.jsx)("div", { id: (0, cb.XL)(t), className: o()(e, cY.kL), children: n })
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
                  id: (0, cb.XL)(t),
                  className: o()(e, cY.kL),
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
function cQ(e) {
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
        m = iB.X6.useSetting(),
        h = iB.hD.useSetting(),
        g = iB.rs.useSetting() && !(0, aa.A)(e.message),
        p = iB.jW.useSetting() && !1 !== e.renderReactions,
        A = iB.kt.useSetting(),
        f = (0, u.bG)([aB.A], () => null == n.guild_id || aB.A.canChatInGuild(n.guild_id), [n]),
        x = (0, u.bG)([sd.A], () => null != n.guild_id && sd.A.isLurking(n.guild_id), [n]),
        I = (0, u.bG)([nW.Ay, O.default], () => {
            let e = O.default.getCurrentUser();
            return (null != n.guild_id && null != e ? nW.Ay.getMember(n.guild_id, e.id)?.isPending : null) ?? !1;
        }),
        { canAddNewReactions: E, canManageMessages: v } = (0, u.cf)(
            [te.A],
            () => ({
                canAddNewReactions: f && te.A.can(es.xBc.ADD_REACTIONS, n),
                canManageMessages: te.A.can(es.xBc.MANAGE_MESSAGES, n),
            }),
            [f, n],
        ),
        C = (0, l1.ix)(n.guild_id),
        [, _] = (0, l2.c)(n.guild_id),
        j = (0, ai.Id)(n),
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
        y = d === i.author.id && j && !r,
        b = i.author.id === d,
        T = i.isFirstMessageInForumPost(n),
        S = (0, aZ.A)({
            channel: n,
            canChat: f,
            renderReactions: p,
            canAddNewReactions: E,
            isLurking: x,
            communicationDisabled: _,
            isActiveChannelOrUnarchivableThread: j,
            isAutomodQuarantined: C,
        }),
        k = (0, iD.S)((i.editedTimestamp ?? i.timestamp).valueOf()),
        L = (0, sm.A)(n?.id),
        M = (0, sM.A)(i),
        P = (0, ib.P)(i),
        D = (0, aW.z)(n),
        G = (0, az._f)(i.id, i.channel_id),
        U = (0, iN._R)(),
        w = (0, iG.U)();
    return (0, s.jsx)(c$, {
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
function c0(e) {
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
        c = iB.X6.useSetting(),
        u = iB.hD.useSetting(),
        m = iB.rs.useSetting(),
        h = iB.kt.useSetting(),
        g = (0, iG.U)(),
        p = (0, iD.S)((t.editedTimestamp ?? t.timestamp).valueOf()),
        A = (0, sm.A)(n?.id),
        f = (0, ib.P)(t),
        x = (0, az._f)(t.id, t.channel_id),
        I = (0, sM.A)(t);
    return (0, s.jsx)(c$, {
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
