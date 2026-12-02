n(321073);
var i = n(582128),
    r = n(855986),
    a = n(155718),
    s = n(71393),
    l = n(403362),
    o = n(12115),
    d = n(264322),
    c = n(210978),
    u = n(392054),
    _ = n(168186),
    E = n(240591),
    A = n(46477),
    f = n(73510),
    h = n(652215);
function I(e, t) {
    if (null == t) return;
    if (null != e.commands[t]) return e.commands[t];
    let n = Object.values(e.commands).find((e) => e.rootCommand?.id === t)?.rootCommand;
    return null != n
        ? (0, _.Oe)({ rootCommand: n, command: n, applicationId: e.descriptor.application?.id ?? "" })
        : void 0;
}
function p(e) {
    let { result: t, fetchState: n } = e;
    return null != t || (!n.fetching && null != n.retryAfter);
}
let m = [a.kc.CHAT],
    g = { id: "placeholder-section", type: u.Hf.APPLICATION, name: "" };
function T(e, t) {
    let n = [];
    for (let r = 0; r < e; r++) {
        var i;
        n.push(
            ((i = r),
            {
                type: t,
                inputType: u.y$.PLACEHOLDER,
                id: `placeholder-${i}`,
                untranslatedName: "",
                displayName: "",
                untranslatedDescription: "",
                displayDescription: "",
                applicationId: "",
                section: g,
            }),
        );
    }
    return n;
}
n.d(
    t,
    {},
    {
        D3: function (e, t) {
            let n = (0, d.A4)(!0, !0),
                r = (0, d.SD)(e, !0, !0);
            return i.useMemo(() => {
                if (null != t)
                    for (let e of Object.values(n.result?.sections ?? {}).concat(
                        Object.values(r.result?.sections ?? {}),
                    )) {
                        let n = e.commands[t];
                        if (null != n) return { command: n, application: e.descriptor.application };
                    }
                return { command: void 0, application: void 0 };
            }, [r.result, n.result, t]);
        },
        EW: function (e, t, n) {
            if (null == t) return { application: void 0, command: void 0, section: void 0 };
            let i = d.Ay.getUserState(),
                r = d.Ay.getContextState(e),
                a = Object.values(i.result?.sections ?? {}).concat(Object.values(r.result?.sections ?? {}));
            if (null != n) {
                let e = a.find((e) => e.descriptor.application?.id === n);
                if (null != e) {
                    let n = I(e, t);
                    return { application: e.descriptor.application, command: n, section: e.descriptor };
                }
            } else
                for (let e of a) {
                    let n = I(e, t);
                    if (null != n) return { application: e.descriptor.application, command: n, section: e.descriptor };
                }
            return { application: void 0, command: void 0, section: void 0 };
        },
        ZV: function (e, t, n) {
            var r;
            let a,
                s,
                o,
                c,
                {
                    commands: u,
                    application: f,
                    sectionDescriptor: h,
                    isGuildInstalled: I,
                    isUserInstalled: g,
                } = ((r = i.useMemo(() => ({ channel: e, type: "channel" }), [e])),
                (a = (0, d.A4)(!0, !0)),
                (s = (0, d.SD)(r, !0, !0)),
                (o = p(a)),
                (c = p(s)),
                i.useMemo(() => {
                    let e = a.result?.sections?.[t] != null,
                        i = s.result?.sections?.[t] != null,
                        r = a.result?.sections?.[t] ?? s.result?.sections[t],
                        d = null == r && (!o || !c),
                        u = Object.values(r?.commands ?? {})
                            .map((e) =>
                                null == e.rootCommand
                                    ? e
                                    : (0, _.Oe)({
                                          rootCommand: e.rootCommand,
                                          command: e.rootCommand,
                                          applicationId: e.applicationId,
                                      }),
                            )
                            .reduce((e, t) => ((e[t.id] = t), e), {});
                    return {
                        application: r?.descriptor?.application,
                        commands: d ? void 0 : n.map((e) => u[e]).filter(l.Vq),
                        sectionDescriptor: r?.descriptor,
                        isGuildInstalled: i,
                        isUserInstalled: e,
                    };
                }, [a?.result, s?.result, o, c, t, n])),
                T = (0, E.MW)(e, m);
            return {
                application: f,
                commands: i.useMemo(() => {
                    if (null == u) return;
                    let t =
                            null != e.guild_id && h?.permissions != null
                                ? A.we(h.permissions, e.guild_id, T.userId, T.roleIds, T.isImpersonating)
                                : null,
                        n = null != e.guild_id && h?.permissions != null ? A._W(h.permissions, e, e.guild_id) : null;
                    return u.filter(
                        (e) =>
                            A.zl(e, T, {
                                applicationAllowedForUser: t,
                                applicationAllowedForChannel: n,
                                isGuildInstalled: I,
                                isUserInstalled: g,
                                commandBotId: h?.botId,
                            }) === A.CA.ALLOWED,
                    );
                }, [u, T, h, I, g, e]),
            };
        },
        cu: function (e) {
            let { context: t, filters: n, options: a, allowFetch: l } = e,
                c = "channel" === t.type ? t.channel.guild_id : null,
                u = (0, r.bG)([s.A], () => s.A.getGuild(c), [c]),
                {
                    descriptors: _,
                    commands: E,
                    sectionedCommands: A,
                    loading: I,
                } = (0, d.XC)(t, u, n, { ...a, allowFetch: l }),
                [p, m] = i.useState(null),
                g = i.useMemo(
                    () => T(a.placeholderCount ?? 0, n.commandTypes[0]),
                    [n.commandTypes, a.placeholderCount],
                );
            return i.useMemo(() => {
                let e = {
                    loading: I,
                    commands: E,
                    activeSections: _,
                    commandsByActiveSection: A,
                    filteredSectionId: p,
                    hasMoreAfter: !1,
                    placeholders: I ? g : [],
                    sectionDescriptors: _,
                    filterSection: (e) => {
                        m(e);
                    },
                    scrollDown: h.tEg,
                };
                if (null != p) {
                    let t = A.find((e) => e.section.id === p);
                    ((e.activeSections = null != t ? [t.section] : []),
                        (e.commandsByActiveSection = null != t ? [t] : []));
                }
                if (I) {
                    let t = A[0];
                    if (null != t)
                        e.commandsByActiveSection = [{ section: t.section, data: [...t.data, ...g] }, ...A.slice(1)];
                    else {
                        let t = o.gZ[f.Ik.BUILT_IN];
                        ((e.activeSections = [t]), (e.commandsByActiveSection = [{ section: t, data: g }]));
                    }
                    e.commands = [...E, ...g];
                }
                return e;
            }, [I, E, _, A, p, g]);
        },
        eW: function (e, t, n) {
            let { descriptors: i, commands: r, loading: a } = d.Ay.query(e, t, n),
                s = T(a ? (n.placeholderCount ?? 0) : 0, t.commandTypes[0]);
            return { commands: a ? [...r, ...s] : r, sections: a && 0 === i.length ? [o.gZ[f.Ik.BUILT_IN]] : i };
        },
        j8: function (e) {
            let t = d.Ay.getUserState(),
                n = d.Ay.getContextState(e);
            return [t?.result, n?.result];
        },
        s$: function (e, t, n) {
            let i = d.Ay.getUserState(),
                r = d.Ay.getContextState(e),
                a = d.Ay.getApplicationState(n),
                s = i.result?.sections?.[n] ?? r.result?.sections?.[n] ?? a.result?.sections?.[n];
            return s?.descriptor;
        },
        v7: function (e, t, n) {
            let i = d.Ay.query(
                e,
                { commandTypes: [t], text: n },
                { scoreMethod: c.M.COMMAND_OR_APPLICATION, allowFetch: !1 },
            );
            return { commands: i.commands, sections: i.descriptors };
        },
    },
);
