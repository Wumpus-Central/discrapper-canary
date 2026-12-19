var s = e(620632),
    o = e(73153),
    n = e(153488),
    u = e(287809),
    i = e(652215),
    l = e(146587);
function d() {
    let r = u.default.getCurrentUser()?.id,
        t = n.A.sessionVersion;
    return (e) => (
        null != e &&
            null != e.body &&
            null != r &&
            r === u.default.getCurrentUser()?.id &&
            t === n.A.sessionVersion &&
            o.h.dispatch({ type: "UPDATE_CONSENTS", userId: r, consents: { ...e.body } }),
        e.body
    );
}
function c(r) {
    throw Error(
        r.status >= 500 && r.status <= 599
            ? l.intl.string(l.t.cvJdtg)
            : null != r && null != r.body && null != r.body.message
              ? r.body.message
              : l.intl.string(l.t.cvJdtg),
    );
}
e.d(
    t,
    {},
    {
        Q: function () {
            let r = d();
            return s.Bo.get({ url: i.Rsh.SETTINGS_CONSENT, oldFormErrors: !0, rejectWithError: (0, s.fT)() }).then(
                r,
                (r) => Promise.reject(Error(r.body.message)),
            );
        },
        U: function (r, t) {
            let e = d();
            return s.Bo.post({
                url: i.Rsh.SETTINGS_CONSENT,
                body: { grant: r, revoke: t },
                oldFormErrors: !0,
                rejectWithError: (0, s.fT)(),
            }).then(e, c);
        },
    },
);
