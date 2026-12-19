var i = n(855986),
    r = n(73153);
let l = !1,
    s = !1;
function a() {
    ((l = !1), (s = !1));
}
class o extends i.Ay.Store {
    isFirstPartyLocked() {
        return l;
    }
    isThirdPartyLocked() {
        return s;
    }
}
let c = new o(r.h, {
    AD_PERSONALIZATION_TOGGLES_RESTRICTED: function (e) {
        let t = e.disabled ?? !1;
        s = (l = e.firstPartyLocked ?? t) || (e.thirdPartyLocked ?? t);
    },
    CONNECTION_OPEN: a,
    LOGOUT: a,
});
n.d(t, {}, { A: c });
