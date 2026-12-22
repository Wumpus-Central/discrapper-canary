var i = n(362474),
    r = n(73153),
    a = n(287912),
    s = n(439372),
    l = n(46653),
    o = n(723702),
    d = n(652215);
let u = "guestInviteToAccept";
class c extends s.A {
    actions = { POST_CONNECTION_OPEN: () => this.handleConnectionOpen() };
    handleConnectionOpen = async () => {
        if ((0, o.HZ)()) {
            let e = i.u.get(u);
            if (null != e && "string" == typeof e && l.default.isAuthenticated()) {
                let { invite: t } = await a.Ay.resolveInvite(e, "Desktop Modal");
                null != t &&
                    (r.h.dispatch({ type: "INVITE_MODAL_OPEN", invite: t, code: e, context: d.BRT.APP }),
                    i.u.remove(u));
            }
        }
    };
}
let _ = new c();
n.d(t, {}, { A: _, B: u });
