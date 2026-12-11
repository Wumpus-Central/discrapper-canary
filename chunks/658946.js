n.d(t, { G_: () => E, UR: () => g, Yf: () => A });
var l = n(342442),
    i = n(620632),
    r = n(73153),
    u = n(626584),
    a = n(107563),
    s = n(287809);
let o = Object.freeze({ PROFILE_READ_STATE: (e) => `/users/@me/profile-read-states/${e}` });
var d = n(419731),
    f = n(851767),
    c = n(695904),
    m = n(280272);
let p = new u.A("ProfileReadStateActionCreators"),
    h = new Map();
function A(e, t) {
    if (null == t || null == a.A.getWishlist(t) || a.A.isFetching(t) || null != a.A.getError(t)) return !1;
    let n = f.A.getWishlistSettings(e, t),
        l = n?.updated_at;
    return (null == l || a.A.getUpdatedAt(t) === l) && (0, d.uM)(n, f.A.getProfileReadState(e));
}
function g(e) {
    return v(e, l.o.WISHLIST, () => A(e, f.A.getFirstWishlistId(e)));
}
function E(e) {
    return v(
        e,
        l.o.WIDGETS,
        () =>
            f.A.getUserProfile(e)?.fetchError == null &&
            (0, d.EL)(f.A.getWidgets(e), f.A.getWidgetUpdatedAt(e), f.A.getProfileReadState(e)),
    );
}
async function v(e, t, n) {
    let u = s.default.getCurrentUser()?.id;
    if (
        null == u ||
        !(function (e, t) {
            if (e === s.default.getCurrentUser()?.id) return !1;
            switch (t) {
                case l.o.WISHLIST:
                    return null != (0, c.aS)();
                case l.o.WIDGETS:
                    return null != (0, m.Y$)();
            }
        })(e, t)
    )
        return;
    let a = `${u}:${e}:${t}`,
        f = h.get(a);
    if (null != f) return f;
    if (!n()) return;
    let A = (async function (e, t, n) {
        try {
            let l = await i.Bo.put({ url: o.PROFILE_READ_STATE(e), body: { sections: [n] }, rejectWithError: !0 });
            if (s.default.getCurrentUser()?.id !== t) return;
            await r.h.dispatch({ type: "PROFILE_READ_STATE_ACK", ownerId: e, ackedAt: (0, d.CJ)(l.body) ?? {} });
        } catch (e) {
            p.warn(`Failed to ack profile ${n}`, e);
        }
    })(e, u, t);
    h.set(a, A);
    try {
        await A;
    } finally {
        h.delete(a);
    }
}
