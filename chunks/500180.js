n.d(t, { AF: () => d, WM: () => s });
let r = (0, n(945810).mj)({
    name: "2026-08-vq-remaining-time-truncation",
    kind: "user",
    defaultConfig: { truncateMoreThanSeconds: null },
    variations: { 1: { truncateMoreThanSeconds: 30 }, 2: { truncateMoreThanSeconds: 60 } },
});
var u = n(792620),
    l = n(577090),
    i = n(792996);
function o(e, t) {
    let { minutes: n, seconds: r } = (0, u.lG)(e),
        l = 60 * n + r,
        o = t?.truncate != null && l > t.truncate,
        a = o ? t.truncate : l;
    return a >= 60
        ? i.intl.formatToPlainString(o ? i.t.XTdnRd : i.t.PHhTXX, { count: Math.round(a / 60) })
        : i.intl.formatToPlainString(o ? i.t["spl/XS"] : i.t.rUfeQx, { count: a });
}
function a(e, t) {
    let { truncateMoreThanSeconds: n, hideDuration: r = !1 } = t,
        u = e.percentComplete > 0;
    return r
        ? u
            ? i.intl.string(i.t.pk9XKF)
            : i.intl.string(i.t.kfks9Y)
        : u
          ? i.intl.formatToPlainString(i.t["pF/deA"], { durationShort: o(e) })
          : i.intl.formatToPlainString(i.t.CHrvqg, { durationShort: o(e, { truncate: n }) });
}
function s(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        { truncateMoreThanSeconds: n } = r.getConfig({ location: l.rE.QUESTS_CARD });
    return a(e, { truncateMoreThanSeconds: n, hideDuration: t });
}
function d(e) {
    return a(e, { truncateMoreThanSeconds: null });
}
