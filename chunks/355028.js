n(321073);
var i = n(991690),
    r = n(358652),
    a = n(696645),
    s = n(215380),
    l = n(146587);
function o(e) {
    return "frame" !== e.mode
        ? e.mode
        : null != e.view
          ? `frame-view-${e.view.id}`
          : null == e.appChannel
            ? `frame-${e.surface}`
            : `frame-${e.surface}-${e.appChannel}`;
}
function d(e) {
    switch (e.mode) {
        case "frame":
            if (null != e.view) return e.view.name;
            return null == e.appChannel
                ? (0, a.X)(e.surface)
                : l.intl.formatToPlainString(s.default["6xVl+N"], {
                      surface: (0, a.X)(e.surface),
                      channel: e.appChannel,
                  });
        case "widget":
            return l.intl.string(s.default.y5GiL1);
        case "overlay":
            return l.intl.string(s.default["2940LX"]);
        case "bot":
            return l.intl.string(!0 === e.commandsOnly ? s.default["77MiS4"] : s.default.tjpaGN);
    }
}
n.d(
    t,
    {},
    {
        FO: function (e, t) {
            if (null == t || 0 === t.length || e.length <= 1) return [...e];
            let n = new Map();
            for (let e = 0; e < t.length; e++) n.has(t[e]) || n.set(t[e], e);
            return [...e].sort((e, t) => {
                let i = n.get(o(e)),
                    r = n.get(o(t));
                return null != i && null != r ? i - r : null != i ? -1 : +(null != r);
            });
        },
        F_: o,
        Fd: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
                r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
                a = arguments.length > 4 ? arguments[4] : void 0;
            return e.flatMap((e) =>
                "frame" === e && r.length > 0
                    ? r.map((t) => ({ mode: e, surface: i.U.APP_CHANNEL, view: { id: t.id, name: t.name } }))
                    : "frame" === e
                      ? t.flatMap((t) =>
                            t === i.U.APP_CHANNEL && n.length > 1
                                ? n.map((n) => ({ mode: e, surface: t, appChannel: n }))
                                : [{ mode: e, surface: t }],
                        )
                      : "bot" === e && a?.commandsOnlyBot === !0
                        ? [{ mode: e, commandsOnly: !0 }]
                        : [{ mode: e }],
            );
        },
        IU: function (e, t, n, i, r) {
            ("frame" === e.mode &&
                (n(e.surface), null != e.appChannel && i?.(e.appChannel), null != e.view && r?.(e.view.id)),
                t(e.mode));
        },
        M1: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            return null == e
                ? null
                : "frame" !== e
                  ? { mode: e }
                  : null != r
                    ? { mode: e, surface: i.U.APP_CHANNEL, view: r }
                    : null == n
                      ? { mode: e, surface: t }
                      : { mode: e, surface: t, appChannel: n };
        },
        MA: function (e, t) {
            if ("bot" === e.mode) return l.intl.string(!0 === e.commandsOnly ? s.default["77MiS4"] : s.default.gThNz6);
            if ("frame" === e.mode && null != e.view) return e.view.name;
            if ("frame" === e.mode && e.surface === i.U.APP_CHANNEL) {
                let n = e.appChannel ?? (0, r.A)(t);
                if ("" !== n) return `#${n}`;
            }
            return d(e);
        },
        R: function (e, t, n) {
            if (t === n || t < 0 || n < 0 || t >= e.length || n >= e.length) return [...e];
            let i = [...e],
                [r] = i.splice(t, 1);
            return (i.splice(n, 0, r), i);
        },
        aw: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 32;
            if (null == e || 0 === e.length) return t.slice(0, n);
            let i = new Set(t),
                r = [],
                a = new Set(),
                s = 0;
            for (let n of e)
                if (i.has(n)) {
                    if (s < t.length) {
                        let e = t[s++];
                        a.has(e) || (a.add(e), r.push(e));
                    }
                } else a.has(n) || (a.add(n), r.push(n));
            for (; s < t.length;) {
                let e = t[s++];
                a.has(e) || (a.add(e), r.push(e));
            }
            if (r.length <= n) return r;
            let l = r.length - n,
                o = [];
            for (let e = r.length - 1; e >= 0; e--) {
                if (l > 0 && !i.has(r[e])) {
                    l--;
                    continue;
                }
                o.push(r[e]);
            }
            return (o.reverse(), o.slice(0, n));
        },
        n4: function (e) {
            let t = e.find((e) => "frame" === e.mode);
            return null == t
                ? null
                : { frameSurface: t.surface, view: t.view ?? null, appChannel: t.appChannel ?? null };
        },
        w4: d,
    },
);
