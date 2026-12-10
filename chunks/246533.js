i.d(e, { default: () => H });
var n = i(477900),
    l = i(582128),
    a = i(613412),
    r = i(855986),
    s = i(404938),
    o = i(289873),
    u = i(834730),
    d = i(683438),
    c = i(711950),
    m = i(139286),
    g = i(826603),
    f = i(551401),
    A = i(71393),
    p = i(681579),
    I = i(535820),
    h = i(994500),
    b = i(287809),
    x = i(735547),
    S = i(242225);
function v(t) {
    return t.type === x.OK.FRIEND || t.type === x.OK.DM;
}
function y(t, e, i) {
    return t
        .filter(v)
        .map((t) => t.item)
        .filter((t) => (0, S.A)(t, e, i));
}
var k = i(235876),
    C = i(145890),
    T = i(841459),
    j = i(213374),
    E = i(778712),
    N = i(652215),
    O = i(331322),
    _ = i(966327),
    P = i(855755),
    R = i(290863),
    w = i(427262),
    G = i(75095),
    D = i(172799),
    M = i(839568);
let z = l.memo(function (t) {
    let { user: e, sendState: i, onInvite: a } = t,
        s = l.useId(),
        o = l.useCallback(() => a(e), [a, e]),
        d = (0, P.A)(i === D.iu.SENT),
        { status: c, isMobileOnline: m } = (0, r.cf)(
            [R.A],
            () => ({ status: R.A.getStatus(e.id), isMobileOnline: R.A.isMobileOnline(e.id) }),
            [e.id],
        );
    return (0, n.jsxs)("div", {
        ref: d,
        role: "listitem",
        tabIndex: -1,
        className: M.nM,
        children: [
            (0, n.jsx)(_.A, {
                user: e,
                size: E._3.SIZE_32,
                status: c !== N.clD.OFFLINE ? c : void 0,
                isMobile: m,
                "aria-hidden": !0,
            }),
            (0, n.jsxs)(O.B, {
                gap: 0,
                className: M.qg,
                children: [
                    (0, n.jsx)(u.E, {
                        id: s,
                        variant: "body-md/medium",
                        color: "text-default",
                        lineClamp: 1,
                        children: w.Ay.getName(e),
                    }),
                    (0, n.jsx)(u.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: w.Ay.getUserTag(e, { decoration: "never" }),
                    }),
                ],
            }),
            (0, n.jsx)(G.A, { sendState: i, onInvite: o, nameId: s }),
        ],
    });
});
i(673383);
var B = i(291848),
    F = i(792996);
function H(t) {
    let e,
        i,
        x,
        S,
        { guildId: v, source: E, ...O } = t,
        {
            users: _,
            isLoading: P,
            hasNoFriends: R,
            search: w,
        } = (function () {
            let t = (0, r.yK)([I.A, h.A, b.default], () =>
                    y(I.A.getInviteSuggestionRows(), b.default.getCurrentUser()?.id, h.A),
                ),
                [e, i] = l.useState(!0),
                [n, a] = l.useState(!1),
                s = l.useRef(""),
                o = l.useCallback((t) => {
                    ((s.current = t), (0, p.B)(t));
                }, []);
            return (
                l.useEffect(() => {
                    !(async function () {
                        try {
                            (await (0, p.t)({ omitUserIds: new Set() }),
                                a(0 === y(I.A.getInviteSuggestionRows(), b.default.getCurrentUser()?.id, h.A).length));
                        } catch {
                            return;
                        } finally {
                            i(!1);
                        }
                        "" !== s.current && (0, p.B)(s.current);
                    })();
                }, []),
                { users: t, isLoading: e, hasNoFriends: n, search: o }
            );
        })(),
        { getSendState: G, handleInvite: D } =
            ((i =
                null != (e = (0, r.bG)([A.A], () => A.A.getGuild(v)?.linkedGameOrganization ?? null))
                    ? (0, C.A)(e)
                    : null),
            (x = (0, k.i)((t) => (null != i ? t[i] : void 0))),
            {
                getSendState: l.useCallback((t) => x?.[t] ?? null, [x]),
                handleInvite: l.useCallback(
                    (t) => {
                        null != e && (0, T.A)((0, C.A)(e), e, t, j.A, { source: E, linkedGuildId: v });
                    },
                    [e, E, v],
                ),
            }),
        { data: H, isLoading: K } = (0, g.c)(v),
        U = (0, f.A)(v),
        L = (0, r.bG)([A.A], () => A.A.getGuild(v)?.linkedGameOrganization ?? null);
    (0, m.A)({
        name: a.ImpressionNames.GAME_ORGANIZATION_INVITE_ACTION_SHEET,
        type: a.ImpressionTypes.MODAL,
        properties: {
            source: E,
            application_id: L?.applicationId,
            game_organization_id: L?.gameOrganizationId,
            linked_guild_id: v,
        },
    });
    let [q, Q] = l.useState(""),
        V = l.useCallback(
            (t) => {
                (Q(t), w(t));
            },
            [w],
        ),
        Z = l.useCallback(() => V(""), [V]),
        W = l.useCallback(
            (t) => {
                let { row: e } = t,
                    i = _[e];
                return (0, n.jsx)(z, { user: i, sendState: G(i.id), onInvite: D }, i.id);
            },
            [_, G, D],
        ),
        X = P || (null == H && K);
    S =
        X || 0 === _.length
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
                              className: M.h5,
                              children: X
                                  ? (0, n.jsx)(o.y, {})
                                  : (0, n.jsx)(u.E, {
                                        variant: "body-sm/medium",
                                        color: "text-muted",
                                        children: F.intl.string(F.t.ojoWgX),
                                    }),
                          },
                          "status",
                      ),
              }
            : { sections: [_.length], sectionHeight: 0, rowHeight: 48, innerRole: "list", renderRow: W };
    let J = H?.name,
        Y =
            null != J
                ? F.intl.formatToPlainString(B.default.UoO0dk, { orgName: J })
                : F.intl.formatToPlainString(B.default.cRK6SQ, { displayNoun: U }),
        $ = F.intl.formatToPlainString(B.default.EnTIIr, { displayNoun: U }),
        tt =
            null != J
                ? F.intl.formatToPlainString(B.default.VGOQ4v, { orgName: J, displayNoun: U })
                : F.intl.formatToPlainString(B.default.BBk7Qw, { displayNoun: U });
    return !X && R
        ? (0, n.jsx)(s.a, {
              ...O,
              title: F.intl.string(B.default["3qrm/9"]),
              subtitle:
                  null != J
                      ? F.intl.formatToPlainString(B.default.yvx1ml, { orgName: J, displayNoun: U })
                      : F.intl.formatToPlainString(B.default["NyR+6P"], { displayNoun: U }),
              actions: [
                  {
                      variant: "primary",
                      text: F.intl.string(B.default.kdLF2T),
                      onClick: () => {
                          (c.A.transitionToSection(N.m3P.ADD_FRIEND, { explicit: !0 }), O.onClose());
                      },
                  },
              ],
          })
        : (0, n.jsx)(s.a, {
              ...O,
              title: $,
              subtitle: X ? void 0 : tt,
              input: X
                  ? void 0
                  : (0, n.jsx)(d.I, {
                        size: "md",
                        query: q,
                        onChange: V,
                        onClear: Z,
                        placeholder: Y,
                        "aria-label": Y,
                        autoFocus: !0,
                    }),
              listProps: S,
              actionBarInput: X
                  ? void 0
                  : (0, n.jsx)(u.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        children: F.intl.formatToPlainString(B.default.yKyx41, { days: 7 }),
                    }),
              actions: [],
          });
}
