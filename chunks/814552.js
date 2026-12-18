var a = n(477900);
n(582128);
var i = n(47167),
    l = n(442325),
    s = n(284266),
    o = n(734057),
    u = n(994500),
    d = n(287809),
    r = n(422770),
    c = n(857529),
    p = n(610708),
    h = n(385703),
    f = n(485389),
    g = n(989518),
    m = n(329418),
    I = n(655130),
    E = n(916630),
    v = n(227909);
n(886707);
let A = { label: "Cap", LocationIcon: g.A, contentIcon: null };
function b(t) {
    return "route" === t.kind ? t.routePath : `${t.guildId}/${t.channelId}`;
}
n.d(
    e,
    {},
    {
        initializeCapTabPresentation: function () {
            let t = new Map(),
                e = (0, p.N_)(
                    "Cap tab presentation",
                    function () {
                        let e = new Map();
                        for (let n of l.A.getTabs()) {
                            let l = (function (e) {
                                let n, l, s, p;
                                if (!(0, f.L)()) return;
                                if ("route" === e.kind) {
                                    let t = e.routePath.split(/[?#]/)[0],
                                        n = "/channels/@cap";
                                    return t === n || t === `${n}/`
                                        ? { channel: void 0, signals: void 0, presentation: A }
                                        : void 0;
                                }
                                let h = o.A.getChannel(e.channelId);
                                if (null == h)
                                    return "@cap" === e.guildId
                                        ? { channel: void 0, signals: void 0, presentation: A }
                                        : void 0;
                                let R = (0, c.r)(h) || (0, r.T)(h.id);
                                if ("@cap" !== e.guildId && !R && !(0, c.c)(h.guild_id, h.id)) return;
                                let C = h.isThread() ? I.A.getThreadSignals(h.id) : void 0,
                                    j = null == C ? (0, i.m1)(h, d.default, u.A) : void 0,
                                    k = t.get(b(e));
                                return k?.channel === h && k.signals === C && (null != C || k.presentation.label === j)
                                    ? k
                                    : {
                                          channel: h,
                                          signals: C,
                                          presentation:
                                              null == C
                                                  ? { label: j, LocationIcon: g.A }
                                                  : ((n = h.isArchivedThread()),
                                                    (l = (0, m.l5)(
                                                        C.status,
                                                        n,
                                                        C.hasMergedPullRequest ??
                                                            C.pullRequests.some((t) => {
                                                                let { status: e } = t;
                                                                return "merged" === e;
                                                            }),
                                                    )),
                                                    (s = C.manualStatus ? void 0 : C.title?.statusEmoji),
                                                    (p =
                                                        !n &&
                                                        C.needsYou &&
                                                        l !== E.x.ERROR &&
                                                        C.title?.statusEmoji == null
                                                            ? E.x.NEEDS_REVIEW
                                                            : l),
                                                    {
                                                        label: C.title?.displayName ?? C.displayName,
                                                        description:
                                                            (n || C.status !== p ? void 0 : C.statusDetail) ??
                                                            (0, v.DK)(p, s),
                                                        LocationIcon: g.A,
                                                        contentIcon: (0, a.jsx)(v.am, {
                                                            status: p,
                                                            statusEmoji: s,
                                                            statusEmojiId: C.title?.statusEmojiId ?? C.statusEmojiId,
                                                            muted:
                                                                C.muted ||
                                                                C.statusMuted ||
                                                                (p === E.x.NEEDS_REVIEW &&
                                                                    C.handoffRead &&
                                                                    !C.manualStatus),
                                                        }),
                                                    }),
                                      };
                            })(n);
                            null != l && e.set(b(n), l);
                        }
                        let n =
                            e.size !== t.size ||
                            [...e].some((e) => {
                                let [n, a] = e;
                                return a.presentation !== t.get(n)?.presentation;
                            });
                        ((t = e), n && (0, s.pI)());
                    },
                    () => {
                        (t.clear(), (0, s.pI)());
                    },
                ),
                n = [l.A, o.A, h.A, I.A, d.default, u.A];
            for (let t of n) t.addChangeListener(e);
            e();
            let R = (0, s.NR)((e) => t.get(b(e))?.presentation);
            return () => {
                for (let t of n) t.removeChangeListener(e);
                (t.clear(), R());
            };
        },
    },
);
