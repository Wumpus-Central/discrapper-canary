var s = r(308050),
    n = r(952604),
    a = r(264880),
    l = r(278733),
    i = r(916630);
function u(e) {
    return (
        "string" == typeof e &&
        !(e.length > 128) &&
        (!!/^<a?:[a-zA-Z0-9_]+:\d+>$/.test(e) || ((0, s.A)().exec(e)?.[0] === e && "" !== e))
    );
}
r.d(
    t,
    {},
    {
        J7: function (e, t, r) {
            if (!/^r_[a-z2-7]{8}$/.test(e) || !/^\d+$/.test(t) || !u(r))
                throw Error("Invalid Cap status icon request.");
            let s = (0, n.l3)()?.capStatusMeanings,
                l = Object.fromEntries(i.s.map((e) => [e, s?.[e]]));
            return (0, a.yz)("status-icon", e, t, { icon: r, statuses: l });
        },
        Nm: {},
        aW: function (e, t) {
            if (/[\r\n]/.test(e)) return;
            if (null != t) {
                if (e.trimEnd() !== `!cap-res v1 ${t.id} ${t.json}`) return;
                let r = (0, l.F)(t.value);
                return null == r ? void 0 : { id: t.id, result: r };
            }
            let r = /^!cap-res v1 (r_[a-z2-7]{8}) (\{[^\r\n]*\})$/.exec(e);
            if (null != r && !(new TextEncoder().encode(r[2]).length > 1024))
                try {
                    let e = (0, l.F)(JSON.parse(r[2]));
                    return null == e ? void 0 : { id: r[1], result: e };
                } catch {
                    return;
                }
        },
        g9: function (e) {
            let t = /^<@!?(\d+)> !cap-req v1 (r_[a-z2-7]{8}) status-icon\n/.exec(e);
            if (null == t || e.length > 4e3) return;
            let r = (0, a.qe)(e);
            if (null != r && "object" == typeof r && "icon" in r && u(r.icon))
                return { botId: t[1], id: t[2], icon: r.icon };
            let s =
                /^Icon: (.+)$/m.exec(e)?.[1] ??
                /^Your thread title contains an unknown icon, ("(?:[^"\\]|\\.)*"), used to represent status\./m.exec(
                    e,
                )?.[1];
            if (null != s)
                try {
                    let e = JSON.parse(s);
                    return u(e) ? { botId: t[1], id: t[2], icon: e } : void 0;
                } catch {
                    return;
                }
        },
        vy: function (e) {
            let t = /^<a?:[a-zA-Z0-9_]+:(\d+)>$/.exec(e);
            return null == t ? e.replace(/\uFE0F/g, "") : `custom:${t[1]}`;
        },
        wd: u,
    },
);
