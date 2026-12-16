var i = n(435558),
    r = n.n(i),
    a = n(937724),
    s = n(626584),
    l = n(463347),
    o = n(967198),
    d = n(927813),
    c = n(723176);
let u = new s.A("NonGuildVersions"),
    _ = new (class {
        constructor() {
            if (!(0, a.O)()) return;
            o.A.addChangeListener(
                r().throttle(() => {
                    c.A.database()?.transaction((e) => {
                        let t = o.A.getGuildId();
                        null == t || (0, l.tZ)(t) || isNaN(Number(t))
                            ? c.A.nonGuildVersionsTransaction(e).delete("initial_guild_id")
                            : c.A.nonGuildVersionsTransaction(e).put({ id: "initial_guild_id", versionString: t });
                    });
                }, 10 * d.A.Millis.SECOND),
            );
        }
        actions = {
            CONNECTION_OPEN: (e, t) => this.handleConnectionOpen(e, t),
            BACKGROUND_SYNC: (e, t) => this.handleConnectionOpen(e, t),
        };
        async getCommittedVersions() {
            try {
                let e = c.A.nonGuildVersions();
                if (null == e) return {};
                let t = (await e.getMany()).map((e) => [e.id, "version" in e ? e.version : e.versionString]);
                return Object.fromEntries(t ?? []);
            } catch (e) {
                return (u.warn("couldn't load guild versions", e), {});
            }
        }
        handleConnectionOpen(e, t) {
            null != e.apiCodeVersion &&
                c.A.nonGuildVersionsTransaction(t).put({ id: "api_code_version", version: e.apiCodeVersion });
        }
        resetInMemoryState() {}
    })();
n.d(t, {}, { A: _ });
