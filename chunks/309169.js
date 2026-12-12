var i = n(230771);
n.d(
    t,
    {},
    {
        I: class {
            channels = new Map();
            guilds = new Map();
            set(e, t) {
                let n = this.channels.get(e);
                if (n?.guildId === t.guildId && n.kind === t.kind) return !1;
                if ((this.delete(e), this.channels.set(e, t), null != t.guildId)) {
                    let n = this.guilds.get(t.guildId) ?? new Map();
                    (n.set(e, t.kind), this.guilds.set(t.guildId, n));
                }
                return !0;
            }
            delete(e) {
                let t = this.channels.get(e);
                if (null == t) return !1;
                if ((this.channels.delete(e), null != t.guildId)) {
                    let n = this.guilds.get(t.guildId);
                    (n?.delete(e), n?.size === 0 && this.guilds.delete(t.guildId));
                }
                return !0;
            }
            clear() {
                let e = this.channels.size > 0;
                return (this.channels.clear(), this.guilds.clear(), e);
            }
            keys() {
                return this.channels.keys();
            }
            getChannel(e) {
                return this.channels.get(e)?.kind ?? i.eN.UNKNOWN;
            }
            getGuilds(e) {
                return (0, i.U0)(e.flatMap((e) => [...(this.guilds.get(e)?.values() ?? [])]));
            }
        },
    },
);
