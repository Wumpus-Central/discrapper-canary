var i = e(477900);
e(582128);
var l = e(855986),
    a = e(477782),
    r = e(541806),
    s = e(765379),
    o = e(672979),
    c = e(90644),
    u = e(717306),
    d = e(20805),
    A = e(474397),
    x = e(780964),
    _ = e(766075),
    p = e(287809),
    f = e(301736),
    C = e(146587);
function E() {
    return (0, _.openUserSettings)(x.WebUserSettings.CONNECTIONS_CATEGORY);
}
function T(t) {
    let { entry: n, onOpenGameSettings: e } = t;
    return (0, d.aj)(n) || (0, d.Lf)(n) || (0, d.Tq)(n) ? E : (0, d.zD)(n) ? e : null;
}
e.d(
    n,
    {},
    {
        A: function (t) {
            let { user: n, activity: e, entry: d, onAction: x, onClose: _, appContext: m } = t,
                I = (0, f.A)();
            if (!(0, l.bG)([p.default], () => p.default.getCurrentUser()?.id === n.id)) return null;
            let g = (function (t) {
                let { activity: n, entry: e, onOpenGameSettings: i } = t;
                return null != e
                    ? T({ entry: e, onOpenGameSettings: i })
                    : null != n
                      ? (function (t) {
                            let { activity: n, onOpenGameSettings: e } = t;
                            return (0, u.A)(n) || (0, c.A)(n) || (0, r.A)(n)
                                ? E
                                : (0, o.A)(n) && !(0, s.A)(n)
                                  ? e
                                  : null;
                        })({ activity: n, onOpenGameSettings: i })
                      : null;
            })({ activity: e, entry: d, onOpenGameSettings: I });
            return null == g
                ? null
                : (0, i.jsx)(a.Dr, {
                      id: "manage-privacy",
                      label: C.intl.string(C.t.anfNPV),
                      action: () => {
                          (x?.({ action: "PRESS_MANAGE_PRIVACY_MENU_ITEM" }), g(), (0, A.A)(m), _?.());
                      },
                  });
        },
        y: T,
    },
);
