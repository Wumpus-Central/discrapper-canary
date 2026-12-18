n.d(t, { SE: () => U, cO: () => O, VI: () => $, ES: () => y, bc: () => w, Ef: () => F });
var i = n(477900),
    l = n(582128),
    r = n(283973),
    o = n(497767),
    s = n(565829),
    a = n(492366),
    u = n(993401),
    c = n(855986),
    d = n(265872),
    m = n(165862),
    f = n(803664),
    x = n(509302),
    h = n(460597),
    p = n(994500),
    g = n(403362),
    I = n(183555),
    N = n(652215),
    E = n(146587);
function b(e) {
    let { user: t, analyticsLocation: n } = e,
        i = (0, c.bG)([p.A], () => p.A.getRelationshipType(t.id) === N.eA$.PENDING_OUTGOING),
        { trackUserProfileAction: r } = (0, I.NJ)(),
        o = (0, f.A)({
            user: t,
            location: n,
            onFriendRemove: () => r({ action: "REMOVE_FRIEND" }),
            onFriendRequestSent: () => r({ action: "SEND_FRIEND_REQUEST" }),
        }),
        s = (0, x.A)({ user: t }),
        a = (0, h.A)({ user: t });
    return l.useMemo(() => [i ? null : o, s, a].filter(g.Vq), [s, o, i, a]);
}
function j(e) {
    let { menuItems: t, children: n, targetElementRef: l } = e;
    return (0, i.jsx)(d.Y, {
        targetElementRef: l,
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, i.jsx)(m.W, {
                "data-menu-migrated-auto": !0,
                navId: "user-profile-friend-request-buttons",
                onSelect: void 0,
                onClose: n,
                "aria-label": E.intl.string(E.t.Jszi3G),
                children: t,
            });
        },
        children: (e) => n(e),
    });
}
var R = n(682348),
    G = n(429913),
    A = n(834730),
    P = n(769015),
    v = n(773544);
function M(e) {
    let { applications: t } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(A.E, {
                variant: "body-xs/semibold",
                color: "text-default",
                className: v.wx,
                children: E.intl.string(E.t["Uv/eTx"]),
            }),
            (0, i.jsx)("div", {
                className: v.p_,
                children: t.map((e) => {
                    if (null != e)
                        return (0, i.jsxs)(
                            "div",
                            {
                                className: v.nM,
                                children: [
                                    (0, i.jsx)(P.A, { game: e, size: P.M.XXSMALL }),
                                    (0, i.jsx)(A.E, {
                                        variant: "body-xs/normal",
                                        color: "text-muted",
                                        children: e.name,
                                    }),
                                ],
                            },
                            e.id,
                        );
                }),
            }),
        ],
    });
}
let _ = [];
function C(e) {
    let { gameFriends: t, hasIncomingPendingGameFriends: n, hasOutgoingPendingGameFriends: r } = e,
        [o, a] = l.useState(!1),
        u = l.useCallback(() => a(!0), []),
        c = l.useMemo(
            () =>
                o
                    ? t.map((e) => {
                          let { applicationId: t } = e;
                          return t;
                      })
                    : _,
            [o, t],
        ),
        d = (0, G.A)(c, o),
        m = l.useMemo(() => d.filter(g.Vq), [d]),
        { tooltipText: f, ariaLabel: x } = l.useMemo(() => {
            if (t.length > 0)
                return {
                    tooltipText: (0, i.jsx)(M, { applications: m }),
                    ariaLabel:
                        (function (e) {
                            switch (e.length) {
                                case 0:
                                    return;
                                case 1:
                                    return e[0].name;
                                case 2:
                                    return E.intl.formatToPlainString(E.t["G/lpQU"], {
                                        item1: e[0].name,
                                        item2: e[1].name,
                                    });
                                default:
                                    let t = e
                                            .slice(0, -1)
                                            .map((e) => {
                                                let { name: t } = e;
                                                return t;
                                            })
                                            .join(", "),
                                        n = e[e.length - 1];
                                    return E.intl.formatToPlainString(E.t.PIMweg, { items: t, last: n.name });
                            }
                        })(m) ?? E.intl.string(E.t.ujfP6f),
                };
            if (n) {
                let e = E.intl.string(E.t["0eWeav"]);
                return { tooltipText: e, ariaLabel: e };
            }
            if (r) {
                let e = E.intl.string(E.t.MCgl9c);
                return { tooltipText: e, ariaLabel: e };
            }
            throw Error("[GameRelationshipButton] Tooltip text and aria label should not be undefined.");
        }, [m, t.length, n, r]);
    return {
        onMouseEnter: u,
        ariaLabel: x,
        tooltipText: f,
        icon: l.useMemo(() => {
            if (t.length > 0) return R.UserPlatformIcon;
            if (n || r) return s.UserClockIcon;
            throw Error("[GameRelationshipButton] Icon should not be undefined.");
        }, [t.length, n, r]),
    };
}
var T = n(518477);
function D(e) {
    let { userId: t, analyticsLocation: n } = e,
        i = l.useCallback(() => a.A.addRelationship({ userId: t, context: { location: n } }), [n, t]);
    return { action: T.pt.SEND_FRIEND_REQUEST, icon: r.UserPlusIcon, text: E.intl.string(E.t.w5uwoI), onClick: i };
}
function O(e) {
    let { userId: t, analyticsLocation: n, ...l } = e,
        r = D({ userId: t, analyticsLocation: n });
    return (0, i.jsx)(u.FD, { ...r, ...l });
}
function U(e) {
    let { userId: t, analyticsLocation: n } = e,
        [r, o] = l.useState(!1),
        { text: s, onClick: a, ...c } = D({ userId: t, analyticsLocation: n }),
        d = l.useCallback(async () => {
            o(!0);
            try {
                await a?.();
            } finally {
                o(!1);
            }
        }, [a]);
    return (0, i.jsx)(u.br, { tooltipText: s, ...c, onClick: d, loading: r });
}
let k = {
        [N.eA$.FRIEND]: o.UserCheckIcon,
        [N.eA$.PENDING_OUTGOING]: s.UserClockIcon,
        [N.eA$.PENDING_INCOMING]: s.UserClockIcon,
    },
    S = {
        [N.eA$.FRIEND]: () => E.intl.string(E.t.G7jMpU),
        [N.eA$.PENDING_OUTGOING]: () => E.intl.string(E.t["s/+byI"]),
        [N.eA$.PENDING_INCOMING]: () => E.intl.string(E.t["6QQCQ+"]),
    };
function F(e) {
    let { user: t, relationshipType: n, analyticsLocation: r, ...o } = e,
        s = k[n],
        a = S[n](),
        c = b({ user: t, analyticsLocation: r }),
        d = l.useRef(null),
        m = { icon: s, tooltipText: a, ...o };
    return 0 === c.length
        ? (0, i.jsx)(u.q3, { ...m, disabled: !0 })
        : (0, i.jsx)(j, {
              targetElementRef: d,
              menuItems: c,
              children: (e) => (0, i.jsx)(u.q3, { buttonRef: d, ...e, ...m }),
          });
}
function w(e) {
    let { user: t, relationshipType: n, analyticsLocation: r, ...o } = e,
        s = k[n],
        a = S[n](),
        c = b({ user: t, analyticsLocation: r }),
        d = l.useRef(null),
        m = { icon: s, tooltipText: a, ...o };
    return 0 === c.length
        ? (0, i.jsx)(u.br, { ...m, disabled: !0, tooltipPosition: "top" })
        : (0, i.jsx)(j, {
              targetElementRef: d,
              menuItems: c,
              children: (e) => (0, i.jsx)(u.br, { buttonRef: d, ...e, ...m, tooltipPosition: "top" }),
          });
}
function y(e) {
    let {
            user: t,
            gameFriends: n,
            hasOutgoingPendingGameFriends: r,
            hasIncomingPendingGameFriends: o,
            analyticsLocation: s,
            ...a
        } = e,
        {
            tooltipText: c,
            onMouseEnter: d,
            ariaLabel: m,
            icon: f,
        } = C({ gameFriends: n, hasOutgoingPendingGameFriends: r, hasIncomingPendingGameFriends: o }),
        x = b({ user: t, analyticsLocation: s }),
        h = l.useRef(null),
        p = { icon: f, __unsupportedReactNodeAsText: c, "aria-label": m, onMouseEnter: d, ...a };
    return 0 === x.length
        ? (0, i.jsx)(u.q3, { ...p, disabled: !0 })
        : (0, i.jsx)(j, {
              targetElementRef: h,
              menuItems: x,
              children: (e) =>
                  (0, i.jsx)(u.q3, {
                      buttonRef: h,
                      ...e,
                      ...p,
                      onMouseEnter: function () {
                          (d?.(), e.onMouseEnter?.());
                      },
                  }),
          });
}
function $(e) {
    let {
            user: t,
            gameFriends: n,
            hasOutgoingPendingGameFriends: r,
            hasIncomingPendingGameFriends: o,
            analyticsLocation: s,
            ...a
        } = e,
        {
            tooltipText: c,
            onMouseEnter: d,
            ariaLabel: m,
            icon: f,
        } = C({ gameFriends: n, hasOutgoingPendingGameFriends: r, hasIncomingPendingGameFriends: o }),
        x = b({ user: t, analyticsLocation: s }),
        h = l.useRef(null),
        p = { icon: f, __unsupportedReactNodeAsText: c, "aria-label": m, onMouseEnter: d, ...a };
    return 0 === x.length
        ? (0, i.jsx)(u.br, { tooltipPosition: "left", tooltipAlign: "top", ...p, disabled: !0 })
        : (0, i.jsx)(j, {
              targetElementRef: h,
              menuItems: x,
              children: (e) =>
                  (0, i.jsx)(u.br, {
                      buttonRef: h,
                      tooltipPosition: "left",
                      tooltipAlign: "top",
                      ...e,
                      ...p,
                      onMouseEnter: function () {
                          (d?.(), e.onMouseEnter?.());
                      },
                  }),
          });
}
