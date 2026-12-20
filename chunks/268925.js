n.d(t, { A: () => ef });
var l = n(477900),
    i = n(582128),
    a = n(503698),
    r = n.n(a),
    s = n(30740),
    o = n(598748),
    d = n(179771),
    u = n(855986),
    c = n(834730),
    m = n(329921),
    x = n(939249),
    g = n(339350),
    f = n(43990),
    h = n(331322),
    j = n(534514),
    v = n(404778),
    p = n(477782),
    b = n(687966),
    I = n(793574),
    E = n(688810),
    C = n(660298),
    N = n(284460),
    A = n(531913),
    y = n(417270),
    T = n(80291),
    _ = n(146587),
    D = n(429913),
    k = n(38145),
    O = n(100663),
    P = n(316980),
    M = n(881116),
    R = n(260498),
    G = n(95264),
    w = n(998194),
    W = n(325137),
    S = n(964349),
    U = n(334414),
    L = n(870771);
let H = L.HL;
function B(e) {
    let { user: t, application: n, guildId: a } = e,
        r = (0, W.A)(null, "ConjureProfileWidgetAttribution"),
        { creator: s, project: o, isSettled: d } = (0, P.A)(r ? n : null, null, r),
        u = null != o && (0, R.H_)(o) ? o : null,
        m = i.useCallback(() => {
            null != s && ((0, k.M)(), (0, O.openUserProfileModal)({ userId: s.id, guildId: a }));
        }, [s, a]),
        g = i.useCallback(() => {
            null != u && ((0, k.M)(), (0, G.A)(u, a));
        }, [u, a]),
        h = i.useCallback(() => {
            (0, k.H)(() => (0, w.A)(null));
        }, []);
    if (!r) return null;
    let j = null != s ? (0, l.jsx)(M.A, { profileWidget: !0, creator: s, guildId: a, color: "text-subtle" }) : null;
    return (0, l.jsxs)("div", {
        className: L.qr,
        children: [
            (0, l.jsx)("div", {
                className: L.V2,
                children: (0, l.jsx)("div", {
                    className: L.xL,
                    children:
                        null == s
                            ? d &&
                              (0, l.jsx)(c.E, {
                                  variant: "body-sm/normal",
                                  color: "text-subtle",
                                  lineClamp: 1,
                                  children: _.intl.string(U.default.BUJbp3),
                              })
                            : s.id === t.id
                              ? (0, l.jsx)("div", { className: L.RM, children: j })
                              : (0, l.jsx)(x.D, { className: L.Dw, onClick: m, children: j }),
                }),
            }),
            (0, l.jsxs)("div", {
                className: L.o1,
                children: [
                    null != u
                        ? (0, l.jsx)(f.$, {
                              variant: "primary",
                              size: "sm",
                              text: _.intl.string(U.default.XWgAfc),
                              onClick: g,
                          })
                        : null,
                    (0, l.jsx)(S.A, { text: _.intl.string(U.default["wjP/aC"]), variant: "secondary", onClick: h }),
                ],
            }),
        ],
    });
}
var F = n(90947),
    z = n(908804),
    K = n(9578),
    J = n(142288),
    q = n(421682),
    V = n(147930);
function Z(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    if (null == e) return null;
    let i = t.resolve(e, [F.oG.STRING, F.oG.NUMBER]);
    if (null == i) return (0, l.jsx)(s.r5, { variant: "body-sm/normal" });
    let a = "number" == typeof i.value ? t.numbers.format(i.value) : i.value;
    return (0, N.hO)(a, { noStyleAndInteraction: n || !t.interactive });
}
function Y(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
        i = t.resolve(e, [F.oG.MEDIA]);
    return null == i
        ? (0, l.jsx)("div", { className: V.xn, "aria-hidden": "true" })
        : (0, l.jsx)("img", { className: V.xn, alt: n, src: i.media.url });
}
function X(e) {
    let { config: t, context: n } = e,
        { components: i } = t,
        a = t.layout === z.U.WIDGET_TOP_HERO,
        r = i.hero?.fields,
        o = r?.thumbnail_size?.value ?? "lg",
        d = r?.thumbnail_position?.value ?? "right",
        u = a ? i.hero_image?.fields.image : r?.thumbnail,
        m = Z(a ? i.title?.fields.text : r?.title, n),
        x = Z(r?.caption, n),
        g = a
            ? ["subtitle_1", "subtitle_2", "subtitle_3"].map((e) => {
                  let t = (0, F.Hx)(i[e], n.resolve, n.numbers);
                  return "hidden" === t.status
                      ? null
                      : "skeleton" === t.status
                        ? (0, l.jsx)(s.r5, { variant: "body-sm/normal" }, e)
                        : (0, l.jsxs)(
                              "div",
                              {
                                  className: V.VA,
                                  children: [
                                      null != t.icon &&
                                          (0, l.jsx)("img", { width: 16, height: 16, alt: "", src: t.icon.url }),
                                      (0, l.jsx)(c.E, {
                                          variant: "body-sm/normal",
                                          color: "text-subtle",
                                          lineClamp: 2,
                                          children: n.interactive ? (0, N.hO)(t.text) : t.text,
                                      }),
                                  ],
                              },
                              e,
                          );
              })
            : null;
    return (0, l.jsxs)("div", {
        className: V.ZK,
        "data-size": o,
        "data-position": d,
        children: [
            null != u && Y(u, n, null == m && null == x ? n.widgetName : ""),
            null != m || null != x || a
                ? (0, l.jsxs)("div", {
                      className: V.Cd,
                      dir: a ? void 0 : "auto",
                      children: [
                          null != m &&
                              (0, l.jsx)(j.D, {
                                  variant: "heading-lg/medium",
                                  color: "text-default",
                                  lineClamp: 2,
                                  children: m,
                              }),
                          null != x &&
                              (0, l.jsx)("div", {
                                  dir: "auto",
                                  children: (0, l.jsx)(c.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      lineClamp: 2,
                                      children: x,
                                  }),
                              }),
                          g,
                      ],
                  })
                : null,
        ],
    });
}
function $(e) {
    let { layout: t, fields: n, slots: a, context: s } = e,
        o = t === z.U.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST,
        d = t === z.U.WIDGET_BOTTOM_CONJURE_GRID,
        u = s.resolve(n.url, [F.oG.STRING])?.value,
        m = s.interactive && null != u && /^https:\/\//i.test(u) && !/[\s\p{Cc}\p{Cf}]/u.test(u);
    function x(e) {
        let t = n[e],
            i = (d || o) && a.has(e);
        if (null == t && !i) return null;
        let r = "label" === e;
        return (0, l.jsx)("div", {
            dir: "auto",
            "aria-hidden": null == t,
            children: (0, l.jsx)(c.E, {
                variant: r ? "body-sm/normal" : "body-xs/normal",
                color: m ? "text-link" : r ? "text-default" : "text-subtle",
                lineClamp: 1,
                children: Z(t, s, m),
            }),
        });
    }
    let g = s.resolve(n.current, [F.oG.NUMBER]),
        f = s.resolve(n.max, [F.oG.NUMBER]),
        h = null != g && Number.isFinite(g.value),
        j = i.useId(),
        v = null != n.label || null != n.sublabel,
        p = x("label"),
        b = x("sublabel"),
        I = o || null != p || null != b,
        E = r()(V.AS, { [V.ux]: d, [V.J0]: o, [V.gd]: !o && !d }),
        C = (0, l.jsxs)(l.Fragment, {
            children: [
                a.has("thumbnail") && Y(n.thumbnail, s, d && !v ? (u ?? s.widgetName) : ""),
                I || h
                    ? (0, l.jsxs)("div", {
                          className: V.rv,
                          children: [
                              o && x("left_label"),
                              I && (0, l.jsxs)("div", { className: V.WD, id: j, "aria-hidden": !v, children: [p, b] }),
                              o && x("right_label"),
                              h &&
                                  (0, l.jsx)("progress", {
                                      className: V.qB,
                                      "aria-labelledby": v ? j : void 0,
                                      "aria-label": v ? void 0 : s.widgetName,
                                      max: 100,
                                      value: null != f && Number.isFinite(f.value) && f.value > 0 ? (0, F.eq)(g, f) : 0,
                                  }),
                          ],
                      })
                    : null,
            ],
        });
    return m
        ? (0, l.jsx)(K.A, {
              className: E,
              href: u,
              title: u,
              onClick: (e) => (e?.stopPropagation(), e?.preventDefault(), (0, q.h)({ href: u, shouldConfirm: !0 }), !0),
              children: C,
          })
        : (0, l.jsx)("div", { className: E, children: C });
}
function Q(e) {
    let { config: t, context: n } = e,
        { layout: i, components: a } = t,
        s = a.grid?.fields.items_per_row?.value,
        o = Object.keys(a)
            .sort()
            .flatMap((e) => {
                let t = a[e];
                return null != t && e.startsWith("item_") ? [{ key: e, fields: t.fields }] : [];
            }),
        d = new Set(
            o.flatMap((e) => {
                let { fields: t } = e;
                return Object.keys(t);
            }),
        );
    return (0, l.jsx)("div", {
        className: r()(V.Qs, { [V.hu]: i === z.U.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST, [V.E0]: d.has("current") }),
        "data-columns": s,
        children: o.map((e) => {
            let { key: t, fields: a } = e;
            return (0, l.jsx)($, { layout: i, fields: a, slots: d, context: n }, t);
        }),
    });
}
function ee(e) {
    let { rendererProps: t, interactive: n, widgetName: a } = e,
        { surfaceConfigs: r, locale: d, resolutionContext: u } = t,
        c = r[o.m.WIDGET_TOP],
        m = r[o.m.WIDGET_BOTTOM],
        x = i.useMemo(() => (0, F.eK)(d), [d]),
        g = { resolve: (0, F.JP)(u), numbers: x, interactive: n, widgetName: a },
        f = n ? N.hO : void 0;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            null == c
                ? null
                : c.layout === z.U.WIDGET_TOP_CONTAINED
                  ? (0, l.jsx)(s.kH, { ...t, surface: o.m.WIDGET_TOP, surfaceConfig: c, renderText: f })
                  : (0, l.jsx)(X, { config: c, context: g }),
            null != c && null != m && (0, l.jsx)("div", { className: V.yF }),
            null == m
                ? null
                : (0, J.k)(m.layout)
                  ? (0, l.jsx)(Q, { config: m, context: g })
                  : (0, l.jsx)(s.kH, { ...t, surface: o.m.WIDGET_BOTTOM, surfaceConfig: m, renderText: f }),
        ],
    });
}
var et = n(5960),
    en = n(915089),
    el = n(409626),
    ei = n(692969),
    ea = n(454908),
    er = n(46653),
    es = n(183555),
    eo = n(939496),
    ed = n(19333),
    eu = n(527748),
    ec = n(456999),
    em = n(58266);
function ex(e) {
    let {
        isCurrentUser: t,
        isLoading: n,
        hasData: i,
        isGame: a,
        showConnectCta: r,
        showReconnectCta: s,
        handleConnect: o,
        disableCTA: d,
        disableCTAActions: u,
        cta: m,
    } = e;
    return !t || d
        ? null
        : (u && ((r = !1), (s = !1), (m = void 0)),
          (0, l.jsxs)("div", {
              className: em.qr,
              children: [
                  n || i || r || s
                      ? null
                      : (0, l.jsxs)("div", {
                            className: em.o8,
                            children: [
                                (0, l.jsx)(g.HourglassIcon, { size: "xxs" }),
                                (0, l.jsx)(c.E, {
                                    variant: "body-sm/medium",
                                    color: "text-subtle",
                                    children: _.intl.string(a ? _.t.z5K4Uv : _.t["dHt+Mt"]),
                                }),
                            ],
                        }),
                  r
                      ? (0, l.jsx)(eg, {
                            heading: _.intl.string(_.t.UDPRLO),
                            content: _.intl.string(_.t["OW/2al"]),
                            buttons: (0, l.jsx)(f.$, { text: _.intl.string(_.t.S0W8Z5), onClick: o }),
                        })
                      : s
                        ? (0, l.jsx)(eg, {
                              heading: _.intl.string(_.t["9WarGY"]),
                              content: _.intl.string(_.t.qgxnKe),
                              buttons: (0, l.jsx)(f.$, { text: _.intl.string(_.t.vD60Pv), onClick: o }),
                          })
                        : m,
              ],
          }));
}
function eg(e) {
    let t = (0, l.jsxs)(h.B, {
        gap: 4,
        children: [
            e.showSuggestedForYou &&
                (0, l.jsx)(c.E, {
                    variant: "body-xs/medium",
                    color: "text-default",
                    children: _.intl.string(_.t.zMUr6Z),
                }),
            (0, l.jsx)(j.D, { variant: "heading-xs/medium", color: "text-default", children: e.heading }),
            (0, l.jsx)(c.E, { variant: "body-xs/normal", color: "text-subtle", children: e.content }),
        ],
    });
    return (0, l.jsxs)(h.B, {
        direction: "horizontal",
        gap: 24,
        padding: 12,
        fullWidth: !1,
        className: em.lO,
        children: [
            t,
            (0, l.jsx)(h.B, {
                direction: "horizontal",
                gap: 12,
                align: "center",
                justify: "end",
                fullWidth: !1,
                children: e.buttons,
            }),
        ],
    });
}
let ef = Object.assign(
    function (e) {
        let t,
            {
                user: n,
                widget: a,
                disableCTA: g,
                disableCTAActions: f,
                cta: h,
                previewHeader: j,
                subtle: k = !1,
                embedded: O = !1,
                allowEditing: P,
                disableInteraction: M,
                index: R,
                trailingContent: G,
                interactiveLinks: w = !1,
            } = e,
            W = (function (e) {
                let { trackUserProfileAction: t } = (0, es.NJ)(),
                    { user: n, widget: a, cta: s } = e,
                    o = (0, u.bG)([er.default], () => er.default.getId()) === n.id,
                    g = (0, D.h)(a.applicationId),
                    f = g?.getIconURL(16),
                    h = (function (e) {
                        let t = e?.getCanonicalGameId(),
                            { data: n } = (0, ea.I)(t);
                        return n;
                    })(g),
                    j = (0, en.GV)(),
                    v = (0, eu.Z)(a.id),
                    { primaryColor: p } = (0, eo.E)(),
                    b = (0, ei.A)({
                        location: "UserProfileApplicationWidget",
                        applicationId: h?.id,
                        source: el.GameProfileSources.UserProfileApplicationWidget,
                        sourceUserId: n.id,
                        trackEntryPointImpression: !0,
                    }),
                    {
                        fetched: N,
                        hasAlreadyLinked: A,
                        canStartAuthorization: y,
                        startAuthorization: T,
                        token: k,
                    } = (0, C.RD)(g),
                    { analyticsLocations: O } = (0, E.Ay)(I.A.USER_PROFILE_APPLICATION_WIDGET),
                    P = i.useCallback(() => {
                        y &&
                            (t({
                                action: A
                                    ? "PRESS_APPLICATION_WIDGET_LINKED_RECONNECT"
                                    : "PRESS_APPLICATION_WIDGET_UNLINKED_CONNECT",
                                applicationId: a.applicationId,
                            }),
                            T({ analyticsLocations: O }));
                    }, [y, A, T, t, a.applicationId, O]),
                    M = null == s && N && !A && y,
                    R =
                        null == s &&
                        N &&
                        A &&
                        y &&
                        null != k &&
                        !Array.from(d._.APPLICATION_IDENTITIES_SCOPES).some((e) => k.scopes.includes(e)) &&
                        !k.scopes.includes(d.F.SDK_SOCIAL_LAYER) &&
                        !k.scopes.includes(d.F.SDK_SOCIAL_LAYER_PRESENCE),
                    G = (0, l.jsxs)(l.Fragment, {
                        children: [
                            null != f
                                ? (0, l.jsx)("img", { className: em.Z2, src: f, width: 16, height: 16, alt: "" })
                                : null == g
                                  ? (0, l.jsx)("span", { className: em.qP })
                                  : null,
                            (0, l.jsx)(c.E, {
                                variant: "body-sm/medium",
                                children: g?.name != null ? g.name : (0, l.jsx)("div", { className: em.jC }),
                            }),
                            v &&
                                (0, l.jsx)(m.N, {
                                    variant: null != p ? "neutral" : "primary",
                                    "aria-label": _.intl.string(_.t.ceMCll),
                                }),
                        ],
                    }),
                    w =
                        null == h
                            ? (0, l.jsx)("div", { id: j, className: em.qd, children: G })
                            : (0, l.jsx)(x.D, { id: j, className: r()(em.qd, em.vk), onClick: b, children: G });
                return {
                    isCurrentUser: o,
                    application: g,
                    game: h,
                    openGameProfileModal: b,
                    handleConnect: P,
                    showConnectCta: M,
                    showReconnectCta: R,
                    headerTitle: w,
                    labelId: j,
                    isGame: g?.getCanonicalGameId() != null,
                };
            })(e),
            S = (0, A.A)(n.id, a.applicationId),
            U = e.rendererProps ?? S,
            L = (0, et.A)(a.applicationId, W.isCurrentUser),
            F = (function (e, t) {
                let { pending: n, refresh: i } = (0, T.A)(e);
                return t
                    ? (0, l.jsx)(p.Dr, {
                          id: "application-widget-refresh",
                          label: _.intl.string(_.t.wzzjk9),
                          leadingAccessory: { type: "icon", icon: y.RetryIcon },
                          disabled: n,
                          action: i,
                      })
                    : null;
            })(a.applicationId, !0 === L && !0 !== M),
            z =
                w ||
                (function (e) {
                    let { disableInteraction: t } = e;
                    return !0 !== t;
                })(e)
                    ? N.hO
                    : void 0,
            K = U.surfaceConfigs[o.m.WIDGET_TOP],
            q = U.surfaceConfigs[o.m.WIDGET_BOTTOM],
            { application: V } = W,
            Z = V?.conjureProjectId != null,
            Y = Z && !W.isCurrentUser && !0 !== M && null == j;
        if (Z && (0, J.n)(U.surfaceConfigs))
            t = (0, l.jsx)(ee, { rendererProps: U, interactive: null != z, widgetName: V.name });
        else {
            if (null == K || null == q) return null;
            t = (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(s.kH, {
                        ...U,
                        surface: o.m.WIDGET_TOP,
                        surfaceConfig: K,
                        header: null != j ? void 0 : W.headerTitle,
                        renderText: z,
                    }),
                    (0, l.jsx)(v.c, {}),
                    (0, l.jsx)(s.kH, { ...U, surface: o.m.WIDGET_BOTTOM, surfaceConfig: q, renderText: z }),
                ],
            });
        }
        let X = j?.title ?? (Z ? V.name : void 0),
            $ =
                j?.action ??
                (Z && W.isCurrentUser && P
                    ? (0, l.jsx)(ed.v, { widget: a, additionalMenuItems: F }, "manage")
                    : void 0);
        return (0, l.jsxs)(ec.A, {
            userId: n.id,
            widget: a,
            allowEditing: P,
            disableInteraction: M,
            index: R,
            trailingContent: G,
            className: r()(em.Y5, { [em.Ph]: Z && null == j, [H]: Y, [em.aK]: k, [em.VH]: null != j, [em.F9]: O }),
            headerClassName: null != j ? em.yl : Z ? em.Mc : em.JE,
            headerTitle:
                null != X
                    ? (0, l.jsx)(c.E, {
                          tag: "span",
                          variant: "body-sm/medium",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: X,
                      })
                    : void 0,
            headerActionButtons: null != $ ? [$] : void 0,
            labelId: null != X ? void 0 : W.labelId,
            additionalManageWidgetMenuItems: (0, l.jsxs)(l.Fragment, {
                children: [
                    null != W.game
                        ? (0, l.jsx)(p.Dr, {
                              id: "view-game-profile",
                              label: _.intl.string(_.t.ajHoOr),
                              leadingAccessory: { type: "icon", icon: b.GameControllerIcon },
                              action: W.openGameProfileModal,
                          })
                        : null,
                    F,
                ],
            }),
            children: [
                t,
                (0, l.jsx)(ex, {
                    isCurrentUser: W.isCurrentUser,
                    isLoading: U.isLoading,
                    hasData: U.hasIdentity,
                    isGame: W.isGame,
                    showConnectCta: W.showConnectCta,
                    showReconnectCta: W.showReconnectCta,
                    handleConnect: W.handleConnect,
                    disableCTA: g,
                    disableCTAActions: !0 === f || !1 !== L,
                    cta: h,
                }),
                Y && (0, l.jsx)(B, { user: n, application: V, guildId: e.guildId ?? null }),
            ],
        });
    },
    { Cta: eg },
);
