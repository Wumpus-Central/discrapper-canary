n.d(t, { AF: () => c, WM: () => d });
let i = (0, n(945810).mj)({
    name: "2026-08-vq-remaining-time-truncation",
    kind: "user",
    defaultConfig: { truncateMoreThanSeconds: null },
    variations: { 1: { truncateMoreThanSeconds: 30 }, 2: { truncateMoreThanSeconds: 60 } },
});
var r = n(792620),
    a = n(577090),
    s = n(146587);
function l(e, t) {
    let { minutes: n, seconds: i } = (0, r.lG)(e),
        a = 60 * n + i,
        l = t?.truncate != null && a > t.truncate,
        o = l ? t.truncate : a;
    return o >= 60
        ? s.intl.formatToPlainString(l ? s.t.XTdnRd : s.t.PHhTXX, { count: Math.round(o / 60) })
        : s.intl.formatToPlainString(l ? s.t["spl/XS"] : s.t.rUfeQx, { count: o });
}
function o(e, t) {
    let { truncateMoreThanSeconds: n, hideDuration: i = !1 } = t,
        r = e.percentComplete > 0;
    return i
        ? r
            ? s.intl.string(s.t.pk9XKF)
            : s.intl.string(s.t.kfks9Y)
        : r
          ? s.intl.formatToPlainString(s.t["pF/deA"], { durationShort: l(e) })
          : s.intl.formatToPlainString(s.t.CHrvqg, { durationShort: l(e, { truncate: n }) });
}
function d(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        { truncateMoreThanSeconds: n } = i.getConfig({ location: a.rE.QUESTS_CARD });
    return o(e, { truncateMoreThanSeconds: n, hideDuration: t });
}
function c(e) {
    return o(e, { truncateMoreThanSeconds: null });
}
