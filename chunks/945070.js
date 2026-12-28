n.d(t, { A: () => W });
var r = n(477900),
    o = n(582128),
    a = n(404938),
    i = n(331322),
    l = n(834730),
    s = n(691885),
    _ = n(307301),
    c = n(150934),
    d = n(192308),
    u = n(485389),
    p = n(586335),
    m = n(158390),
    g = n(620632),
    h = n(73153),
    x = n(152007),
    f = n(736130),
    C = n(734057),
    v = n(287809),
    b = n(661191),
    A = n(396055),
    I = n(385703),
    y = n(652215);
let k = !1,
    w = {
        complete: "Import complete.",
        limited: "Import stopped at its page limit. Some older threads may remain.",
        cancelled: "Import cancelled. Threads already imported were kept.",
        failed: "Import stopped before finishing. Threads already imported were kept. Try again later.",
        busy: "Another import is running. Finish or cancel it before starting another.",
    };
function S(e) {
    let t,
        { progress: n, summary: o } = e,
        a =
            null == o
                ? ((t = `Imported ${n.imported} threads\u2026 Checked ${n.checked} threads across ${n.pages} pages.`),
                  n.waiting ? `${t} Waiting before retrying after a rate limit.` : t)
                : `${w[o.status]} Imported ${o.imported} threads from ${o.checked} checked.`;
    return (0, r.jsx)(l.E, {
        tag: "div",
        variant: "body-sm/normal",
        role: "status",
        "aria-live": "polite",
        children: a,
    });
}
var T = n(151754),
    L = n.n(T),
    j = n(855986),
    E = n(47167),
    D = n(576705),
    R = n(994500),
    N = n(42409);
let B = "add-channel";
function G(e) {
    let { initialChannelId: t, ...n } = e,
        {
            options: d,
            selectedChannelId: w,
            setChannelId: T,
        } = (function (e) {
            let t = (0, j.bG)(
                    [C.A, D.A, v.default, R.A, I.A],
                    () =>
                        I.A.getChannels().flatMap((e) => {
                            let { channelId: t } = e,
                                n = C.A.getChannel(t);
                            return null != n && D.A.can(y.xBc.VIEW_CHANNEL, n)
                                ? [{ id: t, value: t, label: `#${(0, E.m1)(n, v.default, R.A)}` }]
                                : [];
                        }),
                    [],
                    L(),
                ),
                [n, r] = o.useState(e ?? t[0]?.value ?? null),
                a = t.some((e) => e.value === n) ? n : (t[0]?.value ?? null);
            return { options: t, selectedChannelId: a, setChannelId: r };
        })(t),
        [G, W] = o.useState(!1),
        {
            running: P,
            progress: M,
            summary: O,
            startImport: F,
            cancelImport: Q,
            close: q,
        } = (function (e) {
            let [t, n] = o.useState(!1),
                [r, a] = o.useState(null),
                [i, l] = o.useState(null),
                s = o.useRef(null),
                _ = o.useRef(!0);
            return (
                o.useEffect(
                    () => (
                        (_.current = !0),
                        () => {
                            ((_.current = !1), s.current?.abort());
                        }
                    ),
                    [],
                ),
                {
                    running: t,
                    progress: r,
                    summary: i,
                    startImport: async function (e, r) {
                        if (t || null == e) return;
                        let o = new AbortController();
                        ((s.current = o), n(!0), l(null), a({ imported: 0, checked: 0, pages: 0, waiting: !1 }));
                        let i = await (async function (e) {
                            var t, n, r;
                            let o,
                                a,
                                { channelId: i, signal: l, onProgress: s, onImported: _ } = e,
                                c = { imported: 0, checked: 0, pages: 0, waiting: !1 };
                            if (k) return { ...c, status: "busy" };
                            let d =
                                ((o = v.default.getCurrentUser()?.id),
                                (a = I.A.getChannels().find((e) => e.channelId === i)),
                                (0, u.L)() && null != o && null != a && null != C.A.getChannel(i)
                                    ? { userId: o, guildId: a.guildId }
                                    : null);
                            if (null == d) return { ...c, status: "failed" };
                            let { guildId: p, userId: w } = d;
                            k = !0;
                            let S = (function (e, t) {
                                    let { channelId: n, guildId: r, userId: o, signal: a, progress: i } = e;
                                    function l() {
                                        return (0, u.L)() && v.default.getCurrentUser()?.id === o;
                                    }
                                    let s = new Set();
                                    return {
                                        channelId: n,
                                        guildId: r,
                                        userId: o,
                                        signal: a,
                                        progress: i,
                                        imported: s,
                                        backoff: new m.A(1e3, 3e4),
                                        currentAccount: l,
                                        stopped: function () {
                                            return a.aborted || !l();
                                        },
                                        report: function () {
                                            return t({ ...i });
                                        },
                                    };
                                })({ channelId: i, guildId: p, userId: w, signal: l, progress: c }, s),
                                { currentAccount: T, stopped: L, imported: j, backoff: E, report: D } = S,
                                R = !1,
                                N = !1,
                                B = (function (e) {
                                    let { progress: t, report: n, signal: r, stopped: o, backoff: a } = e,
                                        i = 0;
                                    return async function (e, l) {
                                        for (let s = 0; !o(); s++) {
                                            ((t.waiting = !1), n());
                                            try {
                                                let { body: t } = await g.Bo.get({
                                                    url: e,
                                                    query: { limit: 25, before: l },
                                                    signal: r,
                                                    retries: 0,
                                                    failImmediatelyWhenRateLimited: !0,
                                                    rejectWithError: !0,
                                                });
                                                return (a.succeed(), t);
                                            } catch (c) {
                                                if (o()) return null;
                                                if (c?.status !== 429 || s >= 3) throw c;
                                                let e = (function (e) {
                                                        let t = e?.["retry-after"] ?? e?.["Retry-After"];
                                                        if (null == t) return 0;
                                                        let n = Number(t);
                                                        return Number.isFinite(n)
                                                            ? 1e3 * n
                                                            : Date.parse(t) - Date.now();
                                                    })(c.headers),
                                                    l = Math.max(
                                                        (0, g.Cp)(c.headers, c.body),
                                                        Number.isFinite(e) ? e : 0,
                                                    ),
                                                    _ = a.fail(void 0, l);
                                                if (i + _ > 6e4) throw c;
                                                ((i += _),
                                                    (t.waiting = !0),
                                                    n(),
                                                    await (function (e, t) {
                                                        return new Promise((n) => {
                                                            if (t.aborted) return void n();
                                                            let r = setTimeout(o, e);
                                                            function o() {
                                                                (clearTimeout(r),
                                                                    t.removeEventListener("abort", o),
                                                                    n());
                                                            }
                                                            t.addEventListener("abort", o, { once: !0 });
                                                        });
                                                    })(_, r));
                                            }
                                        }
                                        return null;
                                    };
                                })(S);
                            try {
                                for (let e of [!1, !0]) {
                                    let t;
                                    for (let n = 0; n < 5 && !L(); n++)
                                        try {
                                            let r = await B(
                                                e
                                                    ? y.Rsh.MY_ARCHIVED_THREADS(i)
                                                    : y.Rsh.ALL_ARCHIVED_THREADS(i, "public"),
                                                t,
                                            );
                                            if (null == r || L()) break;
                                            for (let t of (c.pages++,
                                            (c.checked += r.threads.length),
                                            (function (e, t, n) {
                                                let { userId: r, channelId: o, guildId: a } = n,
                                                    i = new Set(
                                                        (e.members ?? [])
                                                            .filter((e) => null == e.user_id || e.user_id === r)
                                                            .map((e) => {
                                                                let { id: t } = e;
                                                                return t;
                                                            }),
                                                    ),
                                                    l = e.threads
                                                        .filter(
                                                            (e) =>
                                                                e.parent_id === o &&
                                                                (null == e.guild_id || e.guild_id === a) &&
                                                                (t ||
                                                                    e.owner_id === r ||
                                                                    i.has(e.id) ||
                                                                    x.A.hasJoined(e.id)),
                                                        )
                                                        .map((e) => ({ ...e, guild_id: a })),
                                                    s = new Set(
                                                        l.map((e) => {
                                                            let { id: t } = e;
                                                            return t;
                                                        }),
                                                    );
                                                return (
                                                    h.h.dispatch({
                                                        type: "LOAD_THREADS_SUCCESS",
                                                        guildId: a,
                                                        threads: l,
                                                        members: (e.members ?? [])
                                                            .filter((e) => {
                                                                let { id: t } = e;
                                                                return s.has(t);
                                                            })
                                                            .map(f.A),
                                                    }),
                                                    (0, A.Rt)(
                                                        l.map((e) => ({
                                                            id: e.id,
                                                            name: e.name ?? "",
                                                            private: e.type === y.rbe.PRIVATE_THREAD,
                                                            guildId: a,
                                                            parentId: o,
                                                            createdAt: b.default.extractTimestamp(e.id),
                                                            lastSeenAt: Date.now(),
                                                            lastActivityAt: b.default.extractTimestamp(
                                                                e.last_message_id ?? e.id,
                                                            ),
                                                            archivedAt:
                                                                e.thread_metadata?.archive_timestamp == null
                                                                    ? void 0
                                                                    : Date.parse(e.thread_metadata.archive_timestamp),
                                                        })),
                                                    ),
                                                    l.map((e) => {
                                                        let { id: t } = e;
                                                        return t;
                                                    })
                                                );
                                            })(r, e, S)))
                                                j.add(t);
                                            if (((c.imported = j.size), D(), !r.has_more)) break;
                                            let o = r.threads[r.threads.length - 1],
                                                a = e ? o?.id : o?.thread_metadata?.archive_timestamp;
                                            if (null == a || a === t || n + 1 === 5) {
                                                R = !0;
                                                break;
                                            }
                                            t = a;
                                        } catch {
                                            N = !0;
                                            break;
                                        }
                                    if (N) break;
                                }
                                return (
                                    T() && j.size > 0 && _?.([...j]),
                                    {
                                        ...c,
                                        waiting: !1,
                                        status:
                                            ((t = L()),
                                            (n = N),
                                            (r = R),
                                            t ? "cancelled" : n ? "failed" : r ? "limited" : "complete"),
                                    }
                                );
                            } finally {
                                (E.cancel(), (k = !1));
                            }
                        })({
                            channelId: e,
                            signal: o.signal,
                            onImported: r
                                ? (e) => {
                                      for (let t of e) (0, N.wB)(t);
                                  }
                                : void 0,
                            onProgress: (e) => {
                                _.current && a(e);
                            },
                        });
                        (_.current && (l(i), n(!1)), (s.current = null));
                    },
                    cancelImport: function () {
                        s.current?.abort();
                    },
                    close: async function () {
                        (s.current?.abort(), await e());
                    },
                }
            );
        })(n.onClose);
    return (0, r.jsx)(a.a, {
        ...n,
        onClose: q,
        title: "Import archived threads",
        actions: [
            { text: P ? "Cancel import" : "Close", variant: "secondary", onClick: P ? Q : q },
            {
                text: "Import archived threads",
                variant: "primary",
                disabled: P || null == w,
                loading: P,
                onClick: () => F(w, G),
            },
        ],
        children: (0, r.jsxs)(i.B, {
            gap: 16,
            children: [
                (0, r.jsx)(l.E, {
                    variant: "body-sm/normal",
                    color: "text-muted",
                    children:
                        "Choose one Cap channel to import archived threads you created or joined. Each import checks up to 250 archived threads. Existing project assignments are kept; other conversations appear in Chats.",
                }),
                (0, r.jsx)(s.l, {
                    label: "Cap channel",
                    selectionMode: "single",
                    clearable: !1,
                    value: w ?? void 0,
                    onSelectionChange: (e) => {
                        e === B ? (0, p.A)(T) : T(e);
                    },
                    options: [...d, { id: B, value: B, label: "Add channel\u2026", leading: _.PlusSmallIcon }],
                    disabled: P,
                }),
                (0, r.jsx)(c.S, {
                    checked: G,
                    disabled: P,
                    onChange: W,
                    label: "Also re-scan imported threads' history",
                }),
                null != M && (0, r.jsx)(S, { progress: M, summary: O }),
            ],
        }),
    });
}
function W(e) {
    (0, u.L)() && (0, d.qf)((t) => (0, r.jsx)(G, { ...t, initialChannelId: e }), { modalKey: "cap-archive-import" });
}
