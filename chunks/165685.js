var i = n(477900);
n(582128);
var r = n(192308),
    a = n(830215),
    s = n(439372),
    l = n(287809),
    o = n(129230),
    d = n(536194),
    u = n(715314),
    c = n(652215),
    _ = n(818348);
class E extends s.A {
    actions = { POST_CONNECTION_OPEN: this.handleConnectionOpen };
    handleConnectionOpen() {
        let e = l.default.getCurrentUser();
        if (null == e || d.P.isDisallowPopupsSet()) return;
        let t = u.A.requiredActionsIncludes(e.id, [c.Kby.UPDATE_PASSWORD]);
        u.A.wasLoginAttemptedInSession(e.id) && t
            ? (0, r.mM)(
                  async () => {
                      let { default: e } = await Promise.all([n.e(647999), n.e(580890)]).then(n.bind(n, 398177));
                      return function (t) {
                          return (0, i.jsx)(e, {
                              ...t,
                              onSuccess: function () {
                                  (o.default.track(c.HAw.FORCED_UPDATE_PASSWORD_SUCCEEDED), t.onClose());
                              },
                              onClose: async function () {
                                  (await t.onClose(), a.A.logout("login_required_account_manager", c.BVt.LOGIN));
                              },
                              requirementsUpdated: !0,
                          });
                      };
                  },
                  { modalKey: "LOGIN_REQUIRED_ACTIONS_MODAL_KEY", onCloseRequest: _.FX, instant: !0 },
              )
            : t && a.A.logout("login_required_account_manager", c.BVt.LOGIN);
    }
}
let f = new E();
n.d(t, {}, { A: f });
