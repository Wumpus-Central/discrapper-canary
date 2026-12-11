var i,
    r = n(143133),
    a = n(46653),
    s = n(698441),
    l = n(722260),
    o = n(563312),
    d = n(974930),
    c = n(988794),
    u = n(146587),
    _ = n(290782);
function E(e, t) {
    let n = a.default.getId();
    return s.Ay.getRsvp(e, t, n);
}
var A = (((i = {})[(i.SERIES = 0)] = "SERIES"), (i[(i.RECURRENCE = 1)] = "RECURRENCE"), i);
n.d(
    t,
    {},
    {
        QC: function (e) {
            let { eventId: t, recurrenceId: n, guildId: i, updateRsvp: r, openRsvpPicker: a, onRsvp: u } = e,
                _ = s.Ay.getGuildScheduledEvent(t);
            if (null == _) return;
            let A = (0, l.m)(n, t),
                { startTime: f } = (0, o.YR)(_, n),
                h = _?.scheduled_start_time != null ? (0, d.j)(A, f, new Date(_?.scheduled_start_time)) : null,
                I = null != h && c.lV.has(h) ? null : (n ?? (0, d.G3)(_)),
                p = E(_.id),
                m = E(_.id, I);
            null == I
                ? (r(t, null, i, null != p ? c.Qi.UNINTERESTED : c.Qi.INTERESTED), u?.())
                : null != m
                  ? (r(t, I, i, null != p ? c.Qi.INTERESTED : c.Qi.UNINTERESTED), u?.())
                  : a(_, I);
        },
        TS: E,
        ko: function () {
            return [
                { name: u.intl.string((0, r.dU)(u.t.uoorxi, _.default.kTCAOR)), value: 0 },
                { name: u.intl.string((0, r.dU)(u.t.lwZCFT, _.default.hMtFpI)), value: 1 },
            ];
        },
        yS: A,
    },
);
