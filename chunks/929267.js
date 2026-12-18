var i,
    r = n(143133),
    a = n(46653),
    s = n(698441),
    l = n(722260),
    o = n(563312),
    d = n(974930),
    u = n(988794),
    c = n(146587),
    _ = n(549462);
function E(e, t) {
    let n = a.default.getId();
    return s.Ay.getRsvp(e, t, n);
}
var f = (((i = {})[(i.SERIES = 0)] = "SERIES"), (i[(i.RECURRENCE = 1)] = "RECURRENCE"), i);
n.d(
    t,
    {},
    {
        QC: function (e) {
            let { eventId: t, recurrenceId: n, guildId: i, updateRsvp: r, openRsvpPicker: a, onRsvp: c } = e,
                _ = s.Ay.getGuildScheduledEvent(t);
            if (null == _) return;
            let f = (0, l.m)(n, t),
                { startTime: A } = (0, o.YR)(_, n),
                h = _?.scheduled_start_time != null ? (0, d.j)(f, A, new Date(_?.scheduled_start_time)) : null,
                I = null != h && u.lV.has(h) ? null : (n ?? (0, d.G3)(_)),
                p = E(_.id),
                m = E(_.id, I);
            null == I
                ? (r(t, null, i, null != p ? u.Qi.UNINTERESTED : u.Qi.INTERESTED), c?.())
                : null != m
                  ? (r(t, I, i, null != p ? u.Qi.INTERESTED : u.Qi.UNINTERESTED), c?.())
                  : a(_, I);
        },
        TS: E,
        ko: function () {
            return [
                { name: c.intl.string((0, r.dU)(c.t.uoorxi, _.default.kTCAOR)), value: 0 },
                { name: c.intl.string((0, r.dU)(c.t.lwZCFT, _.default.hMtFpI)), value: 1 },
            ];
        },
        yS: f,
    },
);
