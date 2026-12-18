var i = n(582128),
    r = n(323889),
    a = n(855986),
    s = n(475743),
    l = n(122760),
    o = n(590202),
    d = n(653819);
function u() {
    return i.useContext(d.n);
}
function c() {
    return u()?.current;
}
n.d(
    t,
    {},
    {
        QK: function () {
            let e = i.useContext(d.n);
            return i.useCallback(() => e?.current?.getId(), [e]);
        },
        RC: function (e) {
            var t, n;
            let a =
                    ((t = "questOrQuests" in e ? e.questOrQuests : void 0),
                    (n = "adContentId" in e ? e.adContentId : void 0),
                    i.useMemo(
                        () => (null != n ? [n] : null != t ? (Array.isArray(t) ? t.map((e) => e.id) : [t.id]) : []),
                        [t, n],
                    )),
                s = "questOrQuests" in e ? r.p.QUEST : e.adCreativeType;
            return i.useMemo(() => {
                let t = (function (e) {
                    let { adContentIds: t, questContent: n } = e;
                    return `${[...t].sort().join("_")}_${n}`;
                })({ adContentIds: a, questContent: e.questContent });
                return (r.p.QUEST, { adContentIds: a, adCreativeType: s, key: t });
            }, [a, e.questContent, s]);
        },
        go: function () {
            return c()?.getId();
        },
        iY: function (e) {
            let { adContentIds: t, adCreativeType: n } = e,
                d = (0, a.bG)([l.A], () => (n !== r.p.QUEST || 1 !== t.length ? null : l.A.getQuest(t[0])), [t, n]),
                u = i.useMemo(() => (null == d ? null : (0, o.NI)(d)), [d]),
                c = (0, s.Ay)(u);
            return u !== c;
        },
        vU: c,
        wW: function () {
            let e = u();
            return i.useCallback(() => e?.current?.getId(), [e]);
        },
    },
);
