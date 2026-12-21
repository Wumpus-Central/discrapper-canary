var i = n(435558),
    r = n(855986),
    a = n(73153),
    s = n(218189);
let l = {},
    o = new Set();
function d() {
    ((l = {}), o.clear());
}
class c extends r.Ay.Store {
    static displayName = "CallTransferStore";
    getDeviceInfo(e) {
        return l[e];
    }
    supportsRemoteControls(e) {
        return o.has(e);
    }
}
let u = new c(a.h, {
    CONNECTION_OPEN: d,
    LOGOUT: d,
    REMOTE_COMMAND_RECEIVED: function (e) {
        let { payload: t } = e,
            n = t.from_session_id;
        if (t.type !== s.ym.DEVICE_INFO_STATE) return !1;
        let r = (function (e) {
            var t;
            let { platform: n, form_factor: i } = e;
            return s.M6.includes(n) && s.HS.includes(i)
                ? {
                      platform: n,
                      formFactor: i,
                      name: "string" == typeof (t = e.name) && "" !== t.trim() ? t.trim() : null,
                  }
                : null;
        })(t);
        if (null == r) return !1;
        let a = !0 === t.remote_controls,
            d = !(0, i.isEqual)(l[n], r);
        if (!d && o.has(n) === a) return !1;
        (d && (l = { ...l, [n]: r }), a ? o.add(n) : o.delete(n));
    },
});
n.d(t, {}, { A: u });
