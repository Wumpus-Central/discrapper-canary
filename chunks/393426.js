e.d(t, { A: () => T });
var r = e(73153),
    c = e(492366),
    i = e(620632),
    o = e(765178),
    a = e(157559),
    u = e(627784),
    l = e(652215),
    s = e(146587);
function d(n) {
    let t = new u.LG(n).getAnyErrorMessage();
    a.A.show({ title: s.intl.string(s.t["328j/I"]), body: null != t ? t : s.intl.string(s.t.fEptJP) });
}
async function A(n) {
    let { userId: t, applicationId: e, onSuccess: r } = n;
    try {
        (await i.Bo.del({ url: l.Rsh.USER_GAME_RELATIONSHIP(t, e), oldFormErrors: !0, rejectWithError: !1 }), r());
    } catch (n) {
        d(n);
    }
}
let f = async function (n) {
        let { userId: t, applicationId: e } = n;
        await A({
            userId: t,
            applicationId: e,
            onSuccess: () => {
                o.O.announce(s.intl.string(s.t.zRf8cO));
            },
        });
    },
    y = function (n) {
        let { userId: t, applicationId: e } = n;
        return (function (n) {
            let { userId: t, applicationId: e, onSuccess: r, type: c } = n;
            return i.Bo.put({
                url: l.Rsh.USER_GAME_RELATIONSHIP(t, e),
                body: { type: c },
                oldFormErrors: !0,
                rejectWithError: !1,
            })
                .then(() => {
                    r();
                })
                .catch((n) => (d(n), Promise.reject(n)));
        })({
            userId: t,
            applicationId: e,
            type: l.eA$.FRIEND,
            onSuccess: () => {
                o.O.announce(s.intl.string(s.t.taJiuc));
            },
        });
    },
    E = async function (n) {
        let { userId: t, applicationId: e } = n;
        await A({
            userId: t,
            applicationId: e,
            onSuccess: () => {
                o.O.announce(s.intl.string(s.t.XMf21q));
            },
        });
    };
var R = e(994500),
    h = e(427262),
    S = e(477900);
e(582128);
var I = e(192308),
    p = e(129230),
    _ = e(646363);
function C(n) {
    let { onConfirm: t, onFinally: r } = n;
    (p.default.track(l.HAw.OPEN_MODAL, { type: _.C }),
        (0, I.mM)(async () => {
            let { default: n } = await e.e(352049).then(e.bind(e, 691464));
            return (e) => {
                let { onClose: c, ...i } = e;
                return (0, S.jsx)(n, {
                    onConfirm: t,
                    onClose: async () => {
                        (await c(), r?.());
                    },
                    ...i,
                });
            };
        }));
}
function N(n) {
    let { userId: t, applicationId: e, location: r, confirmStrangerRequest: i = !1 } = n;
    return null != e
        ? y({ userId: t, applicationId: e })
        : c.A.acceptFriendRequest({ userId: t, confirmStrangerRequest: i, context: { location: r } });
}
async function m(n) {
    try {
        await N({ ...n, confirmStrangerRequest: !0 });
    } catch {
        return;
    } finally {
        n.onConfirm?.();
    }
    n.onSuccess?.();
}
function O(n, t) {
    return n?.body?.code === l.t02.RELATIONSHIP_INVALID_NO_CONFIRMATION
        ? (r.h.dispatch({ type: "UPDATE_STRANGER_STATUS", userId: t.userId, isStranger: !0 }),
          C({
              onConfirm: () => m(t),
              onCancel: () => {
                  t.onCancel?.();
              },
          }),
          !0)
        : (n?.ok && r.h.dispatch({ type: "UPDATE_STRANGER_STATUS", userId: t.userId, isStranger: !1 }), !1);
}
let T = {
    removeFriend: function (n) {
        let { userId: t, applicationId: e, location: r } = n;
        null != e ? f({ userId: t, applicationId: e }) : c.A.removeFriend(t, { location: r });
    },
    cancelFriendRequest: function (n) {
        let { userId: t, applicationId: e, location: r } = n;
        return null != e ? E({ userId: t, applicationId: e }) : c.A.cancelFriendRequest(t, { location: r });
    },
    acceptFriendRequest: N,
    maybeConfirmFriendRequestAccept: function (n) {
        let { userId: t, applicationId: e, location: r, onConfirm: c, onSuccess: i, onCancel: o, onFinally: a } = n,
            u = R.A.isStranger(t);
        return null != e || !1 === u
            ? m({ userId: t, applicationId: e, location: r, onConfirm: c, onSuccess: i }).finally(a)
            : u
              ? void C({
                    onConfirm: () => m({ userId: t, applicationId: e, location: r, onConfirm: c, onSuccess: i }),
                    onCancel: () => {
                        o?.();
                    },
                    onFinally: () => {
                        a?.();
                    },
                })
              : void N({ userId: t, applicationId: e, location: r })
                    .then((n) => {
                        O(n, { userId: t, applicationId: e, location: r, onConfirm: c, onSuccess: i, onCancel: o }) ||
                            (c?.(), i?.());
                    })
                    .catch((n) => {
                        O(n, { userId: t, applicationId: e, location: r, onConfirm: c, onSuccess: i, onCancel: o }) ||
                            c?.();
                    })
                    .finally(() => {
                        a?.();
                    });
    },
    getDisplayName: function (n) {
        return R.A.getNickname(n.id) ?? h.Ay.getName(n);
    },
};
