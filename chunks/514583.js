(n(321073),
    n.d(
        t,
        {},
        {
            q: class {
                channels = new Map();
                recent;
                recentByChannel = new Map();
                recentFor(e, t) {
                    if (t !== this.recent) {
                        let e = new Map();
                        for (let n of t ?? []) {
                            let t = e.get(n.channel_id) ?? [];
                            (t.push(n), e.set(n.channel_id, t));
                        }
                        let n = new Map(e);
                        for (let [t, i] of e) {
                            let e = this.recentByChannel.get(t);
                            e?.length === i.length && i.every((t, n) => t === e[n]) && n.set(t, e);
                        }
                        ((this.recent = t), (this.recentByChannel = n));
                    }
                    return this.recentByChannel.get(e);
                }
                get(e, t, n) {
                    let i = this.channels.get(e);
                    if (i?.inputs.length === t.length && t.every((e, t) => Object.is(e, i.inputs[t]))) return i.value;
                    let r = n();
                    return (this.channels.set(e, { inputs: t, value: r }), r);
                }
                delete(e) {
                    this.channels.delete(e);
                }
                clear() {
                    (this.channels.clear(), (this.recent = void 0), this.recentByChannel.clear());
                }
            },
        },
    ));
