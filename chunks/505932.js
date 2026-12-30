n.d(t, { U: () => ee });
var l = n(477900),
    r = n(582128),
    i = n.t(r, 2),
    a = n(435558),
    u = n.n(a),
    s = n(478676),
    o = n(46054),
    c = n(863071),
    d = n(932111),
    f = n(943444),
    h = n(503698),
    p = n.n(h),
    g = n(855986),
    m = n(939249),
    b = n(47167),
    v = n(734057),
    A = n(52133),
    y = n(71393),
    x = n(576705),
    _ = n(260498),
    j = n(426035),
    k = n(722701),
    C = n(521277),
    I = n(738604),
    E = n(697712),
    S = n(899434),
    w = n(652215),
    N = n(215380),
    R = n(146587);
function P(e, t) {
    if (e.kind !== t.kind) return !1;
    switch (e.kind) {
        case "destination":
            return "destination" === t.kind && (0, A.A)(e.destination, t.destination);
        case "settings":
            return "settings" === t.kind && e.projectId === t.projectId && e.guildId === t.guildId;
        case "patch_notes_offer":
            return "patch_notes_offer" === t.kind && (0, A.A)(e.editorProps, t.editorProps);
        case "patch_notes_sent":
            return "patch_notes_sent" === t.kind && (0, A.A)(e.sent, t.sent);
        case "unavailable":
        case "hidden":
            return !0;
    }
}
var G = n(129223);
function T(e) {
    let { channelId: t, label: n } = e,
        l = (0, g.bG)([v.A], () => v.A.getChannel(t), [t]);
    return (0, b.Ay)(l, !0) ?? n;
}
function $(e) {
    var t;
    let n,
        a,
        { target: u, label: s } = e,
        o =
            ((t = r.useContext(d.Fu)),
            (n = i.useContext(I.bI)?.guildId ?? null),
            (a = (0, g.bG)(
                [_.Ay, k.A, v.A, y.A, x.A],
                () => {
                    if ("overlay" === u.type)
                        return (0, S.de)()
                            ? { kind: "destination", destination: { type: "overlay" } }
                            : { kind: "unavailable" };
                    if (null == t) return "patch_notes" === u.type ? { kind: "hidden" } : { kind: "unavailable" };
                    let e = _.Ay.getProject(t);
                    switch (u.type) {
                        case "app_channel":
                        case "voice_channel": {
                            let t = v.A.getChannel(u.channelId),
                                n = t?.guild_id ?? e?.guild_id ?? null;
                            if (null == t || null == n || !x.A.can(w.xBc.VIEW_CHANNEL, t))
                                return { kind: "unavailable" };
                            return {
                                kind: "destination",
                                destination: { type: u.type, guildId: n, channelId: u.channelId },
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
                            return { kind: "destination", destination: { type: "bot_dm", botUserId: (0, j.Du)(e) } };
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
                            if (null == t || !x.A.can(w.xBc.MANAGE_GUILD, t)) return { kind: "unavailable" };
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
                            let n = k.A.getPublishStatus(t),
                                l = (n?.views != null && n.views.views.length > 0) || void 0;
                            if (!(0, S.y$)() || !(0, E._I)(e, l) || null == e) return { kind: "unavailable" };
                            return {
                                kind: "destination",
                                destination: { type: "rail_pin", projectId: e.id, projectName: e.name },
                            };
                        }
                        case "settings": {
                            if (null == e) return { kind: "unavailable" };
                            let t = e.guild_id ?? n ?? void 0;
                            return { kind: "settings", projectId: e.id, guildId: t };
                        }
                        case "patch_notes": {
                            let l = k.A.getPublishStatus(t),
                                r = l?.patchNotesSent?.find((e) => e.publishedRevision === u.revision) ?? null;
                            if (null != r) return { kind: "patch_notes_sent", sent: r };
                            if (
                                null == e ||
                                "guild" !== e.install_scope ||
                                !(0, _.jf)(e) ||
                                u.revision !== l?.publishedRevision
                            )
                                return { kind: "hidden" };
                            let i = e.guild_id ?? (null != n ? (0, I.KL)(e, n) : null);
                            if (null == i) return { kind: "hidden" };
                            return {
                                kind: "patch_notes_offer",
                                editorProps: {
                                    projectId: t,
                                    guildId: i,
                                    applicationId: e.application_id,
                                    projectName: e.name,
                                    publishedRevision: u.revision,
                                },
                            };
                        }
                    }
                },
                [t, u, n],
                P,
            )),
            r.useMemo(() => {
                switch (a.kind) {
                    case "destination":
                        return { status: "ready", onPress: () => (0, S.D5)(a.destination) };
                    case "settings":
                        return { status: "ready", onPress: () => (0, S.tn)(a.projectId, a.guildId) };
                    case "patch_notes_offer":
                        return { status: "ready", onPress: () => (0, S.$l)(a.editorProps) };
                    case "patch_notes_sent":
                        return {
                            status: "ready",
                            muted: !0,
                            labelOverride: R.intl.formatToPlainString(N.default["35VEu5"], { sentHook: (e) => e }),
                            onPress: () => (0, C.Y0)(a.sent),
                        };
                    case "unavailable":
                        return { status: "unavailable" };
                    case "hidden":
                        return { status: "hidden" };
                }
            }, [a]));
    if ("hidden" === o.status) return null;
    if ("unavailable" === o.status) return s;
    let c = "app_channel" === u.type && s.startsWith("#") ? (0, l.jsx)(T, { channelId: u.channelId, label: s }) : s;
    return (0, l.jsx)(m.D, {
        tag: "a",
        role: "link",
        className: p()(G.n, { [G.o]: !0 === o.muted }),
        onClick: o.onPress,
        children: o.labelOverride ?? c,
    });
}
var L = n(259691),
    M = n(621466),
    O = n(834730),
    U = n(234103),
    W = n(534514),
    D = n(20742),
    B = n(192308),
    z = n(866665),
    q = n(408278),
    F = n(26430),
    H = n(126522),
    V = n(165648);
let K = { overflows: !1, canScrollLeft: !1, canScrollRight: !1 };
function Y(e) {
    switch (e) {
        case "left":
            return H.Vl;
        case "center":
            return H.Hu;
        case "right":
            return H.Wk;
        default:
            return;
    }
}
function X(e) {
    let { table: t, output: n, state: r, className: i } = e;
    return (0, l.jsxs)("table", {
        className: p()(H.tp, i),
        children: [
            (0, l.jsx)("thead", {
                children: (0, l.jsx)("tr", {
                    className: H.U1,
                    children: t.headers.map((e, i) =>
                        (0, l.jsx)(
                            "th",
                            {
                                scope: "col",
                                className: p()(H.e4, Y(t.alignments[i])),
                                children: (0, l.jsx)(O.E, {
                                    variant: "body-sm/semibold",
                                    color: "text-strong",
                                    tag: "span",
                                    scaleFontToUserSetting: !0,
                                    children: n(e, r),
                                }),
                            },
                            i,
                        ),
                    ),
                }),
            }),
            t.rows.length > 0
                ? (0, l.jsx)("tbody", {
                      children: t.rows.map((e, i) =>
                          (0, l.jsx)(
                              "tr",
                              {
                                  className: H.VR,
                                  children: e.map((e, i) =>
                                      (0, l.jsx)(
                                          "td",
                                          {
                                              className: p()(H.hC, Y(t.alignments[i])),
                                              children: (0, l.jsx)(O.E, {
                                                  variant: "body-sm/normal",
                                                  color: "text-default",
                                                  tag: "span",
                                                  scaleFontToUserSetting: !0,
                                                  children: n(e, r),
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
function J(e) {
    let { transitionState: t, onClose: n, returnRef: r, table: i, output: a, state: u } = e,
        s = R.intl.string(N.default.l4EE7R);
    return (0, l.jsx)(U.d, {
        transitionState: t,
        onClose: n,
        returnRef: r,
        "aria-label": s,
        size: "xl",
        children: (0, l.jsxs)("div", {
            className: H.yl,
            children: [
                (0, l.jsxs)("div", {
                    className: H.Hc,
                    children: [
                        (0, l.jsx)(W.D, { variant: "heading-lg/semibold", color: "text-strong", children: s }),
                        (0, l.jsx)(D.s_, {}),
                    ],
                }),
                (0, l.jsx)("div", {
                    className: p()(V.PT, H.SW),
                    children: (0, l.jsx)(X, { table: i, output: a, state: u, className: H.y1 }),
                }),
            ],
        }),
    });
}
function Q(e) {
    let { table: t, output: n, state: i } = e,
        a = r.useRef(null),
        u = r.useRef(null),
        [s, o] = r.useState(K),
        c = r.useCallback(() => {
            let e = a.current;
            if (null == e) return;
            let t = e.scrollWidth - e.clientWidth,
                n = t > 2,
                l = Math.abs(e.scrollLeft),
                r = n && l > 2,
                i = n && l < t - 2;
            o((e) =>
                e.overflows === n && e.canScrollLeft === r && e.canScrollRight === i
                    ? e
                    : { overflows: n, canScrollLeft: r, canScrollRight: i },
            );
        }, []);
    r.useLayoutEffect(() => {
        let e = a.current;
        if (null == e || (c(), "u" < typeof ResizeObserver)) return;
        let t = new ResizeObserver(c);
        t.observe(e);
        let n = e.firstElementChild;
        return (null != n && t.observe(n), () => t.disconnect());
    }, [c, t]);
    let d = r.useCallback(() => {
            (0, B.qf)((e) => (0, l.jsx)(J, { ...e, returnRef: u, table: t, output: n, state: i }));
        }, [t, n, i]),
        f = r.useCallback(
            (e) => {
                ((0, M.vq)(e.target) && null != e.target.closest("a, button")) || d();
            },
            [d],
        ),
        h = R.intl.string(N.default.y0gNwM);
    return (0, l.jsxs)("div", {
        className: H.Gt,
        "data-conjure-table": !0,
        "data-overflows": s.overflows ? "true" : void 0,
        onDoubleClick: f,
        children: [
            (0, l.jsx)("div", {
                className: H.b,
                "data-scroll-left": s.canScrollLeft ? "true" : void 0,
                "data-scroll-right": s.canScrollRight ? "true" : void 0,
                children: (0, l.jsx)("div", {
                    ref: a,
                    className: H.XG,
                    "data-overflows": s.overflows ? "true" : void 0,
                    onScroll: c,
                    children: (0, l.jsx)(X, { table: t, output: n, state: i }),
                }),
            }),
            (0, l.jsx)("div", {
                className: H.h9,
                children: (0, l.jsx)("span", {
                    className: H.l1,
                    children: (0, l.jsx)(z.m, {
                        text: h,
                        children: (0, l.jsx)(q.K, {
                            buttonRef: u,
                            icon: F.MaximizeIcon,
                            size: "sm",
                            variant: "overlay-secondary",
                            onClick: d,
                            "aria-label": h,
                        }),
                    }),
                }),
            }),
        ],
    });
}
let Z = u().once(() =>
    o.A.reactParserFor({
        ...o.A.defaultRules,
        text: { ...o.A.defaultRules.text, match: (0, s.anyScopeRegex)(f.rT) },
        conjureTable: (0, f.JF)((e, t, n) => (0, l.jsx)(Q, { table: e, output: t, state: n }, n.key)),
        conjureDeepLink: (0, c.pl)((e, t, n) => (0, l.jsx)($, { target: e, label: t }, n)),
        conjureFile: (0, d.hL)((e, t) => (0, l.jsx)(L.A, { attachmentId: e }, t)),
    }),
);
function ee() {
    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return Z()(...t);
}
