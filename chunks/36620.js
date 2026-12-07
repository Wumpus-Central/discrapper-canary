(n.d(t, { i2: () => U, t3: () => k, R: () => H, Ay: () => Z }), n(321073));
var i = n(477900),
    r = n(582128),
    l = n(855986),
    s = n(143129),
    a = n(331322),
    o = n(834730),
    d = n(43990),
    u = n(534514),
    c = n(866665),
    h = n(408278),
    m = n(789645),
    g = n(192308),
    p = n(934058),
    f = n(630398),
    x = n(71393),
    A = n(83880),
    E = n(302614),
    S = n(667419),
    I = n(415173),
    v = n(427589),
    j = n(312130),
    y = n(661943),
    C = n(73153),
    b = n(998979),
    T = n(276983),
    _ = n(947980);
function w(e) {
    let t = e.application_id;
    return (e.overlay_widget?.device_permissions ?? []).filter(
        (e) => (0, T.de)(e) && "granted" !== b.A.getDecision(t, e),
    );
}
async function N(e) {
    let { modalContextKey: t, position: r } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    if (
        !(await (function (e) {
            let { project: t, modalContextKey: r } = e,
                l = !1;
            return new Promise((e) => {
                !(async function () {
                    try {
                        await (0, g.mM)(
                            async () => {
                                let { default: e } = await Promise.all([n.e(984955), n.e(649703)]).then(
                                    n.bind(n, 729882),
                                );
                                return (n) =>
                                    (0, i.jsx)(e, {
                                        ...n,
                                        project: t,
                                        onDecide: (e) => {
                                            l = e;
                                        },
                                    });
                            },
                            { contextKey: r, onCloseCallback: () => e(l) },
                        );
                    } catch {
                        e(!1);
                    }
                })();
            });
        })({ project: e, modalContextKey: t }))
    )
        return !1;
    let l = w(e);
    if (l.length > 0) {
        if (!0 !== (await (0, _.A)({ appName: e.name, iframeId: null, modalContextKey: t, permissions: l }))) return !1;
        C.h.dispatch({
            type: "CONJURE_DEVICE_PERMISSIONS_DECIDE",
            applicationId: e.application_id,
            permissions: l,
            allowed: !0,
        });
    }
    return ((0, y.$x)(e, r), !0);
}
var R = n(652215),
    O = n(313855),
    M = n(792996),
    D = n(258576),
    z = n(255324);
let k = [
    R.uss.VOICE_V3,
    R.uss.QUICK_ACTIONS,
    R.uss.NOTIFICATIONS,
    R.uss.TEXT_CHAT_V3,
    R.uss.FRIENDS,
    R.uss.ACTIVITY,
    R.uss.VIDEO,
    R.uss.GO_LIVE,
];
function P(e) {
    let { icon: t, label: n, description: r, checked: l, onChange: a } = e;
    return (0, i.jsxs)("div", {
        className: z.nM,
        children: [
            (0, i.jsx)("div", { className: z.aL, children: t }),
            (0, i.jsx)("div", {
                className: z.L6,
                children: (0, i.jsx)(s.d, { label: n, description: r, checked: l, onChange: a }),
            }),
        ],
    });
}
function V(e) {
    let { type: t, Icon: n, label: r, description: s } = e,
        a = (0, l.bG)([A.A], () => (0, S.$e)(t, A.A), [t]);
    return (0, i.jsx)(P, {
        icon: (0, i.jsx)(n, { size: "md", color: "currentColor" }),
        label: r,
        description: s,
        checked: a,
        onChange: (e) => (0, S.JA)(t, !e),
    });
}
function L(e) {
    let { project: t } = e;
    return (0, i.jsx)(v.A, { project: t, size: 32, className: z.Z2 });
}
function G(e) {
    return (0, l.bG)([A.A], () => (0, y.$5)(e, A.A), [e]);
}
function U(e) {
    let { project: t } = e,
        n = t.application_id,
        r = G(n);
    return (0, i.jsx)(P, {
        icon: (0, i.jsx)(L, { project: t }),
        label: t.name,
        description: M.intl.string(O.default["P7TOO/"]),
        checked: !r,
        onChange: (e) => (0, y.ht)(n, !e),
    });
}
function F(e) {
    let { project: t, modalContextKey: n } = e,
        r = t.application_id,
        s = (0, l.bG)([p.A], () => p.A.isServerProjectEnabled(r), [r]),
        u = G(r),
        c = M.intl.string(O.default["S/jd3c"]);
    return s
        ? (0, i.jsx)(P, {
              icon: (0, i.jsx)(L, { project: t }),
              label: t.name,
              description: c,
              checked: !u,
              onChange: (e) =>
                  (function (e, t) {
                      let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                          i = e.application_id;
                      t && w(e).length > 0 ? N(e, n) : (0, y.ht)(i, !t);
                  })(t, e, { modalContextKey: n }),
          })
        : (0, i.jsxs)("div", {
              className: z.nM,
              children: [
                  (0, i.jsx)("div", { className: z.aL, children: (0, i.jsx)(L, { project: t }) }),
                  (0, i.jsxs)(a.B, {
                      gap: 0,
                      className: z.L6,
                      children: [
                          (0, i.jsx)(o.E, {
                              variant: "body-md/medium",
                              color: "text-strong",
                              lineClamp: 1,
                              children: t.name,
                          }),
                          (0, i.jsx)(o.E, { variant: "body-sm/normal", color: "text-muted", children: c }),
                      ],
                  }),
                  (0, i.jsx)(d.$, {
                      size: "sm",
                      variant: "primary",
                      text: M.intl.string(D.default.IHEjZ9),
                      "aria-label": M.intl.formatToPlainString(D.default["i/Jaco"], { appName: t.name }),
                      onClick: () => N(t, { modalContextKey: n }),
                  }),
              ],
          });
}
function Y(e) {
    let { guildId: t, projects: n, modalContextKey: r } = e,
        s = (0, l.bG)([x.A], () => x.A.getGuild(t)?.name, [t]);
    return null == s
        ? null
        : (0, i.jsxs)(a.B, {
              gap: 8,
              children: [
                  (0, i.jsx)(u.D, { variant: "heading-xs/semibold", color: "text-muted", children: s }),
                  n.map((e) => (0, i.jsx)(F, { project: e, modalContextKey: r }, e.id)),
              ],
          });
}
function H(e) {
    let { projects: t, modalContextKey: n } = e,
        l = r.useMemo(() => {
            let e = new Map();
            for (let n of t) {
                if (null == n.guild_id) continue;
                let t = e.get(n.guild_id);
                null != t ? t.push(n) : e.set(n.guild_id, [n]);
            }
            return [...e];
        }, [t]);
    return (0, i.jsx)(i.Fragment, {
        children: l.map((e) => {
            let [t, r] = e;
            return (0, i.jsx)(Y, { guildId: t, projects: r, modalContextKey: n }, t);
        }),
    });
}
let W = [];
function Z(e) {
    let t,
        n,
        { onClose: s } = e,
        d = r.useMemo(
            () =>
                k.flatMap((e) => {
                    let t = I.A[e];
                    return t?.label != null &&
                        null != t.description &&
                        null != t.icon &&
                        (null == t.predicate || t.predicate())
                        ? [{ type: e, Icon: t.icon, label: t.label(), description: t.description() }]
                        : [];
                }),
            [],
        ),
        x =
            ((0, f.A)({ enabledOnly: !1 }),
            (t = (0, j.H)()),
            (n = (0, l.bG)([p.A], () => p.A.getOwnedProjects())),
            { owned: t ? n : W, server: (0, l.bG)([p.A], () => p.A.getServerProjects()) }),
        A = M.intl.string(M.t.cpT0Cq);
    return (0, i.jsx)(E.A, {
        className: z.nd,
        children: (0, i.jsxs)("section", {
            className: z.SV,
            "aria-labelledby": "overlay-widgets-panel-title",
            "data-testid": "overlay-widgets-panel",
            children: [
                (0, i.jsxs)(a.B, {
                    direction: "horizontal",
                    justify: "space-between",
                    align: "start",
                    gap: 8,
                    children: [
                        (0, i.jsxs)(a.B, {
                            gap: 4,
                            children: [
                                (0, i.jsx)(u.D, {
                                    id: "overlay-widgets-panel-title",
                                    variant: "heading-lg/semibold",
                                    color: "text-strong",
                                    children: M.intl.string(O.default["Qk/rJB"]),
                                }),
                                (0, i.jsx)(o.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: M.intl.string(O.default.HUjIgu),
                                }),
                            ],
                        }),
                        (0, i.jsx)(c.m, {
                            text: A,
                            children: (0, i.jsx)(h.K, {
                                icon: m.XSmallIcon,
                                variant: "icon-only",
                                size: "sm",
                                "aria-label": A,
                                onClick: s,
                            }),
                        }),
                    ],
                }),
                (0, i.jsxs)(a.B, {
                    gap: 8,
                    children: [
                        (0, i.jsx)(u.D, {
                            variant: "heading-xs/semibold",
                            color: "text-muted",
                            children: M.intl.string(M.t["/7xJCF"]),
                        }),
                        d.map((e) => {
                            let { type: t, Icon: n, label: r, description: l } = e;
                            return (0, i.jsx)(V, { type: t, Icon: n, label: r, description: l }, t);
                        }),
                    ],
                }),
                x.owned.length > 0
                    ? (0, i.jsxs)(a.B, {
                          gap: 8,
                          children: [
                              (0, i.jsx)(u.D, {
                                  variant: "heading-xs/semibold",
                                  color: "text-muted",
                                  children: M.intl.string(O.default["pbu+Yx"]),
                              }),
                              x.owned.map((e) => (0, i.jsx)(U, { project: e }, e.id)),
                          ],
                      })
                    : null,
                (0, i.jsx)(H, { projects: x.server, modalContextKey: (0, g.TI)(R.BRT.OVERLAY) }),
            ],
        }),
    });
}
