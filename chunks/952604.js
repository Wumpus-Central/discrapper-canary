var s = r(34006),
    n = r(50518);
let a = null,
    l = new Map(),
    i = "";
r.d(
    t,
    { CH: () => i },
    {
        R6: function (e) {
            let t = "ready" === (0, s.qS)(e) ? e : null;
            if (t === a) return;
            ((a = t), (l = new Map()));
            let r = a?.capRequests;
            if (Array.isArray(r) && r.length <= 2 && (0, n.Cm)(a?.capRequestEnvelope))
                for (let e of r)
                    (0, n.TV)(e) &&
                        ("status-icon" !== e.id || (0, n.Hz)(a?.capStatusMeanings)) &&
                        1 === r.filter((t) => t?.id === e.id).length &&
                        l.set(e.id, e);
            i = a?.botUserId ?? "";
        },
        Rf: function (e) {
            return l.get(e);
        },
        l3: function () {
            return a;
        },
        mG: function () {
            return a?.botUserId;
        },
    },
);
