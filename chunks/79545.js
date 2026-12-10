var s,
    i,
    r = n(412703),
    o = n(859799),
    a = n(710969),
    l = n(977416),
    u = n(792620),
    c =
        (((s = {})[(s.UNENROLLED = 0)] = "UNENROLLED"),
        (s[(s.ENROLLED = 1)] = "ENROLLED"),
        (s[(s.INCOMPLETE = 2)] = "INCOMPLETE"),
        (s[(s.COMPLETED = 3)] = "COMPLETED"),
        (s[(s.CLAIMED = 4)] = "CLAIMED"),
        (s[(s.EXPIRED = 5)] = "EXPIRED"),
        (s[(s.EXPIRED_CLAIMABLE = 6)] = "EXPIRED_CLAIMABLE"),
        (s[(s.EXPIRED_CLAIMED = 7)] = "EXPIRED_CLAIMED"),
        s),
    C =
        (((i = {})[(i.QUEST_BAR_FOOTER = 1)] = "QUEST_BAR_FOOTER"),
        (i[(i.QUEST_HOME_TILE_FOOTER = 2)] = "QUEST_HOME_TILE_FOOTER"),
        (i[(i.QUEST_EMBED = 3)] = "QUEST_EMBED"),
        (i[(i.ACTIVITY_PANEL = 4)] = "ACTIVITY_PANEL"),
        (i[(i.VOICE_CALL_HEADER = 5)] = "VOICE_CALL_HEADER"),
        (i[(i.QUEST_HOME_TILE_V2_FOOTER = 6)] = "QUEST_HOME_TILE_V2_FOOTER"),
        (i[(i.QUEST_HOME_SERIES_SHELF_TILE = 7)] = "QUEST_HOME_SERIES_SHELF_TILE"),
        i);
function d(t) {
    return 6 === t || 7 === t;
}
n.d(
    e,
    {},
    {
        P0: function (t) {
            if (2 === t || d(t)) return !1;
            switch (t) {
                case 1:
                case 3:
                case 4:
                case 5:
                    return !0;
                default:
                    return !1;
            }
        },
        Pd: function (t) {
            let e = t.userStatus?.enrolledAt != null,
                n = t.userStatus?.completedAt != null,
                s = t.userStatus?.claimedAt != null,
                i = (0, o.fc)(t).percentComplete > 0;
            return (0, l.Ic)(t)
                ? s
                    ? 7
                    : e && !n && (0, u.Hi)(t) && !(0, l.bC)(t)
                      ? 1
                      : (0, a.if)(t) && n
                        ? 6
                        : 5
                : s
                  ? 4
                  : e && n
                    ? 3
                    : e && i
                      ? 2
                      : +!!e;
        },
        UA: c,
        V3: C,
        b2: d,
        cc: function (t) {
            return (0, u.IO)(t) ? r.n.WATCH_VIDEO : Object.values(t.config.taskConfigV2.tasks)[0].type;
        },
        wX: function (t) {
            let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "primary";
            return 6 === t ? "overlay-primary" : e;
        },
    },
);
