var i = n(477900),
    l = n(582128),
    a = n(503698),
    s = n.n(a),
    r = n(855986),
    o = n(554146),
    c = n(939249),
    d = n(834730),
    u = n(805251),
    p = n(687966),
    h = n(34188),
    A = n(597770),
    m = n(821609),
    g = n(265872),
    x = n(660298),
    C = n(294323),
    f = n(429913),
    I = n(643421),
    N = n(263775),
    E = n(409626),
    y = n(692969),
    j = n(980822),
    T = n(834757),
    _ = n(682163),
    v = n(832163),
    S = n(909004),
    P = n(46653),
    O = n(240248),
    R = n(49999),
    L = n(818348),
    b = n(146587),
    U = n(472344);
function M(e) {
    let [t, n] = (0, N.RF)(e, (0, I.c)(e), void 0, !0);
    return [t === e, n];
}
function w(e) {
    let {
        className: t,
        containerRef: n,
        icon: l,
        isAppIcon: a = !1,
        text: r,
        showBadge: o = !1,
        onClick: p,
        "aria-expanded": h,
        "aria-haspopup": A,
    } = e;
    return (0, i.jsxs)("div", {
        className: s()(t, U.kL),
        ref: n,
        children: [
            (0, i.jsxs)(c.D, {
                className: U.BQ,
                onClick: p,
                "aria-expanded": h,
                "aria-haspopup": A,
                children: [
                    null != l && (0, i.jsx)("div", { className: s()(U.zc, { [U.RT]: a }), children: l }),
                    (0, i.jsx)(d.E, { variant: "body-sm/normal", color: "text-strong", lineClamp: 1, children: r }),
                ],
            }),
            o && (0, i.jsx)(u.E, { type: "new", variant: "primary" }),
        ],
    });
}
function D(e) {
    let { className: t, applicationId: n } = e,
        { gameId: l, gameRecord: a } = (0, j.A)({ applicationId: n }),
        r = (0, y.A)({ gameId: l ?? void 0, source: E.GameProfileSources.VcHeaderActivity });
    if (null == r) return null;
    let o = a?.getIconURL(_.iu.MEDIUM),
        c = (0, O.uJ)(o)
            ? (0, i.jsx)(p.GameControllerIcon, { className: U.Kk })
            : (0, i.jsx)("img", { className: U.Kk, src: o, alt: "", "aria-hidden": !0 });
    return (0, i.jsx)(w, {
        className: s()(t, U.LM),
        icon: c,
        isAppIcon: !(0, O.uJ)(o),
        text: b.intl.string(b.t.f7aVGn),
        onClick: r,
    });
}
n.d(
    t,
    {},
    {
        F: function (e) {
            let t,
                { user: n, stream: a, channel: s } = e,
                [c, d] = l.useState(!1),
                u = (0, T.AO)(a),
                I = u?.id,
                N = (0, r.bG)([v.A], () => v.A.getDetectableIdsToApplicationIds()),
                E = null != I ? N[I] : null,
                y = (0, f.h)(E),
                j = E ?? I ?? null,
                O = (0, f.h)(j),
                {
                    isLoading: V,
                    applicationWidgetConfig: G,
                    profileApplicationWidget: k,
                    userApplicationIdentity: B,
                } = (0, C.A)(n.id, j),
                F = (0, r.bG)([P.default], () => P.default.getId()),
                H = l.useRef(null),
                [z, W] = M(o.M.SLAYER_STOREFRONT_VC_GIFTING_STREAM_HEADER_NEW_BADGE),
                [Y, X] = M(o.M.SLAYER_STOREFRONT_VC_GIFTING_PANEL_APP_WIDGET_CTA),
                { hasAlreadyLinked: K, canStartAuthorization: q, fetched: Z } = (0, x.RD)(F === n.id ? O : null),
                Q = F === n.id && q && !Z,
                J = l.useCallback(() => {
                    d(!1);
                }, []),
                $ = l.useCallback(() => {
                    X(R.i.USER_DISMISS);
                }, [X]),
                ee = Y && null != G && (K || q),
                et = null != k || ee,
                { rankIconUrl: en, rankText: ei } =
                    ((t = B?.profile),
                    l.useMemo(() => {
                        if (null == t || "1346069614634864772" !== j) return {};
                        let e = t.data?.primary?.rank_name;
                        return { rankIconUrl: t.data?.primary?.rank_image?.proxy_url, rankText: e };
                    }, [j, t])),
                {
                    isAppIcon: el,
                    icon: ea,
                    text: es,
                    renderPopout: er,
                    positionKey: eo,
                } = l.useMemo(() => {
                    if (et && null != j) {
                        let e = en ?? O?.getIconURL(_.iu.SMALL),
                            t = null != e && null == en,
                            l =
                                null != e
                                    ? (0, i.jsx)("img", { className: U.Kk, src: e, alt: "", "aria-hidden": !0 })
                                    : (0, i.jsx)(p.GameControllerIcon, { className: U.Kk });
                        return {
                            isAppIcon: t,
                            icon: l,
                            text: ei ?? b.intl.string(b.t["9njbm2"]),
                            renderPopout: function (e) {
                                return null == j
                                    ? null
                                    : (0, i.jsx)(S.V, {
                                          className: e,
                                          userId: n.id,
                                          channel: s,
                                          applicationId: j,
                                          onClose: J,
                                          canShowCTA: Y,
                                          onDismissCTA: $,
                                      });
                            },
                            positionKey: "widget-version",
                        };
                    }
                    if (null == y || null == E) return { isAppIcon: !1 };
                    let { icon: e, text: t } =
                        F === n.id
                            ? { icon: (0, i.jsx)(h.ShopIcon, { className: U.Kk }), text: b.intl.string(b.t.e6S76Q) }
                            : { icon: (0, i.jsx)(A.GiftIcon, { className: U.Kk }), text: b.intl.string(b.t["8ZzYIv"]) };
                    return {
                        isAppIcon: !1,
                        icon: e,
                        text: t,
                        renderPopout: function (e) {
                            return null == E
                                ? null
                                : (0, i.jsx)(S.Z, {
                                      className: e,
                                      userId: n.id,
                                      channel: s,
                                      applicationId: E,
                                      onClose: J,
                                  });
                        },
                        positionKey: "feature-card-version",
                    };
                }, [et, j, O, y, E, F, n.id, s, J, Y, $, en, ei]);
            return V || Q
                ? null
                : (0, i.jsx)(m.N, {
                      theme: L.NJ.DARK,
                      children: (e) =>
                          null == er
                              ? (0, i.jsx)(D, { className: e, applicationId: I })
                              : (0, i.jsx)(g.Y, {
                                    targetElementRef: H,
                                    shouldShow: c,
                                    animation: g.Y.Animation.FADE,
                                    position: "bottom",
                                    positionKey: eo,
                                    align: "center",
                                    spacing: 8,
                                    onRequestClose: J,
                                    renderPopout: () => er(e),
                                    children: () =>
                                        (0, i.jsx)(w, {
                                            className: e,
                                            containerRef: H,
                                            icon: ea,
                                            isAppIcon: el,
                                            text: es,
                                            showBadge: z,
                                            onClick: () => {
                                                (W(R.i.TAKE_ACTION), d((e) => !e));
                                            },
                                            "aria-expanded": c,
                                            "aria-haspopup": "dialog",
                                        }),
                                }),
                  });
        },
    },
);
