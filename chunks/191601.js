var i = n(435558),
    r = n(855986),
    a = n(73153),
    s = n(218189);
let l = {};
function o() {
    l = {};
}
class d extends r.Ay.Store {
    static displayName = "CallTransferStore";
    getDeviceInfo(e) {
        return l[e]?.info;
    }
    supportsRemoteControls(e) {
        return l[e]?.remoteControls ?? !1;
    }
    isMicUnavailable(e) {
        return l[e]?.micUnavailable ?? !1;
    }
}
let u = new d(a.h, {
    CONNECTION_OPEN: o,
    LOGOUT: o,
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
        let a = { info: r, remoteControls: !0 === t.remote_controls, micUnavailable: !0 === t.mic_unavailable };
        if ((0, i.isEqual)(l[n], a)) return !1;
        l = { ...l, [n]: a };
    },
});
n.d(t, {}, { A: u });
