var s,
    i = n(412703),
    r = n(927813),
    o = n(792620),
    a = n(814793),
    l = n(79545),
    u = n(577090),
    c = n(792996),
    C =
        588245 != n.j
            ? (((s = {})[(s.PLAY = 0)] = "PLAY"),
              (s[(s.WATCH = 1)] = "WATCH"),
              (s[(s.ACTIVITY = 2)] = "ACTIVITY"),
              (s[(s.INSTANT_PLAY = 3)] = "INSTANT_PLAY"),
              (s[(s.ARENA = 4)] = "ARENA"),
              s)
            : null;
function d(t) {
    return (0, o.GL)(t)
        ? 4 * !!(0, a.ui)(t)
        : (0, o.vv)(t)
          ? 1
          : (0, o.Ki)(t)
            ? t.config.features.includes(u.Li.CLOUD_GAMING_ACTIVITY)
                ? 3
                : 2
            : 0;
}
function E(t) {
    let e = new Date(t.startsAt).getTime(),
        n = Date.now();
    return e <= n && n - e < 2 * r.A.Millis.DAY;
}
n.d(
    e,
    {},
    {
        Bq: E,
        C0: function (t) {
            if ((0, o.Hi)(t)) return c.intl.string(c.t.bnuYkB);
            switch (d(t)) {
                case 0:
                    return c.intl.string(c.t.U7cCLU);
                case 1:
                    return c.intl.string(c.t.kfks9Y);
                case 2:
                    return c.intl.string(c.t.U0sDwa);
                case 3:
                    return c.intl.string(c.t.V5Qt9D);
                case 4:
                    return c.intl.string(c.t.P1uOM8);
            }
        },
        CK: function (t, e, n, s) {
            switch (t) {
                case l.UA.UNENROLLED:
                    if (s) return c.intl.string(c.t.G6np6x);
                case l.UA.ENROLLED:
                case l.UA.INCOMPLETE:
                    if (null != n) return `${n.progress}/${n.target}`;
                    if (e.taskType === i.n.ACHIEVEMENT_IN_PLATFORM) return c.intl.string(c.t.bnuYkB);
                    return (0, o.xm)(e);
                case l.UA.COMPLETED:
                case l.UA.CLAIMED:
                case l.UA.EXPIRED:
                case l.UA.EXPIRED_CLAIMABLE:
                case l.UA.EXPIRED_CLAIMED:
                    return null;
            }
        },
        Dd: function (t, e, n) {
            let s = E(t);
            if (n) return null;
            switch (e) {
                case l.UA.UNENROLLED:
                    if (s) return c.intl.string(c.t.X6ziWN);
                    return null;
                case l.UA.COMPLETED:
                case l.UA.EXPIRED_CLAIMABLE:
                case l.UA.CLAIMED:
                    return c.intl.string(c.t.uOGFB6);
                case l.UA.EXPIRED:
                case l.UA.EXPIRED_CLAIMED:
                    return c.intl.string(c.t["zX/gnV"]);
                default:
                    return null;
            }
        },
        UK: C,
        pv: d,
        vj: function (t) {
            switch (d(t)) {
                case 3:
                    return c.intl.string(c.t.C2kQR8);
                case 1:
                    return c.intl.string(c.t.PMVy7M);
                case 2:
                    return c.intl.string(c.t.RPSnmI);
                default:
                    return c.intl.string(c.t.cfY4PE);
            }
        },
    },
);
