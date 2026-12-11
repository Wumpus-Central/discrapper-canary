n(321073);
class i {
    closed = [];
    active = new Map();
    update(e, t) {
        for (let [n, i] of this.active)
            !e.has(n) && (this.active.delete(n), t > i.startMs && this.closed.push({ ...i, endMs: t }));
        for (let n of e) this.active.has(n) || this.active.set(n, { userId: n, startMs: t });
    }
    pruneEndedBefore(e) {
        0 === this.closed.length ||
            this.closed[0].endMs >= e ||
            (this.closed = this.closed.filter((t) => t.endMs >= e));
    }
    get intervals() {
        return [...this.closed, ...this.active.values()];
    }
}
n.d(
    t,
    {},
    {
        AU: class {
            reach = new i();
            update(e, t, n) {
                (this.reach.update(
                    (function (e) {
                        let t = new Set();
                        for (let n of e.states) {
                            if (!n.selfMute && !n.mute && !n.selfDeaf && !n.deaf && !n.suppress) {
                                if (n.userId === e.localUserId) {
                                    e.localMuted || e.localDeafened || !e.localHasInputDevice || t.add(n.userId);
                                    continue;
                                }
                                !e.localDeafened &&
                                    !e.isLocallyMuted(n.userId) &&
                                    e.allowsVoiceRecording(n.userId) &&
                                    t.add(n.userId);
                            }
                        }
                        return t;
                    })(e),
                    t,
                ),
                    this.reach.pruneEndedBefore(t - n));
            }
            deactivate(e) {
                this.reach.update(new Set(), e);
            }
            capture(e, t) {
                return {
                    reach: this.reach.intervals.flatMap((n) => {
                        let i = Math.max(n.startMs, e),
                            r = Math.min(n.endMs ?? t, t);
                        return i < r ? [{ userId: n.userId, startMs: i, endMs: r }] : [];
                    }),
                };
            }
        },
        C0: function (e, t) {
            return null != e
                ? (function (e, t) {
                      let n = [];
                      for (let i of e) {
                          let e = Math.max(i.startMs, t.startMs),
                              r = Math.min(i.endMs, t.endMs);
                          e >= r || n.push([e, 1], [r, -1]);
                      }
                      n.sort((e, t) => (e[0] !== t[0] ? e[0] - t[0] : e[1] - t[1]));
                      let i = 0,
                          r = 0;
                      for (let [, e] of n) ((i += e), (r = Math.max(r, i)));
                      return r;
                  })(e.reach, t)
                : 0;
        },
        zS: function (e) {
            return e.some((e) => !e.disabled);
        },
    },
);
