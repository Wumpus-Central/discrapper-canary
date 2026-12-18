r.d(t, { A: () => j });
var n = r(477900),
    a = r(582128),
    i = r(404938),
    o = r(331322),
    l = r(834730),
    s = r(890497),
    c = r(192308),
    d = r(734057),
    u = r(396055),
    p = r(649724),
    _ = r(485389),
    h = r(772129),
    m = r(457978),
    g = r(682163);
r(321073);
var f = r(47167),
    v = r(71393),
    x = r(576705),
    y = r(994500),
    b = r(287809),
    k = r(610708),
    C = r(385703),
    A = r(537595);
class I {
    groups = [];
    snapshot = [];
    query = "";
    selection;
    configured = [];
    listeners = new Set();
    subscriptions = new A.r();
    started = !1;
    refresh = (0, k.N_)(
        "Cap channel choices",
        () => this.prepareSources(),
        () => {
            ((this.groups = []), this.prepareVisible());
        },
    );
    subscribe = (e) => (
        this.listeners.add(e),
        () => {
            this.listeners.delete(e);
        }
    );
    getSnapshot = () => this.snapshot;
    start() {
        for (let e of ((this.started = !0), (this.configured = C.A.getChannels()), [v.A, d.A, x.A, y.A]))
            this.subscriptions.listen(e, this.refresh);
        let e = b.default.getCurrentUser();
        return (
            this.subscriptions.listen(b.default, () => {
                let t = b.default.getCurrentUser();
                t !== e && ((e = t), this.refresh());
            }),
            this.subscriptions.listen(
                C.A,
                (0, k.N_)("Cap channel choices", () => {
                    let e = C.A.getChannels();
                    e !== this.configured && ((this.configured = e), this.prepareVisible());
                }),
            ),
            this.refresh(),
            () => {
                ((this.started = !1), this.subscriptions.clear());
            }
        );
    }
    setInput(e, t) {
        let r = e.trim().toLowerCase();
        (r.startsWith("#") && (r = r.slice(1)),
            (r !== this.query || t !== this.selection) &&
                ((this.query = r), (this.selection = t), this.started && this.prepareVisible()));
    }
    prepareSources() {
        if (((this.groups = []), (0, _.L)()))
            for (let e of Object.values(v.A.getGuilds())) {
                let t = (0, m.C)(e.id, d.A, x.A).map((t) => {
                    let r = (0, f.m1)(t, b.default, y.A);
                    return {
                        id: t.id,
                        value: t.id,
                        label: `#${r}`,
                        description: e.name,
                        search: `${e.name} ${r}`.toLowerCase(),
                    };
                });
                this.groups.push({ guild: e, options: t });
            }
        this.prepareVisible();
    }
    prepareVisible() {
        var e;
        let t = new Set(
                this.configured.map((e) => {
                    let { channelId: t } = e;
                    return t;
                }),
            ),
            r = this.groups.flatMap((e) => {
                let { guild: r, options: n } = e,
                    a = n.filter((e) => (!t.has(e.id) || e.id === this.selection) && e.search.includes(this.query));
                return 0 === a.length ? [] : [{ guild: r, options: a }];
            });
        if (
            ((e = this.snapshot),
            !(
                r.length === e.length &&
                r.every((t, r) => {
                    let n = e[r];
                    return (
                        t.guild === n.guild &&
                        t.options.length === n.options.length &&
                        t.options.every((e, t) => e.value === n.options[t].value && e.label === n.options[t].label)
                    );
                })
            ))
        )
            for (let e of ((this.snapshot = r), this.listeners)) e();
    }
}
function w(e) {
    let { onAdded: t, ...r } = e,
        [c, f] = a.useState(),
        [v, x] = a.useState(""),
        [y, b] = a.useState(!1),
        [k, C] = a.useState(!1),
        A = (function (e, t) {
            let [r] = a.useState(() => new I()),
                i = a.useSyncExternalStore(r.subscribe, r.getSnapshot);
            return (
                a.useLayoutEffect(() => r.setInput(e, t), [r, e, t]),
                a.useLayoutEffect(() => r.start(), [r]),
                a.useMemo(
                    () =>
                        i.map((e) => {
                            let { guild: t, options: r } = e;
                            return {
                                label: t.name,
                                options: r.map((e) => {
                                    let { id: r, value: a, label: i, description: o } = e;
                                    return {
                                        id: r,
                                        value: a,
                                        label: i,
                                        description: o,
                                        leading: (0, n.jsx)(g.Ay, { guild: t, size: g.Ay.Sizes.SMALLER }),
                                    };
                                }),
                            };
                        }),
                    [i],
                )
            );
        })(v, c);
    return (0, n.jsx)(i.a, {
        ...r,
        title: "Add Cap channel",
        actions: [
            { text: "Cancel", variant: "secondary", onClick: r.onClose },
            {
                text: "Add channel",
                variant: "primary",
                disabled: null == c,
                loading: y,
                onClick: async () => {
                    if (y) return;
                    let e = d.A.getChannel(c);
                    if (null == e || null == e.guild_id || !(0, m.W)(e) || !(0, _.L)()) return void C(!0);
                    (b(!0), C(!1));
                    try {
                        if (((0, u.Hw)({ channelId: e.id, guildId: e.guild_id }), !(await p.A.flush())))
                            return void C(!0);
                        (t?.(e.id), r.onClose());
                    } catch {
                        C(!0);
                    } finally {
                        b(!1);
                    }
                },
            },
        ],
        children: (0, n.jsxs)(o.B, {
            gap: 16,
            children: [
                (0, n.jsx)(l.E, {
                    variant: "body-sm/normal",
                    color: "text-muted",
                    children:
                        "Choose a text or forum channel where you can send messages or create posts. Cap must be available there to reply.",
                }),
                (0, n.jsx)(s.Z, {
                    label: "Channel",
                    disabled: y,
                    errorMessage: k
                        ? "Could not save this channel. Check channel access and available storage, then try again. Cap may have reached its local storage limit."
                        : void 0,
                    placeholder: "Search channels and servers",
                    selectionMode: "single",
                    value: c,
                    onSelectionChange: f,
                    options: A,
                    onQueryChange: (e) => x(e.target.value),
                    customMatchSorter: (e) => e,
                    maxOptionsVisible: 6,
                }),
                k && (0, n.jsx)("div", { children: (0, n.jsx)(h.A, {}) }),
            ],
        }),
    });
}
function j(e) {
    (0, _.L)() && (0, c.qf)((t) => (0, n.jsx)(w, { ...t, onAdded: e }), { modalKey: "cap-add-channel" });
}
