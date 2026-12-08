i.d(t, { default: () => U });
var n = i(477900),
    l = i(582128),
    a = i(613412),
    r = i(855986),
    s = i(404938),
    o = i(289873),
    d = i(834730),
    u = i(683438),
    c = i(711950),
    m = i(139286),
    g = i(826603),
    f = i(551401),
    A = i(71393),
    p = i(681579),
    h = i(535820),
    x = i(994500),
    I = i(287809),
    b = i(735547),
    v = i(242225);
function y(e) {
    return e.type === b.OK.FRIEND || e.type === b.OK.DM;
}
function S(e, t, i) {
    return e
        .filter(y)
        .map((e) => e.item)
        .filter((e) => (0, v.A)(e, t, i));
}
var j = i(235876),
    k = i(145890),
    C = i(841459),
    T = i(213374),
    E = i(331322),
    N = i(534514),
    O = i(291848),
    _ = i(792996),
    R = i(839568);
function w(e) {
    let { displayNoun: t } = e;
    return (0, n.jsxs)(E.B, {
        gap: 8,
        align: "center",
        className: R.HY,
        children: [
            (0, n.jsx)(N.D, { variant: "heading-lg/semibold", children: _.intl.string(O.default["3qrm/9"]) }),
            (0, n.jsx)(d.E, {
                variant: "body-md/medium",
                color: "text-muted",
                children: _.intl.formatToPlainString(O.default["NyR+6P"], { displayNoun: t }),
            }),
        ],
    });
}
var G = i(778712),
    P = i(652215),
    D = i(966327),
    B = i(855755),
    M = i(290863),
    z = i(427262),
    F = i(75095),
    H = i(172799);
let K = l.memo(function (e) {
    let { user: t, sendState: i, onInvite: a } = e,
        s = l.useId(),
        o = l.useCallback(() => a(t), [a, t]),
        u = (0, B.A)(i === H.iu.SENT),
        { status: c, isMobileOnline: m } = (0, r.cf)(
            [M.A],
            () => ({ status: M.A.getStatus(t.id), isMobileOnline: M.A.isMobileOnline(t.id) }),
            [t.id],
        );
    return (0, n.jsxs)("div", {
        ref: u,
        role: "listitem",
        tabIndex: -1,
        className: R.nM,
        children: [
            (0, n.jsx)(D.A, {
                user: t,
                size: G._3.SIZE_32,
                status: c !== P.clD.OFFLINE ? c : void 0,
                isMobile: m,
                "aria-hidden": !0,
            }),
            (0, n.jsxs)(E.B, {
                gap: 0,
                className: R.qg,
                children: [
                    (0, n.jsx)(d.E, {
                        id: s,
                        variant: "body-md/medium",
                        color: "text-default",
                        lineClamp: 1,
                        children: z.Ay.getName(t),
                    }),
                    (0, n.jsx)(d.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: z.Ay.getUserTag(t, { decoration: "never" }),
                    }),
                ],
            }),
            (0, n.jsx)(F.A, { sendState: i, onInvite: o, nameId: s }),
        ],
    });
});
function U(e) {
    let t,
        i,
        b,
        v,
        { guildId: y, source: E, ...N } = e,
        {
            users: G,
            isLoading: D,
            hasNoFriends: B,
            search: M,
        } = (function () {
            let e = (0, r.yK)([h.A, x.A, I.default], () =>
                    S(h.A.getInviteSuggestionRows(), I.default.getCurrentUser()?.id, x.A),
                ),
                [t, i] = l.useState(!0),
                [n, a] = l.useState(!1),
                s = l.useRef(""),
                o = l.useCallback((e) => {
                    ((s.current = e), (0, p.B)(e));
                }, []);
            return (
                l.useEffect(() => {
                    !(async function () {
                        try {
                            (await (0, p.t)({ omitUserIds: new Set() }),
                                a(0 === S(h.A.getInviteSuggestionRows(), I.default.getCurrentUser()?.id, x.A).length));
                        } catch {
                            return;
                        } finally {
                            i(!1);
                        }
                        "" !== s.current && (0, p.B)(s.current);
                    })();
                }, []),
                { users: e, isLoading: t, hasNoFriends: n, search: o }
            );
        })(),
        { getSendState: z, handleInvite: F } =
            ((i =
                null != (t = (0, r.bG)([A.A], () => A.A.getGuild(y)?.linkedGameOrganization ?? null))
                    ? (0, k.A)(t)
                    : null),
            (b = (0, j.i)((e) => (null != i ? e[i] : void 0))),
            {
                getSendState: l.useCallback((e) => b?.[e] ?? null, [b]),
                handleInvite: l.useCallback(
                    (e) => {
                        null != t && (0, C.A)((0, k.A)(t), t, e, T.A, { source: E, linkedGuildId: y });
                    },
                    [t, E, y],
                ),
            }),
        { data: H, isLoading: U } = (0, g.c)(y),
        L = (0, f.A)(y),
        q = (0, r.bG)([A.A], () => A.A.getGuild(y)?.linkedGameOrganization ?? null);
    (0, m.A)({
        name: a.ImpressionNames.GAME_ORGANIZATION_INVITE_ACTION_SHEET,
        type: a.ImpressionTypes.MODAL,
        properties: {
            source: E,
            application_id: q?.applicationId,
            game_organization_id: q?.gameOrganizationId,
            linked_guild_id: y,
        },
    });
    let [Q, V] = l.useState(""),
        Z = l.useCallback(
            (e) => {
                (V(e), M(e));
            },
            [M],
        ),
        W = l.useCallback(() => Z(""), [Z]),
        X = l.useCallback(
            (e) => {
                let { row: t } = e,
                    i = G[t];
                return (0, n.jsx)(K, { user: i, sendState: z(i.id), onInvite: F }, i.id);
            },
            [G, z, F],
        ),
        Y = D || (null == H && U);
    v =
        Y || 0 === G.length
            ? {
                  sections: [1],
                  sectionHeight: 0,
                  rowHeight: 192,
                  innerRole: "list",
                  renderRow: () =>
                      (0, n.jsx)(
                          "div",
                          {
                              role: "listitem",
                              className: R.h5,
                              children: Y
                                  ? (0, n.jsx)(o.y, {})
                                  : (0, n.jsx)(d.E, {
                                        variant: "body-sm/medium",
                                        color: "text-muted",
                                        children: _.intl.string(_.t.ojoWgX),
                                    }),
                          },
                          "status",
                      ),
              }
            : { sections: [G.length], sectionHeight: 0, rowHeight: 48, innerRole: "list", renderRow: X };
    let J = H?.name,
        $ =
            null != J
                ? _.intl.formatToPlainString(O.default.UoO0dk, { orgName: J })
                : _.intl.formatToPlainString(O.default.cRK6SQ, { displayNoun: L }),
        ee = _.intl.formatToPlainString(O.default.EnTIIr, { displayNoun: L }),
        et =
            null != J
                ? _.intl.formatToPlainString(O.default.VGOQ4v, { orgName: J, displayNoun: L })
                : _.intl.formatToPlainString(O.default.BBk7Qw, { displayNoun: L });
    return !Y && B
        ? (0, n.jsx)(s.a, {
              ...N,
              title: ee,
              subtitle: et,
              actions: [
                  {
                      variant: "primary",
                      text: _.intl.string(O.default.kdLF2T),
                      onClick: () => {
                          (c.A.transitionToSection(P.m3P.ADD_FRIEND, { explicit: !0 }), N.onClose());
                      },
                  },
              ],
              children: (0, n.jsx)(w, { displayNoun: L }),
          })
        : (0, n.jsx)(s.a, {
              ...N,
              title: ee,
              subtitle: Y ? void 0 : et,
              input: Y
                  ? void 0
                  : (0, n.jsx)(u.I, {
                        size: "md",
                        query: Q,
                        onChange: Z,
                        onClear: W,
                        placeholder: $,
                        "aria-label": $,
                        autoFocus: !0,
                    }),
              listProps: v,
              actionBarInput: Y
                  ? void 0
                  : (0, n.jsx)(d.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        children: _.intl.formatToPlainString(O.default.yKyx41, { days: 7 }),
                    }),
              actions: [],
          });
}
i(673383);
