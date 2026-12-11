(t.r(n), t.d(n, { default: () => ef }));
var i = t(477900),
    l = t(582128),
    a = t(855986),
    r = t(627363),
    s = t(91242),
    o = t(289873),
    c = t(587895),
    d = t(477754),
    u = t(850891),
    m = t(933958),
    p = t(969151),
    A = t(824613),
    I = t(833147),
    x = t(503698),
    h = t.n(x),
    f = t(3026),
    j = t(862482),
    y = t(866665),
    v = t(821609),
    C = t(834730),
    T = t(265872),
    b = t(149468),
    g = t(717048),
    P = t(293432),
    N = t(574172),
    O = t(253932),
    k = t(246356),
    _ = t(365199),
    w = t(688810),
    E = t(384059),
    L = t(693409),
    R = t(146587);
function U(e) {
    let { onClick: n, ...t } = e,
        { parentAnalyticsLocation: l } = (0, w.Ay)();
    return (0, i.jsx)(L.A, {
        label: R.intl.string(R.t["UKOtz+"]),
        iconComponent: _.MoreHorizontalIcon,
        tooltipPosition: "bottom",
        onClick: (e) => {
            ((0, E.XJ)(l, E.OP.MORE), n(e));
        },
        ...t,
    });
}
var M = t(423562),
    S = t(520006),
    G = t(128286),
    W = t(619344),
    Y = t(734057),
    D = t(696451),
    z = t(287809),
    F = t(723702),
    V = t(427262),
    K = t(253400),
    B = t(475815),
    H = t(991898),
    $ = t(104171),
    q = t(47294),
    J = t(652934),
    X = t(135906),
    Z = t(652215),
    Q = t(16961),
    ee = t(52464);
let en = $.DN.SIZE_24;
function et(e) {
    let n,
        t,
        {
            application: r,
            channelId: s,
            compositeInstanceId: o,
            userIds: c,
            isRichPresenceInvite: d,
            onConfirmClosePopout: u,
        } = e,
        m = (0, a.bG)([Y.A], () => Y.A.getChannel(s)),
        p = O.Q_.useSetting(),
        A = (0, a.yK)(
            [D.Ay],
            () => (null == m || null == c ? [] : Array.from(c ?? []).map((e) => D.Ay.getMember(m.guild_id, e))),
            [m, c],
        ),
        I = l.useMemo(() => {
            let e = new Map();
            return (
                A.forEach((n) => {
                    null != n && void 0 !== n && e.set(n.userId, n);
                }),
                e
            );
        }, [A]),
        x = l.useCallback(
            (e, n) => {
                if (null == e || e === $.mt) return null;
                let t = I.get(e.id),
                    l = t?.nick ?? V.Ay.getName(e);
                return (0, i.jsx)(
                    y.m,
                    {
                        asContainer: !0,
                        text: l,
                        position: "bottom",
                        children: (0, i.jsx)(
                            "img",
                            { src: e.getAvatarURL(n?.guild_id, en), alt: l, className: ee.my },
                            e.id,
                        ),
                    },
                    e.id,
                );
            },
            [I],
        ),
        _ = (0, a.yK)(
            [z.default],
            () =>
                Array.from(c ?? [])
                    .map((e) => z.default.getUser(e))
                    .filter((e) => null != e),
            [c],
        ),
        {
            canStayOnTop: w,
            popoutWindowAlwaysOnTop: E,
            handleStayOnTop: L,
        } = ((n = (0, a.bG)([P.A], () => P.A.getIsAlwaysOnTop(Z.MLl.ACTIVITY_POPOUT))),
        (t = l.useCallback((e) => {
            N.uR(Z.MLl.ACTIVITY_POPOUT, e);
        }, [])),
        {
            canStayOnTop: F.isPlatformEmbedded && K.Ay.supportsFeature(Z.BYE.POPOUT_WINDOWS),
            popoutWindowAlwaysOnTop: n,
            handleStayOnTop: t,
        }),
        H = (0, Q.G)(),
        {
            rootNode: J,
            popoutWindow: et,
            toggleFullScreen: ei,
        } = (function () {
            let e,
                n,
                t,
                {
                    popoutWindow: i,
                    currentDocument: r,
                    rootNode: s,
                } = ((e = (0, a.bG)([P.A], () => P.A.getWindow(Z.MLl.ACTIVITY_POPOUT))),
                (n = l.useMemo(() => e?.window.document, [e])),
                (t = l.useMemo(() => n?.getElementById("app-mount"), [n])),
                { popoutWindow: e, currentDocument: n, rootNode: t }),
                [o, c] = l.useState(!1),
                d = l.useCallback(() => {
                    null == s || (o && (c(!1), (0, B.sP)(s, r)));
                }, [s, r, o]),
                u = l.useCallback(() => {
                    null != s && (o ? d() : (c(!0), (0, B.tl)(s)));
                }, [s, o, d]),
                m = l.useCallback(() => {
                    null != s && !(0, B._U)(s, r) && o && u();
                }, [s, r, o, u]);
            return (
                l.useEffect(
                    () => (
                        r?.addEventListener(B.Wb, m),
                        () => {
                            r?.removeEventListener(B.Wb, m);
                        }
                    ),
                    [r, m],
                ),
                { rootNode: s, popoutWindow: i, toggleFullScreen: u }
            );
        })(),
        el = l.useRef(null),
        ea = (0, i.jsx)(g.A, { application: r, size: 24, className: ee.Z2 });
    return (
        p && null != o && (ea = (0, i.jsx)(y.m, { asContainer: !0, text: o, position: "bottom", children: ea })),
        (0, i.jsx)(v.N, {
            theme: Z.NJ8.DARK,
            children: (e) =>
                (0, i.jsxs)("div", {
                    className: h()(ee.kL, e),
                    children: [
                        (0, i.jsxs)("div", {
                            className: h()(ee.ND, ee.c8),
                            children: [
                                ea,
                                (0, i.jsx)(C.E, {
                                    variant: "body-md/normal",
                                    color: "text-strong",
                                    className: ee.SX,
                                    children: (0, i.jsx)(f.A, { children: r.name }),
                                }),
                                _.length > 0
                                    ? (0, i.jsxs)(i.Fragment, {
                                          children: [
                                              (0, i.jsx)("div", {
                                                  className: ee.SC,
                                                  children: (0, i.jsx)(C.E, {
                                                      variant: "body-md/normal",
                                                      color: "text-muted",
                                                      children: ".",
                                                  }),
                                              }),
                                              (0, i.jsx)($.Ay, {
                                                  renderIcon: !1,
                                                  users: _,
                                                  size: en,
                                                  max: 6,
                                                  renderUser: (e) => x(e, m),
                                              }),
                                          ],
                                      })
                                    : null,
                            ],
                        }),
                        (0, i.jsxs)("div", {
                            className: h()(ee.ND, ee.fU),
                            children: [
                                (0, i.jsx)("div", { className: ee.Rv }),
                                (0, i.jsxs)("div", {
                                    className: ee.fc,
                                    children: [
                                        (0, i.jsx)(S.A, {
                                            appContext: Z.BRT.POPOUT,
                                            applicationId: r.id,
                                            channel: m,
                                            shouldPrioritizeGroupPlusIcon: !0,
                                            isRichPresenceInvite: d,
                                            iconClassName: ee.NS,
                                            size: j.$n.Sizes.TINY,
                                            look: j.$n.Looks.FILLED,
                                            buttonText: R.intl.string(R.t["6F9ivu"]),
                                            color: j.$n.Colors.TRANSPARENT,
                                        }),
                                        w
                                            ? (0, i.jsx)(W.A, { popoutWindowAlwaysOnTop: E, onToggleStayOnTop: L })
                                            : null,
                                        H
                                            ? (0, i.jsx)(G.A, {
                                                  popoutOpen: !0,
                                                  onOpenPopout: () => {},
                                                  onClosePopout: () => {
                                                      ((0, b.zV)(Z.HAw.ACTIVITY_POPOUT_POP_IN_BUTTON_CLICKED),
                                                          (0, q.A)({ onConfirm: u }));
                                                  },
                                              })
                                            : null,
                                        (0, i.jsx)(M.A, { node: J, guestWindow: et, onClick: ei }),
                                        (0, i.jsx)(
                                            T.Y,
                                            {
                                                targetElementRef: el,
                                                position: "bottom",
                                                renderPopout: (e) => {
                                                    let { closePopout: n } = e;
                                                    return (0, i.jsx)(k.A, {
                                                        children: (0, i.jsx)(X.default, {
                                                            application: r,
                                                            channelId: s,
                                                            onClose: n,
                                                        }),
                                                    });
                                                },
                                                children: (e, n) => {
                                                    let { isShown: t } = n;
                                                    return (0, l.createElement)(U, {
                                                        ...e,
                                                        buttonRef: el,
                                                        key: "more-options",
                                                        isActive: t,
                                                    });
                                                },
                                            },
                                            "more-options-popout",
                                        ),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
        })
    );
}
function ei(e) {
    let { application: n, channelId: t } = e,
        r = (0, a.bG)([m.Ay], () => m.Ay.getSelfEmbeddedActivities().get(n.id)),
        s = l.useCallback(async () => {
            (await (0, H.od)(n.id, t ?? null), (0, J.G)());
        }, [n.id, t]);
    return (0, i.jsx)(et, {
        application: n,
        channelId: t,
        compositeInstanceId: r?.compositeInstanceId,
        userIds: r?.userIds,
        isRichPresenceInvite: !1,
        onConfirmClosePopout: s,
    });
}
var el = t(835519);
function ea(e) {
    let { activity: n, renderHeader: t, renderActivityIFrameWithLoadedData: l, isLoading: r = !1 } = e,
        s = (0, a.bG)([c.A], () => {
            let e = n?.applicationId;
            return null == e ? void 0 : c.A.getApplication(e);
        });
    return (0, i.jsx)("div", {
        className: el.kL,
        children:
            null == n || null == s || r
                ? (0, i.jsx)(o.y, { className: el.pU })
                : (0, i.jsx)("div", {
                      className: el.U$,
                      children: (0, i.jsxs)("div", {
                          className: el.kq,
                          children: [
                              (0, i.jsx)("div", { className: el.N1, children: t({ activity: n, application: s }) }),
                              (0, i.jsx)(u.A, { type: "embedded-activity", applicationId: s.id }),
                              (0, i.jsx)("div", { className: el.Wc, children: l({ activity: n, application: s }) }),
                          ],
                      }),
                  }),
    });
}
function er() {
    let {
            embeddedActivity: e,
            channelId: n,
            guildId: t,
        } = (0, a.cf)([m.Ay], () => {
            let e = m.Ay.getCurrentEmbeddedActivity(),
                n = (0, p.H)(e?.location),
                t = (0, p.D)(e?.location);
            return { embeddedActivity: e, channelId: n, guildId: t };
        }),
        r = (0, a.bG)([m.Ay], () => e?.applicationId != null && m.Ay.isProxyTicketRefreshing(e.applicationId), [e]),
        s = l.useCallback(
            (e) => {
                let { application: t } = e;
                return (0, i.jsx)(ei, { application: t, channelId: n });
            },
            [n],
        ),
        o = l.useCallback(
            (l) => {
                let { application: a } = l,
                    r = {};
                null != e &&
                    ((r.instance_id = e.compositeInstanceId ?? e.launchId ?? ""),
                    (r.location_id = e.location?.id),
                    (r.launch_id = e.launchId),
                    (r.referrer_id = e.referrerId),
                    (r.custom_id = e.customId),
                    null != t && "" !== t && (r.guild_id = t),
                    null != n && "" !== n && (r.channel_id = n));
                let s = e?.url;
                return (0, i.jsx)(I.A, {
                    application: a,
                    queryParams: r,
                    url: s,
                    onIframeMount: (e) => (0, A.hN)(a.id, e),
                    onIframeUnmount: (e) => (0, A.WO)(a.id, e),
                    contextSource: { type: d.f.ACTIVITY, applicationId: a.id },
                });
            },
            [n, t, e],
        );
    return (0, i.jsx)(ea, { activity: e, isLoading: r, renderHeader: s, renderActivityIFrameWithLoadedData: o });
}
var es = t(144399),
    eo = t(625180),
    ec = t(567245);
function ed(e) {
    let { frame: n, application: t } = e,
        a = l.useCallback(async () => {
            (await eo.A.refreshProxyTicket(n.id), (0, ec.E)());
        }, [n.id]);
    return (0, i.jsx)(et, { application: t, isRichPresenceInvite: !0, onConfirmClosePopout: a, channelId: void 0 });
}
var eu = t(269094),
    em = t(165610),
    ep = t(193342);
function eA() {
    let e = (0, a.bG)([s.A], () => (0, em.ny)(s.A.getMainFrame())),
        n = e?.data.proxyTicketRefreshing ?? !1;
    return (0, i.jsx)(ea, {
        activity: e,
        isLoading: n,
        renderHeader: (e) => {
            let { activity: n, application: t } = e;
            return (0, i.jsx)(ed, { frame: n, application: t });
        },
        renderActivityIFrameWithLoadedData: (e) => {
            let { activity: n, application: t } = e;
            return (0, i.jsxs)("div", {
                className: ep.G,
                children: [(0, i.jsx)(eu.A, { frame: n, application: t }), (0, i.jsx)(es.A, { frameId: n.id })],
            });
        },
    });
}
var eI = t(853757),
    ex = t(902439),
    eh = t(620148);
function ef(e) {
    var n;
    let t,
        { windowKey: o } = e,
        c = (0, ex.A)(),
        d = (0, eh.A)(),
        u = (0, a.bG)([s.A], () => s.A.getMainFrame()),
        { data: m } = (0, r.YY)(u?.applicationId);
    ((n = null != c || null != u),
        (t = l.useRef(!1)),
        l.useEffect(() => {
            if (n) {
                t.current = !0;
                return;
            }
            if (!t.current) return;
            let e = window.setTimeout(() => {
                (0, N.close)(Z.MLl.ACTIVITY_POPOUT);
            }, 5e3);
            return () => window.clearTimeout(e);
        }, [n]));
    let p = d?.name ?? m?.name ?? R.intl.string(R.t.IC5Ann);
    return (0, i.jsx)(eI.A, {
        withTitleBar: !0,
        windowKey: o,
        title: p,
        children: null != d ? (0, i.jsx)(er, {}) : (0, i.jsx)(eA, {}),
    });
}
