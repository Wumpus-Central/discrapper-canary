l.d(t, { U: () => ee });
var n = l(477900),
    r = l(582128),
    i = l.t(r, 2),
    a = l(435558),
    s = l.n(a),
    u = l(478676),
    o = l(46054),
    d = l(863071),
    c = l(932111),
    f = l(943444),
    h = l(503698),
    g = l.n(h),
    p = l(855986),
    m = l(939249),
    v = l(47167),
    b = l(734057),
    x = l(52133),
    y = l(71393),
    j = l(576705),
    k = l(260498),
    A = l(426035),
    w = l(722701),
    _ = l(521277),
    S = l(738604),
    C = l(697712),
    E = l(899434),
    I = l(652215),
    P = l(817784),
    N = l(146587);
function T(e, t) {
    if (e.kind !== t.kind) return !1;
    switch (e.kind) {
        case "destination":
            return "destination" === t.kind && (0, x.A)(e.destination, t.destination);
        case "settings":
            return "settings" === t.kind && e.projectId === t.projectId && e.guildId === t.guildId;
        case "patch_notes_offer":
            return "patch_notes_offer" === t.kind && (0, x.A)(e.editorProps, t.editorProps);
        case "patch_notes_sent":
            return "patch_notes_sent" === t.kind && (0, x.A)(e.sent, t.sent);
        case "unavailable":
        case "hidden":
            return !0;
    }
}
var L = l(129223);
function M(e) {
    let { channelId: t, label: l } = e,
        n = (0, p.bG)([b.A], () => b.A.getChannel(t), [t]);
    return (0, v.Ay)(n, !0) ?? l;
}
function R(e) {
    var t;
    let l,
        a,
        { target: s, label: u } = e,
        o =
            ((t = r.useContext(c.Fu)),
            (l = i.useContext(S.bI)?.guildId ?? null),
            (a = (0, p.bG)(
                [k.Ay, w.A, b.A, y.A, j.A],
                () => {
                    if ("overlay" === s.type)
                        return (0, E.de)()
                            ? { kind: "destination", destination: { type: "overlay" } }
                            : { kind: "unavailable" };
                    if (null == t) return "patch_notes" === s.type ? { kind: "hidden" } : { kind: "unavailable" };
                    let e = k.Ay.getProject(t);
                    switch (s.type) {
                        case "app_channel":
                        case "voice_channel": {
                            let t = b.A.getChannel(s.channelId),
                                l = t?.guild_id ?? e?.guild_id ?? null;
                            if (null == t || null == l || !j.A.can(I.xBc.VIEW_CHANNEL, t))
                                return { kind: "unavailable" };
                            return {
                                kind: "destination",
                                destination: { type: s.type, guildId: l, channelId: s.channelId },
                            };
                        }
                        case "profile_widget":
                            if (null == e) return { kind: "unavailable" };
                            return {
                                kind: "destination",
                                destination: {
                                    type: "profile_widget",
                                    guildId: "guild" === e.install_scope ? (e.guild_id ?? void 0) : void 0,
                                    applicationId: e.application_id,
                                },
                            };
                        case "bot_dm":
                            if (null == e) return { kind: "unavailable" };
                            return { kind: "destination", destination: { type: "bot_dm", botUserId: (0, A.Du)(e) } };
                        case "activity":
                            if (null == e) return { kind: "unavailable" };
                            return {
                                kind: "destination",
                                destination: { type: "activity", applicationId: e.application_id },
                            };
                        case "automod": {
                            if (null == e || "guild" !== e.install_scope || null == e.guild_id)
                                return { kind: "unavailable" };
                            let t = y.A.getGuild(e.guild_id);
                            if (null == t || !j.A.can(I.xBc.MANAGE_GUILD, t)) return { kind: "unavailable" };
                            return { kind: "destination", destination: { type: "automod", guildId: e.guild_id } };
                        }
                        case "server":
                            if (
                                null == e ||
                                "guild" !== e.install_scope ||
                                null == e.guild_id ||
                                null == y.A.getGuild(e.guild_id)
                            )
                                return { kind: "unavailable" };
                            return { kind: "destination", destination: { type: "server", guildId: e.guild_id } };
                        case "rail_pin": {
                            let l = w.A.getPublishStatus(t),
                                n = (l?.views != null && l.views.views.length > 0) || void 0;
                            if (!(0, E.y$)() || !(0, C._)(e, n) || null == e) return { kind: "unavailable" };
                            return {
                                kind: "destination",
                                destination: { type: "rail_pin", projectId: e.id, projectName: e.name },
                            };
                        }
                        case "settings": {
                            if (null == e) return { kind: "unavailable" };
                            let t = e.guild_id ?? l ?? void 0;
                            return { kind: "settings", projectId: e.id, guildId: t };
                        }
                        case "patch_notes": {
                            let n = w.A.getPublishStatus(t),
                                r = n?.patchNotesSent?.find((e) => e.publishedRevision === s.revision) ?? null;
                            if (null != r) return { kind: "patch_notes_sent", sent: r };
                            if (
                                null == e ||
                                "guild" !== e.install_scope ||
                                !(0, k.jf)(e) ||
                                s.revision !== n?.publishedRevision
                            )
                                return { kind: "hidden" };
                            let i = e.guild_id ?? (null != l ? (0, S.KL)(e, l) : null);
                            if (null == i) return { kind: "hidden" };
                            return {
                                kind: "patch_notes_offer",
                                editorProps: {
                                    projectId: t,
                                    guildId: i,
                                    applicationId: e.application_id,
                                    projectName: e.name,
                                    publishedRevision: s.revision,
                                },
                            };
                        }
                    }
                },
                [t, s, l],
                T,
            )),
            r.useMemo(() => {
                switch (a.kind) {
                    case "destination":
                        return { status: "ready", onPress: () => (0, E.D5)(a.destination) };
                    case "settings":
                        return { status: "ready", onPress: () => (0, E.tn)(a.projectId, a.guildId) };
                    case "patch_notes_offer":
                        return { status: "ready", onPress: () => (0, E.$l)(a.editorProps) };
                    case "patch_notes_sent":
                        return {
                            status: "ready",
                            muted: !0,
                            labelOverride: N.intl.formatToPlainString(P.default["35VEu5"], { sentHook: (e) => e }),
                            onPress: () => (0, _.Y0)(a.sent),
                        };
                    case "unavailable":
                        return { status: "unavailable" };
                    case "hidden":
                        return { status: "hidden" };
                }
            }, [a]));
    if ("hidden" === o.status) return null;
    if ("unavailable" === o.status) return u;
    let d = "app_channel" === s.type && u.startsWith("#") ? (0, n.jsx)(M, { channelId: s.channelId, label: u }) : u;
    return (0, n.jsx)(m.D, {
        tag: "a",
        role: "link",
        className: g()(L.n, { [L.o]: !0 === o.muted }),
        onClick: o.onPress,
        children: o.labelOverride ?? d,
    });
}
var $ = l(259691),
    D = l(621466),
    O = l(834730),
    q = l(234103),
    G = l(534514),
    U = l(20742),
    W = l(192308),
    F = l(866665),
    H = l(408278),
    z = l(26430),
    B = l(126522),
    K = l(165648);
let Z = { overflows: !1, canScrollLeft: !1, canScrollRight: !1 };
function V(e) {
    switch (e) {
        case "left":
            return B.Vl;
        case "center":
            return B.Hu;
        case "right":
            return B.Wk;
        default:
            return;
    }
}
function J(e) {
    let { table: t, output: l, state: r, className: i } = e;
    return (0, n.jsxs)("table", {
        className: g()(B.tp, i),
        children: [
            (0, n.jsx)("thead", {
                children: (0, n.jsx)("tr", {
                    className: B.U1,
                    children: t.headers.map((e, i) =>
                        (0, n.jsx)(
                            "th",
                            {
                                scope: "col",
                                className: g()(B.e4, V(t.alignments[i])),
                                children: (0, n.jsx)(O.E, {
                                    variant: "body-sm/semibold",
                                    color: "text-strong",
                                    tag: "span",
                                    scaleFontToUserSetting: !0,
                                    children: l(e, r),
                                }),
                            },
                            i,
                        ),
                    ),
                }),
            }),
            t.rows.length > 0
                ? (0, n.jsx)("tbody", {
                      children: t.rows.map((e, i) =>
                          (0, n.jsx)(
                              "tr",
                              {
                                  className: B.VR,
                                  children: e.map((e, i) =>
                                      (0, n.jsx)(
                                          "td",
                                          {
                                              className: g()(B.hC, V(t.alignments[i])),
                                              children: (0, n.jsx)(O.E, {
                                                  variant: "body-sm/normal",
                                                  color: "text-default",
                                                  tag: "span",
                                                  scaleFontToUserSetting: !0,
                                                  children: l(e, r),
                                              }),
                                          },
                                          i,
                                      ),
                                  ),
                              },
                              i,
                          ),
                      ),
                  })
                : null,
        ],
    });
}
function Y(e) {
    let { transitionState: t, onClose: l, returnRef: r, table: i, output: a, state: s } = e,
        u = N.intl.string(P.default.l4EE7R);
    return (0, n.jsx)(q.d, {
        transitionState: t,
        onClose: l,
        returnRef: r,
        "aria-label": u,
        size: "xl",
        children: (0, n.jsxs)("div", {
            className: B.yl,
            children: [
                (0, n.jsxs)("div", {
                    className: B.Hc,
                    children: [
                        (0, n.jsx)(G.D, { variant: "heading-lg/semibold", color: "text-strong", children: u }),
                        (0, n.jsx)(U.s_, {}),
                    ],
                }),
                (0, n.jsx)("div", {
                    className: g()(K.PT, B.SW),
                    children: (0, n.jsx)(J, { table: i, output: a, state: s, className: B.y1 }),
                }),
            ],
        }),
    });
}
function X(e) {
    let { table: t, output: l, state: i } = e,
        a = r.useRef(null),
        s = r.useRef(null),
        [u, o] = r.useState(Z),
        d = r.useCallback(() => {
            let e = a.current;
            if (null == e) return;
            let t = e.scrollWidth - e.clientWidth,
                l = t > 2,
                n = Math.abs(e.scrollLeft),
                r = l && n > 2,
                i = l && n < t - 2;
            o((e) =>
                e.overflows === l && e.canScrollLeft === r && e.canScrollRight === i
                    ? e
                    : { overflows: l, canScrollLeft: r, canScrollRight: i },
            );
        }, []);
    r.useLayoutEffect(() => {
        let e = a.current;
        if (null == e || (d(), "u" < typeof ResizeObserver)) return;
        let t = new ResizeObserver(d);
        t.observe(e);
        let l = e.firstElementChild;
        return (null != l && t.observe(l), () => t.disconnect());
    }, [d, t]);
    let c = r.useCallback(() => {
            (0, W.qf)((e) => (0, n.jsx)(Y, { ...e, returnRef: s, table: t, output: l, state: i }));
        }, [t, l, i]),
        f = r.useCallback(
            (e) => {
                ((0, D.vq)(e.target) && null != e.target.closest("a, button")) || c();
            },
            [c],
        ),
        h = N.intl.string(P.default.y0gNwM);
    return (0, n.jsxs)("div", {
        className: B.Gt,
        "data-conjure-table": !0,
        "data-overflows": u.overflows ? "true" : void 0,
        onDoubleClick: f,
        children: [
            (0, n.jsx)("div", {
                className: B.b,
                "data-scroll-left": u.canScrollLeft ? "true" : void 0,
                "data-scroll-right": u.canScrollRight ? "true" : void 0,
                children: (0, n.jsx)("div", {
                    ref: a,
                    className: B.XG,
                    "data-overflows": u.overflows ? "true" : void 0,
                    onScroll: d,
                    children: (0, n.jsx)(J, { table: t, output: l, state: i }),
                }),
            }),
            (0, n.jsx)("div", {
                className: B.h9,
                children: (0, n.jsx)("span", {
                    className: B.l1,
                    children: (0, n.jsx)(F.m, {
                        text: h,
                        children: (0, n.jsx)(H.K, {
                            buttonRef: s,
                            icon: z.MaximizeIcon,
                            size: "sm",
                            variant: "overlay-secondary",
                            onClick: c,
                            "aria-label": h,
                        }),
                    }),
                }),
            }),
        ],
    });
}
let Q = s().once(() =>
    o.A.reactParserFor({
        ...o.A.defaultRules,
        text: { ...o.A.defaultRules.text, match: (0, u.anyScopeRegex)(f.rT) },
        conjureTable: (0, f.JF)((e, t, l) => (0, n.jsx)(X, { table: e, output: t, state: l }, l.key)),
        conjureDeepLink: (0, d.pl)((e, t, l) => (0, n.jsx)(R, { target: e, label: t }, l)),
        conjureFile: (0, c.hL)((e, t) => (0, n.jsx)($.A, { attachmentId: e }, t)),
    }),
);
function ee() {
    for (var e = arguments.length, t = Array(e), l = 0; l < e; l++) t[l] = arguments[l];
    return Q()(...t);
}
