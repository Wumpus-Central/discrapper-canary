var i = n(852218);
let l = "America/Los_Angeles",
    r = new Intl.DateTimeFormat("en-US", {
        timeZone: l,
        year: "numeric",
        month: "numeric",
        day: "numeric",
        hour: "numeric",
        hourCycle: "h23",
    });
function a(e) {
    let t = r.formatToParts(e);
    function n(e) {
        return Number(t.find((t) => t.type === e).value);
    }
    return { year: n("year"), month: n("month"), day: n("day"), hour: n("hour") };
}
n.d(
    t,
    {},
    {
        Dq: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1 / 0,
                i = Math.ceil(n / 1e3);
            return e < t && i > 0 && i < 86400 ? "urgent" : 0 === e ? "unclaimed" : e === t ? "all" : "partial";
        },
        KD: l,
        eJ: function (e) {
            let t = (function (e) {
                    let { year: t, month: n } = a(e),
                        i = Date.UTC(t, n, 1),
                        l = i;
                    for (let e = 0; e < 2; e++) {
                        let e = a(l);
                        l = i - (Date.UTC(e.year, e.month - 1, e.day, e.hour) - l);
                    }
                    return new Date(l);
                })(e),
                n = Math.max(0, Math.ceil((t.getTime() - e) / 1e3));
            return {
                reset: t,
                days: Math.floor(n / 86400),
                hours: Math.floor(n / 3600) % 24,
                minutes: Math.floor(n / 60) % 60,
                seconds: n % 60,
            };
        },
        gJ: function (e, t, n) {
            let l = new Set(
                    t.map((e) => {
                        let { promotion: t } = e;
                        return t.id;
                    }),
                ),
                r = new Map();
            for (let a of [
                ...e,
                ...t.map((e) => {
                    let { promotion: t } = e;
                    return t;
                }),
            ]) {
                if (
                    a.promotionType !== i.pt.THIRD_PARTY_OUTBOUND_RECURRING ||
                    null == a.partnerId ||
                    a.startDate.getTime() > n ||
                    a.endDate.getTime() <= n
                )
                    continue;
                let e = r.get(a.partnerId);
                r.set(a.partnerId, { claimed: e?.claimed === !0 || l.has(a.id) });
            }
            return r;
        },
        s6: function (e, t, n, i) {
            let l = new Map(e.map((e) => [e.id, e]));
            for (let { promotion: e } of t) e.partnerId === n && e.promotionType === i && l.set(e.id, e);
            return [...l.values()];
        },
    },
);
