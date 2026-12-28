var n = i(991898),
    s = i(933958);
let l = "activity:";
i.d(
    t,
    {},
    {
        Ri: function (e) {
            let { applicationId: t, location: i } = e;
            return `activity:${t}:${i.id}`;
        },
        aQ: function (e) {
            let t = (function (e) {
                let t = e.indexOf(":", l.length);
                if (-1 === t) return null;
                let i = e.slice(l.length, t),
                    n = e.slice(t + 1);
                return "" === i || "" === n ? null : { applicationId: i, locationId: n };
            })(e);
            if (null == t) return;
            let { applicationId: i, locationId: a } = t,
                r = s.Ay.getSelfEmbeddedActivities().get(i);
            null != r && r.location.id === a && (0, n._H)({ location: r.location, applicationId: i, showFeedback: !1 });
        },
        fS: function (e) {
            return e.startsWith(l);
        },
    },
);
