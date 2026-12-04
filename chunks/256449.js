(n(321073), n(667532));
var i = n(582128),
    l = n(855986),
    s = n(931991),
    r = n(683973),
    a = n(253932),
    o = n(71393),
    c = n(967198),
    u = n(711014),
    d = n(287809),
    m = n(473145),
    f = n(488926),
    h = n(361670),
    g = n(631576),
    E = n(931959),
    I = n(898578),
    p = n(832628),
    A = n(378058),
    y = n(652215),
    x = n(792996);
function _() {
    i.useEffect(() => {
        (0, g.YB)();
    }, []);
}
let j = [];
function N() {
    let e = (0, r.k)();
    return e.favoriteStickers?.stickerIds ?? j;
}
function C() {
    let e = N();
    return (0, l.yK)(
        [I.A],
        () => e.map((e) => I.A.getStickerById(e)).filter((e) => null != e && (!(0, A.Xw)(e) || (0, A.Y4)(e))),
        [e],
    );
}
n.d(
    t,
    {},
    {
        Gc: C,
        Sr: function (e) {
            _();
            let t = (0, l.bG)([I.A], () => I.A.hasLoadedStickerPacks);
            i.useEffect(() => {
                t && null == I.A.getStickerPack(e) && (0, g.zk)(e);
            }, [e, t]);
        },
        Th: function (e) {
            let t = a.S0.useSetting();
            return (0, A.Qn)(t, e);
        },
        UT: function () {
            let e,
                t,
                n =
                    ((e = (0, r.k)()),
                    (t = j),
                    e?.stickerFrecency?.stickers != null && (t = Object.keys(e?.stickerFrecency?.stickers)),
                    t);
            return (0, l.yK)([I.A], () => n.map((e) => I.A.getStickerById(e)).filter((e) => void 0 !== e), [n]);
        },
        XQ: _,
        ZO: function (e) {
            return !0;
        },
        Zq: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                n = (0, l.bG)([I.A], () => I.A.getStickerById(e.id)),
                [s, r] = i.useState(!0),
                [a, o] = i.useState(!1),
                c = (0, A.Xw)(e) || (0, A.FD)(e),
                u = {
                    hasFetched: a,
                    isReturnable: c,
                    renderableSticker: e,
                    shouldFetch: s,
                    stickersStoreDefinition: n,
                },
                d = i.useRef(u);
            return (i.useEffect(() => {
                d.current = u;
            }),
            i.useEffect(() => {
                (async () => {
                    let {
                        hasFetched: e,
                        isReturnable: n,
                        renderableSticker: i,
                        shouldFetch: l,
                        stickersStoreDefinition: s,
                    } = d.current;
                    if (t && !n && null == s && l && !e) {
                        r(!1);
                        try {
                            await (0, g.AO)(i.id);
                        } catch {}
                        o(!0);
                    }
                })();
            }, [t]),
            c)
                ? [e, a]
                : [n ?? null, a];
        },
        _c: function (e) {
            let {
                collapsedStickersCategories: t,
                filteredStickers: n,
                listPaddingRight: l = 0,
                listWidth: r = 0,
                stickerNodeMargin: a = 0,
                stickerNodeWidth: u,
                stickersCategories: d,
                collapsePremiumSearchSection: f = !1,
            } = e;
            return i.useMemo(() => {
                let e = Math.floor((r - l + a) / (u + a)),
                    i = Math.floor(Math.max(a, (r - l - u * e) / (e - 1))),
                    h = [],
                    g = [],
                    E = [],
                    I = 0,
                    y = 0,
                    _ = 0;
                if (0 !== r) {
                    function j(t, n) {
                        let i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                            l = (0, A.Xw)(t[0]) ? o.A.getGuild(t[0].guild_id) : void 0,
                            { canCreateExpressions: r } = (0, s.ie)(l),
                            a = c.A.getGuildId(),
                            u = d.findIndex((e) => e.type === p.Z2.FAVORITE),
                            f = d.findIndex((e) => e.type === p.Z2.RECENT),
                            j = t.length;
                        null != l && a === l.id && r && t.length < (0, m.aG)(l.premiumTier) && j++;
                        let N = Math.ceil(j / e);
                        g[y] = i ? 0 : N;
                        for (let s = 0; s < N; s++) {
                            let r = s * e,
                                a = r + e,
                                o = t
                                    .slice(r, a)
                                    .map((e, t) => ({
                                        type: p.op.STICKER,
                                        sticker: e,
                                        packId: (0, A.FD)(e) ? e.pack_id : "TODO - fix",
                                        gridSectionIndex: y,
                                        rowIndex: I,
                                        columnIndex: t,
                                        visibleRowIndex: _,
                                        category: n,
                                    }));
                            (y > f &&
                                y > u &&
                                null != l &&
                                j > t.length &&
                                o.push({
                                    type: p.op.CREATE_STICKER,
                                    guild_id: l.id,
                                    name: x.intl.string(x.t["UwF+Cw"]),
                                    gridSectionIndex: y,
                                    rowIndex: I,
                                    columnIndex: o.length,
                                    visibleRowIndex: _,
                                }),
                                i || (_++, E.push(o), h.push(o.length)),
                                I++);
                        }
                        y++;
                    }
                    if (null == n)
                        for (let e of d)
                            e.stickers.length > 0
                                ? (I++, j(e.stickers, e.type, t?.has(e.id) === !0))
                                : e.type === p.Z2.EMPTY_GUILD_UPSELL && ((g[y] = 0), y++);
                    else
                        (n.sendable.length > 0 && j(n.sendable, p.Z2.SEARCH_RESULTS),
                            n.sendableWithPremium.length > 0 && j(n.sendableWithPremium, p.Z2.SEARCH_RESULTS, f));
                }
                return { rowCount: I, rowCountBySection: g, stickersGrid: E, gutterWidth: i, columnCounts: h };
            }, [t, n, l, r, a, u, d, f]);
        },
        ln: N,
        pD: function (e) {
            let t = (function (e) {
                let t,
                    n,
                    r,
                    a = C(),
                    { packs: c, frequentlyUsedStickers: m } = (0, l.cf)(
                        [I.A, E.A],
                        () => ({
                            packs: I.A.getPremiumPacks(),
                            frequentlyUsedStickers: E.A.stickerFrecencyWithoutFetchingLatest.frequently,
                        }),
                        [],
                    ),
                    g = (0, l.bG)([d.default], () => d.default.getCurrentUser()),
                    _ =
                        ((t = (0, l.bG)([I.A], () => I.A.getAllGuildStickers())),
                        (n = (0, l.yK)(
                            [u.Ay, o.A],
                            () => {
                                let e = u.Ay.getFlattenedGuildIds(),
                                    t = [];
                                return (
                                    e.forEach((e) => {
                                        let n = o.A.getGuild(e);
                                        null != n && t.push(n);
                                    }),
                                    t
                                );
                            },
                            [],
                        )),
                        (r = (0, l.bG)([d.default], () => d.default.getCurrentUser())),
                        i.useMemo(() => {
                            let i = [];
                            for (let { name: e, id: l } of n) {
                                let n = t.get(l);
                                null != n &&
                                    0 !== n.length &&
                                    i.push({ type: p.Z2.GUILD, id: l, name: e, stickers: n });
                            }
                            if (e?.getGuildId() != null) {
                                let t = o.A.getGuild(e.getGuildId()),
                                    { canManageAllExpressions: n } = (0, s.ie)(t),
                                    l = i.findIndex((t) => t.id === e.getGuildId());
                                (l >= 1
                                    ? i.unshift(i.splice(l, 1)[0])
                                    : -1 === l &&
                                      null != t &&
                                      n &&
                                      i.unshift({
                                          type: p.Z2.EMPTY_GUILD_UPSELL,
                                          id: t.id,
                                          name: t.name,
                                          stickers: [],
                                      }),
                                    null == r ||
                                        f.$3({ permission: y.xBc.USE_EXTERNAL_EMOJIS, user: r, context: e }) ||
                                        (i = i.filter((t) => t.id === e.getGuildId())));
                            }
                            return i;
                        }, [t, n, r, e]));
                return i.useMemo(() => {
                    let t = c.map(A.T5);
                    return [
                        { type: p.Z2.FAVORITE, id: p.Z2.FAVORITE, name: x.intl.string(x.t.y3LQCG), stickers: a },
                        {
                            type: p.Z2.RECENT,
                            id: p.Z2.RECENT,
                            name: x.intl.string(x.t["6hjpXW"]),
                            stickers:
                                m?.filter((t) =>
                                    (0, A.Xw)(t)
                                        ? (I.A.getStickersByGuildId(t.guild_id)?.some((e) => e.id === t.id) ?? !1) &&
                                          (0, h.W$)(t, g, e) !== h.Ux.NONSENDABLE
                                        : (0, A.FD)(t)
                                          ? c.some((e) => e.id === t.pack_id)
                                          : void 0,
                                ) ?? [],
                        },
                        ..._,
                        ...t,
                    ];
                }, [c, a, m, _, g, e]);
            })(e);
            return i.useMemo(
                () => t.filter((e) => e.type === p.Z2.EMPTY_GUILD_UPSELL || e.stickers.length > 0, []),
                [t],
            );
        },
    },
);
