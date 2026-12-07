n.d(t, { SE: () => D, cO: () => M, VI: () => w, ES: () => G, bc: () => F, Ef: () => U });
var l = n(477900),
    r = n(582128),
    i = n(283973),
    o = n(497767),
    s = n(565829),
    a = n(49229),
    u = n(993401),
    c = n(855986),
    d = n(265872),
    f = n(165862),
    p = n(803664),
    E = n(509302),
    R = n(460597),
    g = n(994500),
    _ = n(403362),
    m = n(183555),
    h = n(652215),
    A = n(792996);
function I(e) {
    let { user: t, analyticsLocation: n } = e,
        l = (0, c.bG)([g.A], () => g.A.getRelationshipType(t.id) === h.eA$.PENDING_OUTGOING),
        { trackUserProfileAction: i } = (0, m.NJ)(),
        o = (0, p.A)({
            user: t,
            location: n,
            onFriendRemove: () => i({ action: "REMOVE_FRIEND" }),
            onFriendRequestSent: () => i({ action: "SEND_FRIEND_REQUEST" }),
        }),
        s = (0, E.A)({ user: t }),
        a = (0, R.A)({ user: t });
    return r.useMemo(() => [l ? null : o, s, a].filter(_.Vq), [s, o, l, a]);
}
function x(e) {
    let { menuItems: t, children: n, targetElementRef: r } = e;
    return (0, l.jsx)(d.Y, {
        targetElementRef: r,
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, l.jsx)(f.W, {
                "data-menu-migrated-auto": !0,
                navId: "user-profile-friend-request-buttons",
                onSelect: void 0,
                onClose: n,
                "aria-label": A.intl.string(A.t.Jszi3G),
                children: t,
            });
        },
        children: (e) => n(e),
    });
}
var b = n(682348),
    O = n(429913),
    N = n(834730),
    v = n(769015),
    j = n(773544);
function S(e) {
    let { applications: t } = e;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(N.E, {
                variant: "body-xs/semibold",
                color: "text-default",
                className: j.wx,
                children: A.intl.string(A.t["Uv/eTx"]),
            }),
            (0, l.jsx)("div", {
                className: j.p_,
                children: t.map((e) => {
                    if (null != e)
                        return (0, l.jsxs)(
                            "div",
                            {
                                className: j.nM,
                                children: [
                                    (0, l.jsx)(v.A, { game: e, size: v.M.XXSMALL }),
                                    (0, l.jsx)(N.E, {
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
let C = [];
function P(e) {
    let { gameFriends: t, hasIncomingPendingGameFriends: n, hasOutgoingPendingGameFriends: i } = e,
        [o, a] = r.useState(!1),
        u = r.useCallback(() => a(!0), []),
        c = r.useMemo(
            () =>
                o
                    ? t.map((e) => {
                          let { applicationId: t } = e;
                          return t;
                      })
                    : C,
            [o, t],
        ),
        d = (0, O.A)(c, o),
        f = r.useMemo(() => d.filter(_.Vq), [d]),
        { tooltipText: p, ariaLabel: E } = r.useMemo(() => {
            if (t.length > 0)
                return {
                    tooltipText: (0, l.jsx)(S, { applications: f }),
                    ariaLabel:
                        (function (e) {
                            switch (e.length) {
                                case 0:
                                    return;
                                case 1:
                                    return e[0].name;
                                case 2:
                                    return A.intl.formatToPlainString(A.t["G/lpQU"], {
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
                                    return A.intl.formatToPlainString(A.t.PIMweg, { items: t, last: n.name });
                            }
                        })(f) ?? A.intl.string(A.t.ujfP6f),
                };
            if (n) {
                let e = A.intl.string(A.t["0eWeav"]);
                return { tooltipText: e, ariaLabel: e };
            }
            if (i) {
                let e = A.intl.string(A.t.MCgl9c);
                return { tooltipText: e, ariaLabel: e };
            }
            throw Error("[GameRelationshipButton] Tooltip text and aria label should not be undefined.");
        }, [f, t.length, n, i]);
    return {
        onMouseEnter: u,
        ariaLabel: E,
        tooltipText: p,
        icon: r.useMemo(() => {
            if (t.length > 0) return b.UserPlatformIcon;
            if (n || i) return s.UserClockIcon;
            throw Error("[GameRelationshipButton] Icon should not be undefined.");
        }, [t.length, n, i]),
    };
}
var T = n(518477);
function k(e) {
    let { userId: t, analyticsLocation: n } = e,
        l = r.useCallback(() => a.A.addRelationship({ userId: t, context: { location: n } }), [n, t]);
    return { action: T.pt.SEND_FRIEND_REQUEST, icon: i.UserPlusIcon, text: A.intl.string(A.t.w5uwoI), onClick: l };
}
function M(e) {
    let { userId: t, analyticsLocation: n, ...r } = e,
        i = k({ userId: t, analyticsLocation: n });
    return (0, l.jsx)(u.FD, { ...i, ...r });
}
function D(e) {
    let { userId: t, analyticsLocation: n } = e,
        [i, o] = r.useState(!1),
        { text: s, onClick: a, ...c } = k({ userId: t, analyticsLocation: n }),
        d = r.useCallback(async () => {
            o(!0);
            try {
                await a?.();
            } finally {
                o(!1);
            }
        }, [a]);
    return (0, l.jsx)(u.br, { tooltipText: s, ...c, onClick: d, loading: i });
}
let y = {
        [h.eA$.FRIEND]: o.UserCheckIcon,
        [h.eA$.PENDING_OUTGOING]: s.UserClockIcon,
        [h.eA$.PENDING_INCOMING]: s.UserClockIcon,
    },
    L = {
        [h.eA$.FRIEND]: () => A.intl.string(A.t.G7jMpU),
        [h.eA$.PENDING_OUTGOING]: () => A.intl.string(A.t["s/+byI"]),
        [h.eA$.PENDING_INCOMING]: () => A.intl.string(A.t["6QQCQ+"]),
    };
function U(e) {
    let { user: t, relationshipType: n, analyticsLocation: i, ...o } = e,
        s = y[n],
        a = L[n](),
        c = I({ user: t, analyticsLocation: i }),
        d = r.useRef(null),
        f = { icon: s, tooltipText: a, ...o };
    return 0 === c.length
        ? (0, l.jsx)(u.q3, { ...f, disabled: !0 })
        : (0, l.jsx)(x, {
              targetElementRef: d,
              menuItems: c,
              children: (e) => (0, l.jsx)(u.q3, { buttonRef: d, ...e, ...f }),
          });
}
function F(e) {
    let { user: t, relationshipType: n, analyticsLocation: i, ...o } = e,
        s = y[n],
        a = L[n](),
        c = I({ user: t, analyticsLocation: i }),
        d = r.useRef(null),
        f = { icon: s, tooltipText: a, ...o };
    return 0 === c.length
        ? (0, l.jsx)(u.br, { ...f, disabled: !0, tooltipPosition: "top" })
        : (0, l.jsx)(x, {
              targetElementRef: d,
              menuItems: c,
              children: (e) => (0, l.jsx)(u.br, { buttonRef: d, ...e, ...f, tooltipPosition: "top" }),
          });
}
function G(e) {
    let {
            user: t,
            gameFriends: n,
            hasOutgoingPendingGameFriends: i,
            hasIncomingPendingGameFriends: o,
            analyticsLocation: s,
            ...a
        } = e,
        {
            tooltipText: c,
            onMouseEnter: d,
            ariaLabel: f,
            icon: p,
        } = P({ gameFriends: n, hasOutgoingPendingGameFriends: i, hasIncomingPendingGameFriends: o }),
        E = I({ user: t, analyticsLocation: s }),
        R = r.useRef(null),
        g = { icon: p, __unsupportedReactNodeAsText: c, "aria-label": f, onMouseEnter: d, ...a };
    return 0 === E.length
        ? (0, l.jsx)(u.q3, { ...g, disabled: !0 })
        : (0, l.jsx)(x, {
              targetElementRef: R,
              menuItems: E,
              children: (e) =>
                  (0, l.jsx)(u.q3, {
                      buttonRef: R,
                      ...e,
                      ...g,
                      onMouseEnter: function () {
                          (d?.(), e.onMouseEnter?.());
                      },
                  }),
          });
}
function w(e) {
    let {
            user: t,
            gameFriends: n,
            hasOutgoingPendingGameFriends: i,
            hasIncomingPendingGameFriends: o,
            analyticsLocation: s,
            ...a
        } = e,
        {
            tooltipText: c,
            onMouseEnter: d,
            ariaLabel: f,
            icon: p,
        } = P({ gameFriends: n, hasOutgoingPendingGameFriends: i, hasIncomingPendingGameFriends: o }),
        E = I({ user: t, analyticsLocation: s }),
        R = r.useRef(null),
        g = { icon: p, __unsupportedReactNodeAsText: c, "aria-label": f, onMouseEnter: d, ...a };
    return 0 === E.length
        ? (0, l.jsx)(u.br, { tooltipPosition: "left", tooltipAlign: "top", ...g, disabled: !0 })
        : (0, l.jsx)(x, {
              targetElementRef: R,
              menuItems: E,
              children: (e) =>
                  (0, l.jsx)(u.br, {
                      buttonRef: R,
                      tooltipPosition: "left",
                      tooltipAlign: "top",
                      ...e,
                      ...g,
                      onMouseEnter: function () {
                          (d?.(), e.onMouseEnter?.());
                      },
                  }),
          });
}
