t.d(l, { _: () => A, A: () => g });
var e = t(477900);
t(582128);
var i = t(477782),
    u = t(138134),
    c = t(627363),
    r = t(587895),
    a = t(928658),
    o = t(858899),
    d = t(146587),
    s = t(652215);
let A = "app_channel_context_menu";
function g(n, l) {
    let t = n.type === s.rbe.GUILD_APP ? n.getApplicationId() : null;
    return null == t
        ? null
        : (0, e.jsx)(i.Dr, {
              id: "report-app",
              label: d.intl.string(d.t.NgA5vp),
              action: () =>
                  (async function (n, l, t) {
                      let e = await (async function (n) {
                          let l = r.A.getApplication(n);
                          if (null != l && r.A.isHydrated(n)) return l;
                          try {
                              await c.Ay.fetchApplication(n);
                          } catch {
                              return null;
                          }
                          return r.A.getApplication(n);
                      })(n);
                      null == e
                          ? (0, o.P0)({ text: d.intl.string(d.t.F8FvUy), variant: "critical" })
                          : (0, a.r3)({
                                application: e,
                                entrypoint: t,
                                contextualGuildId: l.getGuildId() ?? void 0,
                                contextualChannelId: l.id,
                            });
                  })(t, n, l),
              icon: u.FlagIcon,
              leadingAccessory: { type: "icon", icon: u.FlagIcon },
              color: "danger",
          });
}
