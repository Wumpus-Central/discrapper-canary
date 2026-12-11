t.d(n, { default: () => C });
var i = t(477900),
    a = t(582128),
    l = t(613412),
    s = t(404938),
    r = t(331322),
    o = t(534514),
    d = t(834730),
    u = t(289873),
    c = t(139286),
    m = t(4901),
    p = t(546614),
    g = t(427262),
    x = t(855986),
    h = t(287809),
    f = t(145890);
t(321073);
var j = t(841459),
    A = t(213374),
    I = t(149164),
    N = t(646514),
    b = t(177953),
    v = t(235876),
    y = t(855755),
    E = t(892672),
    k = t(75095),
    z = t(172799),
    _ = t(291848),
    T = t(146587),
    G = t(428314);
let O = a.memo(function (e) {
    let { organization: n, userId: t, onInvite: l } = e,
        s = a.useId(),
        o = (0, f.A)((0, f.e)(n)),
        u = (0, v.i)((e) => e[o]?.[t] ?? null),
        c = a.useCallback(() => l(n), [l, n]),
        m = (0, y.A)(u === z.iu.SENT),
        { memberCount: p, maxMembers: g } = n;
    return (0, i.jsxs)("div", {
        ref: m,
        tabIndex: -1,
        className: G.nM,
        children: [
            (0, i.jsx)(E.A, { iconUrl: n.iconUrl, size: 40, fallback: "guild", radius: "sm" }),
            (0, i.jsxs)(r.B, {
                gap: 0,
                className: G.qg,
                children: [
                    (0, i.jsx)(d.E, {
                        id: s,
                        variant: "body-md/medium",
                        color: "text-strong",
                        lineClamp: 1,
                        children: n.name,
                    }),
                    null != p && null != g
                        ? (0, i.jsxs)(r.B, {
                              direction: "horizontal",
                              gap: 4,
                              align: "center",
                              children: [
                                  (0, i.jsx)(b.GroupIcon, { size: "xs", color: N.A.colors.ICON_SUBTLE }),
                                  (0, i.jsx)(d.E, {
                                      variant: "body-xs/normal",
                                      color: "text-subtle",
                                      children: T.intl.formatToPlainString(_.default.VuENGl, { count: p, max: g }),
                                  }),
                              ],
                          })
                        : null,
                ],
            }),
            (0, i.jsx)(k.A, { sendState: u, onInvite: c, nameId: s }),
        ],
    });
});
function S(e) {
    let { group: n, userId: t, onInvite: a } = e,
        { application: l } = n,
        s = (0, p.A)(l.id);
    return (0, i.jsxs)(r.B, {
        gap: 8,
        children: [
            (0, i.jsxs)(r.B, {
                direction: "horizontal",
                gap: 4,
                align: "center",
                children: [
                    (0, i.jsx)("img", {
                        src: (0, m.S)(l, s, 16) ?? "/assets/61b811529d456f5f.svg",
                        alt: "",
                        className: G.Gt,
                    }),
                    (0, i.jsx)(o.D, { variant: "body-sm/medium", color: "text-subtle", children: (0, m.z)(l, s) }),
                ],
            }),
            (0, i.jsx)("div", {
                className: G.Nr,
                children: n.gameOrganizations.map((e) => {
                    let { organization: n } = e;
                    return (0, i.jsx)(O, { organization: n, userId: t, onInvite: a }, n.id);
                }),
            }),
        ],
    });
}
function C(e) {
    let n,
        { userId: t, source: o, ...m } = e,
        {
            user: p,
            groups: N,
            error: b,
            handleInvite: v,
        } = (function (e, n) {
            let t = (0, x.bG)([h.default], () => h.default.getUser(e)),
                { data: i, error: l } = (0, I.Ay)("game_organization_invite_picker"),
                s = a.useMemo(
                    () =>
                        null != i
                            ? (function (e) {
                                  let n = new Map();
                                  for (let t of e) {
                                      let e = n.get(t.application.id);
                                      null != e
                                          ? e.gameOrganizations.push(t)
                                          : n.set(t.application.id, {
                                                application: t.application,
                                                gameOrganizations: [t],
                                            });
                                  }
                                  return Array.from(n.values());
                              })(i)
                            : null,
                    [i],
                ),
                r = a.useCallback(
                    (e) => {
                        if (null == t) return;
                        let i = (0, f.e)(e);
                        (0, j.A)((0, f.A)(i), i, t, A.A, { source: n, linkedGuildId: e.guildId });
                    },
                    [t, n],
                );
            return { user: t, groups: s, error: l, handleInvite: r };
        })(t, o);
    return (
        (0, c.A)({
            name: l.ImpressionNames.GAME_ORGANIZATION_INVITE_ACTION_SHEET,
            type: l.ImpressionTypes.MODAL,
            properties: { source: o },
        }),
        (n =
            null == N
                ? null != b
                    ? (0, i.jsx)(d.E, {
                          variant: "body-sm/medium",
                          color: "text-muted",
                          className: G.h5,
                          children: T.intl.string(T.t.fEptJP),
                      })
                    : (0, i.jsx)(u.y, { className: G.h5 })
                : 0 === N.length
                  ? (0, i.jsx)(d.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        className: G.h5,
                        children: T.intl.string(_.default.v7A3HG),
                    })
                  : (0, i.jsx)(r.B, {
                        gap: 24,
                        children: N.map((e) => (0, i.jsx)(S, { group: e, userId: t, onInvite: v }, e.application.id)),
                    })),
        (0, i.jsx)(s.a, {
            ...m,
            title: T.intl.string(_.default["wkSug+"]),
            subtitle: T.intl.formatToPlainString(_.default.txHfjn, { username: g.Ay.getName(p) ?? "", days: 7 }),
            actions: [],
            children: n,
        })
    );
}
t(673383);
