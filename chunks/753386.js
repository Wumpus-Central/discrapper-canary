var i = n(544180),
    r = n(449010),
    a = n(122760),
    s = n(405670),
    l = n(561844),
    o = n(500180),
    d = n(977416),
    c = n(792620),
    u = n(652215);
function _(e, t) {
    (0, d.Ic)(e) || e.userStatus?.enrolledAt == null || e.userStatus?.completedAt != null || (0, r.uI)(e.id, t);
}
n(146587);
function E(e, t) {
    return e <= 0 || t <= 0 ? 0 : e >= t ? 1 : Math.min(1, Math.round((e / t) * 100) / 100);
}
function A(e) {
    return `VIDEO-QUEST-${e}`;
}
n.d(
    t,
    { WM: () => o.WM },
    {
        J$: function (e) {
            return !!(0, c.vv)(e) && (0, n(192308).kB)(A(e.id));
        },
        cZ: A,
        di: function (e) {
            return Number.isFinite(e) && e > 0;
        },
        eG: function (e) {
            let t = e.assets.video;
            return null == t || null == t.width || null == t.height || t.width > t.height ? "landscape" : "portrait";
        },
        vd: function (e, t) {
            return e >= t - 1 ? Math.max(e, t) : e;
        },
        vm: function (e) {
            let { questId: t, sourceQuestContent: n, videoSessionId: r } = e,
                o = s.Ay.getState().getVideoProgress(t);
            if (null == o) return;
            let d = a.A.getQuest(t);
            null != d &&
                d.userStatus?.enrolledAt != null &&
                d.userStatus?.completedAt == null &&
                _(d, o.maxTimestampSec);
            let c = E(o.maxTimestampSec, o.duration);
            ((0, l.av)({
                questId: t,
                event: u.HAw.QUEST_VIDEO_PROGRESSED,
                properties: { progress: c, video_timestamp_seconds: o.maxTimestampSec, video_session_id: r },
                sourceQuestContent: n,
            }),
                (0, l.av)({
                    questId: t,
                    event: u.HAw.QUEST_VIDEO_MODAL_CLOSED,
                    properties: {
                        video_progress: c,
                        video_session_id: r,
                        network_connection_speed: i.A.getEffectiveConnectionSpeed(),
                    },
                    sourceQuestContent: n,
                }));
        },
        zh: E,
        zv: _,
    },
);
