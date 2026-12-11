n.d(t, { A: () => u });
var i = n(477900);
n(582128);
var l = n(805251),
    a = n(406810),
    r = n(497901),
    o = n(30838),
    s = n(146587);
function d(e) {
    let { endsAt: t } = e,
        n = (0, r.A)(t);
    return null == n
        ? null
        : (0, i.jsx)(l.E, {
              type: { text: s.intl.formatToPlainString(o.default.TaUsG9, { days: n }).toLocaleUpperCase() },
              icon: a.ClockIcon,
          });
}
var c = n(712620);
function u() {
    return (0, i.jsx)(d, { endsAt: c.kX });
}
