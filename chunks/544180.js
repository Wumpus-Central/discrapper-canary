var i = n(855986),
    r = n(73153),
    a = n(209489),
    s = n(652215);
let l = s.wY_.UNKNOWN,
    o = s.NKC.UNKNOWN,
    d = null;
function u(e) {
    ((l = null != e.type ? e.type : s.wY_.UNKNOWN),
        (o = e.effectiveSpeed ?? s.NKC.UNKNOWN),
        (d = e.serviceProvider),
        _.emitChange());
}
class c extends i.Ay.Store {
    static displayName = "NetworkStore";
    initialize() {
        (a.A.getNetworkInformation().then(u), a.A.addChangeCallback(u));
    }
    getType() {
        return l;
    }
    getEffectiveConnectionSpeed() {
        return o;
    }
    getServiceProvider() {
        return d;
    }
}
let _ = new c(r.h, {});
n.d(t, {}, { A: _ });
