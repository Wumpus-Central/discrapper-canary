n.d(t, { findCommandOptionAutocompleteType: () => tI, findMatchingAutocompleteType: () => tA, getOptions: () => th });
var l = n(284009),
    i = n.n(l),
    r = n(155718),
    s = n(392054),
    o = n(168186),
    u = n(408018),
    a = n(189551),
    c = n(597184),
    d = n(477900),
    m = n(582128),
    p = n(192308),
    y = n(123292),
    h = n(721768),
    g = n(12115),
    A = n(264322),
    I = n(842209),
    M = n(210978),
    E = n(861382),
    N = n(664929),
    f = n(927659),
    S = n(853145),
    C = n(576705),
    T = n(257120),
    O = n(148355),
    D = n(146587);
function _(e) {
    let {
            titleWithQuery: t,
            titleWithoutQuery: n,
            query: l,
            getQuery: i,
            headerClassName: r,
            headerTrailingContent: s,
        } = e,
        o = l.length > 0 ? D.intl.formatToPlainString(t, { prefix: i(l) }) : n;
    return (0, d.jsx)(f.Ay.Title, { className: r, title: o, children: s }, `autocomplete-title-${o}`);
}
function L(e) {
    let {
        query: t,
        selectedIndex: n,
        autocompletes: l,
        onHover: i,
        onClick: r,
        titleWithQuery: s,
        titleWithoutQuery: o,
        Component: u,
        getProps: a,
        getQuery: c,
        key: p,
        indexOffset: y = 0,
        headerClassName: h,
        headerTrailingContent: g,
        footer: A,
    } = e;
    if (null == A && (null == l || 0 === l.length)) return null;
    let I = l?.map((e, t) => {
        let l = t + y,
            s = a(e, l);
        return (0, m.createElement)(u, { onClick: r, onHover: i, selected: n === l, index: l, ...s, key: s.key });
    });
    return (0, d.jsxs)(
        m.Fragment,
        {
            children: [
                null != s && null != o
                    ? _({
                          titleWithQuery: s,
                          titleWithoutQuery: o,
                          query: t,
                          getQuery: c,
                          headerClassName: h,
                          headerTrailingContent: g,
                      })
                    : null,
                I,
                A,
            ],
        },
        p,
    );
}
var k = n(827669),
    x = n(73510),
    R = n(65633);
let Y = { results: { entries: [] } };
function v() {
    (0, p.mM)(async () => {
        let { default: e } = await n.e(676429).then(n.bind(n, 717020));
        return (t) => (0, d.jsx)(e, { ...t });
    });
}
let B = {
    sentinel: "/",
    stores: [E.A, A.Ay, C.A, S.A],
    matches: (e, t, n, l, i) =>
        i.commands !== c.Ze.DISABLED && null == E.A.getActiveCommand(e.id) && (l || i.commands !== c.Ze.OLD_BUILT_INS),
    queryResults(e, t, n, l, i) {
        if (0 === n.length && l.commands !== c.Ze.OLD_BUILT_INS) return Y;
        if (l.commands === c.Ze.OLD_BUILT_INS) {
            let l = (0, g.Ez)([r.kc.CHAT], !1, !1),
                i = RegExp(`^${T.A.escape(n)}`, "i"),
                s = (0, o.PV)(l, i, { channel: e, guild: t }, 20),
                u = g.gZ[x.Ik.BUILT_IN];
            return 0 === s.length ? Y : { results: { entries: s.map((e) => ({ command: e, section: u })) } };
        }
        let s = l.commands === c.Ze.NEW_TEXT_ONLY,
            u = (0, N.Yn)(e, n),
            { commands: a, sections: d } = I.eW(
                { channel: e, type: "channel" },
                {
                    commandTypes: [r.kc.CHAT],
                    text: u.text,
                    builtIns: s ? M.n.ONLY_TEXT : M.n.ALLOW,
                    applicationCommands: !s,
                },
                { limit: 20, placeholderCount: 3, scoreMethod: M.M.COMMAND_OR_APPLICATION, allowFetch: i },
            );
        if (null == a) return Y;
        let m = a;
        if (u.hasSpaceTerminator) {
            let e = u.text.trim(),
                t = e + " ";
            m = m.filter((n) => n.displayName === e || n.displayName.startsWith(t));
        }
        return 0 === m.length
            ? Y
            : {
                  results: {
                      entries: m
                          .slice(0, 20)
                          .map((e) => ({ command: e, section: d?.find((t) => t.id === e.applicationId) })),
                  },
              };
    },
    renderResults(e) {
        let {
                results: { entries: t },
                selectedIndex: n,
                channel: l,
                query: i,
                options: r,
                onHover: s,
                onClick: o,
            } = e,
            u = (0, N.Yn)(l, i),
            a = r.commands === c.Ze.OLD_BUILT_INS;
        return L({
            query: u.text,
            selectedIndex: n,
            autocompletes: t,
            onHover: s,
            onClick: o,
            titleWithQuery: D.t.HFRoZR,
            titleWithoutQuery: D.intl.string(D.t["0hKkS+"]),
            getQuery: (e) => `/${e}`,
            Component: a ? f.Ay.Command : f.Ay.NewCommand,
            getProps: (e) => {
                let { command: t, section: n } = e;
                return { key: t.id, command: t, channel: l, guildId: l.guild_id, showImage: !0, section: n };
            },
            key: "commands",
            headerClassName: a ? R.Y : null,
            headerTrailingContent: a && (0, d.jsx)(y.Q, { size: "xs", onClick: v, text: D.intl.string(D.t["8a0P0y"]) }),
        });
    },
    onSelect(e) {
        let {
                results: { entries: t },
                index: n,
                queryText: l,
                options: i,
                channel: r,
                location: o,
                tabOrEnter: u,
            } = e,
            { command: a, section: d } = t[n];
        if (a.inputType === s.y$.PLACEHOLDER) return null;
        if (i.commands === c.Ze.OLD_BUILT_INS) {
            var m;
            i.insertText(((m = a), `/${m.displayName}`));
        } else {
            let e = o;
            (null == e && (e = u ? s.Oh.QUERY : s.Oh.DISCOVERY),
                h.Gf({ channelId: r.id, command: a, section: d ?? null, location: e, queryLength: l?.length }));
        }
        return { type: c.kc.COMMAND };
    },
};
var q = n(435558),
    b = n.n(q),
    j = n(537652),
    U = n(166862),
    H = n(545152),
    W = n(53799),
    G = n(74448);
let P = { results: { choices: [] } },
    Q = { results: { choices: [], isLoading: !0 } },
    V = Array.from({ length: 5 }, () => ({ name: "", displayName: "", value: "" })),
    w = { results: { choices: [], isError: !0 } },
    $ = b().debounce(H.A, 500, { leading: !0, trailing: !0 }),
    F = {
        stores: [E.A, U.A],
        showEmpty: !0,
        matches(e, t, n, l, i) {
            let s = E.A.getActiveOption(e.id);
            return (
                i.commands !== c.Ze.DISABLED &&
                null != s &&
                (s.type === r.n4.BOOLEAN || !!s?.autocomplete || (s?.choices != null && s.choices.length > 0))
            );
        },
        queryResults(e, t, n, l, i) {
            let s = E.A.getActiveOption(e.id);
            if (null == s) return P;
            if (s.autocomplete) {
                if (
                    (i &&
                        $({
                            command: E.A.getActiveCommand(e.id),
                            optionValues: l.getCommandOptionValues(),
                            context: { channel: e, guild: t, autocomplete: { name: s.name, query: n } },
                        }),
                    U.A.getLastErrored(e.id))
                )
                    return w;
                let r = U.A.getAutocompleteChoices(e.id, s.name, n);
                return null == r ? Q : { results: { choices: r } };
            }
            return {
                results: W.Ay.queryChoiceResults({
                    query: n,
                    choices: s.type === r.n4.BOOLEAN ? x.Ss : (s.choices ?? []),
                }),
            };
        },
        renderResults(e) {
            let {
                results: { choices: t, isLoading: n, isError: l },
                selectedIndex: i,
                query: r,
                onHover: s,
                onClick: o,
            } = e;
            return l
                ? (0, d.jsx)(j.A, { message: D.intl.string(D.t.rTAbPn), className: G.k })
                : 0 !== t.length || n
                  ? L({
                        query: r,
                        selectedIndex: i,
                        autocompletes: n ? V : t,
                        onHover: s,
                        onClick: o,
                        titleWithQuery: D.t.pg0anB,
                        titleWithoutQuery: D.intl.string(D.t["+1H47t"]),
                        Component: n ? f.Ay.Loading : f.Ay.Generic,
                        getProps: (e, t) => ({ key: t.toString(), text: e.displayName }),
                        getQuery: (e) => e,
                        key: "choice",
                    })
                  : (0, d.jsx)(j.A, { message: D.intl.string(D.t["41014u"]), className: G.k });
        },
        onSelect(e) {
            let {
                    results: { choices: t },
                    index: n,
                    options: l,
                } = e,
                i = t[n];
            return (l.insertText(i.displayName), { type: c.kc.CHOICE });
        },
    };
n(321073);
let Z = { results: { commandOptions: [] } },
    K = {
        stores: [E.A],
        focusMode: c.e.AUTO_WHEN_FILTERED,
        matches: (e, t, n, l, i) => !(l || null == E.A.getActiveCommand(e.id) || null != E.A.getActiveOption(e.id)),
        queryResults(e, t, n, l, i) {
            let r = E.A.getActiveCommand(e.id);
            if (r?.options == null) return Z;
            let s = E.A.getOptionStates(e.id),
                o = r.options.filter((e) => e.displayName.startsWith(n) && !s[e.name]?.hasValue);
            return 0 === o.length ? Z : { results: { commandOptions: o } };
        },
        renderResults(e) {
            let {
                    results: { commandOptions: t },
                    selectedIndex: n,
                    query: l,
                    onHover: i,
                    onClick: r,
                } = e,
                s = [],
                o = [];
            t.forEach((e) => {
                (e.required ? s : o).push(e);
            });
            let u =
                    s.length > 0
                        ? L({
                              query: l,
                              selectedIndex: n,
                              autocompletes: s,
                              onHover: i,
                              onClick: r,
                              titleWithQuery: D.t["iO/jnA"],
                              titleWithoutQuery: D.intl.string(D.t["7II2G3"]),
                              Component: f.Ay.Generic,
                              getProps: (e, t) => ({
                                  key: t.toString(),
                                  text: e.displayName,
                                  description: e.displayDescription,
                              }),
                              getQuery: (e) => e,
                              key: "required-options",
                          })
                        : null,
                a =
                    o.length > 0
                        ? L({
                              query: l,
                              selectedIndex: n,
                              autocompletes: o,
                              onHover: i,
                              onClick: r,
                              titleWithQuery: D.t.pg0anB,
                              titleWithoutQuery:
                                  s.length > 0 ? D.intl.string(D.t.TpDXm4) : D.intl.string(D.t["+1H47t"]),
                              Component: f.Ay.Generic,
                              getProps: (e, t) => ({
                                  key: t.toString(),
                                  text: e.displayName,
                                  description: e.displayDescription,
                              }),
                              getQuery: (e) => e,
                              key: "optional-options",
                              indexOffset: s.length,
                          })
                        : null;
            return (0, d.jsxs)(d.Fragment, { children: [u, a] });
        },
        onSelect(e) {
            var t;
            let {
                    results: { commandOptions: n },
                    index: l,
                    options: i,
                } = e,
                r = n[l];
            return (i.insertText(((t = r), `${t.displayName}:`)), { type: c.kc.COMMAND_OPTION });
        },
    };
var J = n(651188),
    X = n(243264),
    z = n(649079),
    ee = n(778747),
    et = n(439864),
    en = n(253932);
let el = {
    autocompleteInputElementType: "gameMentionInput",
    stores: [X.A],
    matches: (e, t, n, l, i) => !0,
    queryResults: (e, t, n) =>
        en.BQ.getSetting()
            ? { results: { games: (0, et.q)(n, J.m.DEFAULT, ee.K.CHAT_MENTION) ?? [] } }
            : { results: { games: [] } },
    renderResults(e) {
        let {
            results: { games: t },
            selectedIndex: n,
            query: l,
            onHover: i,
            onClick: r,
        } = e;
        if (0 === t.length) return null;
        let s = t.map((e, t) =>
                (0, d.jsx)(f.Ay.Game, { onClick: r, onHover: i, selected: n === t, index: t, game: e }, e.id),
            ),
            o = D.t["/U2VW+"],
            u = D.intl.string(D.t.URyqtP);
        return (0, d.jsxs)(
            m.Fragment,
            { children: [_({ titleWithQuery: o, titleWithoutQuery: u, query: l, getQuery: ei }), s] },
            "mentions",
        );
    },
    onSelect(e) {
        let {
                results: { games: t },
                index: n,
                options: l,
            } = e,
            i = t[n];
        return (
            (0, z.$g)(ee.K.CHAT_MENTION, J.m.DEFAULT).select(i.id),
            l.replaceInlineInput("gameMentionInput", ei(i.name), (0, k.KW)(i.id)),
            { type: c.kc.GAME_MENTION, metadata: { gameId: i.id } }
        );
    },
};
function ei(e) {
    return `@${e}`;
}
n(667532);
var er = n(478437),
    es = n(662090),
    eo = n(47167),
    eu = n(734057),
    ea = n(808728),
    ec = n(994500),
    ed = n(287809),
    em = n(746080),
    ep = n(121681),
    ey = n(490035),
    eh = n(156880),
    eg = n(956396),
    eA = n(704591),
    eI = n(937862),
    eM = n(361670),
    eE = n(631576),
    eN = n(898578),
    ef = n(832628),
    eS = n(71393),
    eC = n(129230),
    eT = n(652215),
    eO = n(616052);
function eD(e, t) {
    return (0, d.jsx)(O.A, { sticker: e, isInteracting: t, size: 40 });
}
let e_ = {
    sentinel: ":",
    stores: [ep.Ay, eN.A],
    matches: (e, t, n, l, i) => n.length > 1,
    queryResults(e, t, n, l, i) {
        "NOT_FETCHED" === eg.A.getFetchState() &&
            ey.G.getConfig({ location: "emoji_autocomplete" }, { autoTrackExposure: !1 }).enabled &&
            (0, eh.Fp)();
        let r = l.allowSoundmoji && (0, eA.A)({ location: "queryResults" }),
            s = 10 + (l.allowStickers || r ? 0 : 40),
            {
                emojis: { unlocked: o },
            } = W.Ay.queryEmojiResults({ query: n, channel: e, intention: l.emojiIntention, maxCount: s });
        "-" === n[0] &&
            (o = o.filter(function (e) {
                return e.names?.includes(n);
            }));
        let u = [];
        if (l.allowStickers) {
            (0, eE.YB)();
            let t = W.Ay.queryStickers([n], !0, [e, (e, t) => t === eM.Ux.SENDABLE]),
                l = Math.max(4, 8 - o.length);
            ((u = t.slice(0, l)), "-" === n[0] && (u = t.filter((e) => e.sticker.name === n)));
        }
        let a = [];
        r &&
            ((a = W.Ay.querySoundmoji(n, e)
                .map((e) => ({ sound: e }))
                .slice(0, 4)),
            "-" === n[0] && (a = a.filter((e) => e.sound.name === n)));
        let c = o.slice(0, Math.max(6, s - u.length - a.length));
        return {
            results: { emojis: c, stickers: u, soundmoji: a },
            metadata: { numEmojiResults: c.length, numStickerResults: u.length, numSoundmojiResults: a.length },
        };
    },
    renderResults(e) {
        let {
                results: { emojis: t, stickers: n, soundmoji: l },
                selectedIndex: i,
                query: r,
                onHover: s,
                onClick: o,
            } = e,
            u = t.length > 0,
            a = n.length > 0;
        return (0, d.jsxs)(d.Fragment, {
            children: [
                L({
                    query: r,
                    selectedIndex: i,
                    autocompletes: t,
                    onHover: s,
                    onClick: o,
                    titleWithQuery: D.t.ksAVYt,
                    titleWithoutQuery: D.intl.string(D.t.sMOuuS),
                    Component: f.Ay.Emoji,
                    getProps: (e) => ({
                        emoji: e,
                        key: e.id || e.uniqueName || e.name,
                        sentinel: ":",
                        guild: null != e.guildId ? eS.A.getGuild(e.guildId) : null,
                    }),
                    getQuery: (e) => `:${e}`,
                    key: "emoji",
                }),
                u && a && (0, d.jsx)(f.Ay.Divider, { className: eO.y }),
                L({
                    query: r,
                    selectedIndex: i,
                    autocompletes: n,
                    onHover: s,
                    onClick: o,
                    titleWithQuery: D.t.uferGG,
                    titleWithoutQuery: D.intl.string(D.t["fT+Yjp"]),
                    Component: f.Ay.Sticker,
                    getProps: (e) => {
                        let { comparator: t, sticker: n } = e;
                        return {
                            renderSticker: eD,
                            queryMatch: t !== n.name.toLocaleLowerCase() ? t : void 0,
                            sticker: n,
                            key: n.id,
                        };
                    },
                    getQuery: (e) => e,
                    key: "stickers",
                    indexOffset: t.length,
                    headerClassName: u ? eO._ : void 0,
                }),
                (u || a) && l.length > 0 && (0, d.jsx)(f.Ay.Divider, { className: eO.y }),
                L({
                    query: r,
                    selectedIndex: i,
                    autocompletes: l,
                    onHover: s,
                    onClick: o,
                    titleWithQuery: D.t["0cKBGM"],
                    titleWithoutQuery: D.intl.string(D.t.EHlAMc),
                    Component: f.Ay.Soundmoji,
                    getProps: (e) => {
                        let { sound: t } = e;
                        return { sound: t, key: t.soundId };
                    },
                    getQuery: (e) => e,
                    key: "soundmoji",
                    indexOffset: t.length + n.length,
                    headerClassName: u || a ? eO._ : void 0,
                }),
            ],
        });
    },
    onSelect(e) {
        let {
            results: { emojis: t, soundmoji: n, stickers: l },
            index: i,
            options: r,
            channel: s,
        } = e;
        if (i < t.length) {
            var o, u;
            let e,
                n = t[i];
            return (
                r.insertText(
                    ((o = n), `:${o.name}:`),
                    ((e = (u = n).animated ? "a" : ""),
                    u.managed || null == u.id ? `:${u.name}:` : `<${e}:${u.originalName ?? u.name}:${u.id}>`),
                ),
                {
                    type: c.kc.EMOJI,
                    metadata: {
                        emojiId: n.id,
                        numEmojiResults: t.length,
                        numStickerResults: l.length,
                        expressionName: n.name,
                        isCustom: null != n.id,
                        isAnimated: n.animated,
                    },
                }
            );
        }
        if ((i -= t.length) < l.length) {
            let e = l[i];
            return (
                r.insertText("", void 0, { addSpace: !1 }),
                r.sendSticker(e.sticker, ef.D6.AUTOCOMPLETE),
                {
                    type: c.kc.STICKER,
                    metadata: { numEmojiResults: t.length, numStickerResults: l.length, stickerId: e.sticker.id },
                }
            );
        }
        if ((i -= l.length) < n.length) {
            let e = n[i];
            return (
                r.insertText((0, eI.A)(e.sound.guildId, e.sound.soundId)),
                eC.default.track(eT.HAw.SOUNDMOJI_SELECT, {
                    channel_id: s.id,
                    guild_id: s.guild_id,
                    sound_guild_id: e.sound.guildId,
                    sound_id: e.sound.soundId,
                    source: "autocomplete",
                }),
                { type: c.kc.SOUNDMOJI, metadata: { numEmojiResults: t.length, numStickerResults: l.length } }
            );
        }
        return { type: null };
    },
};
var eL = n(289873),
    ek = n(73153),
    ex = n(620632),
    eR = n(773669),
    eY = n(855986);
let ev = {};
class eB extends eY.Ay.Store {
    static displayName = "IntegrationQueryStore";
    getResults(e, t) {
        if (null == e || null == t) return null;
        let n = ev[e];
        return null != n && null != n[t] ? n[t] : null;
    }
}
let eq = new eB(ek.h, {
        INTEGRATION_QUERY: function (e) {
            let { integration: t, query: n } = e;
            ((ev[t] = ev[t] ?? {}), (ev[t][n] = { loading: !0, results: [] }));
        },
        INTEGRATION_QUERY_SUCCESS: function (e) {
            let { integration: t, query: n, results: l } = e;
            ev[t][n] = { loading: !1, results: l.map((e) => ({ type: eT.Z86[t].type, meta: e })) };
        },
        INTEGRATION_QUERY_FAILURE: function (e) {
            let { integration: t, query: n } = e;
            delete ev[t][n];
        },
    }),
    eb = {},
    ej = b().debounce(
        async function (e, t) {
            if (((eb[e] = eb[e] ?? {}), !eb[e][t])) {
                eb[e][t] = !0;
                try {
                    let n = await ex.Bo.get({
                        url: eT.Rsh.GIFS_SEARCH,
                        query: { q: t, media_format: "webp", locale: eR.default.locale, limit: 20 },
                        oldFormErrors: !0,
                        rejectWithError: !0,
                    });
                    ek.h.dispatch({ type: "INTEGRATION_QUERY_SUCCESS", integration: e, query: t, results: n.body });
                } catch (n) {
                    ek.h.dispatch({ type: "INTEGRATION_QUERY_FAILURE", integration: e, query: t });
                } finally {
                    delete eb[e][t];
                }
            }
        },
        300,
        { trailing: !0 },
    ),
    eU = {
        search(e, t) {
            let n = eq.getResults(e, t);
            (null == n || n.loading) &&
                (null == n && ek.h.dispatch({ type: "INTEGRATION_QUERY", integration: e, query: t }), ej(e, t));
        },
    };
var eH = n(149468),
    eW = n(273185),
    eG = n(503698),
    eP = n.n(eG),
    eQ = n(408278),
    eV = n(921853),
    ew = n(320448),
    e$ = n(775602),
    eF = n(300492);
function eZ(e) {
    let { children: t } = e,
        n = m.useRef(null),
        l = m.useId(),
        i = (0, eY.bG)([e$.Ay], () => e$.Ay.useReducedMotion),
        [r, s] = m.useState(!1),
        [o, u] = m.useState(!1),
        a = m.useCallback(() => {
            let e = n.current;
            if (null == e) return;
            let t = e.scrollWidth - e.clientWidth;
            (s(e.scrollLeft > 1), u(e.scrollLeft < t - 1));
        }, []);
    (m.useEffect(() => {
        let e = n.current;
        if (null == e) return;
        a();
        let t = new ResizeObserver(a);
        for (let n of (t.observe(e), e.children)) t.observe(n);
        return () => t.disconnect();
    }, [a, t]),
        m.useEffect(() => {
            let e = n.current;
            if (null != e)
                return (e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t));
            function t(t) {
                null == e ||
                    Math.abs(t.deltaY) <= Math.abs(t.deltaX) ||
                    e.scrollWidth <= e.clientWidth ||
                    (t.preventDefault(), (e.scrollLeft += t.deltaY));
            }
        }, []));
    let c = m.useCallback(
        (e) => {
            let t = n.current;
            null != t && t.scrollBy({ left: e * t.clientWidth * 0.8, behavior: i ? "auto" : "smooth" });
        },
        [i],
    );
    return (0, d.jsxs)("div", {
        className: eF.gs,
        children: [
            (0, d.jsx)("div", {
                className: eP()(eF.k9, eF.QZ, { [eF.sB]: !r }),
                children: (0, d.jsx)(eQ.K, {
                    icon: eV.ChevronSmallLeftIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": D.intl.string(D.t.FQx1Ru),
                    "aria-controls": l,
                    "aria-hidden": !r,
                    disabled: !r,
                    tabIndex: -1,
                    onClick: () => c(-1),
                }),
            }),
            (0, d.jsx)("div", { id: l, ref: n, className: eF.os, onScroll: a, children: t }),
            (0, d.jsx)("div", {
                className: eP()(eF.k9, eF.fd, { [eF.sB]: !o }),
                children: (0, d.jsx)(eQ.K, {
                    icon: ew.ChevronSmallRightIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    "aria-label": D.intl.string(D.t.H4hwjn),
                    "aria-controls": l,
                    "aria-hidden": !o,
                    disabled: !o,
                    tabIndex: -1,
                    onClick: () => c(1),
                }),
            }),
        ],
    });
}
let eK = { results: { command: null, integrations: [], isLoading: !1 } };
function eJ(e, t, n) {
    let l;
    return (
        n.commands === c.Ze.OLD_BUILT_INS
            ? ((l = t.split(" ")[0].substring(1)), (t = t.substring((l.length ?? 0) + 1)))
            : (l = E.A.getActiveCommand(e.id)?.untranslatedName),
        { command: l, query: t.trim() }
    );
}
let eX = {
    stores: [E.A, eq],
    matches: (e, t, n, l, i) =>
        i.commands !== c.Ze.DISABLED &&
        (i.commands === c.Ze.OLD_BUILT_INS
            ? n.startsWith("/gif")
            : E.A.getActiveCommand(e.id)?.integrationType === eT.p_j.GIF && E.A.getOptionStates(e.id).query.hasValue),
    queryResults(e, t, n, l, i) {
        let { command: r, query: s } = eJ(e, n, l);
        if (null == r) return eK;
        let o = b().findKey(eT.Z86, (e) => e.command === r);
        i && null != o && s.length > 0 && eU.search(o, s);
        let u = eq.getResults(o, s);
        return null == u ? eK : { results: { command: r, integrations: u.results, isLoading: u.loading } };
    },
    renderResults(e) {
        let {
                results: { integrations: t, isLoading: n },
                selectedIndex: l,
                channel: i,
                query: r,
                options: s,
                onHover: o,
                onClick: u,
            } = e,
            { command: a, query: p } = eJ(i, r, s);
        if (null == a || 0 === p.length) return null;
        if (n) return (0, d.jsx)(eL.y, { className: eF.u1, type: eL.y.Type.SPINNING_CIRCLE });
        if (null != t) {
            let e = !1,
                n = t.map((t, n) => {
                    if (t.type === eT.p_j.GIF) {
                        var i;
                        let r, s;
                        return (
                            (e = !0),
                            (0, d.jsx)(
                                f.Ay.GIFIntegration,
                                {
                                    className: eF.ho,
                                    onClick: u,
                                    onHover: o,
                                    selected: l === n,
                                    index: n,
                                    width: t.meta.width ?? 0,
                                    height: t.meta.height ?? 0,
                                    src:
                                        ((r = (i = t.meta).src ?? ""),
                                        (s = i.gif_src),
                                        (0, eW.r1)(r) && null != s && "" !== s && !(0, eW.r1)(s) ? s : r),
                                    url: t.meta.url,
                                },
                                `${t.meta.url}${t.meta.src}`,
                            )
                        );
                    }
                }),
                r = s.commands === c.Ze.OLD_BUILT_INS ? a : (E.A.getActiveCommand(i.id)?.integrationTitle ?? a),
                y =
                    p.length > 0 && null != r
                        ? D.intl.format(D.t["3njXz/"], { query: p, command: r })
                        : null != r
                          ? r
                          : a;
            return (0, d.jsxs)(
                m.Fragment,
                { children: [(0, d.jsx)(f.Ay.Title, { title: y }), e ? (0, d.jsx)(eZ, { children: n }) : n] },
                "gifs",
            );
        }
    },
    onSelect(e) {
        let {
            results: { command: t, integrations: n },
            index: l,
            type: i,
            options: r,
            channel: o,
            guild: u,
        } = e;
        if (null == t) return { type: null };
        let a = n[l];
        if (
            (i === c.lg.INSERT ? r.replaceText(a.meta.url) : r.sendMessage(a.meta.url),
            eH.Ay.trackWithMetadata(eT.HAw.SEARCH_RESULT_SELECTED, {
                search_type: eT.I4_.GIF,
                index_num: l,
                source_object: `/${t}`,
            }),
            r.commands !== c.Ze.OLD_BUILT_INS)
        ) {
            let e = E.A.getActiveCommand(o.id);
            e?.inputType === s.y$.BUILT_IN_INTEGRATION &&
                (ek.h.dispatch({
                    type: "APPLICATION_COMMAND_USED",
                    context: { channel: o, guild: u },
                    command: e,
                    commandOrigin: s.iw.CHAT,
                }),
                eH.Ay.trackWithMetadata(eT.HAw.APPLICATION_COMMAND_USED, {
                    command_id: e.id,
                    application_id: e.applicationId,
                    command_type: e.type,
                    source: E.A.getSource(o.id),
                }));
        }
        return { type: c.kc.GIF };
    },
};
var ez = n(562153);
let e0 = /^<@!?(\d+)>/u;
function e1(e) {
    let t = e0.exec(e);
    if (null != t) {
        let n = t[1],
            l = ed.default.getUser(n);
        return null != l && l.bot ? { type: "mention", cleanedQuery: e.substring(t[0].length).trim(), user: l } : null;
    }
    return null;
}
let e2 = {
    ...B,
    sentinel: void 0,
    focusMode: c.e.MANUAL,
    matches(e, t, n, l, i) {
        if (i.commands === c.Ze.DISABLED || i.commands === c.Ze.OLD_BUILT_INS || n.length < 2 || !en._3.getSetting())
            return !1;
        let r = e1(n);
        return null != r && r.cleanedQuery.length > 0;
    },
    queryResults(e, t, n, l, i) {
        if (!en._3.getSetting()) return Y;
        let s = e1(n);
        if (null == s) return Y;
        let o = (0, N.Yn)(e, s.cleanedQuery),
            { commands: u, sections: a } = I.eW(
                { channel: e, type: "channel" },
                { commandTypes: [r.kc.CHAT], text: o.text },
                { limit: 20, placeholderCount: 3, scoreMethod: M.M.COMMAND_OR_APPLICATION, allowFetch: i },
            );
        if (null == u) return Y;
        let c = u.filter((e) => e.section.botId === s.user.id);
        if (o.hasSpaceTerminator) {
            let e = o.text.trim(),
                t = e + " ";
            c = c.filter((n) => n.untranslatedName === e || n.untranslatedName.startsWith(t));
        }
        return 0 === c.length
            ? Y
            : {
                  results: {
                      entries: c
                          .slice(0, 20)
                          .map((e) => ({ command: e, section: a?.find((t) => t.id === e.applicationId) })),
                  },
              };
    },
    renderResults(e) {
        let {
            results: { entries: t },
            selectedIndex: n,
            guild: l,
            channel: i,
            query: r,
            options: s,
            onHover: o,
            onClick: u,
        } = e;
        return L({
            query: r,
            selectedIndex: n,
            autocompletes: t,
            onHover: o,
            onClick: u,
            titleWithQuery: D.t.HFRoZR,
            titleWithoutQuery: D.intl.string(D.t["0hKkS+"]),
            Component: s.commands === c.Ze.OLD_BUILT_INS ? f.Ay.Command : f.Ay.NewCommand,
            getProps: (e) => {
                let { command: t, section: n } = e;
                return { key: t.id, command: t, channel: i, guildId: i.guild_id, showImage: !0, section: n };
            },
            getQuery: (e) => {
                let t = e1(e),
                    n = ez.Ay.getName(l?.id, i.id, t.user);
                return e.replace(e0, `@${n}`);
            },
            key: "commands",
        });
    },
    onSelect(e) {
        let { results: t, index: n, type: l, options: i, channel: r, guild: o } = e,
            u = B.onSelect({
                results: t,
                index: n,
                type: l,
                options: i,
                channel: r,
                guild: o,
                location: s.Oh.SUGGESTION,
            });
        return null == u ? null : { ...u, type: c.kc.COMMAND_SUGGESTION };
    },
};
function e4(e) {
    let { onClick: t, onHover: n, selected: l, index: i, text: r, description: s } = e;
    return (0, d.jsx)(f.Ay.Generic, {
        onClick: t,
        onHover: n,
        selected: l,
        index: i,
        text: r,
        description: s,
        "aria-label": r,
    });
}
var e8 = n(696451),
    e6 = n(427262);
let e5 = {
    sentinel: "@",
    stores: [e8.Ay],
    matches: (e, t, n, l, i) =>
        i.mentions.user !== c.Vf.DENY || i.mentions.role !== c.eP.DENY || i.mentions.global !== c.VN.DENY,
    queryResults(e, t, n, l, i) {
        let r = l.mentions.global === c.VN.ALLOW_EVERYONE || l.mentions.global === c.VN.ALLOW_EVERYONE_OR_HERE,
            s = l.mentions.global === c.VN.ALLOW_EVERYONE_OR_HERE,
            o = l.mentions.user !== c.Vf.DENY,
            u = l.mentions.role !== c.eP.DENY,
            a = l.mentions.user === c.Vf.ALLOW_GUILD,
            d = l.mentions.role === c.eP.ALLOW_ALL,
            {
                users: m,
                globals: p,
                roles: y,
            } = W.Ay.queryMentionResults({
                query: n,
                channel: e,
                canMentionEveryone: r,
                canMentionHere: s,
                canMentionUsers: o,
                canMentionRoles: u,
                canMentionOtherGlobals: l.mentions.otherGlobals,
                includeAllGuildUsers: a,
                includeNonMentionableRoles: d,
                request: i,
            });
        return { results: { users: m, globals: p, roles: y }, metadata: { gameMentionsAvailable: en.BQ.getSetting() } };
    },
    renderResults(e) {
        let {
                results: { users: t, globals: n, roles: l },
                selectedIndex: i,
                channel: r,
                query: s,
                options: o,
                onHover: u,
                onClick: a,
            } = e,
            p = t.map((e, t) =>
                (0, d.jsx)(
                    f.Ay.User,
                    {
                        guildId: r.guild_id,
                        onClick: a,
                        onHover: u,
                        selected: i === t,
                        index: t,
                        user: e.user,
                        nick: e.nick,
                        status: e.status,
                        hidePersonalInformation: o.hidePersonalInformation,
                    },
                    e.user.id,
                ),
            ),
            y = n.map((e, n) => {
                let l = o.hideMentionDescription || (o.forCommandOption && e.notifiesChannel),
                    r = {
                        onClick: a,
                        onHover: u,
                        selected: i === n + t.length,
                        index: t.length + n,
                        text: e.text,
                        description: l ? null : e.description,
                    };
                return "gameMentionInput" === e.inlineAutocompleteType
                    ? (0, m.createElement)(e4, { ...r, key: e.text })
                    : (0, m.createElement)(f.Ay.Generic, { ...r, key: e.text, "aria-label": e.text });
            }),
            h = l.map((e, l) =>
                (0, d.jsx)(
                    f.Ay.Role,
                    {
                        onClick: a,
                        onHover: u,
                        selected: i === l + t.length + n.length,
                        index: t.length + n.length + l,
                        role: e,
                        hideDescription: o.hideMentionDescription || o.forCommandOption,
                        guildId: r.guild_id,
                    },
                    e.id,
                ),
            ),
            g = o.mentions.user === c.Vf.DENY,
            A = t.length > 0 || n.length > 0 || l.length > 0,
            I = { titleWithQuery: D.t.rPNimn, titleWithoutQuery: D.intl.string(D.t["9Oq93m"]) };
        return (
            0 === t.length && n.length > 0
                ? (I = { titleWithQuery: D.t.pg0anB, titleWithoutQuery: D.intl.string(D.t["+1H47t"]) })
                : (g || (0 === t.length && l.length > 0)) &&
                  (I = { titleWithQuery: D.t.MLiD1e, titleWithoutQuery: D.intl.string(D.t["LPJmL/"]) }),
            (0, d.jsx)(
                m.Fragment,
                {
                    children: A
                        ? (0, d.jsxs)(d.Fragment, {
                              children: [
                                  _({
                                      ...I,
                                      query: s,
                                      getQuery: function (e) {
                                          return `@${e}`;
                                      },
                                  }),
                                  p,
                                  n.length > 0 && t.length > 0 ? (0, d.jsx)(f.Ay.Divider, {}) : null,
                                  y,
                                  l.length > 0 && (t.length > 0 || n.length > 0) ? (0, d.jsx)(f.Ay.Divider, {}) : null,
                                  h,
                              ],
                          })
                        : null,
                },
                "mentions",
            )
        );
    },
    onSelect(e) {
        var t, n, l, i, r, s;
        let {
                results: { users: o, globals: u, roles: a },
                index: d,
                options: m,
                channel: p,
            } = e,
            y = o[d],
            h = u[d - o.length],
            g = a[d - o.length - u.length],
            A = c.kc.MENTION;
        if (null != y) {
            m.insertText(
                ((t = y.user),
                (n = p),
                (l = m.hidePersonalInformation),
                W.Ay.hasSameRoleAsUsername(n, t)
                    ? `@${t.tag}`
                    : `@${e6.Ay.getUserTag(t, { identifiable: l ? "never" : "always" })}`),
                ((i = y.user), `<@${i.id}>`),
            );
        } else if (null != h)
            if (null != h.inlineAutocompleteType)
                switch ((m.insertAutocompleteInput(h.inlineAutocompleteType), h.inlineAutocompleteType)) {
                    case "gameMentionInput":
                        A = c.kc.GAME_MENTION;
                        break;
                    case "timestampMentionInput":
                        A = c.kc.TIMESTAMP;
                }
            else m.insertText(h.text);
        else {
            null != g && m.insertText(((r = g), `@${r.name}`), ((s = g), `<@&${s.id}>`));
        }
        return { type: A };
    },
    getSpaceSelectIndex(e) {
        let {
                results: { users: t, globals: n },
                queryText: l,
            } = e,
            i = l.toLowerCase(),
            r = n.findIndex((e) => !0 === e.autoInsertOnSpace && e.test === i);
        return -1 === r ? null : t.length + r;
    },
};
var e3 = n(307731);
let e7 = { results: { command: null, stickers: [] } };
function e9(e, t) {
    return (0, d.jsx)(O.A, { sticker: e, isInteracting: t, size: 40 });
}
let te = {
    stores: [eN.A],
    matches: (e, t, n, l, i) =>
        i.commands !== c.Ze.DISABLED &&
        i.commands !== c.Ze.OLD_BUILT_INS &&
        E.A.getActiveCommand(e.id)?.integrationType === eT.p_j.STICKER &&
        E.A.getOptionStates(e.id).query.hasValue,
    queryResults(e, t, n, l) {
        let i = E.A.getActiveCommand(e.id)?.untranslatedName;
        if (null == i) return e7;
        let r = [];
        return (
            (0, eE.YB)(),
            {
                results: {
                    command: i,
                    stickers: (r = W.Ay.queryStickers([n], !0, [e, (e, t) => t === eM.Ux.SENDABLE]).slice(0, 8)),
                },
                metadata: { numStickerResults: r.length },
            }
        );
    },
    renderResults(e) {
        let {
            results: { stickers: t },
            selectedIndex: n,
            query: l,
            onHover: i,
            onClick: r,
        } = e;
        return (0, d.jsx)(d.Fragment, {
            children: L({
                query: l,
                selectedIndex: n,
                autocompletes: t,
                onHover: i,
                onClick: r,
                titleWithQuery: D.t.uferGG,
                titleWithoutQuery: D.intl.string(D.t["fT+Yjp"]),
                Component: f.Ay.Sticker,
                getProps: (e) => {
                    let { comparator: t, sticker: n } = e;
                    return {
                        renderSticker: e9,
                        queryMatch: t !== n.name.toLocaleLowerCase() ? t : void 0,
                        sticker: n,
                        key: n.id,
                    };
                },
                getQuery: (e) => e,
                key: "stickers",
            }),
        });
    },
    onSelect(e) {
        let t,
            {
                results: { command: n, stickers: l },
                index: i,
                options: r,
                channel: o,
                guild: u,
                queryText: a,
            } = e;
        if (null == n || i >= l.length) return { type: null };
        let d = E.A.getActiveCommand(o.id);
        d?.inputType === s.y$.BUILT_IN_INTEGRATION &&
            (ek.h.dispatch({
                type: "APPLICATION_COMMAND_USED",
                context: { channel: o, guild: u },
                command: d,
                commandOrigin: s.iw.CHAT,
            }),
            eH.Ay.trackWithMetadata(eT.HAw.APPLICATION_COMMAND_USED, {
                command_id: d.id,
                application_id: d.applicationId,
                command_type: d.type,
                source: E.A.getSource(o.id),
            }));
        let m = l[i];
        return (
            r.sendSticker(m.sticker, ef.D6.BUILT_IN_INTEGRATION),
            m.sticker.type === ef.NL.GUILD && (t = m.sticker.guild_id),
            eH.Ay.trackWithMetadata(eT.HAw.SEARCH_RESULT_SELECTED, {
                load_id: m.sticker.id,
                search_type: eT.I4_.STICKER,
                source_object: `/${n}`,
                total_results: l.length,
                index_num: i,
                expression_guild_id: t,
                sticker_id: m.sticker.id,
                query: a,
            }),
            { type: c.kc.STICKER, metadata: { numStickerResults: l.length, stickerId: m.sticker.id } }
        );
    },
};
var tt = n(834730),
    tn = n(339200),
    tl = n(379418),
    ti = n(505668),
    tr = n(536637),
    ts = n.n(tr),
    to = n(479068);
let tu = [
    ts().ISO_8601,
    ...new Set([
        ...[
            "YYYYMMDD",
            "YYYY-MM-DD",
            "LL",
            "L",
            "MMMM Do YYYY",
            "MMMM Do YY",
            "MMMM Do, YYYY",
            "MMMM Do, YY",
            "MMMM D YYYY",
            "MMMM D YY",
            "MMMM D, YYYY",
            "MMMM D, YY",
            "MMMM Do YYYY",
            "MMMM Do YY",
            "MMMM Do, YYYY",
            "MMMM Do, YY",
            "MMM D YYYY",
            "MMM D YY",
            "MMM D, YYYY",
            "MMM D, YY",
            "MMM Do YYYY",
            "MMM Do YY",
            "MMM Do, YYYY",
            "MMM Do, YY",
            "MMMM D",
            "MMMM Do",
            "MMM D",
            "MMM Do",
            "D MMMM",
            "Do MMMM",
            "D MMM",
            "Do MMM",
            "dddd",
            "ddd",
        ].flatMap((e) => to.xv.map((t) => `${e} ${t}`)),
        ...to.xv,
    ]),
];
function ta(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ts()(),
        n = "" === e ? null : (0, to.do)(eR.default.locale),
        [l] = n?.parse(e, t.toDate()) ?? [void 0],
        i = l?.start != null && l?.end == null && l.text === e,
        r = i ? ts()(l.start.date()) : "" === e ? ts().invalid() : ts()(e, tu, !0),
        s = [],
        { format: o } = r.creationData();
    if (
        ("string" != typeof o && (o = void 0),
        "" !== e || r.isValid() || ((r = t.clone()), (o = "YYYYMMDDHHmmss")),
        r.isValid() && (i || null != o))
    ) {
        let e;
        if (i && !l.start.isCertain("hour")) {
            let e = 9e5 * Math.round(r.valueOf() / 9e5);
            r = ts()(e);
        }
        let n = i ? l.start.isCertain("weekday") : o?.includes("d"),
            u = i
                ? l.start.isCertain("day") || l.start.isCertain("month") || l.start.isCertain("year")
                : o?.includes("D"),
            a = i ? l.start.isCertain("year") : o?.includes("Y"),
            c = i ? l.start.isCertain("second") : o?.includes("s"),
            d = r.unix().toString(),
            m = c ? "S" : "s";
        u || n
            ? n && !u
                ? (e = {
                      periodType: "week",
                      previousName: D.t["4uTwgO"],
                      currentName: D.t["6YiNaP"],
                      nextName: D.t.HE4jqH,
                  })
                : a ||
                  (e = {
                      periodType: "year",
                      previousName: D.t.R7VMEE,
                      currentName: D.t["U8lK/J"],
                      nextName: D.t.OppVVE,
                  })
            : (s.push({ mention: { timestamp: d, format: c ? "T" : "t" }, description: D.intl.string(D.t.yHv4oJ) }),
              s.push({}),
              (e = { periodType: "day", previousName: D.t.ZdDLO0, currentName: D.t.mbs4NX, nextName: D.t["EqnX/z"] }));
        let {
            adjustedTimestamp: p,
            adjustedDescription: y,
            unadjustedDescription: h,
        } = (function (e, t, n) {
            let l, i, r;
            if (null == n) return {};
            let s = e.clone();
            s.subtract(1, n.periodType);
            let o = t.clone();
            return (
                o.add(1, n.periodType),
                t.isSame(e, n.periodType)
                    ? ((r = D.intl.string(n.currentName)), t.isSameOrBefore(e) && (i = D.intl.string(n.nextName)))
                    : t.isSame(s, n.periodType) &&
                      ((r = D.intl.string(n.previousName)), (i = D.intl.string(n.currentName))),
                null != i && (l = o.unix().toString()),
                { adjustedTimestamp: l, adjustedDescription: i, unadjustedDescription: r }
            );
        })(t, r, e);
        (null != p &&
            (s.push({ mention: { timestamp: p, format: m }, description: y }),
            s.push({ mention: { timestamp: p, format: "f" } }),
            s.push({ mention: { timestamp: p, format: "F" } }),
            s.push({ mention: { timestamp: p, format: "R" } }),
            s.push({})),
            s.push({ mention: { timestamp: d, format: m }, description: h }),
            s.push({ mention: { timestamp: d, format: "f" } }),
            s.push({ mention: { timestamp: d, format: "F" } }),
            s.push({ mention: { timestamp: d, format: "R" } }));
    }
    return s;
}
var tc = n(30488),
    td = n(765925),
    tm = n(430014);
let tp = [
        c.DB.CHOICES,
        c.DB.GAME,
        c.DB.GIFS,
        c.DB.STICKERS,
        c.DB.COMMAND_OPTIONS,
        c.DB.EMOJIS_AND_STICKERS,
        c.DB.REACTIONS,
        c.DB.CHANNELS,
        c.DB.MENTIONS,
        c.DB.COMMANDS,
        c.DB.LEGACY_COMMANDS,
        c.DB.TIMESTAMPS,
    ],
    ty = {
        [c.DB.CHANNELS]: {
            sentinel: "#",
            matches: (e, t, n, l, i) => i.mentions.channel !== c.xS.DENY && !e.isPrivate(),
            queryResults(e, t, n, l, i) {
                let r,
                    s,
                    o = ea.I;
                return (
                    n.charAt(0) === es.AT.VOICE_CHANNEL && ((o = "VOCAL"), (n = n.substring(1))),
                    l.forNonStringCommandOption
                        ? (r = W.Ay.queryApplicationCommandChannelResults({
                              query: n,
                              channel: e,
                              channelTypes: l.allowedChannelTypes,
                          }))
                        : ((r = W.Ay.queryChannelResults({ query: n, channel: e, type: o })),
                          null != t &&
                              ((s = W.Ay.queryStaticRouteChannels({ query: n, guild: t })), r.channels.unshift(...s))),
                    { results: r, staticRouteChannels: s }
                );
            },
            renderResults(e) {
                let t,
                    n,
                    {
                        results: { channels: l },
                        selectedIndex: i,
                        query: r,
                        options: s,
                        onHover: o,
                        onClick: u,
                    } = e,
                    a = r.charAt(0) === es.AT.VOICE_CHANNEL;
                return (
                    a
                        ? ((t = D.t["rMUL3+"]), (n = D.intl.string(D.t.CYnO4s)), (r = r.substring(1)))
                        : s.forNonStringCommandOption
                          ? ((t = D.t.upNFT5), (n = D.intl.string(D.t.OGiMXJ)))
                          : ((t = D.t.UhnmJD), (n = D.intl.string(D.t.nIfr0Y))),
                    L({
                        query: r,
                        selectedIndex: i,
                        autocompletes: l,
                        onHover: o,
                        onClick: u,
                        titleWithQuery: t,
                        titleWithoutQuery: n,
                        Component: f.Ay.Channel,
                        getProps: (e) => ({ channel: e, key: e.id, category: eu.A.getChannel(e.parent_id) }),
                        getQuery: (e) => (a ? `#${es.AT.VOICE_CHANNEL}${e}` : `#${e}`),
                        key: "channels",
                    })
                );
            },
            onSelect(e) {
                var t;
                let {
                        results: { channels: n },
                        index: l,
                        options: i,
                    } = e,
                    r = n[l];
                return (
                    i.insertText(
                        (function (e) {
                            switch (e.type) {
                                case er.r.PUBLIC_THREAD:
                                case er.r.PRIVATE_THREAD:
                                case er.r.ANNOUNCEMENT_THREAD:
                                case er.r.GUILD_VOICE:
                                case er.r.GUILD_STAGE_VOICE:
                                case er.r.GUILD_CATEGORY:
                                    return `#"${(0, eo.Eq)((0, eo.m1)(e, ed.default, ec.A))}"`;
                                default:
                                    let t = ea.A.getTextChannelNameDisambiguations(e.guild_id)[e.id];
                                    return `#${null != t ? t.name : (0, eo.m1)(e, ed.default, ec.A)}`;
                            }
                        })(r),
                        ((t = r), em.aQ.has(t.id) ? `<id:${t.id}>` : `<#${t.id}>`),
                    ),
                    { type: c.kc.CHANNEL }
                );
            },
        },
        [c.DB.COMMANDS]: B,
        [c.DB.COMMAND_OPTIONS]: K,
        [c.DB.CHOICES]: F,
        [c.DB.EMOJIS_AND_STICKERS]: e_,
        [c.DB.STICKERS]: te,
        [c.DB.GIFS]: eX,
        [c.DB.LEGACY_COMMANDS]: e2,
        [c.DB.MENTIONS]: e5,
        [c.DB.REACTIONS]: {
            sentinel: "+:",
            matches: (e, t, n, l, i) =>
                l &&
                (i.chatInputType.autocomplete?.addReactionShortcut ?? !1) &&
                (C.A.can(eT.xBc.ADD_REACTIONS, e) || e.isPrivate()),
            queryResults(e, t, n, l, i) {
                let { emojis: r } = W.Ay.queryEmojiResults({
                    query: n,
                    channel: e,
                    intention: e3.EmojiIntention.REACTION,
                    maxCount: 50,
                });
                return { results: { emojis: r.unlocked } };
            },
            renderResults(e) {
                let {
                    results: { emojis: t },
                    selectedIndex: n,
                    query: l,
                    onHover: i,
                    onClick: r,
                } = e;
                return L({
                    query: l,
                    selectedIndex: n,
                    autocompletes: t,
                    onHover: i,
                    onClick: r,
                    titleWithQuery: D.t.o1Nmpc,
                    titleWithoutQuery: D.intl.string(D.t.sMOuuS),
                    Component: f.Ay.Emoji,
                    getProps: (e) => ({
                        emoji: e,
                        key: e.id || e.uniqueName || e.name,
                        sentinel: ":",
                        guild: null != e.guildId ? eS.A.getGuild(e.guildId) : null,
                    }),
                    getQuery: (e) => `+:${e}`,
                    key: "reactions",
                });
            },
            onSelect(e) {
                var t;
                let {
                        results: { emojis: n },
                        index: l,
                        options: i,
                    } = e,
                    r = n[l];
                return (i.sendMessage(((t = r), `+:${t.name}:`)), { type: c.kc.REACTION });
            },
        },
        [c.DB.GAME]: el,
        [c.DB.TIMESTAMPS]: {
            autocompleteInputElementType: "timestampMentionInput",
            matches: (e, t, n, l, i) => n.length > 1,
            queryResults(e, t, n) {
                let { enabled: l } = ti.A.getConfig({ location: "timestamp_autocomplete" });
                return {
                    results: (function (e, t) {
                        let n,
                            l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ts()(),
                            i = ta(e, l);
                        if (!t) return { mentions: i };
                        let r = e.trim();
                        if ("soon" === r.toLowerCase()) return (i.unshift({ text: "Soon\u2122" }), { mentions: i });
                        let s = i.find((e) => null != e.mention)?.mention;
                        null == s && (s = ta("", l.clone().startOf("minute"))[0].mention);
                        let o = { editor: (0, tl.WA)({ ...s, format: "f" }) };
                        return (
                            "" !== r && 0 === i.length && (n = e),
                            "" === r ? i.unshift(o) : i.push(o),
                            { mentions: i, unrecognizedQuery: n }
                        );
                    })(n, l),
                };
            },
            renderResults(e) {
                let {
                        results: { mentions: t, unrecognizedQuery: n },
                        selectedIndex: l,
                        query: i,
                        onHover: r,
                        onClick: s,
                    } = e,
                    o = t.map((e, t) => {
                        let { mention: n, description: i, editor: o, text: u } = e;
                        if (null != o || null != u)
                            return (0, d.jsx)(
                                f.Ay.Generic,
                                {
                                    text: u ?? D.intl.string(td.default["Z1+mZU"]),
                                    index: t,
                                    selected: l === t,
                                    onClick: s,
                                    onHover: r,
                                },
                                null != u ? "timestamp-text" : "timestamp-editor",
                            );
                        if (void 0 === n) return (0, d.jsx)(f.Ay.Divider, {}, `divider-${t}`);
                        let a = (0, tl.WA)(n);
                        return null == a
                            ? null
                            : (0, d.jsx)(
                                  f.Ay.Timestamp,
                                  { onClick: s, onHover: r, selected: l === t, index: t, timestamp: a, description: i },
                                  `timestamp-${t}`,
                              );
                    }),
                    u = D.t.I4nJDb,
                    a = D.intl.string(D.t.pUP8UM);
                return (0, d.jsxs)(
                    m.Fragment,
                    {
                        children: [
                            _({ titleWithQuery: u, titleWithoutQuery: a, query: i, getQuery: (e) => `${e}` }),
                            null != n &&
                                (0, d.jsx)("div", {
                                    className: tm.lm,
                                    role: "none",
                                    children: (0, d.jsx)(tt.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        role: "status",
                                        children: D.intl.format(td.default.h55fr3, { query: n }),
                                    }),
                                }),
                            o,
                        ],
                    },
                    "timestamp_formats",
                );
            },
            onSelect(e) {
                let {
                        results: { mentions: t },
                        index: n,
                        options: l,
                    } = e,
                    i = t[n]?.text;
                if (null != i) return (l.replaceInlineInput("timestampMentionInput", i), { type: c.kc.TIMESTAMP });
                let r = t[n]?.editor;
                if (null != r) {
                    let e = l.getSlateEditor?.();
                    if (null == e) return null;
                    let t = tn.VW.getSelectedParentOfType(e, ["timestampMentionInput"]);
                    return null == t ? null : ((0, tc.A)(e, t[1], r), { type: c.kc.TIMESTAMP });
                }
                let { mention: s } = t[n] ?? {};
                if (null == s) return null;
                let o = (0, tl.tf)(s.timestamp, s.format),
                    u = (0, tl.WA)(s)?.formatted;
                return null == u
                    ? null
                    : (l.replaceInlineInput("timestampMentionInput", u, o), { type: c.kc.TIMESTAMP });
            },
        },
    };
function th(e) {
    let {
            activeCommand: t,
            activeCommandOption: n,
            canMentionUsers: l = !0,
            canMentionRoles: i = !0,
            canMentionChannels: a = !0,
            canMentionEveryone: d,
            canMentionOtherGlobals: m = !0,
            useNewSlashCommands: p,
            canOnlyUseTextCommands: y,
            canSendStickers: h,
            canSendSoundmoji: g,
            hideMentionDescription: A,
            hidePersonalInformation: I,
            type: M,
            emojiIntention: E,
            editorRef: N,
            onSendMessage: f,
            onSendSticker: S,
            setValue: C,
        } = e,
        T = {
            mentions: { channel: c.xS.DENY, global: c.VN.DENY, role: c.eP.DENY, user: c.Vf.DENY, otherGlobals: !1 },
            commands: c.Ze.DISABLED,
            allowStickers: !0 === h,
            allowSoundmoji: !0 === g,
            forCommandOption: null != n && t?.inputType !== s.y$.BUILT_IN_TEXT,
            forNonStringCommandOption: null != n && n.type !== r.n4.STRING,
            hideMentionDescription: !0 === A,
            hidePersonalInformation: !0 === I,
            chatInputType: M,
            emojiIntention: E,
            sendMessage: f,
            sendSticker: S,
            insertText: function (e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                N.current?.insertAutocomplete(e, t ?? e, n);
            },
            replaceText: (e, t) => {
                C(e, t ?? (0, u.x7)(e));
            },
            insertAutocompleteInput: (e) => {
                N.current?.insertInlineAutocompleteElement(e);
            },
            replaceInlineInput: (e, t, n) => {
                N.current?.replaceInlineAutocompleteInput(e, t, n ?? t);
            },
            getSlateEditor: () => N.current?.getSlateEditor() ?? null,
            getCommandOptionValues: () => N.current?.getCommandOptionValues(),
        };
    if (null != n) {
        let e = (0, o.XM)(n);
        (e.canMentionChannels && (T.mentions.channel = c.xS.ALLOW_SELECTABLE),
            e.canMentionEveryone &&
                (T.mentions.global = e.canMentionHere ? c.VN.ALLOW_EVERYONE_OR_HERE : c.VN.ALLOW_EVERYONE),
            e.canMentionRoles &&
                (T.mentions.role = e.canMentionNonMentionableRoles ? c.eP.ALLOW_ALL : c.eP.ALLOW_MENTIONABLE),
            e.canMentionUsers && (T.mentions.user = e.canMentionAnyGuildUser ? c.Vf.ALLOW_GUILD : c.Vf.ALLOW_CHANNEL),
            e.canMentionOtherGlobals && (T.mentions.otherGlobals = !0));
    } else
        (a && (T.mentions.channel = c.xS.ALLOW_SELECTABLE),
            i && (T.mentions.role = c.eP.ALLOW_MENTIONABLE),
            l && (T.mentions.user = c.Vf.ALLOW_CHANNEL),
            d && (T.mentions.global = c.VN.ALLOW_EVERYONE_OR_HERE),
            m && (T.mentions.otherGlobals = !0));
    return (
        M.commands?.enabled &&
            (p ? (T.commands = y ? c.Ze.NEW_TEXT_ONLY : c.Ze.NEW) : (T.commands = c.Ze.OLD_BUILT_INS)),
        null != n && null != n.channelTypes && (T.allowedChannelTypes = n.channelTypes),
        T
    );
}
function tg(e) {
    let { type: t, channel: n, guild: l, query: i, isAtStart: r, options: s } = e,
        o = ty[t];
    if (null != o.sentinel) {
        if (!i.startsWith(o.sentinel)) return !1;
        i = i.substring(o.sentinel.length);
    }
    return null == o.matches || !!o.matches(n, l, i, r, s);
}
function tA(e) {
    let {
            channel: t,
            guild: n,
            options: l,
            currentWord: r,
            currentWordIsAtStart: s,
            textValue: o,
            optionText: u,
            parentAutocompleteInputType: d,
            parentAutocompleteInputValue: m,
        } = e,
        p = null;
    for (let e of tp) {
        let y = ty[e];
        if (null != d) {
            if (y.autocompleteInputElementType === d) {
                (i()(null != m, "parentAutocompleteInputValue is null, but we're in an inline autocomplete object"),
                    (p = { type: e, typeInfo: y, query: m }));
                break;
            }
            continue;
        }
        if (null == y.autocompleteInputElementType) {
            if (e === c.DB.GIFS || e === c.DB.CHOICES) {
                if (l.commands === c.Ze.OLD_BUILT_INS) {
                    if (tg({ type: e, channel: t, guild: n, query: o, isAtStart: !1, options: l })) {
                        p = { type: e, typeInfo: y, query: o };
                        break;
                    }
                } else if (tg({ type: e, channel: t, guild: n, query: u, isAtStart: !1, options: l }))
                    return { type: e, typeInfo: y, query: u };
            } else if (e === c.DB.STICKERS) {
                if (tg({ type: e, channel: t, guild: n, query: u, isAtStart: !1, options: l }))
                    return { type: e, typeInfo: y, query: u };
            } else if (e === c.DB.COMMANDS && l.commands !== c.Ze.OLD_BUILT_INS) {
                if (tg({ type: e, channel: t, guild: n, query: o, isAtStart: !0, options: l })) {
                    p = { type: e, typeInfo: y, query: o.substring(y.sentinel?.length ?? 0) };
                    break;
                }
            } else if (e === c.DB.LEGACY_COMMANDS) {
                if (tg({ type: e, channel: t, guild: n, query: o, isAtStart: s, options: l })) {
                    p = { type: e, typeInfo: y, query: o };
                    break;
                }
            } else if (e === c.DB.EMOJIS_AND_STICKERS) {
                if (
                    (null != r && r.length > 0 && (0, a.K)(e3.Vl.AutocompleteTyped),
                    null != r && tg({ type: e, channel: t, guild: n, query: r, isAtStart: s, options: l }))
                ) {
                    p = { type: e, typeInfo: y, query: r.substring(y.sentinel?.length ?? 0) };
                    break;
                }
            } else if (null != r && tg({ type: e, channel: t, guild: n, query: r, isAtStart: s, options: l })) {
                p = { type: e, typeInfo: y, query: r.substring(y.sentinel?.length ?? 0) };
                break;
            }
        }
    }
    return null == p ? null : ((p.query = p.query.toLocaleLowerCase()), p);
}
function tI(e, t) {
    let n;
    if (null == t || null == e) return null;
    if (null != e.choices || e.autocomplete) n = c.DB.CHOICES;
    else
        switch (e.type) {
            case r.n4.BOOLEAN:
                n = c.DB.CHOICES;
                break;
            case r.n4.CHANNEL:
                n = c.DB.CHANNELS;
                break;
            case r.n4.ROLE:
            case r.n4.USER:
            case r.n4.MENTIONABLE:
                n = c.DB.MENTIONS;
                break;
            default:
                return null;
        }
    let l = ty[n];
    return { type: n, typeInfo: l, query: t };
}
