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
    g = i(988912),
    p = i(826603),
    f = i(71393),
    h = i(681579),
    A = i(535820),
    y = i(994500),
    x = i(287809),
    I = i(735547),
    b = i(242225);
function v(e) {
    return e.type === I.OK.FRIEND || e.type === I.OK.DM;
}
function S(e, t, i) {
    return e
        .filter(v)
        .map((e) => e.item)
        .filter((e) => (0, b.A)(e, t, i));
}
var N = i(235876),
    j = i(145890),
    k = i(841459),
    C = i(213374),
    T = i(331322),
    E = i(534514),
    O = i(291848),
    _ = i(792996),
    G = i(839568);
function R(e) {
    let { displayNoun: t } = e;
    return (0, n.jsxs)(T.B, {
        gap: 8,
        align: "center",
        className: G.HY,
        children: [
            (0, n.jsx)(E.D, { variant: "heading-lg/semibold", children: _.intl.string(O.default["3qrm/9"]) }),
            (0, n.jsx)(d.E, {
                variant: "body-md/medium",
                color: "text-muted",
                children: _.intl.formatToPlainString(O.default["NyR+6P"], { displayNoun: t ?? "other" }),
            }),
        ],
    });
}
var w = i(778712),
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
        className: G.nM,
        children: [
            (0, n.jsx)(D.A, {
                user: t,
                size: w._3.SIZE_32,
                status: c !== P.clD.OFFLINE ? c : void 0,
                isMobile: m,
                "aria-hidden": !0,
            }),
            (0, n.jsxs)(T.B, {
                gap: 0,
                className: G.qg,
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
        I,
        b,
        { guildId: v, source: T, ...E } = e,
        {
            users: w,
            isLoading: D,
            hasNoFriends: B,
            search: M,
        } = (function () {
            let e = (0, r.yK)([A.A, y.A, x.default], () =>
                    S(A.A.getInviteSuggestionRows(), x.default.getCurrentUser()?.id, y.A),
                ),
                [t, i] = l.useState(!0),
                [n, a] = l.useState(!1),
                s = l.useRef(""),
                o = l.useCallback((e) => {
                    ((s.current = e), (0, h.B)(e));
                }, []);
            return (
                l.useEffect(() => {
                    !(async function () {
                        try {
                            (await (0, h.t)({ omitUserIds: new Set() }),
                                a(0 === S(A.A.getInviteSuggestionRows(), x.default.getCurrentUser()?.id, y.A).length));
                        } catch {
                            return;
                        } finally {
                            i(!1);
                        }
                        "" !== s.current && (0, h.B)(s.current);
                    })();
                }, []),
                { users: e, isLoading: t, hasNoFriends: n, search: o }
            );
        })(),
        { getSendState: z, handleInvite: F } =
            ((i =
                null != (t = (0, r.bG)([f.A], () => f.A.getGuild(v)?.linkedGameOrganization ?? null))
                    ? (0, j.A)(t)
                    : null),
            (I = (0, N.i)((e) => (null != i ? e[i] : void 0))),
            {
                getSendState: l.useCallback((e) => I?.[e] ?? null, [I]),
                handleInvite: l.useCallback(
                    (e) => {
                        null != t && (0, k.A)((0, j.A)(t), t, e, C.A, { source: T, linkedGuildId: v });
                    },
                    [t, T, v],
                ),
            }),
        { data: H, isLoading: U } = (0, p.c)(v),
        L = (0, r.bG)([g.A], () => g.A.getDisplayNounByGuildId(v), [v]),
        q = (0, r.bG)([f.A], () => f.A.getGuild(v)?.linkedGameOrganization ?? null);
    (0, m.A)({
        name: a.ImpressionNames.GAME_ORGANIZATION_INVITE_ACTION_SHEET,
        type: a.ImpressionTypes.MODAL,
        properties: {
            source: T,
            application_id: q?.applicationId,
            game_organization_id: q?.gameOrganizationId,
            linked_guild_id: v,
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
                    i = w[t];
                return (0, n.jsx)(K, { user: i, sendState: z(i.id), onInvite: F }, i.id);
            },
            [w, z, F],
        ),
        Y = D || (null == H && U);
    b =
        Y || 0 === w.length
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
                              className: G.h5,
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
            : { sections: [w.length], sectionHeight: 0, rowHeight: 48, innerRole: "list", renderRow: X };
    let J = H?.name,
        $ =
            null != J
                ? _.intl.formatToPlainString(O.default.UoO0dk, { orgName: J })
                : _.intl.formatToPlainString(O.default.cRK6SQ, { displayNoun: L ?? "other" }),
        ee = _.intl.formatToPlainString(O.default.EnTIIr, { displayNoun: L ?? "other" }),
        et =
            null != J
                ? _.intl.formatToPlainString(O.default.VGOQ4v, { orgName: J, displayNoun: L ?? "other" })
                : _.intl.formatToPlainString(O.default.BBk7Qw, { displayNoun: L ?? "other" });
    return !Y && B
        ? (0, n.jsx)(s.a, {
              ...E,
              title: ee,
              subtitle: et,
              actions: [
                  {
                      variant: "primary",
                      text: _.intl.string(O.default.kdLF2T),
                      onClick: () => {
                          (c.A.transitionToSection(P.m3P.ADD_FRIEND, { explicit: !0 }), E.onClose());
                      },
                  },
              ],
              children: (0, n.jsx)(R, { displayNoun: L }),
          })
        : (0, n.jsx)(s.a, {
              ...E,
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
              listProps: b,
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
