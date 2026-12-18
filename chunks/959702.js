n.d(t, { Q: () => E, A: () => f });
var i = n(620632),
    r = n(439372),
    a = n(477900);
n(582128);
var s = n(506774),
    l = n(192308),
    o = n(386936);
let d = "dmSettingsUpsellLastShown",
    u = {
        openDmSettingsUpsellModal(e) {
            let t = s.w.get(d),
                i = Date.now();
            null == t || i - t > 6048e5
                ? (s.w.set(d, i),
                  (0, l.mM)(async () => {
                      let { default: t } = await Promise.all([n.e(494150), n.e(273084), n.e(962684)]).then(
                          n.bind(n, 228855),
                      );
                      return (n) => (0, a.jsx)(t, { ...n, guildId: e });
                  }))
                : (0, o.$)(o.s.SUPPRESSED_BY_COOLDOWN, e);
        },
    };
var c = n(652215);
class _ extends r.A {
    actions = { DM_SETTINGS_UPSELL_SHOW: this.handleDmSettingsUpsellShow };
    handleDmSettingsUpsellShow(e) {
        u.openDmSettingsUpsellModal(e.guildId);
    }
}
function E(e) {
    return i.Bo.post({ url: c.Rsh.DM_SETTINGS_UPSELL_ACK(e), rejectWithError: !1 });
}
let f = new _();
