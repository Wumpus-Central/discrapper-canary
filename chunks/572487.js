var i = n(855986),
    l = n(73153),
    r = n(652215);
let s = {};
function a(e) {
    let t = s[(e = e ?? "null")];
    return (
        null == t &&
            (t = s[e] =
                { state: r.S7L.DISCONNECTED, quality: r.bFR.UNKNOWN, pings: [], hostname: null, lossRate: null }),
        t
    );
}
function u(e, t, n) {
    let i = s[(e = e ?? "null")];
    return null != i ? t(i) : n;
}
class o extends i.Ay.Store {
    static displayName = "OverlayRTCConnectionStore";
    getConnectionState(e) {
        return u(
            e,
            (e) => {
                let { state: t } = e;
                return t;
            },
            r.S7L.DISCONNECTED,
        );
    }
    getQuality(e) {
        return u(
            e,
            (e) => {
                let { quality: t } = e;
                return t;
            },
            r.bFR.UNKNOWN,
        );
    }
    getHostname(e) {
        return u(
            e,
            (e) => {
                let { hostname: t } = e;
                return t;
            },
            null,
        );
    }
    getPings(e) {
        return u(
            e,
            (e) => {
                let { pings: t } = e;
                return t;
            },
            [],
        );
    }
    getAveragePing(e) {
        let t = this.getPings(e);
        return 0 === t.length ? 0 : t.reduce((e, t) => e + t.value, 0) / t.length;
    }
    getLastPing(e) {
        let t = this.getPings(e);
        return 0 === t.length ? 0 : t[t.length - 1]?.value;
    }
    getOutboundLossRate(e) {
        return u(
            e,
            (e) => {
                let { lossRate: t } = e;
                return t;
            },
            null,
        );
    }
}
let d = new o(l.h, {
    OVERLAY_INITIALIZE: function (e) {
        s = e.rtcConnectionStates;
    },
    RTC_CONNECTION_STATE: function (e) {
        if (null != e.streamKey) return !1;
        let t = a(e.lobbyId);
        ((t.state = e.state), (t.hostname = e.hostname));
    },
    RTC_CONNECTION_PING: function (e) {
        let t = a(e.lobbyId);
        ((t.pings = e.pings), (t.quality = e.quality));
    },
    RTC_CONNECTION_LOSS_RATE: function (e) {
        a(e.lobbyId).lossRate = e.lossRate;
    },
});
n.d(t, {}, { A: d });
