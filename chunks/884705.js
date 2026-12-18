var i = n(855986),
    r = n(73153);
let s = !1,
    l = !1;
function a() {
    ((s = !1), (l = !1));
}
class o extends i.Ay.Store {
    isFirstPartyLocked() {
        return s;
    }
    isThirdPartyLocked() {
        return l;
    }
}
let c = new o(r.h, {
    AD_PERSONALIZATION_TOGGLES_RESTRICTED: function (e) {
        let t = e.disabled ?? !1;
        l = (s = e.firstPartyLocked ?? t) || (e.thirdPartyLocked ?? t);
    },
    CONNECTION_OPEN: a,
    LOGOUT: a,
});
n.d(t, {}, { A: c });
