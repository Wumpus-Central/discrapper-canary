var i,
    r = n(873298),
    l = n(253932),
    s = n(205761),
    a = n(498642),
    o = n(71393),
    c = n(711014),
    u = n(115063),
    d = n(146587),
    h = (((i = {}).RESTRICTING = "restricting"), (i.EXPANDING = "expanding"), i);
let C = r.Qd;
function A(e) {
    switch (e) {
        case C.ACTIVITY_STATUS_OFF:
            return 2;
        case C.ACTIVITY_STATUS_ON_FOR_LARGE_GUILDS:
            return 1;
        case C.ACTIVITY_STATUS_ON:
            return 0;
        default:
            return -1;
    }
}
let _ = new Map([
    [r.KP.FRIENDS_AND_ALL_GUILDS, C.ACTIVITY_STATUS_OFF],
    [r.KP.FRIENDS_AND_SMALL_GUILDS, C.ACTIVITY_STATUS_ON_FOR_LARGE_GUILDS],
    [r.KP.FRIENDS_ONLY, C.ACTIVITY_STATUS_ON],
]);
function E(e) {
    return _.get(e) ?? C.ACTIVITY_STATUS_OFF;
}
function f(e, t) {
    if (e === t) return null;
    let n = A(e),
        i = A(t);
    if (n < 0 || i < 0) return null;
    let r = i < n ? "restricting" : "expanding",
        l = (0, u.Kk)(),
        s = c.Ay.getFlattenedGuildIds(),
        d =
            (e === C.ACTIVITY_STATUS_OFF && t === C.ACTIVITY_STATUS_ON_FOR_LARGE_GUILDS) ||
            (e === C.ACTIVITY_STATUS_ON_FOR_LARGE_GUILDS && t === C.ACTIVITY_STATUS_OFF)
                ? "large_only"
                : (e === C.ACTIVITY_STATUS_ON && t === C.ACTIVITY_STATUS_ON_FOR_LARGE_GUILDS) ||
                    (e === C.ACTIVITY_STATUS_ON_FOR_LARGE_GUILDS && t === C.ACTIVITY_STATUS_ON)
                  ? "small_only"
                  : "all",
        h = s.filter((e) => {
            if (null == o.A.getGuild(e)) return !1;
            let t = l.has(e);
            if (("restricting" === r && t) || ("expanding" === r && !t)) return !1;
            if ("all" === d) return !0;
            let n = a.A.getMemberCount(e);
            return null == n ? "restricting" === r : "large_only" === d ? n > 200 : n <= 200;
        });
    return 0 === h.length
        ? null
        : (h.sort((e, t) => {
              let n = o.A.getGuild(e),
                  i = o.A.getGuild(t);
              return n?.joinedAt == null && i?.joinedAt == null
                  ? 0
                  : n?.joinedAt == null
                    ? 1
                    : i?.joinedAt == null
                      ? -1
                      : new Date(i.joinedAt).getTime() - new Date(n.joinedAt).getTime();
          }),
          { affectedGuildIds: h, direction: r });
}
n.d(
    t,
    {},
    {
        AB: function (e) {
            return [...e].sort((e, t) => s.A.getScoreWithoutFetchingLatest(t) - s.A.getScoreWithoutFetchingLatest(e));
        },
        AI: h,
        Xc: function (e) {
            switch (e) {
                case C.ACTIVITY_STATUS_OFF:
                    return d.intl.string(d.t.FzgQna).toLowerCase();
                case C.ACTIVITY_STATUS_ON_FOR_LARGE_GUILDS:
                    return d.intl.string(d.t["1hvuGH"]).toLowerCase();
                case C.ACTIVITY_STATUS_ON:
                    return d.intl.string(d.t.fQc5la).toLowerCase();
                default:
                    return "";
            }
        },
        ae: function (e, t) {
            return {
                title: d.intl.string(e ? d.t.jRx1Aa : d.t.S0Y0bh),
                subtitle: d.intl.format(e ? d.t.Fs96LO : d.t.GcoYX8, { settingName: t }),
                confirmText: d.intl.string(e ? d.t["4DM5HJ"] : d.t.WRrDtI),
                toastContent: d.intl.string(e ? d.t.AdpgML : d.t["Q7E+QF"]),
            };
        },
        g8: f,
        gF: function (e, t) {
            let n = (0, u.Kk)(),
                i = new Set(t);
            if ("restricting" === e) {
                let e = new Set([...n, ...i]);
                l.JG.updateSetting([...e]);
            } else {
                let e = [...n].filter((e) => !i.has(e));
                l.JG.updateSetting(e);
            }
        },
        gS: function (e, t) {
            let n = E(t),
                i = l._Z.getSetting();
            if (i === n || A(E(e)) > A(n) != A(i) > A(n)) return null;
            let s = f(i, n);
            if (null == s) return null;
            let a = (function (e) {
                switch (e) {
                    case r.KP.FRIENDS_AND_ALL_GUILDS:
                        return d.intl.string(d.t.Boxc8R).toLowerCase();
                    case r.KP.FRIENDS_AND_SMALL_GUILDS:
                        return d.intl.string(d.t.YOIKBt).toLowerCase();
                    case r.KP.FRIENDS_ONLY:
                        return d.intl.string(d.t.u0nlJv).toLowerCase();
                    default:
                        return "";
                }
            })(t);
            return {
                affectedGuildIds: s.affectedGuildIds,
                direction: s.direction,
                settingName: a,
                mappedActivityValue: n,
            };
        },
        vz: function (e, t) {
            return {
                title: d.intl.string(e ? d.t.eYDA7D : d.t["9jYwjo"]),
                subtitle: d.intl.format(e ? d.t["c5/jDc"] : d.t.ajzh8S, { settingName: t }),
                confirmText: d.intl.string(e ? d.t["6uPZV1"] : d.t.a9PIyD),
                toastContent: d.intl.string(e ? d.t.AdpgML : d.t["Q7E+QF"]),
            };
        },
    },
);
