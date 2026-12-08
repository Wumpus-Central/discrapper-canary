t.d(n, { default: () => O });
var i = t(477900),
    a = t(582128),
    l = t(613412),
    s = t(404938),
    r = t(331322),
    o = t(534514),
    d = t(834730),
    u = t(289873),
    c = t(139286),
    m = t(427262),
    p = t(855986),
    g = t(287809),
    x = t(145890);
t(321073);
var h = t(841459),
    f = t(213374),
    j = t(149164),
    I = t(646514),
    A = t(177953),
    N = t(235876),
    b = t(855755),
    v = t(892672),
    y = t(75095),
    E = t(172799),
    k = t(291848),
    _ = t(792996),
    z = t(428314);
let T = a.memo(function (e) {
    let { organization: n, userId: t, onInvite: l } = e,
        s = a.useId(),
        o = (0, x.A)((0, x.e)(n)),
        u = (0, N.i)((e) => e[o]?.[t] ?? null),
        c = a.useCallback(() => l(n), [l, n]),
        m = (0, b.A)(u === E.iu.SENT),
        { memberCount: p, maxMembers: g } = n;
    return (0, i.jsxs)("div", {
        ref: m,
        tabIndex: -1,
        className: z.nM,
        children: [
            (0, i.jsx)(v.A, { iconUrl: n.iconUrl, size: 40, fallback: "guild", radius: "sm" }),
            (0, i.jsxs)(r.B, {
                gap: 0,
                className: z.qg,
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
                                  (0, i.jsx)(A.GroupIcon, { size: "xs", color: I.A.colors.ICON_SUBTLE }),
                                  (0, i.jsx)(d.E, {
                                      variant: "body-xs/normal",
                                      color: "text-subtle",
                                      children: _.intl.formatToPlainString(k.default.VuENGl, { count: p, max: g }),
                                  }),
                              ],
                          })
                        : null,
                ],
            }),
            (0, i.jsx)(y.A, { sendState: u, onInvite: c, nameId: s }),
        ],
    });
});
function G(e) {
    let { group: n, userId: t, onInvite: a } = e,
        { application: l } = n;
    return (0, i.jsxs)(r.B, {
        gap: 8,
        children: [
            (0, i.jsxs)(r.B, {
                direction: "horizontal",
                gap: 4,
                align: "center",
                children: [
                    (0, i.jsx)("img", { src: l.iconUrl ?? "/assets/61b811529d456f5f.svg", alt: "", className: z.Gt }),
                    (0, i.jsx)(o.D, { variant: "body-sm/medium", color: "text-subtle", children: l.name }),
                ],
            }),
            (0, i.jsx)("div", {
                className: z.Nr,
                children: n.gameOrganizations.map((e) => {
                    let { organization: n } = e;
                    return (0, i.jsx)(T, { organization: n, userId: t, onInvite: a }, n.id);
                }),
            }),
        ],
    });
}
function O(e) {
    let n,
        { userId: t, source: o, ...I } = e,
        {
            user: A,
            groups: N,
            error: b,
            handleInvite: v,
        } = (function (e, n) {
            let t = (0, p.bG)([g.default], () => g.default.getUser(e)),
                { data: i, error: l } = (0, j.Ay)("game_organization_invite_picker"),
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
                        let i = (0, x.e)(e);
                        (0, h.A)((0, x.A)(i), i, t, f.A, { source: n, linkedGuildId: e.guildId });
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
                          className: z.h5,
                          children: _.intl.string(_.t.fEptJP),
                      })
                    : (0, i.jsx)(u.y, { className: z.h5 })
                : 0 === N.length
                  ? (0, i.jsx)(d.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        className: z.h5,
                        children: _.intl.string(k.default.v7A3HG),
                    })
                  : (0, i.jsx)(r.B, {
                        gap: 24,
                        children: N.map((e) => (0, i.jsx)(G, { group: e, userId: t, onInvite: v }, e.application.id)),
                    })),
        (0, i.jsx)(s.a, {
            ...I,
            title: _.intl.string(k.default["wkSug+"]),
            subtitle: _.intl.formatToPlainString(k.default.txHfjn, { username: m.Ay.getName(A) ?? "", days: 7 }),
            actions: [],
            children: n,
        })
    );
}
t(673383);
